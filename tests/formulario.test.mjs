/**
 * Formulario de contacto (RF-32 a RF-39 de la 004; RF-23 a RF-28 de la 005).
 *
 * Protege que la portada envie a Web3Forms con la clave publica de siempre y
 * los campos de siempre, que lleve la casilla trampa y el enlace a /privacidad,
 * y que el JS generado conserve los mensajes de error (RF-34) y los avisos
 * corregidos de fallo (RF-37). El JS se lee de donde lo deje Astro: en linea
 * en la portada o en dist/_astro/*.js.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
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

test('el formulario envia por POST a Web3Forms, y sin JS valida el navegador (RF-32, RF-39)', () => {
  const { open } = formTag();
  const [f] = tags(open, 'form');
  assert.equal(f.action, ENDPOINT);
  assert.equal(f.method?.toUpperCase(), 'POST');
  assert.ok(!/\snovalidate[\s>=]/.test(open), 'novalidate va desde el script, no en el HTML');
});

test('el script de la portada pone noValidate al formulario (RF-39)', () => {
  assert.match(js, /\bnoValidate\s*=\s*(true|!0)/, 'el script no activa noValidate');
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
    'Escribe tu nombre para poder responderte.',
    'Revisa el correo: sin él no puedo responderte.',
    'Cuéntame un poco más, aunque sea en dos líneas.',
    'Marca la casilla de la política de privacidad para poder enviarlo.',
  ]) assert.ok(js.includes(msg), `falta el mensaje: ${msg}`);
  assert.ok(js.includes('aria-invalid'), 'falta aria-invalid');
});

test('el JS lleva los avisos de fallo corregidos (RF-36, RF-37, RF-38)', () => {
  const tail = 'para que lo mandes desde ahí.';
  for (const msg of [
    'Ahora mismo no puedo enviarlo desde aquí. Te abro tu correo con el mensaje ya escrito ' + tail,
    'El envío se ha quedado a medias. Te abro tu correo con el mensaje ya escrito ' + tail,
    'Se han enviado demasiados mensajes seguidos desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar.',
    'No he podido confirmar que el mensaje haya llegado. Te abro tu correo con el mensaje ya escrito ' + tail,
    'El servidor de correo tarda demasiado en contestar. Te abro tu correo con el mensaje ya escrito ' + tail,
    'No hay conexión con el servidor de correo. Te abro tu correo con el mensaje ya escrito ' + tail,
  ]) assert.ok(js.includes(msg), `falta el aviso: ${msg}`);
  assert.ok(js.includes('Enviando...'), 'falta «Enviando...»');
  assert.ok(!js.includes('El envio'), 'queda la errata «El envio»');
  assert.ok(!html.includes('El envio'), 'queda la errata «El envio» en el HTML');
});

test('el JS ya no lleva los textos antiguos y el motivo tecnico no llega a la pagina (RF-24 a RF-27)', () => {
  for (const old of ['le doy salida', 'de tu proyecto, aunque', 'confirmar la entrega (', 'no está configurado todavía']) {
    assert.ok(!js.includes(old), `queda el texto antiguo: ${old}`);
  }
});

test('la entradilla enlaza a LinkedIn y GitHub con las direcciones del pie (RF-23)', () => {
  const lede = html.match(/<p\b[^>]*class="[^"]*\blede\b[^"]*"[^>]*>[\s\S]*?<\/p>/gi)
    .find((p) => p.includes('LinkedIn'));
  assert.ok(lede, 'no hay entradilla con LinkedIn en la portada');
  assert.ok(lede.includes('Escríbeme si tienes una oferta de trabajo o un proyecto en mente.'), 'entradilla distinta');
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)[0];
  for (const name of ['LinkedIn', 'GitHub']) {
    const of = (h) => tags(h, 'a').find((a) => (a.href === 'https://github.com/HugoGali1' || a.href.includes('linkedin.com')) && h.includes(`href="${a.href}">${name}</a>`));
    const a = of(lede), b = of(footer);
    assert.ok(a && b, `falta el enlace de ${name}`);
    assert.equal(a.href, b.href, `${name}: direccion distinta de la del pie`);
    assert.equal(a.target, b.target);
    assert.equal(a.rel, b.rel);
  }
});

test('la casilla conserva su texto (RF-28)', () => {
  const { inner } = formTag();
  const text = inner.match(/<label for="f-legal">[\s\S]*?<\/label>/)[0].replace(/<[^>]+>/g, '');
  assert.equal(text, 'He leído y acepto la política de privacidad. Tus datos se usan solo para responderte a este mensaje y, si decides seguir adelante, para preparar y comentar contigo un presupuesto.');
});

/* Comportamiento real del script del formulario (RF-24 a RF-27): se extrae de
   dist/index.html y se ejecuta con node:vm en un DOM falso. Sin red ni
   dependencias: fetch, setTimeout, location y console son falsos. */
const FORM_SRC = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
  .map((m) => m[1]).find((x) => x.includes('api.web3forms.com') && x.includes('w3f-key'));

