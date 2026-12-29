/**
 * Rutas y contenido publicado (RF-57 a RF-61, RF-72, RF-73).
 *
 * Protege que dist/ contenga las paginas que el sitio promete (las de Top Note
 * estan en topnote.test.mjs), que no se cuele nada que no debe
 * publicarse (docs, specs, pruebas, fuentes) y que las redirecciones de
 * vercel.json no se pierdan.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, ROOT, OWN_PAGES, NOT_FOUND, listFiles, pagesOutsideTopnote } from './lib/dist.mjs';

test('existen los HTML de cada ruta y la 404 (RF-57)', () => {
  const missing = [...OWN_PAGES, NOT_FOUND].filter((p) => !existsSync(join(DIST, p.file)));
  assert.deepEqual(missing.map((p) => p.file), [], 'faltan paginas en dist/');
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

test('dist/ no sirve el video ni las imagenes del hero ni caso.css (RF-73)', () => {
  const old = listFiles(DIST).filter((f) => /(^|\/)hero-[^/]*\.(mp4|jpg)$/.test(f) || /(^|\/)caso\.css$/.test(f));
  assert.deepEqual(old, [], `recursos retirados en dist/: ${old}`);
});

test('.vercelignore excluye lo que no se publica (RF-72)', () => {
  const lines = readFileSync(join(ROOT, '.vercelignore'), 'utf8').split('\n').map((l) => l.trim());
  const missing = ['docs', 'specs', 'tests', 'CONTEXTO.md', 'AGENTS.md', 'CLAUDE.md', 'DESIGN.md', '/scripts']
    .filter((e) => !lines.includes(e));
  assert.deepEqual(missing, [], `faltan en .vercelignore: ${missing}`);
});

/* .vercelignore usa la sintaxis de .gitignore: la coincidencia la resuelve Git. */
test('.vercelignore no excluye nada que la construccion necesita', () => {
  const needed = /^(src|public)\/|^(package(-lock)?\.json|astro\.config\.mjs|vercel\.json|tsconfig\.json)$/;
  const excluded = execFileSync('git', ['ls-files', '-z', '-c', '-i', '--exclude-from=.vercelignore'], { cwd: ROOT, encoding: 'utf8' })
    .split('\0').filter((f) => needed.test(f));
  assert.deepEqual(excluded, [], `.vercelignore excluye archivos necesarios: ${excluded}`);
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

test('vercel.json: /_astro/* inmutable y el patron de recursos no lo toca ni sirve mp4', () => {
  const { headers } = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
  const cache = (h) => h.headers.find((x) => x.key === 'Cache-Control')?.value;
  const astro = headers.find((h) => h.source === '/_astro/(.*)');
  assert.equal(cache(astro), 'public, max-age=31536000, immutable', '/_astro/* no es inmutable');
  const assets = headers.find((h) => /\\\.\(js\|css/.test(h.source));
  assert.ok(assets, 'falta el patron de recursos estaticos');
  const re = new RegExp(`^${assets.source}$`);
  assert.ok(!/mp4/.test(assets.source), 'el patron de recursos aun incluye mp4');
  assert.ok(!re.test('/_astro/index.abc123.css'), 'el patron de recursos tambien coincide con /_astro/');
  assert.ok(re.test('/assets/og.jpg') && re.test('/fonts/hanken-grotesk.woff2'), 'el patron ya no cubre assets ni fuentes');
});

test('ningun archivo de dist/ queda sin referencia desde una pagina', () => {
  /* Corpus: paginas (HTML con srcset, estilos y metas), CSS, JS de _astro y mapa del sitio. */
  const files = listFiles(DIST);
  const corpus = [...pagesOutsideTopnote(), 'sitemap.xml', ...files.filter((f) => /^_astro\/.*\.(css|js)$/.test(f))]
    .map((f) => readFileSync(join(DIST, f), 'utf8')).join('\n');
  const EXEMPT = [/^topnote\//, /^favicon/, /^assets\/favicon/, /^assets\/apple-touch-icon/, /^robots\.txt$/,
    /^sitemap/, /^fonts\/OFL-.*\.txt$/, /^assets\/og\.jpg$/];
  const orphans = files.filter((f) => !EXEMPT.some((re) => re.test(f)) && !f.endsWith('.html'))
    .filter((f) => !corpus.includes(f.startsWith('_astro/') ? f.slice(7) : `/${f}`));
  assert.deepEqual(orphans, [], `archivos sin referencia: ${orphans}`);
});
