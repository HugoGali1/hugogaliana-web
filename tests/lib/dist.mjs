/**
 * Ayudas compartidas por las pruebas que leen dist/ (la salida de Astro).
 *
 * Las pruebas de rutas, seo y terceros comparten la lista de paginas y las
 * lecturas de HTML; aqui viven una sola vez. No hay dependencias: el HTML se
 * analiza con expresiones regulares, suficientes para el HTML que generamos.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = join(ROOT, 'dist');
export const SITE = 'https://hugogaliana.com';

/* Slugs de los proyectos: los de src/content/proyectos/*.yaml (campo `slug` si
   existe, si no el nombre del archivo), en el orden del campo `order` (RF-42:
   una entrada nueva crea su pagina sin editar ninguna lista). */
export function projectSlugs() {
  const dir = join(ROOT, 'src', 'content', 'proyectos');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .map((f) => {
      const text = readFileSync(join(dir, f), 'utf8');
      const field = (k) => text.match(new RegExp(`^${k}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'))?.[1];
      return { slug: field('slug') ?? f.replace(/\.yaml$/, ''), order: Number(field('order') ?? 0) };
    })
    .sort((a, b) => a.order - b.order)
    .map((e) => e.slug);
}

/* Paginas indexables (RF-57, RF-67): ruta publica -> archivo en dist/. Fijas:
   portada, /topnote y /privacidad; los proyectos salen de la coleccion.
   /topnote es externa: la sirve el proyecto de Top Note (spec 007) y aqui no
   hay archivo que comprobar. */
export const INDEXABLE = [
  { route: '/', file: 'index.html' },
  ...projectSlugs().map((slug) => ({ route: `/proyectos/${slug}`, file: `proyectos/${slug}.html` })),
  { route: '/topnote', external: true },
  { route: '/privacidad', file: 'privacidad.html' },
];
/* Las indexables que genera este sitio. */
export const OWN_PAGES = INDEXABLE.filter((p) => !p.external);
export const NOT_FOUND = { route: '/404', file: '404.html' };

export function read(file) {
  return readFileSync(join(DIST, file), 'utf8');
}

/* Rutas relativas (con /) de todos los archivos bajo base. */
export function listFiles(base) {
  const out = [];
  for (const e of readdirSync(base, { recursive: true, withFileTypes: true })) {
    if (e.isFile()) out.push(relative(base, join(e.parentPath, e.name)).split(sep).join('/'));
  }
  return out.sort();
}

/* Todas las paginas HTML de dist/, salvo la demo de Top Note. */
export function pagesOutsideTopnote() {
  return listFiles(DIST).filter((f) => f.endsWith('.html') && !f.startsWith('topnote/'));
}

/* Etiquetas <name ...> con sus atributos como objeto (nombres en minusculas). */
export function tags(html, name) {
  const re = new RegExp(`<${name}(\\s[^>]*)?>`, 'gi');
  return [...html.matchAll(re)].map((m) => {
    const attrs = {};
    for (const a of (m[1] ?? '').matchAll(/([a-zA-Z_:][-\w:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
      attrs[a[1].toLowerCase()] = a[2] ?? a[3];
    }
    return attrs;
  });
}

/* Contenido de una <meta name|property="key">, o undefined. */
export function meta(html, key) {
  const m = tags(html, 'meta').find((t) => t.name === key || t.property === key);
  return m?.content;
}
