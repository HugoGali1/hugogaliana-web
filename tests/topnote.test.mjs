/**
 * Top Note servido desde su propio proyecto (spec 007, RF-64, RF-65 y RF-70).
 *
 * La aplicacion y sus pruebas viven en el repo topnote. Aqui solo se protege que
 * la web la siga sirviendo en /topnote: el rewrite, que la copia retirada no
 * reaparezca ni se publique nada que lo tape, que sigan los enlaces y que
 * ninguna guia mande trabajar en las rutas retiradas.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, ROOT, listFiles, read } from './lib/dist.mjs';

const config = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));

/* Archivos del repo que existen en disco: versionados y, si se pide, tambien los
   nuevos sin anadir. */
const git = (...args) => execFileSync('git', ['ls-files', '-z', ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 2 ** 27 })
  .split('\0').filter((f) => f && existsSync(join(ROOT, f)));
const published = listFiles(DIST);

/* Destino del rewrite que se aplicaria a una ruta, o undefined. */
function rewritten(path) {
  for (const { source, destination } of config.rewrites ?? []) {
    const match = path.match(new RegExp(`^${source}$`));
    if (match) return destination.replace('$1', match[1]);
  }
  return undefined;
}

test('el rewrite lleva /topnote, sus recursos y la funcion al proyecto de Top Note', () => {
  const origin = new URL(config.rewrites?.[0]?.destination ?? 'http://sin-rewrite').origin;
  assert.match(origin, /^https:\/\/[a-z0-9-]+\.vercel\.app$/i);
  for (const path of ['/topnote', '/topnote/app.js', '/topnote/assets/logo.png',
    '/topnote/data/catalog.json', '/topnote/no-existe', '/api/recommendations/rank']) {
    assert.equal(rewritten(path)?.toLowerCase(), `${origin}${path}`.toLowerCase(), path);
  }
});

test('el rewrite no se lleva nada mas de la web', () => {
  for (const path of ['/', '/privacidad', '/proyectos/top-note', '/topnote-otra', '/api/otra',
    '/_vercel/insights/script.js', '/_vercel/speed-insights/script.js', '/assets/shot-topnote.jpg']) {
    assert.equal(rewritten(path), undefined, path);
  }
});

/* El destino definitivo solo se sabe al crear el proyecto. Un dominio de rama o
   de despliegue no vale: Vercel le anade noindex, que llegaria a la web. */
test('el destino del rewrite es la direccion definitiva del proyecto', () => {
  for (const { destination } of config.rewrites) {
    assert.doesNotMatch(destination, /pendiente/i, 'falta poner la direccion del proyecto de Top Note');
    assert.doesNotMatch(destination, /-git-/, 'es el dominio de una rama');
  }
});

test('la web no guarda en su CDN lo que llega por el rewrite', () => {
  const rule = config.headers.find((h) => h.source === config.rewrites[0].source);
  assert.deepEqual(rule?.headers, [{ key: 'x-vercel-enable-rewrite-caching', value: '0' }]);
});

test('la web no pide que /topnote quede sin indexar', () => {
  assert.doesNotMatch(readFileSync(join(ROOT, 'vercel.json'), 'utf8'), /x-robots-tag|noindex/i);
});

test('el repo no vuelve a tener la copia ni la funcion de Top Note (RF-64, RF-65)', () => {
  assert.deepEqual(git('-c', '-o', '--exclude-standard').filter((f) => /^(topnote|public\/topnote|api)\//.test(f)), []);
});

/* Un archivo publicado tiene prioridad sobre el rewrite. */
test('lo publicado no lleva nada que tape el rewrite', () => {
  assert.ok(published.includes('index.html'), 'la construccion no ha generado la web');
  assert.deepEqual(published.filter((f) => f === 'topnote.html' || /^(topnote|api)(\/|$)/.test(f)), []);
});

test('siguen los enlaces a /topnote, su entrada en el mapa y la imagen para compartir', () => {
  for (const f of ['index.html', '404.html', 'proyectos/top-note.html']) {
    assert.match(read(f), /href="\/topnote"/, `${f} ya no enlaza a /topnote`);
  }
  assert.match(read('sitemap.xml'), /<loc>https:\/\/hugogaliana\.com\/topnote<\/loc>/);
  assert.ok(published.includes('assets/shot-topnote.jpg'), 'falta la imagen de /topnote');
});

test('ningun archivo versionado manda a las rutas retiradas (RF-70)', () => {
  const retired = ['topnote/src', 'public/topnote', 'build:topnote', 'api/recommendations/rank.js'];
  /* Se excluyen specs/ y CONTEXTO.md (historia), esta prueba y check-topnote.mjs,
     que nombra dos de esas rutas como direcciones que deben responder 404. */
  const exempt = /^specs\/|^(CONTEXTO\.md|tests\/topnote\.test\.mjs|scripts\/check-topnote\.mjs)$/;
  const found = git('-c').filter((f) => !exempt.test(f)).flatMap((f) => {
    const text = readFileSync(join(ROOT, f), 'utf8');
    return retired.filter((r) => text.includes(r)).map((r) => `${f}: ${r}`);
  });
  assert.deepEqual(found, []);
});
