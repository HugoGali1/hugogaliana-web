# Contexto de trabajo — hugogaliana.com

Ultima sesion: **23 de diciembre de 2026**. **Spec 006 (rediseño de Top Note)
cerrada y fusionada en `main` el 23/12/2026.** Specs 004 y 005 cerradas y en
produccion desde el 22/12 (historia abajo).

Spec 006, lo que quedo en `/topnote` (commits en `nueva-base`, de `2c05651` a
la fusion): rotulo con puntos guia en Catalogo y Tu coleccion (T1); carga
inicial con el logo que se llena (T2); anillo de bruma en la busqueda (T3);
frasco que se pausa fuera de pantalla (T4); etiqueta que se repinta al cargar
Playfair (T5; el reflejo de ventana 4B se descarto y el cristal volvio al
original en `814a69a`); inclinacion con chapoteo, 32°/16° (T6); bruma desde
una ranura en la tapa con boton «Rociar el frasco» (T7, `6a178fa`,
`66ba810`). `app.js?v=011`: **subir la version en cada cambio de la demo**,
porque el navegador guarda `app.js` una hora. Todos esos commits (los que
tocan `topnote/src/app.jsx`, `public/topnote/`) hay que llevarlos al repo
`topnote` en la unificacion. Pendiente de 006 sin hacer: con la ranura mirando
hacia atras la bruma queda oculta tras la tapa (decision de Hugo si se cambia);
«FRAGRANCE GUIDE» se sale del marco de la etiqueta en el SVG de la carga de la
busqueda (anterior a la 006).
Siguiente spec de Top Note: ver «Cambios pendientes de Top Note» en la
seccion 6 (cuentas con backend).

