/**
 * Voz del sitio (spec 005, RF-29 a RF-32).
 *
 * (a) Ninguna frase prohibida de la seccion 4 de textos.md en el texto de las
 * paginas fuera de /topnote (texto visible, <title>, metas y datos
 * estructurados) ni en los JS propios de dist/_astro/. (c) y (d) quedan para
 * las tareas que revisan la portada y los proyectos. Mientras dura la spec,
 * (a), (c) y (d) se aplican solo a las paginas de REVISADAS (crece en cada
 * tarea y desaparece en la T11); (b), las marcas pendientes, se aplica siempre.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listFiles, pagesOutsideTopnote, read, DIST } from './lib/dist.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Paginas (archivo en dist/) ya revisadas con las reglas de voz. */
const REVISADAS = [];

/* Seccion 4 de specs/005-lavado-de-cara/textos.md, copiada. */
const FORBIDDEN = [
  "de principio a fin",
  "sin intermediarios",
  "le doy salida",
  "cara a cara",
  "su cara en internet",
  "cliente real",
  "fuegos artificiales",
  "pesa cero",
  "no es una imagen",
  "un registro, no una página",
  "nadie piensa así",
  "construido, publicado, funcionando",
  "todo conectado",
  "lo que ves y utilizas",
  "lo que hace que todo funcione",
  "para quien quiera el detalle técnico",
  "decisiones que tomé, y por qué",
  "así trabajo, y puedes comprobarlo",
  "en persona",
  "sin tecnicismos",
  "agentes de ia",
  "de cero",
  "tres caras",
  "sirve para cualquier catálogo",
  ", a la vista.",
  "la demo, abierta",
  "la web, en producción",
  "no está configurado todavía",
  "no he podido confirmar la entrega",
  "no es culpa tuya",
  "30.000",
  "disponible",
  "autónomo",
  "descargar cv",
  "470 comprobaciones",
  "470 pruebas",
  "63 componentes",
  "76 páginas",
  "20 specs",
  "postgresql",
];

const MARKS = ['[CONFIRMAR', '[PENDIENTE', 'NECESITA ACLARACIÓN'];

/* Texto que ve el lector o leen los buscadores: HTML sin etiquetas, <title>,
   content de las metas y datos estructurados (los JSON-LD ya van como texto
   dentro de su <script>, que aqui se conserva). */
function pageText(html) {
  const metas = [...html.matchAll(/<meta\s[^>]*content\s*=\s*"([^"]*)"/gi)].map((m) => m[1]);
  const body = html
    .replace(/<script(?![^>]*application\/ld\+json)[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return [body, ...metas].join('\n');
}

/* Frases prohibidas halladas en un texto, sin distinguir mayusculas. */
export function forbiddenIn(text) {
  const low = text.toLowerCase();
  return FORBIDDEN.filter((p) => low.includes(p.toLowerCase()));
}

test('autocomprobacion: la regla rechaza una frase prohibida y acepta un texto limpio', () => {
  assert.deepEqual(forbiddenIn('Lo hago De Principio A Fin, sin dramas.'), ['de principio a fin']);
  assert.deepEqual(forbiddenIn('Hago webs que se entienden a la primera.'), []);
});

test('(a) ninguna frase prohibida en las paginas revisadas ni en el JS propio (RF-29)', () => {
  const found = [];
  for (const f of REVISADAS) {
    for (const p of forbiddenIn(pageText(read(f)))) found.push(`${f}: «${p}»`);
  }
  if (REVISADAS.length > 0) {
    for (const f of listFiles(DIST).filter((x) => x.startsWith('_astro/') && x.endsWith('.js'))) {
      for (const p of forbiddenIn(readFileSync(join(DIST, f), 'utf8'))) found.push(`${f}: «${p}»`);
    }
  }
  assert.deepEqual(found, []);
});

test('(b) ninguna marca pendiente en dist/ fuera de topnote/ (RF-30)', () => {
  const found = [];
  const files = listFiles(DIST).filter((f) => !f.startsWith('topnote/') && /\.(html|js|css|xml|json|txt|svg)$/.test(f));
  for (const f of files) {
    const text = readFileSync(join(DIST, f), 'utf8');
    for (const m of MARKS) if (text.includes(m)) found.push(`${f}: ${m}`);
  }
  assert.deepEqual(found, []);
});

test('(b) autocomprobacion: la regla de marcas detecta una marca', () => {
  const hit = (t) => MARKS.filter((m) => t.includes(m));
  assert.deepEqual(hit('texto [PENDIENTE: dato]'), ['[PENDIENTE']);
  assert.deepEqual(hit('texto limpio'), []);
});

test('hay paginas que revisar (la lista REVISADAS son paginas existentes)', () => {
  const all = pagesOutsideTopnote();
  for (const f of REVISADAS) assert.ok(all.includes(f), `${f} no existe en dist/`);
});
