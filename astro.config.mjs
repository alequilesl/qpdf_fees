// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// En Cloudflare Pages (qpdf.apex.cu) se sirve en la raíz: base = '/'.
// En GitHub Pages (https://alequilesl.github.io/qpdf_fees/) se construye con
// BASE_PATH=/qpdf_fees para conservar las URLs antiguas bajo ese subdirectorio.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://qpdf.apex.cu',
  base,
  output: 'static',
  build: {
    // Genera /planes.html, /pago_exitoso.html, /pago_erroneo.html e /index.html
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
