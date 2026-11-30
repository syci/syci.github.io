/** Prefija la base de Astro. Los anclajes quedan como `/#seccion` para funcionar también desde el 404. */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL || '/';
  if (!path || path === '/') return base;
  if (path.startsWith('#')) return `${base}${path}`;
  return `${base}${path.replace(/^\//, '')}`;
}
