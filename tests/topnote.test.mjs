/**
 * Top Note servido desde su propio proyecto (spec 007, RF-65).
 *
 * La aplicacion y sus pruebas viven en el repo topnote. Aqui solo se protege que
 * la web la siga sirviendo en /topnote: el rewrite, que la copia que aun queda
 * en el repo no se publique (taparia el rewrite) y que los enlaces sigan.
 *
 * Para saber que se publicaria, se copian a una carpeta temporal los archivos
 * que .vercelignore deja subir y se construye alli.
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { ROOT, listFiles } from './lib/dist.mjs';

const config = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));

/* .vercelignore usa la sintaxis de .gitignore: la coincidencia la resuelve Git. */
const git = (...args) => execFileSync('git', ['ls-files', '-z', ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 2 ** 27 })
  .split('\0').filter(Boolean);
const ignored = new Set(git('-c', '-o', '-i', '--exclude-from=.vercelignore'));
const uploaded = git('-c', '-o', '--exclude-standard')
  .filter((f) => !ignored.has(f) && existsSync(join(ROOT, f)));

const tmp = mkdtempSync(join(tmpdir(), 'web-publicada-'));
after(() => rmSync(tmp, { recursive: true, force: true }));
for (const f of uploaded) {
  mkdirSync(dirname(join(tmp, f)), { recursive: true });
  copyFileSync(join(ROOT, f), join(tmp, f));
}
symlinkSync(join(ROOT, 'node_modules'), join(tmp, 'node_modules'), 'dir');
execFileSync(process.execPath, [join(ROOT, 'node_modules', 'astro', 'bin', 'astro.mjs'), 'build'],
  { cwd: tmp, stdio: 'pipe' });
const published = listFiles(join(tmp, 'dist'));
const page = (f) => readFileSync(join(tmp, 'dist', f), 'utf8');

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

test('lo publicado no lleva la copia ni la funcion de Top Note', () => {
  assert.ok(published.includes('index.html'), 'la construccion simulada no ha generado la web');
  assert.deepEqual(published.filter((f) => f === 'topnote' || f === 'topnote.html' || f.startsWith('topnote/')), []);
  assert.deepEqual(uploaded.filter((f) => /^(public\/topnote|topnote\/src|api)\//.test(f)), []);
});

test('siguen los enlaces a /topnote, su entrada en el mapa y la imagen para compartir', () => {
  for (const f of ['index.html', '404.html', 'proyectos/top-note.html']) {
    assert.match(page(f), /href="\/topnote"/, `${f} ya no enlaza a /topnote`);
  }
  assert.match(page('sitemap.xml'), /<loc>https:\/\/hugogaliana\.com\/topnote<\/loc>/);
  assert.ok(published.includes('assets/shot-topnote.jpg'), 'falta la imagen de /topnote');
});
