/**
 * Portada (spec 005, RF-4 a RF-10 y RF-15), sobre dist/.
 *
 * Bloques en su orden, sin cinta ni cierre, barra con sus cinco enlaces en
 * todas las paginas, H1 leido como una frase, los dos botones del hero y las
 * cuatro bandas de habilidades. Sin dependencias: HTML analizado con
 * expresiones regulares. Los pasos, los encargos y el frasco llegan con sus
 * tareas (T8 a T10, T7b) y se anaden aqui entonces.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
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
  /* #encargos entra en la T9 (entre #como-trabajo y #contacto). */
  const ids = ['proyectos', 'habilidades', 'sobre-mi', 'como-trabajo', 'contacto'];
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
