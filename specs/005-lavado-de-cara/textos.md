# Textos finales de la web (spec 005)

Sustituye a `specs/004-rediseno-y-astro/textos.md` en todo lo que nombra
aquí: portada, páginas de proyecto y 404. La política de privacidad no
cambia (sigue la 004, RF-53 y RF-66). Lo que este documento no nombra (por
ejemplo, las etiquetas y ejemplos de los campos del formulario o los textos
alternativos de las capturas) se queda como está hoy en `nueva-base`.

Fuentes: `docs/estudio-portfolio.md` (apartados 3 a 7), las respuestas de
Hugo del 16/12/2026 (apartado 9 del estudio y encargo de la spec), el
recuento del repositorio de PiezaxPieza del 16/12/2026 y lo comprobado en
este repositorio (catálogo de la demo de Top Note: 5.000 perfumes;
`api/recommendations/rank.js`: 5 búsquedas cada 10 minutos por visitante;
`topnote/src/app.jsx`: 80 candidatos, como mucho 3 por marca).

Marcas:
- `[CONFIRMAR: …]`: dato que solo Hugo puede dar. Si no lo da, se aplica lo
  que diga la propia marca (normalmente, quitar la frase). Ninguna marca
  llega a publicarse: lo comprueba la prueba de voz (RF-30 de la spec).
- Los rótulos de enlace con «↗» abren otra pestaña, como hoy.
- Las mayúsculas de los titulares las pone el CSS: aquí van en caja normal.

---

## 0. Reglas de voz

Sustituyen a la sección 5 de la `textos.md` de la 004. Valen para cualquier
texto que la implementación necesite y este documento no traiga (nombres
accesibles, por ejemplo), que además se enseña a Hugo en el preview.

1. **Primera persona y hechos.** «Hice», «uso», «reviso». Un hecho
   comprobable (un proyecto, una cifra del repositorio, un enlace) en lugar
   de un adjetivo.
2. **Afirmar sin negar antes.** Nada de «no es X, es Y» ni «no X, sino Y».
3. **Sin eslóganes ni tríadas en serie.** Un titular dice de qué va la
   sección. No se encadenan listas de tres elementos ni frases rotundas
   seguidas.
4. **Sin preguntas retóricas ni metáforas.** «La cara en internet», «cara a
   cara», «fuegos artificiales» y similares, fuera.
5. **Frases de longitud variada y verbos sencillos.** Si una frase no se
   diría hablando, se reescribe.
6. **Lo que solo yo sabría.** Decisiones con lo que costaron («A cambio»),
   fallos medidos y lo que cambiaría.
7. **La IA, una vez.** En toda la web se nombra como herramienta solo en el
   paso 4 de «Cómo trabajo». En Top Note se nombra con naturalidad, porque
   es el producto. En ningún otro sitio (salvo la lista de servicios de
   Aperture, que son los de esa empresa).
8. **Nada sin verificar.** No aparecen disponibilidad, «autónomo», precios,
   plazos de entrega, CV, testimonios ni cifras que no salgan del
   repositorio actual.

---

## 1. Portada

### Metadatos

| Elemento | Texto |
|---|---|
| `<title>` | Hugo Galiana · Desarrollador full-stack en Valencia (sin cambios) |
| meta description | Hugo Galiana, desarrollador full-stack en Valencia. Proyectos publicados, entre ellos un sistema de pedidos por QR para un restaurante y un buscador de perfumes. Pruébalos y escríbeme. |
| `og:title` | Igual que el `<title>` |
| `og:description` | Igual que la meta description |
| `og:image:alt` | Hugo Galiana, desarrollador full-stack en Valencia. |
| `Person.description` (datos estructurados) | Igual que la meta description |
| `Person.knowsAbout` | Desarrollo web full-stack, Angular, Ionic, React, NestJS, TypeScript, C#, Java, Spring Boot, SQL, MongoDB |

### Barra

- Marca: Hugo Galiana (sin cambios).
- Menú: Proyectos / Habilidades / Quién soy / Encargos / Contacto.
- Botón móvil: Menú (sin cambios).

### Hero

- Franja: Hugo Galiana · Full-stack · Valencia (sin cambios).
- H1, en cuatro líneas:

```
Soy Hugo.
Programo
webs
y apps.
```

  Se lee como una frase: «Soy Hugo. Programo webs y apps.»
