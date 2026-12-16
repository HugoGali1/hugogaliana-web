/**
 * Buscadores y redes (RF-63, RF-67, RF-68, RF-71).
 *
 * Protege que cada pagina indexable lleve titulo, descripcion, canonica
 * absoluta que coincide con su ruta, Open Graph completo, tarjeta de Twitter y
 * un solo H1; que la 404 no se indexe; y que el mapa del sitio y robots.txt
 * digan lo mismo que las paginas. Cada mensaje nombra la pagina que falla.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INDEXABLE, NOT_FOUND, SITE, read, tags, meta } from './lib/dist.mjs';

/* EXCEPCION TEMPORAL: a /privacidad le faltan og:image y twitter:card
   (RF-63). La T6 se las anade y la saca de esta lista. Solo se dejan de
   exigir esas dos metas; el resto de RF-63 se sigue comprobando. */
const SOCIAL_PENDING = ['/privacidad'];

/* EXCEPCION FIJA: /topnote no lleva H1 estatico porque lo pinta React en el
   cliente y RF-61 obliga a servir topnote/ byte a byte igual (RF-70: la demo
   sigue como esta). Solo afecta a la regla del H1. */
const NO_STATIC_H1 = ['/topnote'];

const OG = ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:site_name', 'og:locale'];

function h1Count(html) {
  return (html.match(/<h1[\s>]/gi) ?? []).length;
}

/* La raiz de un dominio siempre acaba en barra: portada = SITE + '/'. */
const canonicalOf = (route) => (route === '/' ? `${SITE}/` : `${SITE}${route}`);

test('la coleccion tiene al menos 4 proyectos (la lista de paginas no queda vacia por error)', () => {
  const projects = INDEXABLE.filter((p) => p.route.startsWith('/proyectos/'));
  assert.ok(projects.length >= 4, `solo ${projects.length} proyectos en src/content/proyectos/`);
});

for (const { route, file } of INDEXABLE) {
  test(`SEO de ${route}`, () => {
    const html = read(file);
    const at = `${route} (${file})`;
    assert.equal((html.match(/<title>[^<]+<\/title>/gi) ?? []).length, 1, `${at}: debe tener un unico <title> con texto`);
    assert.ok(meta(html, 'description')?.trim(), `${at}: falta la meta description`);

    const canonicals = tags(html, 'link').filter((l) => l.rel === 'canonical');
    assert.equal(canonicals.length, 1, `${at}: debe tener una unica canonica`);
    assert.equal(canonicals[0].href, canonicalOf(route), `${at}: la canonica no coincide con su ruta`);
    assert.ok(route === '/' || !canonicals[0].href.endsWith('/'), `${at}: la canonica lleva barra final`);

    const social = SOCIAL_PENDING.includes(route);
    const missingOg = OG.filter((k) => !(social && k === 'og:image') && !meta(html, k)?.trim());
    assert.deepEqual(missingOg, [], `${at}: faltan metas Open Graph: ${missingOg}`);
    assert.equal(meta(html, 'og:url'), canonicalOf(route), `${at}: og:url no coincide con la canonica`);
    if (!social) assert.ok(meta(html, 'og:image').startsWith(`${SITE}/`), `${at}: og:image no es absoluta en ${SITE}`);
    assert.equal(meta(html, 'og:locale'), 'es_ES', `${at}: og:locale debe ser es_ES`);
    if (!social) assert.ok(meta(html, 'twitter:card'), `${at}: falta la tarjeta de Twitter`);
    if (!NO_STATIC_H1.includes(route)) assert.equal(h1Count(html), 1, `${at}: debe tener un solo H1`);
  });
}

test('las paginas de SOCIAL_PENDING siguen sin metas sociales (si ya las tienen, sacarlas de la lista)', () => {
  for (const route of SOCIAL_PENDING) {
    const html = read(INDEXABLE.find((p) => p.route === route).file);
    assert.ok(!meta(html, 'og:image') || !meta(html, 'twitter:card'),
      `${route}: ya tiene og:image y twitter:card; quitala de SOCIAL_PENDING`);
  }
});

test('la 404 es noindex,follow y tiene un solo H1 (RF-68)', () => {
  const html = read(NOT_FOUND.file);
  assert.equal(meta(html, 'robots'), 'noindex,follow', `${NOT_FOUND.file}: debe llevar noindex,follow`);
  assert.equal(h1Count(html), 1, `${NOT_FOUND.file}: debe tener un solo H1`);
});

test('sitemap.xml lista exactamente las paginas indexables (RF-67)', () => {
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  const expected = INDEXABLE.map((p) => canonicalOf(p.route)).sort();
  assert.deepEqual(locs, expected, 'sitemap.xml no lista exactamente las paginas indexables');
});

test('robots.txt apunta al mapa del sitio (RF-71)', () => {
  assert.match(read('robots.txt'), /^Sitemap:\s*https:\/\/hugogaliana\.com\/sitemap\.xml\s*$/m,
    'robots.txt no apunta a https://hugogaliana.com/sitemap.xml');
});
