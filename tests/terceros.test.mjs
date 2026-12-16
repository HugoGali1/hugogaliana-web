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
const MIGRADAS = [
  'index.html',
  '404.html',
  'privacidad.html',
  'proyectos/brasa-y-ascuas.html',
  'proyectos/piezaxpieza.html',
  'proyectos/aperture.html',
  'proyectos/top-note.html',
];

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

/* Externo = cualquier URL absoluta o relativa al protocolo que no sea el propio
   dominio (https://hugogaliana.com). Los subdominios (buffet.hugogaliana.com)
   siguen siendo externos. */
const isExternal = (url) =>
  /^(https?:)?\/\//i.test(url) && !/^https:\/\/hugogaliana\.com(?:[/?#]|$)/i.test(url);

test('la regla de dominios externos acepta el propio dominio y rechaza el resto', () => {
  assert.equal(isExternal('https://hugogaliana.com/proyectos/aperture'), false);
  assert.equal(isExternal('https://hugogaliana.com'), false);
  assert.equal(isExternal('/assets/og.jpg'), false);
  assert.equal(isExternal('https://fonts.googleapis.com/css2?family=Sora'), true);
  assert.equal(isExternal('https://buffet.hugogaliana.com/app.js'), true);
  assert.equal(isExternal('//cdn.example.com/x.js'), true);
  assert.equal(isExternal('https://hugogaliana.com.evil.example/x'), true);
});

test('las paginas migradas no referencian dominios externos (RF-4, RF-70)', { skip: skipIfNone }, () => {
  const external = [];
  for (const page of MIGRADAS) {
    const html = read(page);
    for (const [name, attr] of [['script', 'src'], ['link', 'href'], ['img', 'src']]) {
      for (const t of tags(html, name)) {
        if (isExternal(t[attr] ?? '')) external.push(`${page}: <${name} ${attr}="${t[attr]}">`);
      }
    }
  }
  assert.deepEqual(external, [], `referencias externas: ${external}`);
});

/* Colores permitidos (RF-1): los cuatro de la paleta, sus variables CSS y las
   mezclas de ellos (color-mix, rgb(from var(--x) ...)). */
const PALETTE_VARS = ['bg', 'accent', 'ink', 'paper'];
const HEX = /#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3,4}\b/gi;
const FUNC = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\((?:[^()]|\([^()]*\))*\)/gi;

/* Texto CSS de una pagina: bloques <style>, atributos style y hojas enlazadas
   de la propia pagina (el CSS que genera Astro en dist/_astro/*.css). Los
   fragmentos de enlace (href="#add") no son colores y no se miran. */
function cssInHtml(html, page) {
  const chunks = [];
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) chunks.push([`${page} <style>`, m[1]]);
  for (const t of tags(html, 'meta')) if (t.name === 'theme-color') chunks.push([`${page} theme-color`, t.content]);
  for (const m of html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) chunks.push([`${page} style=""`, m[1] ?? m[2]]);
  return chunks;
}

function cssOf(page) {
  const html = read(page);
  const chunks = cssInHtml(html, page);
  const all = listFiles(DIST);
  const sheets = tags(html, 'link').filter((l) => l.rel === 'stylesheet' && l.href?.startsWith('/'));
  for (const l of sheets) {
    const f = l.href.slice(1);
    assert.ok(all.includes(f), `${page}: la hoja ${l.href} no existe en dist/`);
    chunks.push([f, read(f)]);
  }
  return chunks;
}