- Subtítulo: Estudié Desarrollo de Aplicaciones Multiplataforma e hice tres
  meses de prácticas programando en C#. Todo lo que enseño aquí está
  publicado y se puede probar. Busco trabajo como desarrollador y también
  hago webs y aplicaciones por encargo.
- Botones: Ver proyectos (a `#proyectos`) / Escríbeme (a `#contacto`).
- Retrato y su texto alternativo: sin cambios.

### Proyectos (cabecera)

- Titular: Proyectos.
- Texto: Todos están en línea. En la página de cada uno cuento el problema,
  las decisiones que tomé y lo que cambiaría.

Las tarjetas toman su etiqueta, texto, rasgos y enlaces de la entrada de
cada proyecto (sección 2). Rótulos de las tarjetas, sin cambios: «Ver el
proyecto →» y los enlaces de demo y código.

### Habilidades (`#habilidades`)

- Titular: Con lo que trabajo.
- Entradilla: Cada herramienta, con el sitio donde la he usado.

| N.º | Área | Líneas (herramienta — dónde) |
|---|---|---|
| 01 | Interfaz | Angular e Ionic — la carta del cliente y las pantallas de cocina y administración de Brasa y Ascuas. / React — Top Note y la web de Aperture. / Astro y TypeScript — esta web. / HTML, CSS y JavaScript sin frameworks — PiezaxPieza. |
| 02 | Servidor | NestJS — la API de Brasa y Ascuas, con avisos en tiempo real (Socket.io) y pagos con tarjeta (Stripe). / C# — la aplicación interna de Metalls del Camp, en mis prácticas. / Java y Spring Boot — [CONFIRMAR: dónde los usaste, por ejemplo «en el grado»; si no lo das, la línea queda «Java y Spring Boot» sin el «dónde»]. / Funciones serverless en Vercel — el servidor de Top Note, que guarda la clave de la API y limita las búsquedas. |
| 03 | Datos | MongoDB — Brasa y Ascuas. / SQL — [CONFIRMAR: dónde lo usaste; mismo criterio que Java]. / Python — el generador de PiezaxPieza, que monta la web desde un catálogo en JSON. |
| 04 | Pruebas | Jest — las reglas de cobro de Brasa y Ascuas. / pytest y Playwright — PiezaxPieza, con un navegador real. / Vercel — donde publico esta web, Top Note y PiezaxPieza. |

### Quién soy (`#sobre-mi`)

- Titular: Hugo Galiana Real. (sin cambios)
- Párrafo 1 (destacado): Soy desarrollador en Valencia. Estudié el Grado
  Superior en Desarrollo de Aplicaciones Multiplataforma [CONFIRMAR: año en
  que lo terminaste; si no, la frase acaba en «Multiplataforma»] y mi
  trabajo de fin de grado es Brasa y Ascuas.
- Párrafo 2: Hice las prácticas en Metalls del Camp, durante tres meses.
  Allí me encargué del mantenimiento y de cambios en la aplicación propia
  de la empresa, escrita en C#. También hice la web de Aperture
  Technologies, una empresa que forma parte de Metalls del Camp. Esa web
  sigue en uso.
- Párrafo 3: Top Note y PiezaxPieza los hice por mi cuenta [CONFIRMAR: que
  es así]. Además de lo que se ve en los proyectos, he trabajado con Java,
  Spring Boot y SQL.
- Párrafo 4 (opcional): [CONFIRMAR: un detalle personal corto, por ejemplo
  qué te gusta de programar o qué quieres aprender. Si no lo das, no hay
  párrafo 4.]

### Cómo trabajo (`#como-trabajo`)

- Titular: Cómo trabajo.
- Entradilla: Esta web sigue este proceso y su código está en GitHub.
- Pasos (título / texto):
  1. Escribo antes de programar. / Dejo por escrito qué tiene que hacer
     cada cosa y cómo voy a comprobar que lo hace. En el sector se llama
     «spec».
  2. Un commit por tarea. / Cada tarea va en su propio commit, así que el
     historial de GitHub cuenta qué cambió y cuándo.
  3. Lo miro antes de publicarlo. / Subo cada cambio a una copia de prueba
     en Vercel y lo reviso allí, en el móvil y en el ordenador.
  4. La IA, como herramienta. / Uso asistentes de IA para programar.
     Reviso y pruebo lo que escriben, y las decisiones las tomo yo.
- Nombre accesible del carril: Los cuatro pasos de cómo trabajo.
  Desplázate con las flechas del teclado.
- Enlaces: Ver el código de esta web ↗ / Leer los planes (specs) ↗ (sin
  cambios).

