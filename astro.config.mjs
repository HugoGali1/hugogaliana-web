import { defineConfig } from 'astro/config';

/* Salida estatica; format 'file' genera proyectos/aperture.html (no
   proyectos/aperture/index.html) para que cleanUrls de Vercel siga igual. */
export default defineConfig({
  site: 'https://hugogaliana.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
