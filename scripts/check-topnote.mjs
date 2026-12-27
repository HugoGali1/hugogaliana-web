/**
 * Compara una direccion con specs/007-unificacion-topnote/produccion-antes.md.
 *
 *   node scripts/check-topnote.mjs https://hugogaliana.com
 *   node scripts/check-topnote.mjs https://<proyecto>.vercel.app --propia
 *
 * --propia: la direccion del proyecto de Top Note (sin imagen de la web, y
 * comprueba ademas que no se publica nada fuera de la demo, RF-10).
 *
 * No busca nada: GET y un POST sin origen, que se rechaza antes de Gemini y del
 * limite. Para un preview protegido, VERCEL_AUTOMATION_BYPASS_SECRET en el
 * entorno (nunca como argumento).
 */
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const own = args.includes('--propia');
const base = args.find((a) => a.startsWith('http'))?.replace(/\/+$/, '');
if (!base) {
  console.error('Uso: node scripts/check-topnote.mjs <direccion> [--propia]');
  process.exit(2);
}

const snapshot = readFileSync(new URL('../specs/007-unificacion-topnote/produccion-antes.md', import.meta.url), 'utf8');
const COMPARED = ['cache-control', 'content-type', 'referrer-policy', 'permissions-policy', 'location', 'allow'];

/* Bloques «## GET ruta» de la foto: estado y cabeceras. */
const expected = [...snapshot.matchAll(/^## GET (\S+)\n(HTTP\/2 (\d{3})[\s\S]*?)(?=\n## |\n```)/gm)]
  .map(([, path, block, status]) => ({
    path,
    status: Number(status),
    headers: Object.fromEntries([...block.matchAll(/^([a-z-]+): (.*?)\s*$/gm)].map((m) => [m[1], m[2]])),
  }))
  .filter((e) => !(own && e.path.startsWith('/assets/')));
if (expected.length < 8) throw new Error('No se ha podido leer produccion-antes.md');

const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
const request = (path, init = {}) => fetch(base + path, {
  redirect: 'manual',
  signal: AbortSignal.timeout(25_000),
  ...init,
  headers: { ...(bypass && { 'x-vercel-protection-bypass': bypass }), ...init.headers },
});

const failures = [];
const notes = [];
const check = (ok, message) => { if (!ok) failures.push(message); };
const noindex = (res) => /noindex/i.test(res.headers.get('x-robots-tag') ?? '');

/* Vercel pone noindex a los previews: solo cuenta si /topnote lo lleva y el
   resto de la misma direccion no. */
const reference = await request(own ? '/topnote-referencia-inexistente' : '/privacidad');
if (reference.status === 401 || reference.status === 302) {
  console.error(`La direccion esta protegida (${reference.status}). Define VERCEL_AUTOMATION_BYPASS_SECRET.`);
  process.exit(2);
}
const platformNoindex = noindex(reference);
/* La direccion de topnote es el destino del rewrite: un noindex ahi llega a la web. */
if (platformNoindex && own) {
  failures.push('la direccion propia lleva noindex: no es el dominio de produccion y no sirve de destino (RF-28)');
} else if (platformNoindex) {
  notes.push('la direccion entera lleva noindex (preview): RF-28 no se puede comprobar aqui');
}

function checkRobots(res, path) {
  if (!platformNoindex) check(!noindex(res), `${path}: lleva x-robots-tag noindex`);
}

const page = await request('/topnote');
const html = await page.text();
/* La version de app.js cambia con cada compilacion: se toma la de la pagina. */
const appJs = html.match(/src="(\/topnote\/app\.js\?v=[^"]+)"/)?.[1];
check(appJs, '/topnote: la pagina no carga /topnote/app.js');

check(/<link rel="canonical" href="https:\/\/hugogaliana\.com\/topnote">/.test(html), '/topnote: falta la canonica');
check(!/noindex/i.test(html), '/topnote: la pagina contiene noindex');
for (const [key, value] of [
  ['og:url', 'https://hugogaliana.com/topnote'],
  ['og:title', 'Top Note — Encuentra tu aroma'],
  ['og:description', 'Buscador de fragancias con IA: describe lo que buscas con tus palabras y te recomienda entre 5.000 perfumes, con razones.'],
  ['og:image', 'https://hugogaliana.com/assets/shot-topnote.jpg'],
]) {
  check(html.includes(`<meta property="${key}" content="${value}">`), `/topnote: ha cambiado ${key}`);
}

await Promise.all(expected.map(async ({ path, status, headers }) => {
  const url = path.startsWith('/topnote/app.js') ? appJs ?? path : path;
  try {
    const res = await request(url);
    await res.body?.cancel();
    check(res.status === status, `${url}: estado ${res.status}, antes ${status}`);
    for (const name of COMPARED) {
      let want = headers[name];
      let got = res.headers.get(name) ?? undefined;
      if (name === 'location') got = got?.replace(base, '');
      /* El texto de una redireccion no importa. */
      if (name === 'content-type' && status === 308) continue;
      if (want !== undefined) check(got === want, `${url}: ${name} «${got}», antes «${want}»`);
    }
    if (status < 300 || status === 405) {
      const sniff = res.headers.get('x-content-type-options');
      check(sniff === 'nosniff', `${url}: x-content-type-options «${sniff}»`);
    }
    checkRobots(res, url);
  } catch (error) {
    failures.push(`${url}: ${error.message}`);
  }
}));

const post = await request('/api/recommendations/rank', { method: 'POST' });
check(post.status === 403, `POST sin origen: estado ${post.status}, antes 403`);

if (own) {
  await Promise.all([
    '/data/catalog.json', '/server/package.json', '/server/src/main.ts', '/src/app.jsx',
    '/scripts/serve.py', '/tests/rank.test.mjs', '/assets/logo.png', '/README.md', '/AGENTS.md',
    '/package.json', '/vercel.json', '/LICENSE', '/public/topnote/app.js', '/api/recommendations/rank.js',
  ].map(async (path) => {
    const res = await request(path);
    await res.body?.cancel();
    /* cleanUrls puede quitar antes la extension de la funcion: 308 a una ruta que responde 405. */
    const ok = path.endsWith('rank.js') ? [308, 404].includes(res.status) : res.status === 404;
    check(ok, `${path}: estado ${res.status}, debe ser 404 (RF-10)`);
  }));
  if (!platformNoindex && !noindex(page)) notes.push('la direccion propia se puede indexar (RF-27 pendiente de decision)');
}

for (const note of notes) console.log(`AVISO  ${note}`);
for (const failure of failures.sort()) console.log(`FALLO  ${failure}`);
console.log(failures.length ? `${failures.length} fallos en ${base}` : `Sin diferencias en ${base}`);
process.exit(failures.length ? 1 : 0);
