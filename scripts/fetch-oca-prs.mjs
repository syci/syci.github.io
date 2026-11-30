import { access, mkdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const QUERY = 'author:syci org:OCA is:pr is:merged';
const API = 'https://api.github.com/search/issues';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const defaultCachePath = path.join(root, 'src/data/oca-prs.json');

export function emptyPayload() {
  return {
    source: QUERY,
    fetchedAt: null,
    totalCount: 0,
    complete: false,
    items: [],
  };
}

export function repoFromApiUrl(repositoryUrl) {
  const match = String(repositoryUrl ?? '').match(/\/repos\/([^/]+)\/([^/]+)$/);
  if (!match) return null;
  return `${match[1]}/${match[2]}`;
}

export function normalizeItems(raw) {
  const byKey = new Map();
  for (const item of raw ?? []) {
    const mergedAt = item?.pull_request?.merged_at;
    if (!mergedAt || !item.number || !item.title || !item.repository_url) continue;
    const repo = repoFromApiUrl(item.repository_url);
    if (!repo) continue;
    const key = `${repo}#${item.number}`;
    byKey.set(key, {
      key,
      repo,
      number: item.number,
      title: String(item.title),
      url: item.html_url || `https://github.com/${repo}/pull/${item.number}`,
      mergedAt,
    });
  }
  return [...byKey.values()].sort((a, b) => {
    const delta = Date.parse(b.mergedAt) - Date.parse(a.mergedAt);
    if (delta !== 0) return delta;
    return b.number - a.number;
  });
}

export async function fetchMergedPulls({
  token = '',
  fetchImpl = fetch,
  now = () => new Date(),
  perPage = 100,
  maxPages = 3,
} = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'syci-github-io',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const raw = [];
  let totalCount = 0;

  for (let page = 1; page <= maxPages; page += 1) {
    const url = new URL(API);
    url.searchParams.set('q', QUERY);
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('order', 'desc');
    url.searchParams.set('per_page', String(perPage));
    url.searchParams.set('page', String(page));

    const response = await fetchImpl(url, {
      headers,
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) {
      throw new Error(`La API de GitHub respondió ${response.status}`);
    }

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('La API de GitHub no devolvió JSON');
    }
    if (typeof data?.total_count !== 'number' || !Array.isArray(data.items)) {
      throw new Error('Respuesta de la API de GitHub no válida');
    }

    totalCount = data.total_count;
    raw.push(...data.items);
    if (raw.length >= totalCount || data.items.length === 0) break;
  }

  const items = normalizeItems(raw);
  if (totalCount === 0 || items.length === 0) {
    throw new Error('La búsqueda no devolvió pull requests utilizables');
  }

  return {
    source: QUERY,
    fetchedAt: now().toISOString(),
    totalCount,
    complete: items.length >= totalCount,
    items,
  };
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function writeAtomic(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  await rename(tmp, file);
}

export async function main({
  token = process.env.GITHUB_TOKEN?.trim() ?? '',
  fetchImpl = fetch,
  cachePath = defaultCachePath,
  now = () => new Date(),
  logger = console,
} = {}) {
  try {
    let payload;
    try {
      payload = await fetchMergedPulls({ token, fetchImpl, now });
    } catch (error) {
      if (!token) throw error;
      const message = error instanceof Error ? error.message : String(error);
      logger.warn(`Consulta con token fallida (${message}). Reintento sin token.`);
      payload = await fetchMergedPulls({ token: '', fetchImpl, now });
    }
    await writeAtomic(cachePath, payload);
    logger.log(
      `Contribuciones OCA actualizadas: ${payload.items.length} de ${payload.totalCount}.`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.warn(
      `No se pudo actualizar las contribuciones OCA (${message}). Se conserva la caché.`,
    );
    try {
      if (!(await exists(cachePath))) {
        await writeAtomic(cachePath, emptyPayload());
        logger.warn('No había caché; se escribió un listado vacío para no romper el build.');
      }
    } catch {
      logger.warn('Tampoco se pudo escribir la caché de respaldo.');
    }
  }
}

const isMain =
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  await main();
}
