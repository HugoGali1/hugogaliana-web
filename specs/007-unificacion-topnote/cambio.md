# El cambio a `topnote` (T7)

Preparado en local; nada publicado. Antes de producción quedan sin saber: qué IP
llega a la función (RF-18) y cómo queda RF-27 (decisión de Hugo).

## Orden

| # | Quién | Paso |
|---|---|---|
| 1 | Hugo | OK para subir `topnote` (público), incluido fusionar `unificacion` en su `main`. |
| 2 | Agente | En `topnote`: `npm test`, fusionar `unificacion` en `main` y subir `main`. |
| 3 | Hugo | Crear el proyecto de Vercel (abajo) y poner la clave. En el proyecto de la web, crear el secreto de Protection Bypass (se retira al acabar). |
| 4 | Agente | `node scripts/check-topnote.mjs https://<dominio> --propia` y comprobar la clave: un POST `{}` con `Origin: https://hugogaliana.com` da 400 si está y 503 si falta. |
| 5 | Agente | Cambiar `PENDIENTE-topnote.vercel.app` en `vercel.json` (una sola línea), `npm test` en verde. Commit y subida de `topnote-externo` con OK de Hugo: genera el preview de la web. |
| 6 | Agente y Hugo | Comprobaciones del preview y medición de la IP; Hugo presta la segunda red (datos del móvil). Agota el límite unos 10 minutos: no buscar justo después. |
| 7 | Hugo | Probar móvil y escritorio. Anotar el despliegue de producción vigente. OK. |
| 8 | Agente | Publicar la web (avance rápido de `main`, como indica `CONTEXTO.md`) y repetir las comprobaciones en `hugogaliana.com` (T8). |

## Proyecto de Vercel (Hugo)

- Importar `HugoGali1/topnote`. Nombre `topnote`. Raíz: la del repositorio.
  Framework «Other»; no sobrescribir nada (lo fija `vercel.json`).
- Variable `GEMINI_API_KEY` en Production y Preview. Nunca por chat. Si se
  añade después del primer despliegue, hay que volver a desplegar.
