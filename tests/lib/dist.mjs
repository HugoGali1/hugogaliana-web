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

/* Paginas indexables (RF-57, RF-67): ruta publica -> archivo en dist/. */
export const INDEXABLE = [
  { route: '/', file: 'index.html' },
  { route: '/proyectos/brasa-y-ascuas', file: 'proyectos/brasa-y-ascuas.html' },
  { route: '/proyectos/piezaxpieza', file: 'proyectos/piezaxpieza.html' },
  { route: '/proyectos/aperture', file: 'proyectos/aperture.html' },
  { route: '/proyectos/top-note', file: 'proyectos/top-note.html' },
  { route: '/topnote', file: 'topnote/index.html' },
  { route: '/privacidad', file: 'privacidad.html' },
];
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
