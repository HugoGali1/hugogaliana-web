/* Mapa del sitio (RF-67): exactamente las páginas indexables (portada, cada
   proyecto de la colección, /topnote y /privacidad) y sin la 404. Las fechas
   de la portada, /topnote y /privacidad son las del mapa anterior; las de los
   proyectos salen de su entrada (campo `updated`). */
import type { APIRoute } from 'astro';
import { getProjects, SITE } from '../lib/projects';

export const GET: APIRoute = async () => {
  const projects = await getProjects();
  const urls = [
    { path: '/', updated: '2026-09-23' },
    ...projects.map((p) => ({ path: `/proyectos/${p.id}`, updated: p.data.updated })),
    { path: '/topnote', updated: '2026-09-15' },
    { path: '/privacidad', updated: '2026-09-15' },
  ];
  const body = urls
    .map((u) => `  <url>\n    <loc>${SITE}${u.path === '/' ? '/' : u.path}</loc>\n    <lastmod>${u.updated}</lastmod>\n  </url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
