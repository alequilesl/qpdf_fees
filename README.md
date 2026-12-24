# qPDF Fees

Sitio web de qPDF construido con [Astro](https://astro.build) y Tailwind CSS v4.

## Requisitos

- Node.js >= 22.23.4 (ver `.nvmrc`)
- npm

## Comandos

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ localmente
```

> En PowerShell con la política de ejecución por defecto, usa `npm.cmd` en lugar de `npm`.

## Configuración

- **`src/config.ts`**: `siteUrl`, `downloadUrl` y `appVersion`. La versión se muestra en el hero y en el footer del inicio.
- **`rates_v2.json`** (raíz del repo): fuente de verdad de los planes. `src/pages/planes.astro` lo renderiza en build y `src/pages/rates_v2.json.ts` lo emite como `/rates_v2.json` en el sitio. Se mantiene en la raíz para no romper consumidores que lo piden vía `raw.githubusercontent.com`.
- **`src/components/Icon.astro`**: genera SVG inline en build con Iconify (`material-symbols` y `simple-icons`), sin fuentes de iconos ni CDN.
- **`src/assets/signing_phone.png`**: imagen optimizada a WebP por `astro:assets`.
- **`public/`**: `favicon.ico`, `images/qpdf_icon.png` y archivos estáticos.

## Rutas

`build.format: 'file'` conserva las URLs históricas:

- `/index.html` (y `/`)
- `/planes.html`
- `/pago_exitoso.html`
- `/pago_erroneo.html`
- `/rates_v2.json`

`BASE_PATH` permite compilar para un subdirectorio (GitHub Pages); por defecto es `/`.

## Despliegue

### Cloudflare Pages (`https://qpdf.apex.cu/`)

- Build command: `npm run build`
- Output directory: `dist`
- Node: 22 (toma `.nvmrc`)
- `BASE_PATH` sin definir (raíz)

### GitHub Pages (`https://alequilesl.github.io/qpdf_fees/`)

El workflow `.github/workflows/deploy.yml` compila con `BASE_PATH=/qpdf_fees` y publica `dist` en GitHub Pages. Requiere que en el repositorio esté configurado **Settings → Pages → Source: GitHub Actions**.

## Enlaces de tarifas

- Fees v1: [https://raw.githubusercontent.com/alequilesl/qpdf_fees/master/rates_v1.json](https://raw.githubusercontent.com/alequilesl/qpdf_fees/master/rates_v1.json)