### Encargos (`#encargos`)

- Titular: Si tienes un proyecto.
- Texto: También hago webs y aplicaciones por encargo. Por ejemplo, la web
  de una empresa, como la de Aperture, o un sistema con pedidos, pagos y un
  panel de gestión, como Brasa y Ascuas.
- Pasos:
  1. Me escribes y me cuentas qué necesitas.
  2. Te mando por escrito qué voy a hacer, cómo comprobaremos que funciona
     y el presupuesto.
  3. Lo construyo, y no se publica hasta que le das el visto bueno.
- Botón: Cuéntame tu proyecto (a `#contacto`).
- No se añade nada más (plazo, zona, propiedad del código, precio) salvo
  que Hugo lo confirme (duda abierta 3 de la spec).

### Contacto (`#contacto`)

- Titular: Hablemos. (sin cambios)
- Entradilla: Escríbeme si tienes una oferta de trabajo o un proyecto en
  mente. Si lo prefieres, también estoy en LinkedIn y en GitHub.
  - «LinkedIn» enlaza a `https://www.linkedin.com/in/hugo-galiana-real-8a1831329/`
    y «GitHub» a `https://github.com/HugoGali1` (las del pie).
- Campos, etiquetas y ejemplos: sin cambios.
- Casilla: sin cambios («He leído y acepto la política de privacidad. Tus
  datos se usan solo para responderte a este mensaje y, si decides seguir
  adelante, para preparar y comentar contigo un presupuesto.»). Encaja con
  los encargos y con la política actual.
- Botón: Enviar mensaje (sin cambios). En curso: «Enviando...» y, en la
  línea de estado, «Enviando tu mensaje...» (sin cambios).
- Nota bajo el formulario: sin cambios («Llega directo a mi correo. Te
  respondo en menos de 24 h.»).
- Confirmación: sin cambios («Recibido. Tu mensaje ya está en mi correo. Te
  escribo en menos de 24 h.»).

Errores de validación:

| Caso | Texto |
|---|---|
| Falta el nombre | Escribe tu nombre para poder responderte. |
| Correo no válido | Revisa el correo: sin él no puedo responderte. (sin cambios) |
| Mensaje de menos de 10 caracteres | Cuéntame un poco más, aunque sea en dos líneas. |
| Casilla sin marcar | Marca la casilla de la política de privacidad para poder enviarlo. (sin cambios) |

Avisos de fallo (todos abren el correo del visitante con el mensaje ya
escrito, como hoy):

| Caso | Texto |
|---|---|
| Clave de Web3Forms ausente o inválida | Ahora mismo no puedo enviarlo desde aquí. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí. |
| 25 s sin resolverse | El envío se ha quedado a medias. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí. (sin cambios) |
| Respuesta 429 | Se han enviado demasiados mensajes seguidos desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar. (sin cambios) |
| Otra respuesta | No he podido confirmar que el mensaje haya llegado. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí. (El motivo técnico solo va a la consola.) |
| 20 s sin respuesta | El servidor de correo tarda demasiado en contestar. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí. (sin cambios) |
| Sin conexión | No hay conexión con el servidor de correo. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí. (sin cambios) |

### Pie

Sin cambios («© 2026 Hugo Galiana Real · Valencia», GitHub, LinkedIn, un
enlace por proyecto en el orden nuevo y Privacidad).

---

## 2. Páginas de proyecto

Orden nuevo (decisión D2 de la spec): 1 Brasa y Ascuas, 2 Aperture
Technologies, 3 Top Note, 4 PiezaxPieza.

Rótulos fijos de las secciones, en este orden:
1. «El problema» (en Aperture, «El encargo»).
2. «Qué hace».
3. «Pruébalo tú» (solo Brasa y Ascuas).
4. «Tecnología».
5. «Decisiones» (como mucho tres, cada una con su «A cambio» si lo tiene).
6. «Qué cambiaría».

Tabla «Qué es / Mi papel / Tecnología / Estado», ruta «Proyectos /
<nombre>» y banda «Siguiente proyecto»: sin cambios de forma. Textos
alternativos de las capturas: sin cambios. Los avisos (`note`) van dentro de
la sección que se indica.

Longitud objetivo del cuerpo (entradilla, tabla, secciones y banda final):
400 a 600 palabras; Brasa y Ascuas, hasta 700; Aperture, desde 300, porque
no se rellena sin datos; PiezaxPieza, de 250 a 450 (D3 de la spec).
Recuento aproximado de estos textos: Brasa y Ascuas, unas 700; Aperture,
unas 370 (más lo que añadan los `[CONFIRMAR]`); Top Note, unas 580;
PiezaxPieza, unas 390.