const NAMED = new Set('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' '));
/* Propiedades cuyo valor puede llevar un color; tambien las personalizadas
   (--x), que guardan colores. No se miran selectores ni nombres de fuente. */
const COLOR_PROP = /^(?:color|background(?:-color|-image)?|border(?:-[\w-]+)?|outline(?:-[\w-]+)?|fill|stroke|box-shadow|text-shadow|text-decoration(?:-[\w-]+)?|caret-color|accent-color|column-rule(?:-[\w-]+)?|--[\w-]+)$/i;

/* Colores con nombre (red, white...) en valores de propiedades de color. El
   minificador de Astro convierte #ff0000 en red, asi que hay que mirarlos. */
function namedColors(text) {
  const bad = [];
  for (const d of text.matchAll(/([\w-]+)\s*:\s*([^;{}]+)/g)) {
    if (!COLOR_PROP.test(d[1])) continue;
    const value = d[2].replace(/(["'])(?:(?!\1).)*\1/g, '').replace(/var\([^)]*\)|url\([^)]*\)/gi, '');
    for (const w of value.toLowerCase().match(/[a-z]+/g) ?? []) if (NAMED.has(w)) bad.push(`${d[1]}:${w}`);
  }
  return bad;
}

/* Un color es valido si es un hex de la paleta, o una funcion de color cuyos
   componentes salen de la paleta: var(--bg|accent|ink|paper), hex de la
   paleta, 'transparent' o los porcentajes y palabras de color-mix. */
function badColors(text) {
  const bad = [...namedColors(text)];
  for (const m of text.matchAll(HEX)) if (!PALETTE.includes(m[0].toLowerCase())) bad.push(m[0]);
  for (const m of text.matchAll(FUNC)) {
    const f = m[0];
    const refs = [...f.matchAll(/var\(--([\w-]+)/g)].map((v) => v[1]);
    const hexes = [...f.matchAll(HEX)].map((h) => h[0].toLowerCase());
    const mixOfPalette = /^color-mix\(/i.test(f) || /^(?:rgb|hsl)a?\(\s*from\s/i.test(f);
    const ok = mixOfPalette && refs.every((r) => PALETTE_VARS.includes(r)) &&
      hexes.every((h) => PALETTE.includes(h)) && refs.length + hexes.length > 0;
    if (!ok) bad.push(f);
  }
  return bad;
}

test('las paginas migradas solo usan colores de la paleta (RF-1)', { skip: skipIfNone }, () => {
  const bad = [];
  for (const page of MIGRADAS) {
    for (const [where, css] of cssOf(page)) for (const c of badColors(css)) bad.push(`${where}: ${c}`);
  }
  assert.deepEqual(bad, [], `colores fuera de la paleta: ${bad}`);
});

test('la regla de colores ve el CSS que genera Astro y rechaza lo ajeno', { skip: skipIfNone }, () => {
  /* La revision no es hueca: lee CSS de verdad (enlazado o en linea)... */
  for (const page of MIGRADAS) {
    const css = cssOf(page).map(([, t]) => t).join('\n');
    assert.match(css, /--ink\s*:\s*#171a22/i, `${page}: la revision de colores no llega a los tokens`);
  }
  /* ...admite mezclas de la paleta y fragmentos de enlace... */
  assert.deepEqual(badColors('a{color:color-mix(in srgb,var(--ink) 94%,transparent)}'), []);
  assert.deepEqual(badColors('a{color:rgb(from var(--accent) r g b / .5)}'), []);
  const fromHtml = cssInHtml('<a href="#add">x</a><p style="color:#fff">', 'x').flatMap(([, t]) => badColors(t));
  assert.deepEqual(fromHtml, ['#fff'], 'href="#add" no es un color; style="color:#fff" si');
  assert.deepEqual(badColors('a{color:transparent;border:3px solid currentColor;outline:none;font-family:sans-serif}'), []);
  /* ...y rechaza lo que no es de la paleta. */
  assert.deepEqual(badColors('a{color:red}'), ['color:red']);
  assert.deepEqual(badColors('a{border:2px solid white}'), ['border:white']);
  assert.deepEqual(badColors('a{color:#fff}'), ['#fff']);
  assert.equal(badColors('a{color:rgba(0,0,0,.5)}').length, 1);
  assert.equal(badColors('a{color:color-mix(in srgb,var(--cyan) 50%,var(--ink))}').length, 1);
});
