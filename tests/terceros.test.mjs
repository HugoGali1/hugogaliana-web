/**
 * Terceros, analitica y paleta (RF-1, RF-4, RF-69, RF-70).
 *
 * Protege que todas las paginas (salvo la demo de Top Note) carguen la
 * analitica de Vercel, que ninguna pida recursos a dominios externos y que el
 * HTML y el CSS solo usen los cuatro colores de la paleta.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DIST, listFiles, pagesOutsideTopnote, read, tags } from './lib/dist.mjs';

/* EXCEPCIONES DEL SITIO VIEJO. Las reglas de dominios externos y de paleta
   solo se aplican a las paginas ya migradas al nuevo diseno (rutas de archivo
   en dist/, p. ej. '404.html'). Crece en cada tarea de la spec 004 que migra
   una pagina y desaparece en la T11, cuando las reglas pasan a valer para
   todas las paginas salvo topnote/. */
const MIGRADAS = [];

const PALETTE = ['#e9e6df', '#cb6f4e', '#171a22', '#f6f4ef'];
const pending = 'pendiente: ninguna pagina migrada todavia (lista MIGRADAS)';
const skipIfNone = MIGRADAS.length === 0 ? pending : false;

const ANALYTICS = ['/_vercel/insights/script.js', '/_vercel/speed-insights/script.js'];

test('todas las paginas cargan los dos scripts de /_vercel/ (RF-69)', () => {
  const bad = [];
  for (const page of pagesOutsideTopnote()) {
    const srcs = tags(read(page), 'script').map((s) => s.src);
    for (const a of ANALYTICS) if (!srcs.includes(a)) bad.push(`${page} sin ${a}`);
  }
  assert.deepEqual(bad, [], `paginas sin analitica: ${bad}`);
});

test('las paginas migradas no referencian dominios externos (RF-4, RF-70)', { skip: skipIfNone }, () => {
  const external = [];
  for (const page of MIGRADAS) {
    const html = read(page);
    for (const [name, attr] of [['script', 'src'], ['link', 'href'], ['img', 'src']]) {
      for (const t of tags(html, name)) {
        if (/^(https?:)?\/\//i.test(t[attr] ?? '')) external.push(`${page}: <${name} ${attr}="${t[attr]}">`);
      }
    }
  }
  assert.deepEqual(external, [], `referencias externas: ${external}`);
});

test('las paginas migradas solo usan colores de la paleta (RF-1)', { skip: skipIfNone }, () => {
  const sources = new Map();
  for (const page of MIGRADAS) {
    sources.set(page, read(page));
    /* hojas de estilo enlazadas de la propia pagina */
    for (const l of tags(read(page), 'link')) {
      if (l.rel === 'stylesheet' && l.href?.startsWith('/')) {
        const f = l.href.slice(1);
        if (listFiles(DIST).includes(f)) sources.set(f, read(f));
      }
    }
  }
  const bad = [];
  for (const [file, text] of sources) {
    for (const m of text.matchAll(/#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3,4}\b/gi)) {
      /* se ignoran los fragmentos de enlace (href="#proyectos") */
      if (/^#[0-9a-f]{3,8}$/i.test(m[0]) && !PALETTE.includes(m[0].toLowerCase())) bad.push(`${file}: ${m[0]}`);
    }
    for (const m of text.matchAll(/\b(?:rgba?|hsla?)\([^)]*\)/gi)) bad.push(`${file}: ${m[0]}`);
  }
  assert.deepEqual(bad, [], `colores fuera de la paleta: ${bad}`);
});
