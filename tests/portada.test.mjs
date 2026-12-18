/**
 * Portada (spec 005, RF-4 a RF-10 y RF-15), sobre dist/.
 *
 * Bloques en su orden, sin cinta ni cierre, barra con sus cinco enlaces en
 * todas las paginas, H1 leido como una frase, los dos botones del hero y las
 * cuatro bandas de habilidades. El frasco del hero (RF-43 a RF-45, RF-49,
 * RF-52 y el presupuesto de JS) se comprueba al final. Sin dependencias: HTML
 * analizado con expresiones regulares.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { pagesOutsideTopnote, read } from './lib/dist.mjs';

const home = read('index.html');

/* Texto de un fragmento: sin etiquetas y con los espacios normalizados. */
const textOf = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/* Primer elemento <tag ...>...</tag> cuyo atributo id es `id`. */
function byId(html, id) {
  const m = html.match(new RegExp(`<(\\w+)[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</\\1>`));
  return m?.[2];
}

test('RF-4: los bloques de la portada, en su orden', () => {
  const ids = ['proyectos', 'habilidades', 'sobre-mi', 'como-trabajo', 'encargos', 'contacto'];
  const pos = ids.map((id) => home.indexOf(`id="${id}"`));
  for (const [i, p] of pos.entries()) assert.ok(p > 0, `falta #${ids[i]}`);
  assert.deepEqual([...pos].sort((a, b) => a - b), pos, 'orden de los bloques');
  assert.ok(home.indexOf('class="hero"') < pos[0], 'el hero va primero');
});