### 2.1 Brasa y Ascuas

**Tarjeta**
- Etiqueta: Mi trabajo de fin de grado · Proyecto principal (sin cambios)
- Texto: Sistema de pedidos para un restaurante de buffet. El cliente
  escanea el QR de su mesa, pide y paga desde el móvil, y el pedido sale en
  la pantalla de cocina.
- Rasgos: Pedidos por QR / Pago con tarjeta y móvil (Stripe) / Avisos a
  cocina al momento / Panel para el dueño
- Enlaces: Probar la demo ↗ / Ver el código en GitHub ↗

**Metadatos**
- `<title>`: Brasa y Ascuas · Pedidos por QR para restaurantes · Hugo Galiana (sin cambios)
- description: Sistema de pedidos para un restaurante de buffet: el cliente
  pide y paga desde el móvil con el QR de su mesa y la cocina recibe el
  pedido en su pantalla. Trabajo de fin de grado de Hugo Galiana.
- og:title: sin cambios.
- og:description: Pedir y pagar desde el móvil con el QR de la mesa, y la
  cocina lo recibe en su pantalla. Un proyecto de Hugo Galiana.
- Datos estructurados, description: sin cambios.

**Cabecera**
- Entradilla: Sistema de pedidos para un restaurante de buffet libre. El
  cliente pide y paga desde el móvil. En cocina, cada pedido aparece en una
  pantalla, y el dueño sigue las ventas del día en un panel.
- Botones: Probar la demo ↗ / Ver el código ↗ (sin cambios)

**Tabla**
- Qué es: Pedidos, cocina y cobro para restaurante
- Mi papel: Todo: diseño, pantallas, servidor y publicación
- Tecnología: Ionic · Angular · NestJS · MongoDB
- Estado: Publicado, con demo guiada

**01 El problema**

En un buffet libre con carta, el camarero toma nota, la lleva a cocina,
vuelve para preguntar el punto de la carne y al final calcula a mano qué
entra en el precio del buffet y qué se cobra aparte. En cada paso se puede
equivocar, y es tiempo que no pasa atendiendo.

Quería que el pedido llegara solo de la mesa a la cocina, que la cuenta se
calculara sola y que el dueño viera cómo va la noche sin preguntar a nadie.

**02 Qué hace**

Es una sola aplicación. Cada papel (cliente, cocina, camarero y
administrador) entra con su acceso y ve solo lo suyo. Estas son las tres
vistas principales.

| Rótulo | Título | Puntos |
|---|---|---|
| Cliente | Pide y paga desde la mesa | Un QR fijo por mesa: al escanearlo abres la sesión o te unes a la de tus acompañantes. / Eliges la tarifa de buffet y la carta marca qué entra y qué es extra. / Un aviso en el móvil cuando tu plato está listo. / Pago con tarjeta, Apple Pay, Google Pay o Bizum. / En español y en inglés. |
| Cocina | Los pedidos entran solos | Cada pedido nuevo suena y cambia el título de la pestaña, aunque esté en segundo plano. / Estados por plato con el lenguaje de cocina: «Poner en brasa», «Servir». / Si se cae la red, se reconecta sola sin recargar la página. |
| Administración | La noche, en un panel | Mesas, platos y tarifas, con los precios editables en la propia tabla. / Si se agota un plato, se apaga y la cocina y la carta lo saben al momento. / Pedidos, ingresos y valoración media del día. |

**03 Pruébalo tú**

La demo es una visita guiada en tres pasos: siéntate en una mesa, abre la
cocina y abre la administración. Cada paso se abre en una pestaña, así que
puedes pedir como cliente y ver cómo el pedido entra en cocina y cambia las
cifras del día.

Aviso: Los pagos van con Stripe en modo de prueba y no se cobra nada. Para
pagar, usa la tarjeta `4242 4242 4242 4242` con cualquier fecha futura y
cualquier CVC.

Botón del aviso: Abrir la demo ↗

**04 Tecnología**

La app del cliente y la del personal comparten una base en Ionic y Angular
que funciona en el navegador y se puede empaquetar para iOS y Android.

