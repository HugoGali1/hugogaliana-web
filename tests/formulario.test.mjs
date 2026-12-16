/**
 * Formulario de contacto (RF-32 a RF-39).
 *
 * Protege que la portada envie a Web3Forms con la clave publica de siempre y
 * los campos de siempre, que lleve la casilla trampa y el enlace a /privacidad,
 * y que el JS generado conserve los mensajes de error (RF-34) y los avisos
 * corregidos de fallo (RF-37). El JS se lee de donde lo deje Astro: en linea
 * en la portada o en dist/_astro/*.js.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DIST, listFiles, read, tags } from './lib/dist.mjs';

const KEY = '19029ac9-2e87-4a0d-82e3-4cb66b1ac2ea';
const ENDPOINT = 'https://api.web3forms.com/submit';
const html = read('index.html');

/* Texto del JS de la portada: los <script> en linea mas los modulos enlazados
   de dist/ (src relativo a la raiz, p. ej. /_astro/x.js). */
function pageJs() {
  const inline = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const linked = tags(html, 'script')
    .filter((t) => t.src && t.src.startsWith('/_astro/'))
    .map((t) => read(t.src.slice(1)));
  /* un modulo puede importar a otro: se suman todos los de _astro/ que sean JS */
  const all = listFiles(DIST).filter((f) => f.startsWith('_astro/') && f.endsWith('.js')).map(read);
  return [...inline, ...linked, ...all].join('\n');
}

/* esbuild puede escribir las tildes como í: se normalizan antes de buscar */
const js = pageJs().replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));

function formTag() {
  const m = html.match(/<form\b[^>]*\bid="cform"[^>]*>([\s\S]*?)<\/form>/i);
  assert.ok(m, 'la portada no tiene el formulario #cform');
  return { open: m[0].match(/<form\b[^>]*>/i)[0], inner: m[1] };
}

test('el formulario envia por POST a Web3Forms, sin validacion nativa (RF-32, RF-39)', () => {
  const { open } = formTag();
  const [f] = tags(open, 'form');
  assert.equal(f.action, ENDPOINT);
  assert.equal(f.method?.toUpperCase(), 'POST');
  assert.ok(/\snovalidate[\s>=]/.test(open), 'falta novalidate');
});

test('lleva la clave publica actual y los campos de RF-32 y RF-33', () => {
  const { inner } = formTag();
  const inputs = tags(inner, 'input');
  const key = inputs.find((i) => i.name === 'access_key');
  assert.equal(key?.value, KEY, 'clave de Web3Forms distinta de la actual');
  assert.equal(inputs.find((i) => i.name === 'subject')?.value, 'Nuevo mensaje desde hugogaliana.com');
  assert.equal(inputs.find((i) => i.name === 'from_name')?.value, 'Formulario de hugogaliana.com');
  for (const name of ['name', 'email', 'phone', 'privacidad']) {
    assert.ok(inputs.some((i) => i.name === name), `falta el campo ${name}`);
  }
  assert.ok(tags(inner, 'textarea').some((t) => t.name === 'message'), 'falta el campo message');
  assert.equal(inputs.find((i) => i.name === 'name')?.placeholder, 'María López');
  assert.equal(inputs.find((i) => i.name === 'email')?.placeholder, 'maria@ejemplo.com');
  assert.equal(inputs.find((i) => i.name === 'phone')?.placeholder, '600 12 34 56');
  assert.equal(inputs.find((i) => i.name === 'privacidad')?.type, 'checkbox');
});

test('la casilla trampa botcheck existe y esta oculta a personas (RF-35)', () => {
  const { inner } = formTag();
  const bot = tags(inner, 'input').find((i) => i.name === 'botcheck');
  assert.ok(bot, 'falta botcheck');
  assert.equal(bot.type, 'checkbox');
  assert.equal(bot.tabindex, '-1');
  assert.equal(bot['aria-hidden'], 'true');
});

test('la casilla de aceptacion enlaza a /privacidad (RF-33)', () => {
  const { inner } = formTag();
  assert.ok(tags(inner, 'a').some((a) => a.href === '/privacidad'), 'falta el enlace a /privacidad');
  assert.ok(inner.includes('preparar y comentar contigo un presupuesto'), 'falta el texto nuevo de la casilla');
});

test('el JS conserva los mensajes de validacion (RF-34)', () => {
  for (const msg of [
    'Dime tu nombre y le doy salida.',
    'Revisa el correo: sin él no puedo responderte.',
    'Cuéntame un poco más de tu proyecto, aunque sea en dos líneas.',
    'Marca la casilla de la política de privacidad para poder enviarlo.',
  ]) assert.ok(js.includes(msg), `falta el mensaje: ${msg}`);
  assert.ok(js.includes('aria-invalid'), 'falta aria-invalid');
});

test('el JS lleva los avisos de fallo corregidos (RF-36, RF-37, RF-38)', () => {
  const tail = 'para que lo mandes desde ahí.';
  for (const msg of [
    'El envío automático no está configurado todavía. Te abro tu correo con el mensaje ya escrito ' + tail,
    'El envío se ha quedado a medias. Te abro tu correo con el mensaje ya escrito ' + tail,
    'Se han enviado demasiados mensajes seguidos desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar.',
    '). Te abro tu correo con el mensaje ya escrito ' + tail,
    'El servidor de correo tarda demasiado en contestar. Te abro tu correo con el mensaje ya escrito ' + tail,
    'No hay conexión con el servidor de correo. Te abro tu correo con el mensaje ya escrito ' + tail,
  ]) assert.ok(js.includes(msg), `falta el aviso: ${msg}`);
  assert.ok(js.includes('Enviando...'), 'falta «Enviando...»');
  assert.ok(!js.includes('El envio'), 'queda la errata «El envio»');
  assert.ok(!html.includes('El envio'), 'queda la errata «El envio» en el HTML');
});