test('RF-5: sin cinta de tecnologias, capas ni cierre', () => {
  assert.doesNotMatch(home, /class="band"/);
  assert.doesNotMatch(home, /class="track"/);
  assert.doesNotMatch(home, /Las tres capas/);
  assert.doesNotMatch(home, /class="closing/);
  assert.doesNotMatch(home, /todo conectado/i);
});

test('RF-6: la barra de cada pagina trae los cinco enlaces, en orden', () => {
  const want = [
    ['/#proyectos', 'Proyectos'],
    ['/#habilidades', 'Habilidades'],
    ['/#sobre-mi', 'Quién soy'],
    ['/#encargos', 'Encargos'],
    ['/#contacto', 'Contacto'],
  ];
  for (const f of pagesOutsideTopnote()) {
    const nav = read(f).match(/<nav[^>]*class="bar[^"]*"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, `${f}: sin barra`);
    const links = [...nav.matchAll(/<li><a href="([^"]*)"[^>]*>([^<]*)<\/a><\/li>/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(links, want, f);
  }
});

test('RF-8: el H1 se lee como una frase', () => {
  const h1 = home.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal(textOf(h1), 'Soy Hugo Galiana, desarrollador full-stack.');
  assert.equal((h1.match(/class="ln"/g) ?? []).length, 3, 'tres lineas');
});

test('RF-10: el hero lleva «Ver proyectos» (principal) y «Escríbeme» (de linea)', () => {
  const hero = home.match(/<header class="hero"[\s\S]*?<\/header>/)[0];
  const btns = [...hero.matchAll(/<a class="(btn[^"]*)" href="([^"]*)">([^<]*)<\/a>/g)].map((m) => m.slice(1));
  assert.deepEqual(btns, [
    ['btn', '#proyectos', 'Ver proyectos'],
    ['btn line', '#contacto', 'Escríbeme'],
  ]);
});

test('RF-15: #habilidades tiene titular, entradilla y cuatro bandas numeradas', () => {
  const sec = home.match(/<section id="habilidades"[\s\S]*?<\/section>/)[0];
  assert.equal(textOf(byId(sec, 'h-habilidades')), 'Con lo que trabajo.');
  const bands = [...sec.matchAll(/<div class="layer [^"]*">([\s\S]*?)<\/ul>\s*<\/div>/g)].map((m) => m[1]);
  assert.equal(bands.length, 4);
  const nums = bands.map((b) => textOf(b.match(/<p class="n">([^<]*)<\/p>/)[1]));
  const areas = bands.map((b) => textOf(b.match(/<h3[^>]*>([^<]*)<\/h3>/)[1]));
  assert.deepEqual(nums, ['01', '02', '03', '04']);
  assert.deepEqual(areas, ['Interfaz', 'Servidor', 'Datos', 'Pruebas']);
  for (const b of bands) assert.ok((b.match(/<li>/g) ?? []).length >= 3, 'lineas «herramienta — dónde»');
  assert.doesNotMatch(sec, /<img|<svg|<progress|%/);
});

test('RF-18: «Quién soy» trae el titular y tres párrafos, el primero destacado', () => {
  const sec = home.match(/<section id="sobre-mi"[\s\S]*?<\/section>/)[0];
  assert.equal(textOf(byId(sec, 'h-about')), 'Hugo Galiana Real.');
  assert.equal((sec.match(/<p\b/g) ?? []).length, 3);
  assert.equal((sec.match(/<p class="lead\b/g) ?? []).length, 1);
  assert.match(sec, /class="about-rest[^"]*"[\s\S]*<p>[\s\S]*<\/p>\s*<p>/);
});

test('RF-19 y RF-20: «Cómo trabajo» tiene cuatro pasos en el carril, con su nombre accesible', () => {
  const sec = home.match(/<section id="como-trabajo"[\s\S]*?<\/section>/)[0];
  assert.equal(textOf(byId(sec, 'h-metodo')), 'Cómo trabajo.');
  const rail = sec.match(/<ol class="rail"([^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(rail, 'falta el carril');
  assert.match(rail[1], /aria-label="Los cuatro pasos de cómo trabajo\. Desplázate con las flechas del teclado\."/);
  assert.match(rail[1], /tabindex="0"/);
  const steps = [...rail[2].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  assert.equal(steps.length, 4);
  for (const s of steps) {
    assert.ok(textOf(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)[1]).length > 0, 'titulo');
    assert.ok(textOf(s.match(/<h3[^>]*>[\s\S]*?<\/h3>\s*<p>([\s\S]*?)<\/p>/)[1]).length > 0, 'texto');
  }
  assert.match(sec, /Ver el código de esta web ↗/);
  assert.match(sec, /Leer los planes \(specs\) ↗/);
});

test('RF-21: #encargos tiene titular, tres pasos y el boton a #contacto', () => {
  const sec = home.match(/<section id="encargos"[\s\S]*?<\/section>/)[0];
  assert.equal(textOf(byId(sec, 'h-encargos')), 'Si tienes un proyecto.');
  const ol = sec.match(/<ol class="jobs-steps"[^>]*>([\s\S]*?)<\/ol>/)[1];
  assert.equal((ol.match(/<li>/g) ?? []).length, 3);
  assert.match(sec, /<a class="btn" href="#contacto">Cuéntame tu proyecto<\/a>/);
  assert.doesNotMatch(textOf(sec), /€|euros|autónomo|plazo|precio/i);
});

test('RF-6: todos los enlaces /#… de la barra tienen destino en la portada', () => {
  const nav = home.match(/<nav[^>]*class="bar[^"]*"[\s\S]*?<\/nav>/)[0];
  for (const m of nav.matchAll(/href="\/#([^"]+)"/g)) {
    assert.ok(home.includes(`id="${m[1]}"`), `sin destino #${m[1]}`);
  }
});

/* ---------- Frasco de Top Note (T7b, RF-43 a RF-45, RF-49, RF-52) ---------- */
const hero = home.match(/<header class="hero"[\s\S]*?<\/header>/)[0];
const frascoLink = hero.match(/<a class="frasco"[^>]*>[\s\S]*?<\/a>/)?.[0];

test('RF-43: el H1 esta en el HTML como texto y el lienzo va despues, sin texto', () => {
  const h1 = hero.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal(textOf(h1), 'Soy Hugo Galiana, desarrollador full-stack.');
  assert.ok(hero.indexOf('<h1') < hero.indexOf('<canvas'), 'el lienzo no precede al H1');
});

test('RF-44: un unico lienzo, oculto a la accesibilidad', () => {
  const canvases = hero.match(/<canvas[^>]*>[\s\S]*?<\/canvas>/g) ?? [];
  assert.equal(canvases.length, 1);
  assert.match(canvases[0], /aria-hidden="true"/);
  assert.equal(textOf(canvases[0]), '');
  assert.doesNotMatch(canvases[0], /tabindex|href/);
});

test('RF-45: un unico enlace a /topnote tras los botones, con su nombre y misma pestana', () => {
  const links = [...hero.matchAll(/<a\s[^>]*href="\/topnote"[^>]*>/g)];
  assert.equal(links.length, 1);
  assert.match(links[0][0], /aria-label="Probar Top Note, el buscador de perfumes"/);
  assert.doesNotMatch(links[0][0], /target=|tabindex/);
  const order = [...hero.matchAll(/<a\s[^>]*href="([^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(order, ['#proyectos', '#contacto', '/topnote'], 'orden de tabulacion');
  assert.match(frascoLink, /<span class="tag">Top Note <b aria-hidden="true">/);
});

test('RF-52: el SVG de reserva es decorativo, esta dentro del enlace y pesa 2 KB o menos', () => {
  const svg = frascoLink.match(/<svg[\s\S]*?<\/svg>/)?.[0];
  assert.ok(svg, 'sin SVG de reserva');
  assert.match(svg, /aria-hidden="true"/);
  assert.match(svg, /focusable="false"/);
  assert.doesNotMatch(svg, /<title|<desc|aria-label/);
  const bytes = Buffer.byteLength(svg);
  assert.ok(bytes <= 2048, `SVG de ${bytes} B (maximo 2048)`);
});

/* Presupuesto de JS propio (spec 005, «Rendimiento del hero»): gzip por script
   (zlib, nivel por defecto), scripts en linea y modulos de dist/_astro/ que
   carga la pagina (con sus importaciones), sin ld+json ni /_vercel/. */
const KB = 1024;
function ownScripts(html, readFile) {
  const out = [];
  const seen = new Set();
  const addFile = (src) => {
    if (seen.has(src)) return;
    seen.add(src);
    const code = readFile(src);
    out.push({ name: src, code });
    for (const m of code.matchAll(/(?:import|from)\s*["'](\.[^"']+|\/_astro\/[^"']+)["']/g)) {
      addFile(m[1].startsWith('.') ? '/_astro/' + m[1].replace(/^\.\//, '') : m[1]);
    }
  };
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/type="application\/ld\+json"/.test(attrs)) continue;
    const src = attrs.match(/\ssrc="([^"]*)"/)?.[1];
    if (src?.startsWith('/_vercel/')) continue;
    if (src) addFile(src);
    else out.push({ name: 'en linea', code: m[2] });
  }
  return out.map((s) => ({ name: s.name, gz: gzipSync(s.code).length }));
}
const budget = (html, readFile) => {
  const list = ownScripts(html, readFile);
  return { list, total: list.reduce((n, s) => n + s.gz, 0) };
};

test('presupuesto de JS: el metodo de medida suma, excluye lo ajeno y sigue los imports', () => {
  const big = 'x'.repeat(5000);
  const fake = {
    '/_astro/a.js': 'import"./b.js";' + big,
    '/_astro/b.js': big + 'y',
  };
  const html = `<script>${big}</script>
    <script type="application/ld+json">${big}</script>
    <script defer src="/_vercel/insights/script.js"></script>
    <script type="module" src="/_astro/a.js"></script>`;
  const { list, total } = budget(html, (f) => fake[f]);
  assert.equal(list.length, 3, 'en linea + a.js + b.js; ni ld+json ni /_vercel/');
  assert.equal(total, list.reduce((n, s) => n + s.gz, 0));
  assert.equal(total, gzipSync(big).length + gzipSync(fake['/_astro/a.js']).length + gzipSync(fake['/_astro/b.js']).length);
});

test('presupuesto de JS: total 12 KB y modulo del frasco 7 KB, con gzip', () => {
  const { list, total } = budget(home, (f) => read(f.replace(/^\//, '')));
  const frasco = list.find((s) => s.name !== 'en linea' && read(s.name.slice(1)).includes('webglcontextlost'));
  assert.ok(frasco, 'no se encuentra el modulo del frasco');
  assert.ok(frasco.gz <= 7 * KB, `modulo del frasco: ${frasco.gz} B gzip (maximo ${7 * KB})`);
  assert.ok(total <= 12 * KB, `JS propio de la portada: ${total} B gzip (maximo ${12 * KB})`);
});

test('RF-49: el modulo del frasco no pide permiso de orientacion ni bloquea el scroll', () => {
  const { list } = budget(home, (f) => read(f.replace(/^\//, '')));
  const mod = list.find((s) => s.name !== 'en linea' && read(s.name.slice(1)).includes('webglcontextlost'));
  const code = read(mod.name.slice(1));
  assert.doesNotMatch(code, /requestPermission\s*\(/);
  assert.doesNotMatch(code, /preventDefault/);
});
