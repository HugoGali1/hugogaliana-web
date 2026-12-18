/**
 * Voz del sitio (spec 005, RF-29 a RF-32).
 *
 * (a) Ninguna frase prohibida de la seccion 4 de textos.md en el texto de las
 * paginas fuera de /topnote (texto visible, <title>, metas y datos
 * estructurados) ni en el JS propio (modulos de dist/_astro/ y scripts en
 * linea de la portada). (c) la portada no nombra la IA salvo en Top Note y en
 * el unico paso marcado de «Como trabajo»; (d) se aplica a las paginas de
 * proyecto revisadas. Mientras dura la spec, (a), (c) y (d) se aplican solo a
 * las paginas de REVISADAS (desaparece en la T11); (b), las marcas
 * pendientes, se aplica siempre.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listFiles, pagesOutsideTopnote, read, DIST } from './lib/dist.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* Paginas (archivo en dist/) ya revisadas con las reglas de voz. */
const REVISADAS = ['index.html', 'proyectos/brasa-y-ascuas.html', 'proyectos/aperture.html', 'proyectos/piezaxpieza.html', 'proyectos/top-note.html'];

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

/* JS propio de una pagina: scripts en linea (sin ld+json ni /_vercel/) y todos
   los modulos de _astro/. */
export function inlineScripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/ld\+json"/.test(m[1])) continue;
    if (/\ssrc="/.test(m[1])) continue; /* los enlazados se leen de _astro/ */
    out.push(m[2]);
  }
  return out;
}

test('(a) autocomprobacion: el JS en linea se revisa y se excluyen ld+json y scripts enlazados', () => {
  const page = '<script>let a="le doy salida"</script><script type="application/ld+json">{"x":"le doy salida 2"}</script><script src="/_vercel/insights/script.js"></script>';
  assert.deepEqual(inlineScripts(page), ['let a="le doy salida"']);
  assert.deepEqual(forbiddenIn(inlineScripts(page).join('\n')), ['le doy salida']);
  assert.deepEqual(forbiddenIn(inlineScripts('<script>let a="ok"</script>').join('\n')), []);
});

test('(a) ninguna frase prohibida en las paginas revisadas ni en el JS propio (RF-29)', () => {
  const found = [];
  for (const f of REVISADAS) {
    for (const p of forbiddenIn(pageText(read(f)))) found.push(`${f}: «${p}»`);
  }
  for (const f of listFiles(DIST).filter((x) => x.startsWith('_astro/') && x.endsWith('.js'))) {
    for (const p of forbiddenIn(readFileSync(join(DIST, f), 'utf8'))) found.push(`${f}: «${p}»`);
  }
  for (const p of forbiddenIn(inlineScripts(read('index.html')).join('\n'))) found.push(`index.html (script en linea): «${p}»`);
  assert.deepEqual(found, []);
});

/* Regla (d), RF-32: las paginas de Brasa, Aperture y PiezaxPieza no nombran la
   IA en su texto visible; en Aperture se admite solo «datos e IA». */
const AI_WORDS = /\bIA\b|inteligencia artificial|\bGemini\b|\bagentes?\b/gi;
const AI_PAGES = ['proyectos/brasa-y-ascuas.html', 'proyectos/aperture.html', 'proyectos/piezaxpieza.html'];

/* RF-32: en la banda «Siguiente proyecto» se admite la etiqueta de Top Note
   (§2.3 la deja sin cambios), solo si la banda enlaza a Top Note y el texto es
   exactamente su `tag`. El resto de la banda se sigue revisando. */
const TOP_NOTE_TAG = readFileSync(new URL('../src/content/proyectos/top-note.yaml', import.meta.url), 'utf8')
  .match(/^tag:\s*"([^"]*)"/m)[1];

export function withoutTopNoteTag(html, tag = TOP_NOTE_TAG) {
  return html.replace(/<section[^>]*aria-labelledby="next-h"[\s\S]*?<\/section>/i, (band) => {
    if (!band.includes('href="/proyectos/top-note')) return band;
    return band.replace(`<p class="tag">${tag}</p>`, ' ');
  });
}

