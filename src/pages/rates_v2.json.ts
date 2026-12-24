import type { APIRoute } from 'astro';
import ratesFile from '../../rates_v2.json';

// Emite /rates_v2.json en el sitio construido a partir del archivo canónico
// de la raíz del repositorio (que se mantiene para los consumidores vía raw GitHub).
export const GET: APIRoute = () =>
  new Response(JSON.stringify(ratesFile, null, '\t'), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
