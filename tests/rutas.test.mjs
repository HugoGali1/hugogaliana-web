/**
 * Rutas y contenido publicado (RF-57 a RF-61, RF-72, RF-73).
 *
 * Protege que dist/ contenga las paginas que el sitio promete, que la demo de
 * Top Note salga identica byte a byte, que no se cuele nada que no debe
 * publicarse (docs, specs, pruebas, fuentes) y que las redirecciones de
 * vercel.json no se pierdan.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, ROOT, INDEXABLE, NOT_FOUND, listFiles } from './lib/dist.mjs';

/* Activa la comprobacion de RF-73 (sin hero-scrub.mp4 ni hero-*.jpg en dist/).
   Pasa a true en la T11, que borra esos recursos; hasta entonces el sitio
   viejo aun los usa. Desaparece junto con la lista de excepciones. */
const CHECK_HERO_ASSETS = false;

test('existen los HTML de cada ruta y la 404 (RF-57)', () => {
  const missing = [...INDEXABLE, NOT_FOUND].filter((p) => !existsSync(join(DIST, p.file)));
  assert.deepEqual(missing.map((p) => p.file), [], 'faltan paginas en dist/');
});

test('dist/topnote es identico byte a byte a public/topnote (RF-61)', () => {
  const src = join(ROOT, 'public', 'topnote');
  const out = join(DIST, 'topnote');
  const a = listFiles(src);
  const b = listFiles(out);
  assert.ok(a.length > 0, 'public/topnote esta vacio');
  assert.deepEqual(b, a, 'dist/topnote y public/topnote no tienen los mismos archivos');
  const different = a.filter((f) => !readFileSync(join(src, f)).equals(readFileSync(join(out, f))));
  assert.deepEqual(different, [], `contenido distinto en topnote/: ${different}`);
});

test('dist/ no publica nada de lo que RF-72 excluye', () => {
  const forbidden = [
    /^docs\//, /^specs\//, /^tests\//, /^scripts\//, /^src\//, /^\.claude\//,
    /^\.agents\//, /^\.codex\//, /^graphify-out\//, /^topnote\/src\//,
    /(^|\/)app\.jsx$/, /(^|\/)(CONTEXTO|AGENTS|CLAUDE|DESIGN)\.md$/,
    /(^|\/)package(-lock)?\.json$/, /(^|\/)astro\.config\./, /(^|\/)orca\.yaml$/,
    /(^|\/)textos\.md$/, /\.md$/,
  ];
  const leaked = listFiles(DIST).filter((f) => forbidden.some((re) => re.test(f)));
  assert.deepEqual(leaked, [], `archivos que no deben publicarse en dist/: ${leaked}`);
});

test('dist/ no sirve el video ni las imagenes del hero (RF-73)',
  { skip: CHECK_HERO_ASSETS ? false : 'pendiente: el sitio viejo aun usa hero-*; se activa en la T11' },
  () => {
    const hero = listFiles(DIST).filter((f) => /(^|\/)hero-[^/]*\.(mp4|jpg)$/.test(f));
    assert.deepEqual(hero, [], `recursos hero-* en dist/: ${hero}`);
  });

test('.vercelignore excluye lo que no se publica (RF-72)', () => {
  const lines = readFileSync(join(ROOT, '.vercelignore'), 'utf8').split('\n').map((l) => l.trim());
  const missing = ['docs', 'specs', 'tests', 'CONTEXTO.md', 'AGENTS.md', 'CLAUDE.md', 'topnote/src']
    .filter((e) => !lines.includes(e));
  assert.deepEqual(missing, [], `faltan en .vercelignore: ${missing}`);
});

test('vercel.json conserva las redirecciones de RF-58 y RF-59', () => {
  const { redirects } = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
  const find = (source) => redirects.find((r) => r.source === source);
  assert.equal(find('/proyectos')?.destination, '/#proyectos', '/proyectos ya no redirige a /#proyectos');
  assert.equal(find('/buffet')?.destination, 'https://buffet.hugogaliana.com',
    '/buffet ya no redirige a buffet.hugogaliana.com');
  assert.equal(find('/buffet/:path*')?.destination, 'https://buffet.hugogaliana.com/:path*',
    '/buffet/<ruta> ya no conserva la ruta');
});