function visibleText(html) {
  return withoutTopNoteTag(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

export function aiMentions(text, allowDatosEIA = false) {
  const clean = allowDatosEIA ? text.replace(/datos e IA/g, ' ') : text;
  return [...clean.matchAll(AI_WORDS)].map((m) => m[0]);
}

test('(d) autocomprobacion: la regla detecta la IA y admite «datos e IA» solo donde se dice', () => {
  assert.deepEqual(aiMentions('Usa IA y agentes.'), ['IA', 'agentes']);
  assert.deepEqual(aiMentions('Usa inteligencia artificial con Gemini.'), ['inteligencia artificial', 'Gemini']);
  assert.deepEqual(aiMentions('Servicios de datos e IA.', true), []);
  assert.deepEqual(aiMentions('Servicios de datos e IA.'), ['IA']);
  assert.deepEqual(aiMentions('Pedidos y cocina, sin más.'), []);
});

test('(d) autocomprobacion: la etiqueta de Top Note se admite solo en la banda siguiente', () => {
  const band = (inner, href = '/proyectos/top-note') =>
    `<main>${inner}</main><section aria-labelledby="next-h"><p class="tag">Con inteligencia artificial</p><h2 id="next-h"><a href="${href}">Top Note</a></h2></section>`;
  const mentions = (h) => aiMentions(visibleText(h));
  assert.deepEqual(mentions(band('<p>Hola</p>')), []);
  assert.deepEqual(mentions('<p>Con inteligencia artificial</p>' + band('')), ['inteligencia artificial']);
  assert.deepEqual(mentions(band('') .replace('Top Note</a>', 'Top Note con IA</a>')), ['IA']);
  assert.deepEqual(mentions(band('', '/proyectos/otro')), ['inteligencia artificial']);
});

test('(d) las paginas de proyecto revisadas no nombran la IA (RF-32)', () => {
  const found = [];
  for (const f of REVISADAS.filter((x) => AI_PAGES.includes(x))) {
    for (const m of aiMentions(visibleText(read(f)), f.endsWith('aperture.html'))) found.push(`${f}: «${m}»`);
  }
  assert.deepEqual(found, []);
});

/* Regla (c), RF-31: en la portada, quitado el panel
   de Top Note y el paso marcado con data-ia, ninguna mencion a la IA; y
   exactamente un paso marcado. */
export function sinPanelTopNote(html) {
  return html.replace(/<article[^>]*aria-labelledby="pj-top-note"[\s\S]*?<\/article>/i, ' ');
}

const PASO_IA = /<li\b[^>]*\sdata-ia\b[^>]*>[\s\S]*?<\/li>/gi;
export const pasosIA = (html) => html.match(PASO_IA) ?? [];
export const sinPasoIA = (html) => html.replace(PASO_IA, ' ');

test('(c) autocomprobacion: se excluyen el panel de Top Note y el paso marcado', () => {
  const page = '<p>Usa IA</p><article aria-labelledby="pj-top-note">con Gemini</article><ol><li data-ia>agentes</li><li>Limpio</li></ol>';
  const limpia = (h) => aiMentions(visibleText(sinPasoIA(sinPanelTopNote(h)))).join();
  assert.equal(limpia(page), 'IA');
  assert.equal(limpia(page.replace('Usa IA', 'Hola')), '');
  assert.deepEqual(aiMentions(visibleText(sinPasoIA(page))), ['IA', 'Gemini']);
  assert.deepEqual(aiMentions(visibleText(sinPanelTopNote(page))), ['IA', 'agentes']);
  assert.equal(pasosIA(page).length, 1);
  assert.equal(pasosIA('<li>uno</li><li>dos</li>').length, 0);
  assert.equal(pasosIA('<li data-ia>a</li><li data-ia="">b</li>').length, 2);
});

test('(c) la portada marca exactamente un paso de IA (RF-31)', () => {
  assert.equal(pasosIA(read('index.html')).length, 1);
});

test('(c) la portada no nombra la IA fuera de Top Note y del paso marcado (RF-31)', () => {
  const html = sinPasoIA(sinPanelTopNote(read('index.html')));
  assert.ok(html.includes('id="contacto"') && !html.includes('aria-labelledby="pj-top-note"') && !html.includes('data-ia'));
  assert.deepEqual(aiMentions(visibleText(html)), []);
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