- Rama de producción: `main`. **No importar con `main` sin el paso 2**: hoy
  `main` publicaría la raíz entera del repo (app antigua y `data/`).
  Alternativa si no se quiere fusionar aún: subir `unificacion`, importar,
  poner `unificacion` en Settings > Environments > Production > Branch
  Tracking, volver a desplegar, borrar el primer despliegue y devolverla a
  `main` al fusionar ([rama de producción](https://vercel.com/docs/git#production-branch)).
- Protección: «Standard Protection», que deja público el dominio de producción
  y protege el resto
  ([doc](https://vercel.com/docs/deployment-protection)). Con «All Deployments»
  el rewrite recibiría 401.
- Versión de Node: la misma que el proyecto de la web (Settings > Build and
  Deployment). No vale fijarla en `package.json`, que no se sube.
- El destino del rewrite es el **dominio de producción** (Settings > Domains),
  nunca el de un despliegue o rama: Vercel les añade `noindex`
  ([doc](https://vercel.com/docs/headers/response-headers#x-robots-tag)), que
  llegaría a `hugogaliana.com/topnote`.

## Comprobaciones del preview, en este orden

El preview de la web está protegido: `vercel curl`, o el secreto de
[Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation)
del proyecto de la web en `VERCEL_AUTOMATION_BYPASS_SECRET` (sin escribirlo en
ningún archivo). `W` = preview de la web, `T` = dominio de `topnote`.

1. `check-topnote.mjs T --propia`: RF-10, RF-21, RF-23, RF-24, RF-26, RF-29.
2. `check-topnote.mjs W`: RF-11, RF-21, RF-23, RF-24, RF-26, RF-29 y RF-19
   (sin origen). El preview lleva `noindex` de Vercel: RF-28 solo se comprueba
   en producción, con el mismo script.
3. Build del preview: el registro dice que ha quitado archivos por
   `.vercelignore`; `W/topnote` tiene las cabeceras de `T` (RF-62).
4. `curl` de `W/assets/shot-topnote.jpg`: 200 (RF-29).
5. Navegador, `W/topnote` a 390 px y escritorio: igual que la referencia; una
   búsqueda real (RF-16, gasta una); `/_vercel/*` responde 200 (RF-25); sin
   peticiones de cuentas.
6. RF-22 y RF-15: en el mismo origen del preview no hay visita anterior. Se
   comprueba creando en `localStorage` un favorito y un historial con el formato
   actual y recargando; en producción, con un navegador que ya tuviera la demo.
7. RF-20: cubierto por pruebas; en navegador, bloquear la petición de `rank`.
8. RF-30: enlaces de portada, 404, página del proyecto y `sitemap.xml`.
9. RF-17 y RF-18: medición de abajo.
10. RF-27: hoy no se cumple (ver decisión). RF-28: en producción.

## Medir la IP (RF-18)

Lo documentado no basta: un rewrite externo envía la IP del visitante en
`x-real-ip` y `x-forwarded-for`
([doc](https://vercel.com/docs/routing/rewrites#identifying-the-visitor-at-your-origin)),
pero un Vercel detrás de un proxy sobrescribe `x-forwarded-for`
([doc](https://vercel.com/docs/headers/request-headers#x-forwarded-for)). No hay
texto sobre dos proyectos encadenados.

Se mide sin cambiar código ni gastar Gemini: el límite cuenta antes de leer el
cuerpo, así que un POST vacío da 400 y gasta turno; agotado, 429. Necesita la
clave puesta (sin ella, 503).

```sh
probe() { curl -4 -s -o /dev/null -w '%{http_code} ' -X POST "$U/api/recommendations/rank" \
  -H 'Origin: https://hugogaliana.com' -H 'content-type: application/json' \
  -H "x-vercel-protection-bypass: $VERCEL_AUTOMATION_BYPASS_SECRET" -d '{}' "$@"; }
U=<W>
# Red 1: se espera 400 400 400 400 400 429
for i in 1 2 3 4 5 6; do probe; done
# Red 1, intentando falsificar: todo 429
for h in x-forwarded-for x-real-ip x-vercel-forwarded-for x-vercel-proxied-for; do probe -H "$h: 192.0.2.7"; done
# Red 2 (datos del móvil), enseguida: 400 = cada uno su cuenta; 429 = IP común
probe
# Otra vez red 1, enseguida: sigue en 429
probe
# Red 1, llamada directa y sin esperar: 429 = por la web llega la IP real
U=<T>; probe
```

La última es la decisiva. Si lo que llega por la web es la IP de un nodo de
Vercel, dos redes pueden entrar por nodos distintos y parecer que todo va bien.
Un 400 ahí no concluye, porque el contador es por instancia: repetir la medición
y, si persiste, tratarla como fallo.

Pasados 10 minutos, repetir las tres primeras partes con `U=<T>`.

**Variante 0** (red 2 da 400; falsificar da 429 en `W` y en `T`; y la llamada
directa desde la red 1 da 429): no se toca nada.

**Si falla**, ver qué cabecera trae al visitante, en una rama desechable
`diag-ip` de `topnote` que no se fusiona, al principio del manejador:

```js
const mask = (v) => String(v).split(',').map((p) => p.trim().split(/[.:]/).slice(0, 2).join('.'));
console.log('[diag-ip]', Object.keys(req.headers).filter((h) => /ip|forward/.test(h)),
  JSON.stringify(['x-forwarded-for', 'x-real-ip', 'x-vercel-forwarded-for', 'x-vercel-proxied-for']
    .map((h) => [h, req.headers[h] ? mask(req.headers[h]) : null])));
```

Solo salen nombres y dos bloques de cada IP. Para que el preview de la web
llegue a esa rama hay que apuntar el rewrite a su dominio y quitar un momento la
protección de `topnote`. Al acabar: deshacer las dos cosas y borrar rama y
despliegues. Sea `H` la cabecera que distingue redes:

- **Variante 1**, `H` no se puede falsificar llamando a `T`. Primera línea de
  `clientIp`:

  ```js
  const via = req.headers['H'];
  if (typeof via === 'string' && via) return via.split(',')[0].trim();
  ```

- **Variante 2**, `H` sí se puede falsificar en `T`. Solo se cree si viene de la
  web, con un secreto compartido, variable `TOPNOTE_PROXY_SECRET` en los dos
  proyectos ([patrón documentado](https://vercel.com/docs/routing/rewrites#restricting-your-origin-to-vercel-traffic)).
  En el `vercel.json` de la web:

  ```json
  "routes": [{ "src": "/api/recommendations/rank", "continue": true, "transforms": [
    { "type": "request.headers", "op": "set", "target": { "key": "x-topnote-proxy-secret" },
      "args": "$TOPNOTE_PROXY_SECRET", "env": ["TOPNOTE_PROXY_SECRET"] } ] }]
  ```

  En `rank.js`:

  ```js
  const { timingSafeEqual } = require('node:crypto');
  function fromWeb(req) {
    const got = Buffer.from(String(req.headers['x-topnote-proxy-secret'] || ''));
    const want = Buffer.from(process.env.TOPNOTE_PROXY_SECRET || '');
    return want.length > 0 && got.length === want.length && timingSafeEqual(got, want);
  }
  // primera línea de clientIp
  if (fromWeb(req) && req.headers['H']) return String(req.headers['H']).split(',')[0].trim();
  ```

- **Ninguna cabecera trae al visitante:** parar y preguntar a Hugo. Opciones:
  límite por IP en el [WAF](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
  del proyecto de la web (cambia el mensaje de RF-17; mirar qué permite el plan)
  o dejar la función en la web (contradice D3).

## Decisión de Hugo: RF-27

Hoy solo hay canónica a `hugogaliana.com/topnote`; el dominio de `topnote` se
puede indexar. No se envía `noindex` porque ninguna condición es segura con lo
documentado: el destino de un rewrite recibe su propio `Host`, así que una
condición por host también se cumpliría para la web. La única vía es que la web
marque la petición y `topnote` ponga `noindex` si falta la marca; si la marca no
llegara, sacaría `/topnote` de Google (RF-28 manda).

- **A (recomendada):** dejar solo la canónica.
- **B:** probar la marca en el preview. En la web:
  `"routes": [{ "src": "/(topnote(?:/.*)?|api/recommendations/rank)", "continue": true, "transforms": [{ "type": "request.headers", "op": "set", "target": { "key": "x-topnote-via-web" }, "args": "1" }] }]`.
  En `topnote`, en `headers`:
  `{ "source": "/(.*)", "missing": [{ "type": "header", "key": "x-topnote-via-web" }], "headers": [{ "key": "X-Robots-Tag", "value": "noindex, nofollow" }] }`
  ([transforms](https://vercel.com/docs/project-configuration/vercel-json#transform-object-definition),
  [missing](https://vercel.com/docs/project-configuration/vercel-json#header-has-or-missing-object-definition)).
  Vale si `W/topnote` devuelve el `noindex` de Vercel y no `noindex, nofollow`.
  Obliga a cambiar las pruebas que prohíben `noindex`.

## Caché doble (RF-22 y vuelta atrás)

Vercel puede guardar en la web lo que llega por un rewrite externo según las
cabeceras del destino
([doc](https://vercel.com/docs/routing/rewrites#caching-rewrites-to-external-origins)).
La web lo desactiva con `x-vercel-enable-rewrite-caching: 0`. Comprobar: pedir
tres veces `W/topnote/app.js` y `W/topnote/data/catalog.json`; `x-vercel-cache`
no debe ser `HIT` ni `STALE` y `age`, 0 o ausente. La caché del navegador es la
de antes (1 h `app.js` y logo, 1 día el catálogo); `app.js` cambia de `?v=`.

La documentación no dice si las cabeceras de la web pisan o duplican las del
destino. Son iguales; si el script muestra un valor repetido en
`W/topnote/...`, excluir `topnote/` de las reglas de la web y repetir.

## Vuelta atrás

Criterios, tras publicar: `/topnote` o un recurso no responde 200; una búsqueda
válida falla por el cambio; desaparecen favoritos; el límite bloquea a
visitantes distintos como si fueran uno; aparece la interfaz de cuentas; o
`/topnote` pide no ser indexada.

1. Antes de publicar, anotar en `produccion-antes.md` el despliegue vigente.
2. Hugo: proyecto de la web > Production Deployment > Instant Rollback > ese
   despliegue ([doc](https://vercel.com/docs/instant-rollback)). En el plan
   Hobby solo se puede volver al **inmediatamente anterior**: no publicar nada
   más en la web hasta dar por buena producción.
3. `node scripts/check-topnote.mjs https://hugogaliana.com`.
4. Tras un rollback, los envíos a `main` dejan de asignarse solos: al arreglarlo,
   deshacerlo o promover el despliegue nuevo.

No hace falta tocar `topnote` ni quitar la clave de la web (se quita al final).

**Después del cambio**, cada envío a `main` de `topnote` publica directamente en
`hugogaliana.com/topnote`, sin pasar por el preview de la web. Los cambios van en
una rama con su preview, y si algo falla se vuelve atrás en el proyecto
`topnote`, no en el de la web.
