/**
 * Proyectos como contenido (RF-42, RF-45, RF-51).
 *
 * La lista de proyectos sale de las entradas de src/content/proyectos/ (una
 * por archivo). Protege que cada una tenga su pagina y su enlace en el pie de
 * todas las paginas, que «Siguiente proyecto» recorra la coleccion en su orden
 * y cierre el ciclo, y que solo Brasa y Ascuas lleve «Proyecto principal».
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, ROOT, listFiles, pagesOutsideTopnote, read } from './lib/dist.mjs';

const CONTENT = join(ROOT, 'src', 'content', 'proyectos');

/* Entradas: slug (nombre del archivo), orden, nombre y etiqueta, leidos con
   expresiones regulares (las entradas son YAML plano y no hay dependencias). */
const entries = readdirSync(CONTENT)
  .filter((f) => f.endsWith('.yaml'))
  .map((f) => {
    const text = readFileSync(join(CONTENT, f), 'utf8');
    const field = (k) => text.match(new RegExp(`^${k}:\\s*"?([^"\\n]+)"?\\s*$`, 'm'))?.[1];
    return { slug: f.replace(/\.yaml$/, ''), order: Number(field('order')), name: field('name'), tag: field('tag'), color: field('color') };
  })
  .sort((a, b) => a.order - b.order);

const pageOf = (slug) => `proyectos/${slug}.html`;
const footerOf = (html) => html.match(/<footer[\s\S]*?<\/footer>/i)?.[0] ?? '';

test('hay proyectos en la coleccion y sus ordenes son distintos', () => {
  assert.ok(entries.length > 0, 'src/content/proyectos/ esta vacio');
  assert.equal(new Set(entries.map((e) => e.order)).size, entries.length, 'dos proyectos comparten orden');
});

test('cada proyecto tiene su pagina y no sobra ninguna (RF-42)', () => {
  const missing = entries.filter((e) => !existsSync(join(DIST, pageOf(e.slug)))).map((e) => e.slug);
  assert.deepEqual(missing, [], `proyectos sin pagina en dist/proyectos/: ${missing}`);
  const extra = listFiles(join(DIST, 'proyectos'))
    .map((f) => f.replace(/\.html$/, ''))
    .filter((s) => !entries.some((e) => e.slug === s));
  assert.deepEqual(extra, [], `paginas de proyecto sin entrada de contenido: ${extra}`);
});

test('el pie de todas las paginas nuevas enlaza a cada proyecto (RF-42)', () => {
  /* Las paginas del sitio viejo (portada, privacidad) aun llevan su propio pie;
     pasan a este en las tareas T6 y T7 y el filtro desaparece en la T11. */
  const withFooter = pagesOutsideTopnote().filter((p) => footerOf(read(p)).includes('site-footer'));
  for (const f of ['404.html', ...entries.map((e) => pageOf(e.slug))]) {
    assert.ok(withFooter.includes(f), `${f}: no lleva el pie del sistema nuevo`);
  }
  const bad = [];
  for (const page of withFooter) {
    const footer = footerOf(read(page));
    for (const e of entries) {
      if (!footer.includes(`href="/proyectos/${e.slug}"`)) bad.push(`${page} sin enlace a ${e.slug}`);
    }
  }
  assert.deepEqual(bad, [], `enlaces del pie que faltan: ${bad}`);
});

