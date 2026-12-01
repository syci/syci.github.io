import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import summaries from '../src/data/pr-summaries.json' with { type: 'json' };
import cache from '../src/data/oca-prs.json' with { type: 'json' };
import {
  EXCLUDED_PR_KEYS,
  fetchMergedPulls,
  isSyciAuthoredCommit,
  main,
  normalizeItems,
} from './fetch-oca-prs.mjs';

const silent = { log() {}, warn() {} };

function pull(repo, number, mergedAt, title = `PR ${number}`) {
  return {
    number,
    title,
    html_url: `https://github.com/${repo}/pull/${number}`,
    repository_url: `https://api.github.com/repos/${repo}`,
    pull_request: { merged_at: mergedAt },
  };
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function syciCommit() {
  return {
    author: { login: 'syci' },
    commit: { author: { name: 'Mario Montes', email: 'admin@syci.es' } },
  };
}

function otherCommit(login, email, name) {
  return {
    author: { login },
    commit: { author: { name, email } },
  };
}

function isCommitsUrl(url) {
  return /\/repos\/[^/]+\/[^/]+\/pulls\/\d+\/commits/.test(String(url));
}

function commitsKey(url) {
  const match = String(url).match(/\/repos\/([^/]+)\/([^/]+)\/pulls\/(\d+)\/commits/);
  if (!match) return '';
  return `${match[1]}/${match[2]}#${match[3]}`;
}

function fetchImplFor(searchBody, commitsByKey = {}) {
  return async (url) => {
    if (isCommitsUrl(url)) {
      const key = commitsKey(url);
      return jsonResponse(commitsByKey[key] ?? [syciCommit()]);
    }
    return jsonResponse(searchBody);
  };
}

test('ordena por fecha de fusión y usa la clave OCA/repo#número', () => {
  const items = normalizeItems([
    pull('OCA/web', 3271, '2026-01-06T14:21:58Z', 'Older'),
    pull('OCA/l10n-spain', 5395, '2026-11-10T10:17:34Z', 'Newer'),
    { number: 1, title: 'Abierta', repository_url: 'https://api.github.com/repos/OCA/web', pull_request: {} },
  ]);
  assert.deepEqual(
    items.map((item) => item.key),
    ['OCA/l10n-spain#5395', 'OCA/web#3271'],
  );
  assert.equal(items[0].url, 'https://github.com/OCA/l10n-spain/pull/5395');
});

test('reconoce commits de syci por login o por correo', () => {
  assert.equal(isSyciAuthoredCommit(syciCommit()), true);
  assert.equal(
    isSyciAuthoredCommit({
      author: { login: null },
      commit: { author: { email: 'mario.montes@syci.es', name: 'Mario' } },
    }),
    true,
  );
  assert.equal(
    isSyciAuthoredCommit({
      author: { login: null },
      commit: { author: { email: '123+syci@users.noreply.github.com', name: 'Mario' } },
    }),
    true,
  );
  assert.equal(
    isSyciAuthoredCommit(otherCommit('ajfebres', 'febresaj@gmail.com', 'Abraham Jesús')),
    false,
  );
});

test('no envía Authorization si no hay token', async () => {
  /** @type {string | undefined} */
  let authorization;
  /** @type {string | undefined} */
  let userAgent;
  const fetchImpl = async (url, options) => {
    authorization = options.headers.Authorization;
    userAgent = options.headers['User-Agent'];
    if (isCommitsUrl(url)) return jsonResponse([syciCommit()]);
    return jsonResponse({
      total_count: 1,
      items: [pull('OCA/web', 9, '2025-01-01T00:00:00Z')],
    });
  };
  const payload = await fetchMergedPulls({ token: '', fetchImpl, now: () => new Date('2026-11-30T00:00:00Z') });
  assert.equal(authorization, undefined);
  assert.equal(userAgent, 'syci-github-io');
  assert.equal(payload.items[0].key, 'OCA/web#9');
  assert.equal(payload.complete, true);
});

test('pagina como máximo el número de llamadas indicado', async () => {
  let searchCalls = 0;
  const fetchImpl = async (url) => {
    if (isCommitsUrl(url)) return jsonResponse([syciCommit()]);
    searchCalls += 1;
    const page = Number(new URL(url).searchParams.get('page'));
    return jsonResponse({
      total_count: 5,
      items: [pull('OCA/web', page, `2025-01-0${page}T00:00:00Z`)],
    });
  };
  const payload = await fetchMergedPulls({
    fetchImpl,
    perPage: 1,
    maxPages: 3,
    now: () => new Date('2026-11-30T00:00:00Z'),
  });
  assert.equal(searchCalls, 3);
  assert.equal(payload.complete, false);
  assert.equal(payload.items[0].number, 3);
  assert.equal(payload.totalCount, 3);
});

test('descarta PRs sin commits de syci y las de la lista de exclusión', async () => {
  const fetchImpl = fetchImplFor(
    {
      total_count: 3,
      items: [
        pull('OCA/l10n-spain', 5395, '2026-11-10T10:17:34Z', 'Keep'),
        pull('OCA/web', 3271, '2026-01-06T14:21:58Z', 'Foreign code'),
        pull('OCA/stock-logistics-workflow', 2532, '2026-10-27T09:40:41Z', 'Template'),
      ],
    },
    {
      'OCA/l10n-spain#5395': [syciCommit()],
      'OCA/web#3271': [otherCommit('ajfebres', 'febresaj@gmail.com', 'Abraham Jesús')],
      'OCA/stock-logistics-workflow#2532': [syciCommit()],
    },
  );
  const payload = await fetchMergedPulls({
    fetchImpl,
    now: () => new Date('2026-12-01T00:00:00Z'),
  });
  assert.deepEqual(
    payload.items.map((item) => item.key),
    ['OCA/l10n-spain#5395'],
  );
  assert.equal(payload.totalCount, 1);
  assert.equal(payload.complete, true);
  assert.ok(EXCLUDED_PR_KEYS.includes('OCA/stock-logistics-workflow#2532'));
});

test('si la API falla, conserva la caché y no lanza', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'oca-prs-'));
  const cachePath = path.join(dir, 'oca-prs.json');
  const original = `${JSON.stringify({ items: [{ key: 'kept' }] })}\n`;
  await writeFile(cachePath, original);
  const fetchImpl = async () => jsonResponse({ message: 'no' }, 503);
  await main({ token: '', fetchImpl, cachePath, logger: silent });
  assert.equal(await readFile(cachePath, 'utf8'), original);
  await rm(dir, { recursive: true });
});