| Parte | Herramienta | Detalle |
|---|---|---|
| Interfaz | Ionic 8 + Angular 20 | rutas con carga diferida, acceso por rol |
| API | NestJS 11 | datos validados en cada endpoint, documentación Swagger |
| Datos | MongoDB con Mongoose | agregaciones para las cifras del panel |
| Tiempo real | Socket.io | una sala por mesa, vuelve a entrar sola al reconectar |
| Acceso | JWT + Passport | cliente, cocina, camarero y administrador |
| Pagos | Stripe Payment Element + webhook | — |
| Pruebas | Jest | las reglas de cobro del buffet |

**05 Decisiones**

1. **Un QR fijo por mesa.** El restaurante imprime los códigos una vez. Si
   la mesa ya está abierta, quien escanea se une a ella, así que quien llega
   tarde pide en la misma cuenta.
   A cambio: cualquiera con una foto del QR podría abrir sesión. Lo frena
   que hay que estar sentado en la mesa.
2. **La cuenta la calcula el servidor.** Para cada plato, el servidor
   decide si lo cubre el buffet o se cobra aparte. El móvil solo enseña el
   resultado, así que nadie puede cambiar un precio desde su teléfono.
   A cambio: más lógica en la API. Por eso es la parte que tiene pruebas
   automáticas.
3. **Cobro real, con un simulador de respaldo.** Los pagos van por Stripe
   de verdad y se confirman con un webhook. Si el entorno no tiene claves,
   entra un modo simulado, para que la demo no se quede parada en el paso de
   pagar.

**06 Qué cambiaría**

Haría que el QR cambiara con cada sesión, para que una foto del código no
sirva para abrir la mesa desde fuera. [CONFIRMAR: si cambiarías algo más;
si no, se queda esta frase sola.]

**Banda final**
- Titular: El código está en GitHub.
- Texto: La app del cliente y del personal, y la API.
- Botón: Ver el código ↗ (a `https://github.com/HugoGali1/TFG`)

### 2.2 Aperture Technologies

**Tarjeta**
- Etiqueta: Prácticas en Metalls del Camp · En uso
- Texto: La web de Aperture Technologies, una empresa de software para la
  gestión de residuos que forma parte de Metalls del Camp. La diseñé y la
  programé durante mis prácticas, y sigue en uso.
- Rasgos: ninguno (como hoy).
- Enlaces: Visitar la web ↗

**Metadatos**
- `<title>`: Aperture Technologies · Web corporativa · Hugo Galiana (sin cambios)
- description: La web corporativa de Aperture Technologies, empresa de
  software para la gestión de residuos. Diseñada y programada por Hugo
  Galiana durante sus prácticas. Sigue en uso.
- og:title: sin cambios.
- og:description: Web corporativa de una empresa de software para la
  gestión de residuos, hecha por Hugo Galiana durante sus prácticas.
- Datos estructurados, description: sin cambios.

**Cabecera**
- Entradilla: La web de Aperture Technologies. La diseñé y la programé
  durante mis tres meses de prácticas en Metalls del Camp, la empresa de la
  que forma parte.
- Botón: Visitar la web ↗

**Tabla**
- Qué es: Web corporativa de una empresa de software
- Mi papel: Diseño, desarrollo y publicación
- Tecnología: React · Vite · EmailJS
- Estado: En uso

**01 El encargo**

Aperture hace software para empresas de gestión de residuos. Necesitaba una
web que explicara rápido qué hace, para quién y cómo contactar.
[CONFIRMAR: si quieres añadir en una frase qué te pidió el equipo; si no,
no se añade nada.]

Fue un encargo dentro de mis prácticas. El resto del tiempo lo dediqué a la
aplicación interna de Metalls del Camp, en C#.

**02 Qué hace**