test('«Siguiente proyecto» recorre la coleccion en orden y cierra el ciclo (RF-51)', () => {
  const nextOf = (slug) => {
    const html = read(pageOf(slug));
    const band = html.match(/<section[^>]*aria-labelledby="next-h"[\s\S]*?<\/section>/)?.[0];
    assert.ok(band, `${slug}: falta la banda «Siguiente proyecto»`);
    assert.match(band, /Siguiente proyecto/, `${slug}: la banda no dice «Siguiente proyecto»`);
    const href = band.match(/<h2[^>]*>\s*<a href="([^"]+)"/)?.[1];
    assert.ok(href, `${slug}: la banda no enlaza al siguiente en su titular`);
    return href;
  };
  /* Cada proyecto apunta al siguiente del orden; el ultimo, al primero. */
  entries.forEach((e, i) => {
    const expected = `/proyectos/${entries[(i + 1) % entries.length].slug}`;
    assert.equal(nextOf(e.slug), expected, `${e.slug}: su «Siguiente proyecto» deberia ser ${expected}`);
  });
  /* Siguiendo la cadena se pasa por todos y se vuelve al principio. */
  const seen = [];
  let slug = entries[0].slug;
  for (let n = 0; n < entries.length; n++) {
    seen.push(slug);
    slug = nextOf(slug).replace('/proyectos/', '');
  }
  assert.deepEqual(seen, entries.map((e) => e.slug), 'la cadena no recorre la coleccion en orden');
  assert.equal(slug, entries[0].slug, 'la cadena no vuelve al primer proyecto');
});

test('solo Brasa y Ascuas lleva «Proyecto principal» (RF-45)', () => {
  const principal = entries.filter((e) => e.tag.includes('Proyecto principal')).map((e) => e.slug);
  assert.deepEqual(principal, ['brasa-y-ascuas'], `etiquetas con «Proyecto principal»: ${principal}`);
  /* En la cabecera de cada pagina, la etiqueta es la de su entrada. */
  for (const e of entries) {
    const header = read(pageOf(e.slug)).match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    const tag = header.match(/<p class="tag">([^<]*)<\/p>/)?.[1];
    assert.equal(tag, e.tag, `${e.slug}: la etiqueta de la cabecera no es la de su entrada`);
  }
});

/* Orden fijado a mano (RF-13): el de la coleccion, el de los paneles de la portada
   y el de los enlaces del pie tienen que coincidir con el. */
const EXPECTED_ORDER = ['brasa-y-ascuas', 'aperture', 'top-note', 'piezaxpieza'];

/* Colores fijados a mano (RF-14): acento, papel, tinta y fondo. */
const EXPECTED_COLOR = {
  'brasa-y-ascuas': 'accent',
  aperture: 'paper',
  'top-note': 'ink',
  piezaxpieza: 'bg',
};

