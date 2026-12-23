/**
 * Demo de Top Note, spec 006 (T1: rotulos con puntos guia; T2: carga inicial).
 *
 * Lo visual, lo tactil y la accesibilidad no se pueden probar sobre dist/:
 * los comprueba el Inspector en el navegador. Aqui solo lo medible:
 * textos retirados, limites de peso y los script externos de la demo.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { readFileSync, statSync } from 'node:fs';
import { DIST } from './lib/dist.mjs';

const read = (f) => readFileSync(`${DIST}/topnote/${f}`);
const html = read('index.html');
const js = read('app.js');

/* Limites de peso de la spec 006 (medidos el 22/12/2026 y con margen). */
const LIMITS = {
  appJs: { raw: 153346, gzip: 38007 },
  indexHtml: { raw: 8504 },
};

/* Script externos de /topnote hoy. */
const SCRIPTS = [
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/three@0.147.0/build/three.min.js',
  'https://cdn.jsdelivr.net/npm/framer-motion@11.11.17/dist/framer-motion.js',
  '/topnote/app.js?v=008',
  '/_vercel/insights/script.js',
  '/_vercel/speed-insights/script.js',
];

test('RF-9 y RF-60: sin la pastilla, la onda ni la frase retirada', () => {
  for (const [name, buf] of [['index.html', html], ['app.js', js]]) {
    const text = buf.toString('utf8');
    for (const banned of ['tn-pill', 'tn-ping', 'fragancias indexadas']) {
      assert.ok(!text.includes(banned), `${name} aun contiene «${banned}»`);
    }
  }
});

test('RF-60: el texto bajo el titular del catalogo sigue ahi', () => {
  assert.ok(js.toString('utf8').includes('Filtra por familia, género o estación; busca por nombre o casa.'));
});

/* Devuelve los excesos de peso; vacia si todo cabe. */
function overLimits(jsBuf, htmlBuf) {
  const out = [];
  if (jsBuf.length > LIMITS.appJs.raw) out.push(`app.js ${jsBuf.length} B > ${LIMITS.appJs.raw}`);
  const gz = gzipSync(jsBuf).length;
  if (gz > LIMITS.appJs.gzip) out.push(`app.js gzip ${gz} B > ${LIMITS.appJs.gzip}`);
  if (htmlBuf.length > LIMITS.indexHtml.raw) out.push(`index.html ${htmlBuf.length} B > ${LIMITS.indexHtml.raw}`);
  return out;
}

test('peso: app.js e index.html dentro de los limites de la spec', () => {
  assert.deepEqual(overLimits(js, html), []);
});

test('peso: la autocomprobacion detecta un excedente', () => {
  const big = Buffer.from(Array.from({ length: LIMITS.appJs.raw + 1 }, (_, i) => i % 251));
  assert.equal(overLimits(js, Buffer.alloc(LIMITS.indexHtml.raw + 1)).length, 1);
  assert.ok(overLimits(big, html).length >= 1);
});

test('recursos: los script de /topnote son los de hoy', () => {
  const srcs = [...html.toString('utf8').matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)]
    .map((m) => m[1]);
  assert.deepEqual(srcs, SCRIPTS);
});

test('RF-13: el tamano del catalogo fijado en el codigo es el del archivo', () => {
  const m = js.toString('utf8').match(/CATALOG_BYTES\s*=\s*(\d+)/);
  assert.ok(m, 'app.js no fija CATALOG_BYTES');
  assert.equal(Number(m[1]), statSync(`${DIST}/topnote/data/catalog.json`).size);
});

test('RF-11 a RF-22: sin la animacion antigua de la carga ni el texto viejo', () => {
  for (const [name, buf] of [['index.html', html], ['app.js', js]]) {
    const text = buf.toString('utf8');
    for (const banned of ['__bootping', '__bootbreathe', 'cargando catálogo']) {
      assert.ok(!text.includes(banned), `${name} aun contiene «${banned}»`);
    }
  }
});

test('RF-22: la carga es una barra de progreso con nombre, en HTML y en app.js', () => {
  assert.ok(html.toString('utf8').includes('role="progressbar" aria-label="Cargando el catálogo"'));
  assert.ok(js.toString('utf8').includes('Cargando el catálogo'));
});

test('RF-28 y RF-29: carga de la busqueda con las cuatro frases y sin la animacion antigua', () => {
  const text = js.toString('utf8');
  for (const phrase of [
    'Destilando matices…',
    'Cruzando notas olfativas…',
    'Consultando al perfumista…',
    'Refinando coincidencias…',
    'Buscando fragancias',
  ]) {
    assert.ok(text.includes(phrase), `app.js no contiene «${phrase}»`);
  }
  for (const banned of ['sprayPath', 'animateMotion', 'tn-spray-textfade']) {
    assert.ok(!text.includes(banned), `app.js aun contiene «${banned}»`);
  }
  for (const oldId of ['capSteel', 'bodyGlass', 'liquidGrad', 'bodyClip', 'bottleShadow']) {
    assert.ok(!text.includes(oldId), `app.js aun usa el id global «${oldId}»`);
  }
});