La web completa, desde la estructura hasta la publicación. Está en
[aperturetechnologies.es](https://aperturetechnologies.es) y sigue en uso.

| Rótulo | Título | Puntos |
|---|---|---|
| Contenido | Qué hace la empresa | Servicios: desarrollo a medida, aplicaciones progresivas, plataformas SaaS, datos e IA y consultoría técnica. / Misión, visión y forma de trabajar del equipo. |
| Contacto | Formulario | Cada campo se valida por separado y el error sale junto al campo que falla. / El mensaje llega al correo de la empresa. / Confirmación al enviar y aviso si algo falla. / Hay que aceptar la política de privacidad antes de enviar. |
| Legal | Textos legales | Aviso legal. / Política de privacidad. / Política de cookies. |

**03 Tecnología**

Es una aplicación de una sola página en React, compilada con Vite en unos
pocos archivos estáticos. Se sirve tal cual, sin servidor propio, así que
alojarla cuesta poco y no hay nada que mantener detrás.

| Parte | Herramienta | Detalle |
|---|---|---|
| Interfaz | React | componentes propios, sin plantilla |
| Compilación | Vite | salida estática, vale para cualquier alojamiento |
| Formulario | EmailJS | envío al correo sin servidor propio |
| Tipografía | Outfit + JetBrains Mono | — |

**04 Decisiones**

1. **Sin servidor que mantener.** Una web corporativa cambia poco. Montarle
   un servidor solo para el formulario sería una máquina más que vigilar y
   pagar, así que el envío va por un servicio externo y la web entera es
   estática.
   A cambio: el formulario depende de ese servicio y de su cupo de envíos,
   que da de sobra para los mensajes que recibe una empresa así.
2. **El logo, en CSS.** Dibujé el símbolo de Aperture con un cuadrado de
   degradado y un marco por dentro. Se ve nítido en cualquier pantalla y,
   para cambiarle el color, se toca una línea.

**05 Qué cambiaría**

[CONFIRMAR: qué cambiarías de la web de Aperture si la hicieras hoy, en una
o dos frases. Si no lo das, la sección se quita y la página queda con
cuatro secciones; es la única excepción a los rótulos fijos.]

**Banda final**
- Titular: La web sigue publicada.
- Texto: Es la que usa hoy Aperture Technologies.
- Botón: Visitar la web ↗

### 2.3 Top Note

**Tarjeta**
- Etiqueta: Con inteligencia artificial (sin cambios)
- Texto: Buscador de perfumes en el que escribes lo que buscas con tus
  palabras. El navegador filtra el catálogo y una IA (Google Gemini) elige
  entre 80 candidatos y explica por qué. La demo trae 5.000 perfumes.
- Rasgos: ninguno (como hoy).
- Enlaces: Probar la demo ↗ / Ver el código ↗

**Metadatos**
- `<title>`: Top Note · Buscador de perfumes con IA · Hugo Galiana (sin cambios)
- description: Top Note: describes con tus palabras el perfume que buscas y
  una inteligencia artificial te recomienda con razones. Demo con 5.000
  perfumes.
- og:title: sin cambios.
- og:description: Describes lo que buscas con tus palabras y una IA te
  recomienda con razones. Demo con 5.000 perfumes.
- Datos estructurados, description: Buscador de fragancias en lenguaje
  natural: prefiltra un catálogo de 5.000 perfumes y una IA recomienda con
  razones.

**Cabecera**
- Entradilla: sin cambios («Un buscador de perfumes que entiende lo que le
  pides con tus palabras. Escribes «algo amaderado y cálido para el
  invierno, parecido a Baccarat Rouge» y te devuelve una selección
  razonada: qué notas tiene cada uno y por qué encaja contigo.»)
- Botones: Probar la demo ↗ / Ver el código ↗

**Tabla**
- Qué es: Recomendador en lenguaje natural
- Mi papel: Datos, búsqueda, IA, pantallas y publicación
- Tecnología: React · Gemini · Vercel [CONFIRMAR: si se añade «Python»,
  que hoy figura y no se ha podido comprobar en este repositorio]
- Estado: Demo pública con 5.000 perfumes

**01 El problema**

Los buscadores de tienda funcionan con filtros: marca, precio, familia
olfativa. Pero cuando buscas un perfume piensas en cosas como «algo fresco
para la oficina que no sea el típico» o «uno como el que llevaba mi padre,
pero más dulce». Top Note convierte esa frase en una búsqueda.

**02 Qué hace**

Mandar todo el catálogo a una IA en cada búsqueda sería lento y caro. Por
eso la búsqueda va en dos pasos: el navegador reduce el catálogo a unos
pocos candidatos y solo esos llegan al modelo, que elige y explica.

Cifras:
- 5.000 — perfumes en la demo
- 80 — candidatos que llegan a la IA en cada búsqueda

| Rótulo | Título | Puntos |
|---|---|---|
| 1 · Entender | Lee tu frase | Aplica los filtros que marques: familia, género, temporada. / Detecta los perfumes que nombras («como Sauvage») y usa sus notas como referencia. / Traduce palabras de todos los días a acordes: «oficina» es fresco y limpio; «dulce», vainilla y gourmand. |
| 2 · Preseleccionar | Se queda con los mejores | Puntúa cada perfume por coincidencias y por valoración. / Como mucho tres por marca, para no devolver ocho de la misma casa. / Los 80 mejores pasan a la IA. |
| 3 · Recomendar | La IA elige y explica | Google Gemini reordena los candidatos como lo haría un perfumista. / Responde con un formato fijo, así que la interfaz nunca recibe texto roto. / Cada recomendación llega con sus notas y el porqué. |

Aviso: La demo no tiene cuentas de usuario: tus favoritos y tu historial se
guardan solo en tu navegador. No escribas datos personales en la búsqueda,
porque se envía a Google Gemini.

Botón del aviso: Abrir la demo ↗

**03 Tecnología**

| Parte | Herramienta | Detalle |
|---|---|---|
| Datos | Catálogo en JSON | notas, acordes, valoraciones y perfumes parecidos [CONFIRMAR: cómo preparaste el catálogo y con qué; el de la demo enlaza a fichas de Fragrantica y Parfumo] |
| Interfaz | React | scroll infinito, favoritos e historial |
| 3D | Three.js | un frasco dibujado cuando no hay foto oficial |
| IA | Google Gemini | respuesta con un esquema fijo |
| Servidor | Función serverless en Vercel | guarda la clave y limita el uso |
| Cuentas | NestJS + JWT | preparadas, apagadas en la demo |

**04 Decisiones**

1. **La clave de la IA nunca llega al navegador.** Las búsquedas pasan por
   una función en el servidor que guarda la clave de Gemini. Además limita a
   cada visitante a cinco búsquedas cada diez minutos y solo acepta
   peticiones de la propia web.
   A cambio: un paso más en cada búsqueda. Merece la pena: una clave
   expuesta es una factura sin techo.
2. **Filtrar antes de preguntar.** El modelo solo ve 80 candidatos. Así
   responde antes, cuesta menos por búsqueda y no puede recomendar un
   perfume que no existe.
   A cambio: si el filtro previo descarta algo bueno, la IA no llega a
   verlo. Por eso lo afiné con sinónimos y perfumes de referencia.
3. **Medir antes de dar algo por arreglado.** Algunas recomendaciones
   desaparecían sin dar error. Los identificadores largos se recortaban al
   enviarlos al modelo y después no casaban con el catálogo. Antes del
   arreglo llegaban 0 de 8; después, 8 de 8.

**05 Qué cambiaría**

Encendería las cuentas de usuario, que ya están hechas y apagadas en la
demo, para que los favoritos no se queden en un solo navegador.
[CONFIRMAR: que esto es lo que cambiarías; si no, tu frase.]

**Banda final**
- Titular: El código está en GitHub.
- Texto: El buscador y el servidor. [CONFIRMAR: si el repositorio incluye
  también la preparación del catálogo; si es así, «El buscador, la
  preparación del catálogo y el servidor.»]
- Botón: Ver el código ↗ (a `https://github.com/HugoGali1/topnote`)

### 2.4 PiezaxPieza

Proyecto menor (D3 de la spec): página más corta y tono sencillo. No se dice
que está inactivo; la afiliación se cuenta en una frase.

**Tarjeta**
- Etiqueta: Proyecto personal (sin cambios)
- Texto: Web de comparativas de componentes de PC. Un script en Python
  genera todas las páginas desde un catálogo en JSON, y un comparador pone
  de dos a cuatro piezas una al lado de otra.
- Rasgos: Comparador de 2 a 4 piezas / Datos con fuente / Más de 300
  pruebas automáticas
- Enlaces: Probar la demo ↗ (a `https://piezaxpieza.hugogaliana.com`)

**Metadatos**
- `<title>`: PiezaxPieza · Comparativas de componentes de PC · Hugo Galiana (sin cambios)
- description: Una web para comparar componentes de PC: 58 componentes con
  la fuente de cada dato y un comparador. Un proyecto de Hugo Galiana.
- og:title: sin cambios.
- og:description: 58 componentes de PC con la fuente de cada dato, notas
  que se pueden comparar y un comparador. Un proyecto de Hugo Galiana.
- Datos estructurados, description: Web de comparativas de componentes de
  PC, con la fuente de cada dato, notas comparables y un comparador.

**Cabecera**
- Entradilla: Web de comparativas de componentes de PC. Cada componente
  tiene su ficha, con sus características y la fuente de cada dato, y su
  nota se calcula con la misma fórmula que el resto de su categoría.
- Botón: Probar la demo ↗

**Tabla**
- Qué es: Comparativas y guías de compra de hardware
- Mi papel: Proyecto personal [CONFIRMAR: si quieres describir tu papel de
  otra forma; no se dice nada sobre qué partes escribió un asistente]
- Tecnología: Python · JavaScript · Playwright
- Estado: Demo pública

**01 El problema**

Para elegir un procesador o una gráfica hay que cruzar fichas de
fabricante, pruebas de rendimiento y reseñas, cada cosa en una web
distinta. PiezaxPieza lo junta en una ficha por componente. La pensé para
el programa de afiliados de Amazon.es, y la demo va sin enlaces de
afiliado.

**02 Qué hace**

Cifras:
- 58 — componentes en 7 categorías
- 72 — páginas generadas desde un solo catálogo
- Más de 300 — pruebas automáticas

Puntos (lista simple, sin columnas):
- Una ficha por componente, con sus puntos fuertes y débiles y las fuentes
  de sus datos: fichas de fabricante, PassMark, 3DMark, Tom's Hardware y,
  en las fuentes de alimentación, Cybenetics.
- Lo que no se puede verificar se deja vacío y la web muestra «—».
- Listados por categoría que se pueden ordenar.
- Un comparador de dos a cuatro componentes, con el mejor valor de cada fila
  resaltado.

**03 Tecnología**

Cada producto es un registro del catálogo y el generador escribe sus
páginas, así que añadir un componente no obliga a tocar HTML. Antes de
publicar, las pruebas generan la web en una carpeta temporal y la revisan,
incluido el comparador en un navegador sin ventana.

| Parte | Herramienta | Detalle |
|---|---|---|
| Datos | Un catálogo en JSON | categorías, componentes y guías |
| Generador | Python | solo con la biblioteca estándar |
| Web | HTML, CSS y JavaScript sin frameworks | el contenido ya está en el HTML |
| Pruebas | pytest + Playwright | Chromium sin ventana para el comparador y los menús |

**04 Decisiones**

1. **Notas sobre una escala fija.** Cada nota se calcula con la misma
   fórmula para toda la categoría y sobre una escala fija. Así la nota de un
   componente no cambia cuando se añade otro.
2. **Ningún precio en la web.** Los precios de Amazon cambian cada día, y
   actualizarlos de forma automática exige la API oficial de afiliados, que
   pide diez ventas en los últimos 30 días. Cada ficha enlaza a Amazon para
   ver el precio del momento.
   A cambio: el precio se mira fuera de la web.

**05 Qué cambiaría**

[CONFIRMAR: qué cambiarías, en una o dos frases. Propuesta a partir de la
decisión de los precios: «Si tuviera ventas, usaría la API de afiliados
para enseñar el precio en cada ficha.» Si no das ninguna, se usa la
propuesta solo si la apruebas; si no, la sección se quita, como en
Aperture.]

**Banda final**
- Titular: La demo está publicada.
- Texto: Las 72 páginas y el comparador, tal como salen del generador.
- Botón: Abrir la demo ↗

---

## 3. Página 404

- `<title>` y description: sin cambios.
- Titular: Esta página no existe. (sin cambios)
- Texto: Puede que el enlace esté roto o que la página haya cambiado de
  sitio. Desde el inicio llegas a todo en dos clics.
- Botones: Volver al inicio / Escríbeme (sin cambios).
- «Quizá buscabas»: Proyectos / Top Note (sin cambios).

---

## 4. Frases que no deben aparecer

Lista que comprueba la prueba de voz (RF-29 de la spec), sin distinguir
mayúsculas, en el texto de todas las páginas publicadas fuera de `/topnote`
(texto visible, `<title>`, metas y datos estructurados) y en las cadenas del
JS propio de la portada (avisos del formulario):

- de principio a fin
- sin intermediarios
- le doy salida
- cara a cara
- su cara en internet
- cliente real
- fuegos artificiales
- pesa cero
- no es una imagen
- un registro, no una página
- nadie piensa así
- construido, publicado, funcionando
- todo conectado
- lo que ves y utilizas
- lo que hace que todo funcione
- para quien quiera el detalle técnico
- decisiones que tomé, y por qué
- así trabajo, y puedes comprobarlo
- en persona
- sin tecnicismos
- agentes de ia
- de cero
- tres caras
- sirve para cualquier catálogo
- , a la vista.
- la demo, abierta
- la web, en producción
- no está configurado todavía
- no he podido confirmar la entrega
- no es culpa tuya
- 30.000
- disponible
- autónomo
- descargar cv
- 470 comprobaciones
- 470 pruebas
- 63 componentes
- 76 páginas
- 20 specs
- postgresql
