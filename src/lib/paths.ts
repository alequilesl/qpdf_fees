/**
 * Devuelve una ruta pública teniendo en cuenta el `base` de Astro
 * (`/` en Cloudflare Pages, `/qpdf_fees/` en GitHub Pages).
 */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function withBase(path = ''): string {
  return `${base}${path.replace(/^\/+/, '')}`;
}