**Pendiente (Hugo, 22/12):** lo siguiente seran cambios en la web de Top Note
(`/topnote`); falta que Hugo diga cuales. Ojo: el repo aparte
`HugoGali1/topnote` (enlazado como codigo desde la pagina del proyecto, ultimo
push 24/09/2026) es el proyecto original con backend NestJS y su README
contradice la web: clave de Gemini en el navegador y +30.000 perfumes (la
descripcion del repo dice +14k; la demo trae 5.000).
Decision de Hugo (22/12): unificar Top Note en el repo `topnote` como unica
fuente; la demo publica pasa a ser un modo de ese repo (sin cuentas, catalogo
reducido, API serverless), desplegado como proyecto propio de Vercel, y
`hugogaliana.com/topnote` lo sirve con un rewrite. Este repo dejaria
`topnote/src`, `public/topnote` y `api/recommendations`. Va con spec previa
(Arquitecto), despues del cierre de la 004 y la 005.
Repo `topnote` (22/12): README al dia, descripcion corregida, licencia MIT
(`44801d8`), `data/parfumo_data.csv` fuera del arbol; se queda en el historial
(`6471698`) por decision de Hugo, salvo que lo pidan Parfumo o la autora del
dataset. Codigo muerto de `index.html` y restos (`App.jsx`, `Top Note.html`,
`demo.html`) van con la unificacion.
Estado: **spec 004 en curso (rediseño completo + migracion a Astro).** T1 a T3
(andamiaje de Astro, pruebas `rutas`/`seo`/`terceros` sobre `dist/` y
documentacion del cambio de base) hechas y validadas por el Inspector.
**Fusionado en `main` el 15/12/2026 (`0dcccad`)**: produccion ya se
construye con Astro y se comprobo con las rutas de la T1 (200, redirecciones,
404, `/_vercel/`, RF-72 en 404 y la API respondiendo). T4 (tokens en
`src/styles/`, fuentes en `public/fonts/` 48,6 KB, `Base.astro` con barra y
pie, 404 nueva) hecha y validada el 16/12 (`a5fbd60`, solo en `nueva-base`;
preview https://hugogaliana-qnx38f2wh-hugo-gali1-s-projects.vercel.app).
Pendiente de Hugo: aprobar en el preview el rotulo «Menu» del boton movil (no
esta en `textos.md`; sale de RF-7 y la maqueta) y el logo cian sobre la barra
tinta (D7). T5 (coleccion `src/content/proyectos/*.yaml`
con esquema, `proyectos/[slug].astro`, pie y `sitemap.xml.ts` desde la
coleccion) hecha y validada el 16/12 (`cd55b9e`; preview
https://hugogaliana-m1pscewg3-hugo-gali1-s-projects.vercel.app). Las pruebas
sacan las paginas indexables de la coleccion. Fechas de portada, `/topnote` y
`/privacidad` en `sitemap.xml.ts` escritas a mano. T6 (`privacidad.astro`, mismo texto salvo la
linea de Google Fonts de RF-66, con metas sociales) hecha y validada por el
Inspector con Opus el 16/12. T7 (`src/pages/index.astro` con hero, cinta,
capas y cierre; `src/styles/portada.css`; retrato en 500 y 1000 px;
`public/index.html` borrado, asi que ya no queda Sora de Google Fonts fuera de
`/topnote`) hecha por la Estilista y validada por el Inspector el 16/12. No se
pudo probar de verdad el movimiento reducido ni la pagina sin JS (solo
simulado y revisando el codigo), ni hacer captura de escritorio: mirarlo en el
preview. Los enlaces a `#proyectos` y `#contacto` no llevan a nada hasta la
T8-T10. T8 (`src/components/Proyectos.astro`, paneles leidos de la
coleccion; campo opcional `cardLabel` para el rotulo «Ver el codigo en GitHub
↗» de la tarjeta de Brasa sin cambiar su pagina) hecha y validada el 16/12.
Decision de Hugo (16/12): los paneles solo se fijan con ventana de 600 px de
alto o mas, ademas de RF-24 (> 720 px de ancho); mas bajos se apilan. Los
enlaces a `#contacto` siguen sin destino hasta la T10. T9
(`src/components/QuienSoy.astro` con `id="sobre-mi"` y
`src/components/ComoTrabajo.astro` con `id="como-trabajo"` y el carril de
pasos con scroll-snap y foco) hecha y validada el 16/12; no se probo el
carril con raton ni dedo, solo con teclado. T10 (`src/components/Contacto.astro`, logica de
envio portada sin cambios salvo los textos de RF-37; `tests/formulario.test.mjs`)
hecha y validada por el Inspector con Opus el 16/12 (simulando todos los casos
sin red). Decision de Hugo (16/12): el aviso del 429 queda «...Te abro tu
correo para que lo mandes desde ahi, sin esperar.» (anotado en `textos.md`).
Envio real desde el preview confirmado por Hugo el 16/12 (llego el correo). En la T13, el `og:image:alt` de privacidad (hoy escrito a mano, el de la
portada de `textos.md`) debe salir de una fuente comun con la portada.
Errata en `textos.md:235`: cita RF-61 por RF-66 (sin tocar; `specs/` solo
con peticion). Siguiente: spec 005 (lavado de cara de textos y estructura, a partir de `docs/estudio-portfolio.md` y las respuestas de Hugo de su apartado 9). El cierre tecnico de la 004 (T11-T13) queda en pausa para publicar todo junto.
**Spec 005 (18/12/2026):** aprobada; T1 a T14 hechas y validadas en
`nueva-base`, sin subir. «Estado» de Top Note y PiezaxPieza: «En
construccion...» (peticion de Hugo, 18/12). Detalle menor de la T6: a 1440 px la cifra «Más de 300» se parte
en dos lineas (a 1280 y 390 px, en una). Ya no
quedan dudas que bloqueen. El README del repo `topnote` contradice la pagina
(clave de Gemini en el navegador, +30.000 perfumes): sin tocar. El hero «Cristal» (T7b)
esta hecho y validado (`src/scripts/frasco.js`, 6.838 B con gzip); faltan las
pruebas en el preview y en moviles (lista de cierre de `tasks.md`). En movil el
frasco va a la derecha del retrato y mide 78x138 px a 390 (peticion de Hugo,
18/12). Ojo: el minificador mezcla mal `translate` y `transform` en un mismo
elemento; usar solo `transform`. El
prototipo sigue SIN COMMIT en `../hugogaliana-web-prueba-hero-2`: no borrarlo
sin su permiso. Falta el envio real
del formulario desde el preview (Hugo). Revision final en local sin fallos (18/12).
Sigue subir la rama y el cierre en el preview; Hugo
reviso la portada y pidio seguir (18/12).
 No se vuelve
a fusionar en `main` hasta el cierre de la spec (D5). Excepciones vigentes en
las pruebas: `NO_STATIC_H1`
(`/topnote`, fija), `MIGRADAS` (404, proyectos, privacidad y portada; crece en cada tarea) y
`CHECK_HERO_ASSETS=false` (T11). Direccion visual elegida: maqueta B5, paleta Tinta y papel
(`specs/004-rediseno-y-astro/referencia/`); textos nuevos en
`specs/004-rediseno-y-astro/textos.md`. La CLI de Vercel ya tiene sesion
(`npx vercel curl --deployment <url>` para el preview).

> Este fichero es una nota de trabajo, no forma parte del sitio.
> Esta excluido en `.vercelignore`. Es el punto de retomada para cualquier
> agente (Claude o Codex): mantenlo al dia al cerrar cada sesion.

---

## 1. Lo primero al volver

```bash
git fetch origin && git status          # nueva-base y main deben coincidir
npm test                                 # debe estar en verde
```

- Flujo de trabajo: `AGENTS.md`, `docs/constitution.md` y
  `docs/flujo-agentes.md`. Cambio nuevo = spec con entrevista y aprobacion,
  una tarea cada vez, implementador y validador distintos.
- Produccion es `main`: se publica con avance rapido desde `nueva-base`
  (`git push origin nueva-base:main`) despues de ver el preview de la rama.

---

## 2. Que hay publicado

| Pieza | Estado |
|---|---|
| Portada `/` | Enfoque de portfolio (spec 002): hero que presenta a Hugo, proyectos con enlace al codigo, ensamblado, «Quien soy», «Como trabajo» (el metodo, con enlaces al repo) y contacto abierto. Sin servicios, proceso, FAQ ni bloque de encargos |
| Hero | Escritorio: scrub del video. Tactil o < 900 px: clase `lite` en `<html>` e imagen fija `assets/hero-movil.jpg` (100 KB), sin animacion |
| `/proyectos/brasa-y-ascuas`, `/aperture`, `/top-note` | Pagina propia por proyecto; estilos compartidos en `assets/caso.css` |
| `/proyectos/piezaxpieza` y su bloque en la portada | Spec 003. Segundo destacado tras Brasa y Ascuas, sin enlace al codigo (repo privado). Demo en `piezaxpieza.hugogaliana.com`, que es otro proyecto de Vercel (`piezaxpieza`); responde desde el 29/09 (CNAME en IONOS, abajo) |
| `/proyectos` | Redirige a `/#proyectos` (`vercel.json`) |
| Demo de Brasa y Ascuas | `buffet.hugogaliana.com`, repo aparte `HugoGali1/TFG`, en Render. **Stripe activo en modo de prueba** (ver seccion 4) |

Borrado en esta etapa: `assets/seq/` (48 fotogramas, 804 KB) y el motor de
lienzo que los pintaba en movil.

---

## 3. Historia reciente

### 29/09/2026 · spec 003, PiezaxPieza en el portfolio

```
e999145 feat(proyectos): PiezaxPieza en la navegacion entre proyectos
6362789 feat(portada): PiezaxPieza como segundo proyecto destacado
a5ed514 feat(proyectos): pagina propia de PiezaxPieza
cc6d6f2 feat(proyectos): capturas de la demo de PiezaxPieza
07e8a01 docs(specs): 003 PiezaxPieza en el portfolio
```

- Decisiones de la entrevista: segundo destacado (Brasa y Ascuas sigue como
  proyecto principal); repo de PiezaxPieza privado, asi que sin enlace al
  codigo; demo en el subdominio; se cuenta que nacio para afiliados de
  Amazon.es y que la demo va sin afiliacion, pero no que el proyecto este
  aparcado.
- Cifras de la pagina cotejadas con el repo de PiezaxPieza el 29/09: 63
  componentes en 7 categorias, 76 paginas en la demo, 470 pruebas, 20 specs.
  Si se retoma el proyecto, no se actualizan solas.
- Siguiente proyecto en cadena, en el orden de la portada: Brasa y Ascuas,
  PiezaxPieza, Aperture, Top Note.
- T1 a T4 las implemento el orquestador (Claude, conversacion principal), sin
  implementador aparte; cada una la valido el subagente `validador`.
- Preview de `e999145`:
  https://hugogaliana-exmspm2lx-hugo-gali1-s-projects.vercel.app (protegido:
  navegador con sesion de Vercel). Revisado el 29/09: rutas 200, imagenes,
  sitemap, siguiente proyecto y documentacion en 404.

### 29/09/2026 · punto final en las listas de proyecto

```
aadce7c copy(proyectos): punto final en las listas de las paginas de proyecto
```

- A peticion de Hugo, los 46 elementos de las listas de las tarjetas (`.cell
  li`) de las cuatro paginas de proyecto llevan punto final: 15 en Brasa y
  Ascuas, 12 en PiezaxPieza, 10 en Aperture y 9 en Top Note. Antes no lo
  llevaba ninguno. Criterio para lo nuevo: **todas con punto, sin mezclar**.
- La marca de cada elemento no es un caracter del texto: es una rayita de
  acento dibujada con CSS (`.cell li::before` en `assets/caso.css`).
- Visto en el preview y publicado el mismo dia.

### 24/09/2026 · spec 002, enfoque de portfolio

```
246353d feat(portada): quitar el bloque de encargos; los encargos quedan en el contacto
5a4e95f chore(seo): titulo, descripcion y JSON-LD de portfolio, sin FAQ ni ficha de servicio
0e71e50 copy(proyectos): cerrar cada caso con el codigo o la web publicada, no con una venta
e02c65c feat(portada): seccion «Como trabajo», el metodo que se puede comprobar en el repo
885a30e feat(portada): portfolio primero, encargos como opcion y contacto abierto
5f49887 copy(hero): presentar a Hugo en lugar de vender, y el ensamblado con las mismas capas
2d6b4ff docs(specs): 002 enfoque de portfolio en lugar de pagina de venta
```

- Publico principal: empresas que contratan. Los encargos solo aparecen como
  motivo en el contacto.
- T1 la implemento Codex; se quedo sin cuota a mitad de T2 y el resto lo
  implemento el subagente `implementador` (Sonnet). Validacion con el
  `validador` de Claude en todas, por decision del usuario (Codex sin cuota).
- T6 (quitar encargos) se hizo tras ver el preview, sin implementador aparte.
- Se quito `Co-Authored-By: Claude` del historial de `main` (este repo),
  `topnote` y `TFG`; los hashes anteriores al 24/09 cambiaron.

### 23/09/2026

```
3344312 copy(proyectos): Brasa y Ascuas como «Mi TFG · Proyecto principal»
0a34ea3 feat(ensamblar): tres placas en 3D que se apilan de la base arriba
27f0313 docs(agentes): Opus 5.5 con esfuerzo medio para orquestar y redactar specs
a248f63 fix(proyectos): tarjetas al ancho de la columna de texto
24d69a3 docs(specs): 001 ensamblado en 3D y tarjetas al ancho del texto
7b112b6 feat(portfolio): pagina propia por proyecto y hero ligero en movil
361edba docs(agentes): flujo de trabajo con agentes y specs
```

- **La historia de GitHub se reescribio** el 23/09 (mismos arboles, otros
  hashes). Si un clon antiguo no casa con `origin`, no se fuerza nada: se
  recoloca con `git rebase --onto origin/<rama> <commit-viejo-equivalente>`.
- **PR #2 cerrada** (`escaparate-proyectos`): otra version de la portada y de
  las paginas de proyecto, generadas desde Markdown (`contenido/proyectos/`,
  `scripts/build-proyectos.mjs`) y con tests propios. Se descarto en favor de
  `nueva-base`. **La rama sigue en GitHub** por si se quiere recuperar algo.
- Rama local `respaldo-nueva-base-claude`: copia de seguridad del trabajo antes
  de recolocarlo; su arbol es identico al de `main`. Se puede borrar.
- Pagina de prueba de las tres propuestas del ensamblado (se eligio la A):
  https://claude.ai/artifact/G62HMkyZr9o4Tz2zEo2mmA

---

## 4. Stripe en la demo de Brasa y Ascuas

- Modo de **prueba**: nunca se cobra dinero. Tarjeta `4242 4242 4242 4242`
  (3D Secure: `4000 0025 0000 3155`). La pagina del proyecto lo indica.
- Clave publicable en `brasa-ascuas-app/src/environments/environment.prod.ts`
  (repo `TFG`, commit `8f97aad`). La secreta, `STRIPE_SECRET_KEY`, solo en las
  variables de entorno de Render (servicio `buffet-staff`).
- **Sin webhook**: la app confirma cada pago con `POST /api/payments/:id/sync`,
  que consulta el estado a Stripe. Solo se pierde el caso de cerrar el
  navegador a mitad de un Bizum.
- Comprobacion rapida: `curl https://buffet.hugogaliana.com/api/payments/config`
  debe devolver `{"stripeEnabled":true}`.
- Orden importante si se cambia de claves: la app usa Stripe con solo tener la
  publicable, asi que **primero la secreta en Render, despues la publicable**.

---

## 5. La bandera CUENTAS — leer antes de tocar Top Note

Top Note vive en el repo `topnote` (`~/orca/topnote`), con sus reglas en su
`AGENTS.md`; aqui solo queda el rewrite de `vercel.json`. Habla con **14 rutas**
de API y el despliegue publico solo tiene **una**, la de recomendaciones. Las otras trece
(`/auth/*`, `/favorites*`, `/history*`...) viven en el backend NestJS de Top
Note, **que no esta desplegado**. Por eso `const CUENTAS = false`: esconde la UI
de cuenta; favoritos e historial van contra `localStorage`.

**Cuando levantes el NestJS, `CUENTAS = true` y la UI vuelve entera.**

Cada envio a `main` de `topnote` se publica directamente en `/topnote`. Se
comprueba con `node scripts/check-topnote.mjs https://hugogaliana.com`.

---

## 6. Pendiente y mejoras no aplicadas

### Spec 003, cerrada el 29/09

Hugo aprobo los textos en el preview tal como estaban, con el bloque de
PiezaxPieza en el mismo sentido que el de Brasa y Ascuas (imagen a la
izquierda). Lista de cierre completa en
`specs/003-piezaxpieza-en-portfolio/tasks.md`.

- **CNAME en IONOS** (DNS de `hugogaliana.com`): `piezaxpieza` →
  `92def13e8ff2a577.vercel-dns-017.com`, TTL 1 hora. Lo creo Claude desde
  Chrome con la sesion que abrio Hugo (IONOS pide login: nunca lo hace un
  agente). Vercel lo dio por valido y emitio el certificado en minutos;
  `https://piezaxpieza.hugogaliana.com` responde 200 sin sesion.
- En el repo de PiezaxPieza queda por cerrar la T2 de su Spec 022 (revision
  en vivo en el subdominio), que esperaba a este DNS.
- **`piezaxpieza.es`: se queda sin usar** (decision de Hugo, opcion 1 de
  tres: sin usar, redirigir al subdominio o usarlo como direccion de la
  demo). Seria el dominio de una futura version con afiliacion; al renovarlo
  se decide si se mantiene.

### Cambios pendientes de Top Note (Hugo, 23/12)

- **Puntitos: quitados el 24/12** (rótulo «Por qué encaja» e insignias de
  porcentaje) y en produccion (`82dba17`). La barrita vertical de la razón
  y el punto del pie se quedan.
- **Spec 007 (unificacion en el repo `topnote`), aprobada el 27/12 y en curso**:
  `specs/007-unificacion-topnote/` (`tasks.md` dice por donde va). Se trabaja en
  `~/orca/topnote`, rama `unificacion`, sin subir nada hasta el OK de Hugo.
  T1 a T6 hechas y validadas. T7 preparada en local y sin publicar: la parte de
  esta web esta en la rama `topnote-externo`, copia de trabajo en
  `../hugogaliana-web-topnote` (no borrarla); los pasos, en su
  `specs/007-unificacion-topnote/cambio.md`. `topnote` fusionado en su `main` y
  subido el 29/12 (`26070b5`), con OK de Hugo. RF-27 decidido (29/12): opcion A,
  solo la canonica. Proyecto de Vercel `topnote` creado y desplegado el
  29/12 (Node 24, conectado a `main`): `https://topnote-chi.vercel.app`, sin
  diferencias con `check-topnote.mjs --propia`. Clave de Gemini puesta. Rama
  `topnote-externo` subida (`123e183`), preview
  `https://hugogaliana-j61d0ddls-hugo-gali1-s-projects.vercel.app/topnote`:
  archivos identicos, busqueda real, favoritos tras recargar, 390 px y
  escritorio, sin segunda cache (el `HIT` es el de `topnote`; al redesplegarlo
  la web se renueva al momento). RF-18: el limite cuenta la IP real y no se
  salta con cabeceras (variante 0); probado desde dos
  redes el 29/12 (iPhone con datos 200, casa 429). El contador es por instancia
  de la funcion, como antes: puede dejar pasar mas de 5. **Publicado en `main` el 29/12** (`123e183`,
  `dpl_9SPcYPQENVqBGJzbymzePAZwx8no`), sin diferencias en produccion. Copia de
  Top Note retirada de este repo en la rama `retirada-topnote` (29/12), con OK
  de Hugo para publicarla. Falta borrar la clave de Gemini del proyecto de la
  web, con OK aparte. Hugo quiere
  usuarios en `hugogaliana.com/topnote`: la 007 unifica sin cambios visibles y
  la 008 despliega el backend y los activa.
- **Arreglar el sistema de cuentas y el backend.** Hoy `CUENTAS = false`:
  favoritos e historial solo en `localStorage` del navegador, sin
  sincronizar entre dispositivos. Las 13 rutas de `/auth/*`, `/favorites*` e
  `/history*` son del backend NestJS de Top Note, sin desplegar (sección 5).
  Necesita spec propia: dónde se despliega el backend, base de datos,
  autenticación y privacidad (`src/pages/privacidad.astro`). Trabajo
  delicado: datos personales y autenticación.

### Hallazgos de la validacion de la T8 (29/12), sin tocar

- **Privacidad**: la seccion 04 de `privacidad.astro` dice que los proveedores
  son «todos ellos» y no nombra unpkg ni jsDelivr, que cargan las librerias de
  Top Note y reciben la IP. Ya pasaba antes de la 007. Se arregla nombrandolos
  o autohospedando las librerias.
- `top-note.yaml` dice que la funcion «solo acepta peticiones de la propia
  web»: acepta tambien `*.vercel.app` y localhost, y el origen se puede falsificar.
- «La IP, unos minutos»: puede seguir en memoria hasta que se recicla la funcion.
- `public/privacidad.html` se sigue citando en la constitucion (principio 5) y
  en `implementador`; hoy es `src/pages/privacidad.astro`. El principio 7 habla
  aun de «la demo».

### Mejoras

Ordenadas por impacto. Ninguna esta empezada.


- **`assets/hero-scrub.mp4`: 6,2 MB**, ahora solo lo descarga el escritorio.
  Recomprimir (AV1/H.265 o menos bitrate) es el mayor ahorro que queda.
- **`topnote/data/catalog.json`: 3,4 MB** antes de poder buscar. Partirlo en
  indice ligero + detalle bajo demanda.
- **CDNs de terceros** en Top Note (React, three, framer-motion): autohospedar
  en `/topnote/vendor/`.
- **`rank.js`**: el limite por IP se gasta antes de validar el cuerpo; moverlo
  detras. La allowlist de origen acepta cualquier `*.vercel.app`.
- **Aperture**: la pagina dice React + Vite + EmailJS, deducido del codigo
  publicado de su web; confirmarlo.
- CSS muerto menor: `.cols.dos` en `assets/caso.css`.
- Ideas de contenido: cita de Aperture, capturas de detalle por proyecto, CV en
  PDF, precios orientativos en la FAQ.

---

## 7. Mapa rapido del proyecto

```
index.html              portada, todo en un fichero (CSS y JS en linea, ~97 KB)
proyectos/*.html        una pagina por proyecto (4, con piezaxpieza.html)
assets/caso.css         estilos de las paginas de proyecto
404.html  privacidad.html  robots.txt  sitemap.xml
vercel.json             cleanUrls, redirects (/buffet, /proyectos), cache y seguridad
(Top Note y su funcion: repo `topnote`, servido por el rewrite de vercel.json)
specs/001-*/            spec 001 (cerrada) y sus tareas
assets/                 hero-scrub.mp4 (6,2 MB, solo escritorio), hero-movil.jpg, capturas
```

Formulario de contacto: Web3Forms, la access key del `<input id="w3f-key">` es
publica por diseno.