async function runForm(over, reply) {
  assert.ok(FORM_SRC, 'no se encuentra el script del formulario en la portada');
  const v = { name: 'Ana Prueba', mail: 'ana@ejemplo.test', msg: 'Mensaje inventado de prueba', ...over };
  const logs = [], sent = [], nav = [];
  let timers = [], id = 0, now = 0;
  const el = (o = {}) => ({
    attrs: {}, ls: {}, cls: new Set(), textContent: '', hidden: true, disabled: false, value: '', checked: false, ...o,
    setAttribute(k, x) { this.attrs[k] = x; }, removeAttribute(k) { delete this.attrs[k]; },
    addEventListener(t, f) { this.ls[t] = f; }, focus() {},
    get classList() { const c = this.cls; return { add: (x) => c.add(x), contains: (x) => c.has(x), toggle: (x, b) => (b ? c.add(x) : c.delete(x)) }; },
  });
  const note = el(), ok = el(), bot = el();
  const form = el({ querySelector: (q) => (q === '.cnote' ? note : q === '.form-ok' ? ok : q.includes('botcheck') ? bot : null) });
  const E = {
    'w3f-key': el({ value: KEY }), 'send-btn': el({ textContent: 'Enviar mensaje' }),
    'f-name': el({ value: v.name }), 'f-mail': el({ value: v.mail }), 'f-msg': el({ value: v.msg }),
    'f-tel': el({ value: '' }), 'f-legal': el({ checked: true }), cform: form,
  };
  const con = {};
  for (const k of ['log', 'warn', 'error', 'info']) con[k] = (...a) => logs.push([k, a.join(' ')]);
  const ctx = {
    document: { getElementById: (i) => E[i] }, console: con, AbortController, JSON, Date, encodeURIComponent,
    setTimeout: (f, d) => { timers.push({ id: ++id, at: now + d, f }); return id; },
    clearTimeout: (i) => { timers = timers.filter((t) => t.id !== i); },
    fetch: (u, o) => { sent.push({ u, o }); return new Promise((res, rej) => {
      if (reply === 'net') rej(new TypeError('Failed to fetch'));
      else res({ status: reply[0], json: async () => reply[1] });
    }); },
  };
  ctx.window = ctx;
  ctx.location = { set href(x) { nav.push(decodeURIComponent(x)); }, get href() { return ''; } };
  vm.runInNewContext('(()=>{' + FORM_SRC + '})()', ctx);
  form.ls.submit({ preventDefault() {} });
  const flush = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r)); };
  await flush();
  while (timers.length) { /* adelanta el reloj falso: dispara el mailto de 900 ms */
    timers.sort((a, b) => a.at - b.at);
    const t = timers.shift();
    if (t.at > 1000) break;
    now = t.at; t.f(); await flush();
  }
  return { sent, nav, logs, note: note.textContent, sentClass: form.cls.has('sent'), invalid: Object.keys(E).filter((k) => E[k].attrs['aria-invalid']), warns: logs.filter(([k]) => k === 'warn').map(([, m]) => m) };
}

const TAIL = 'Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí.';

test('comportamiento: nombre vacio no envia nada y marca el campo (RF-24)', async () => {
  const r = await runForm({ name: ' ' }, [200, { success: true }]);
  assert.equal(r.sent.length, 0);
  assert.deepEqual(r.invalid, ['f-name']);
  assert.equal(r.note, 'Escribe tu nombre para poder responderte.');
  assert.equal(r.nav.length, 0);
});

test('comportamiento: 200 con success marca «sent» y no abre el correo', async () => {
  const r = await runForm({}, [200, { success: true }]);
  assert.equal(r.sent.length, 1);
  assert.ok(r.sentClass);
  assert.equal(r.nav.length, 0);
});

test('comportamiento: otra respuesta muestra el aviso exacto sin el motivo, que va a console.warn (RF-27)', async () => {
  const r = await runForm({}, [500, { message: 'MOTIVO-TECNICO' }]);
  assert.equal(r.note, 'No he podido confirmar que el mensaje haya llegado. ' + TAIL);
  assert.ok(!r.note.includes('MOTIVO-TECNICO'));
  assert.deepEqual(r.warns, ['[contacto] no entregado: MOTIVO-TECNICO']);
  assert.ok(!r.sentClass);
  assert.equal(r.nav.length, 1);
  assert.ok(r.nav[0].startsWith('mailto:hgalianareal@gmail.com?'));
  assert.ok(r.nav[0].includes('Mensaje inventado de prueba'));
});

test('comportamiento: 429 y red cortada conservan sus avisos y abren el correo', async () => {
  const a = await runForm({}, [429, { message: 'rate' }]);
  assert.equal(a.note, 'Se han enviado demasiados mensajes seguidos desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar.');
  assert.equal(a.nav.length, 1);
  assert.equal(a.warns.length, 1);
  const b = await runForm({}, 'net');
  assert.equal(b.note, 'No hay conexión con el servidor de correo. ' + TAIL);
  assert.equal(b.nav.length, 1);
  assert.equal(b.warns.length, 1);
});