test('el orden de la coleccion, de la portada y del pie es el esperado (RF-13)', () => {
  assert.deepEqual(entries.map((e) => e.slug), EXPECTED_ORDER, 'el campo order de la coleccion no da el orden esperado');

  /* Paneles de la portada: <article class="pj k-<color>" aria-labelledby="pj-<slug>">, en su orden. */
  const index = read('index.html');
  const panels = [...index.matchAll(/<article class="pj k-[a-z]+" aria-labelledby="pj-([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(panels, EXPECTED_ORDER, 'los paneles de la portada no salen en el orden esperado');

  /* Enlaces del pie a /proyectos/<slug>, sin repetir, en el orden en que aparecen. */
  const footerSlugs = [...footerOf(index).matchAll(/href="\/proyectos\/([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(footerSlugs)], EXPECTED_ORDER, 'los enlaces del pie no salen en el orden esperado');
});

test('cada proyecto lleva el color de RF-14 y su panel de la portada lo pinta (RF-14)', () => {
  const colors = Object.fromEntries(entries.map((e) => [e.slug, e.color]));
  assert.deepEqual(colors, EXPECTED_COLOR, 'el campo color de la coleccion no es el esperado');

  /* La clase k-<color> es la que pinta el panel (src/components/Proyectos.astro, portada.css). */
  const panels = [...read('index.html').matchAll(/<article class="pj k-([a-z]+)" aria-labelledby="pj-([^"]+)"/g)];
  for (const [, cls, slug] of panels) {
    assert.equal(cls, EXPECTED_COLOR[slug], `${slug}: su panel lleva la clase k-${cls}, deberia ser k-${EXPECTED_COLOR[slug]}`);
  }

  /* Dos paneles seguidos no comparten color, ni son los dos claros (papel y fondo). */
  const light = new Set(['paper', 'bg']);
  const slugs = panels.map(([, , slug]) => slug);
  slugs.forEach((a, i) => {
    const b = slugs[i + 1];
    if (!b) return;
    const ca = EXPECTED_COLOR[a];
    const cb = EXPECTED_COLOR[b];
    assert.notEqual(ca, cb, `${a} y ${b} son paneles seguidos del mismo color`);
    assert.ok(!(light.has(ca) && light.has(cb)), `${a} y ${b} son dos paneles claros seguidos`);
  });
});

test('cada pagina de proyecto tiene su nombre como H1 y su ruta en el mapa del sitio', () => {
  const sitemap = read('sitemap.xml');
  for (const e of entries) {
    const html = read(pageOf(e.slug));
    assert.match(html, new RegExp(`<h1[^>]*>${e.name}</h1>`), `${e.slug}: el H1 no es «${e.name}»`);
    assert.ok(sitemap.includes(`<loc>https://hugogaliana.com/proyectos/${e.slug}</loc>`), `${e.slug}: falta en sitemap.xml`);
  }
});

/* Paginas de proyecto ya revisadas con los textos de la spec 005 (RF-33, RF-34,
   RF-37). Cada tarea T3 a T6 anade su slug aqui; desaparece en la T11. */
const REVISADAS = ['brasa-y-ascuas', 'aperture', 'piezaxpieza', 'top-note'];

/* Rotulos fijos y orden de las secciones (RF-33): «El problema» (en Aperture,
   «El encargo»), «Qué hace», «Pruébalo tú» (solo Brasa y Ascuas),
   «Tecnología» y «Decisiones». Sin rotulos opcionales. */
function expectedSections(slug) {
  return [
    slug === 'aperture' ? 'El encargo' : 'El problema',
    'Qué hace',
    ...(slug === 'brasa-y-ascuas' ? ['Pruébalo tú'] : []),
    'Tecnología',
    'Decisiones',
  ];
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');

/* Palabras del cuerpo: <main> sin la ruta ni la banda «Siguiente proyecto» (RF-37). */
export function bodyWords(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? '';
  const text = main
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<section[^>]*aria-labelledby="next-h"[\s\S]*?<\/section>/i, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode(text).split(/\s+/).filter(Boolean).length;
}

test('autocomprobacion: el recuento de palabras ignora etiquetas, ruta y siguiente proyecto', () => {
  const html = '<main><nav><ol><li>Proyectos</li></ol></nav><p>uno <b>dos</b> tres</p><section aria-labelledby="next-h"><p>no cuenta</p></section></main>';
  assert.equal(bodyWords(html), 3);
});

test('las paginas revisadas llevan sus secciones con los rotulos y el orden de textos.md (RF-33)', () => {
  for (const slug of REVISADAS) {
    const html = read(pageOf(slug));
    const titles = [...html.matchAll(/<section class="sec [^"]*" aria-labelledby="s\d+">[\s\S]*?<h2 id="s\d+">([^<]*)<\/h2>/g)].map((m) => decode(m[1]));
    assert.deepEqual(titles, expectedSections(slug), `${slug}: rotulos u orden de las secciones`);
  }
});

test('las paginas revisadas tienen como mucho tres decisiones (RF-34)', () => {
  for (const slug of REVISADAS) {
    const n = (read(pageOf(slug)).match(/<div class="decision">/g) ?? []).length;
    assert.ok(n >= 1 && n <= 3, `${slug}: ${n} decisiones (de una a tres)`);
  }
});

test('el cuerpo de las paginas revisadas tiene entre 300 y 750 palabras (RF-37)', () => {
  for (const slug of REVISADAS) {
    const n = bodyWords(read(pageOf(slug)));
    assert.ok(n >= 300 && n <= 750, `${slug}: ${n} palabras (de 300 a 750)`);
  }
});