test('si la API falla y no hay caché, escribe un listado vacío', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'oca-prs-'));
  const cachePath = path.join(dir, 'nested', 'oca-prs.json');
  const fetchImpl = async () => {
    throw new Error('red');
  };
  await main({ token: 'secreto', fetchImpl, cachePath, logger: silent });
  const saved = JSON.parse(await readFile(cachePath, 'utf8'));
  assert.deepEqual(saved.items, []);
  assert.equal(saved.fetchedAt, null);
  await rm(dir, { recursive: true });
});

test('una respuesta válida sustituye la caché', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'oca-prs-'));
  const cachePath = path.join(dir, 'oca-prs.json');
  const fetchImpl = fetchImplFor({
    total_count: 1,
    items: [pull('OCA/l10n-spain', 4440, '2025-10-09T18:36:58Z', 'Install fix')],
  });
  await main({
    token: '',
    fetchImpl,
    cachePath,
    logger: silent,
    now: () => new Date('2026-11-30T12:00:00Z'),
  });
  const saved = JSON.parse(await readFile(cachePath, 'utf8'));
  assert.equal(saved.items[0].key, 'OCA/l10n-spain#4440');
  assert.equal(saved.fetchedAt, '2026-11-30T12:00:00.000Z');
  await rm(dir, { recursive: true });
});

test('los resúmenes y la caché solo cubren PRs con código de syci', () => {
  const required = [
    'OCA/l10n-spain#5395',
    'OCA/l10n-spain#5260',
    'OCA/l10n-spain#5265',
    'OCA/l10n-spain#4443',
    'OCA/l10n-spain#4440',
  ];
  const excluded = [
    'OCA/l10n-spain#4569',
    'OCA/web#3271',
    'OCA/web#3371',
    'OCA/sale-workflow#4033',
    'OCA/stock-logistics-workflow#2532',
  ];

  for (const [key, value] of Object.entries(summaries)) {
    assert.match(key, /^OCA\/[A-Za-z0-9_.-]+#\d+$/);
    assert.equal(typeof value, 'string');
    assert.ok(value.length > 20, key);
    assert.equal(excluded.includes(key), false, key);
  }
  for (const key of required) {
    assert.equal(typeof summaries[key], 'string', key);
    assert.equal(summaries[key].includes('TODO'), false, key);
  }
  for (const key of excluded) {
    assert.equal(summaries[key], undefined, key);
  }

  const cacheKeys = (cache.items ?? []).map((item) => item.key);
  assert.deepEqual(cacheKeys.slice().sort(), required.slice().sort());
  assert.equal(cache.totalCount, required.length);
  for (const key of excluded) {
    assert.equal(cacheKeys.includes(key), false, key);
  }
});
