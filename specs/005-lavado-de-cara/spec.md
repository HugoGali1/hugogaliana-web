# Spec 005 — Lavado de cara de textos y estructura del portfolio

## Contexto y objetivo
La spec 004 cambió el diseño (maqueta B5, paleta Tinta y papel) y pasó la
web a Astro. En `nueva-base` está hecha hasta la T10. Sus textos, sin
embargo, tienen los rasgos que señala `docs/estudio-portfolio.md`
(apartado 3): eslóganes («Construido, publicado, funcionando»),
abstracciones («Lo que hace que todo funcione»), frases que nadie diría
(«le doy salida»), dos pasos del método dedicados a la IA y cifras que ya
no cuadran con los repositorios (63 componentes, «+30.000 fragancias»).
Además, la web no dice qué busca Hugo ni enseña su experiencia en
prácticas.

El objetivo es que la portada y las páginas de proyecto digan, con hechos
comprobables y voz natural en primera persona:
- que Hugo busca **empleo y encargos**, con dos llamadas a la acción y un
  bloque corto de encargos;
- qué ha hecho, empezando por los proyectos;
- con qué trabaja, cada herramienta ligada al sitio donde la usó, incluidas
  sus prácticas en Metalls del Camp (C#);
- cómo trabaja, con una sola mención a la IA como herramienta.

Se mantiene el sistema visual de la 004 (tokens, tipos, barra, pie,
paneles, carril, formulario): esta spec cambia textos, el orden y el número
de bloques y el contenido de la colección de proyectos. La única pieza
visual nueva es el frasco «Cristal» del hero (D13, RF-42 a RF-55). Los
textos finales están en [`textos.md`](textos.md).

**Base de hechos.** El estudio (apartados 3 a 7), las respuestas de Hugo
del 16/12/2026 (apartado 9 del estudio y encargo de la spec, que mandan
sobre el estudio), el recuento del repositorio de PiezaxPieza del
16/12/2026 (58 componentes en 7 categorías, 72 páginas, 18 specs y 325
funciones de prueba) y lo comprobado en este repositorio (catálogo de la
demo de Top Note con 5.000 perfumes; 5 búsquedas cada 10 minutos por
visitante en `api/recommendations/rank.js`; 80 candidatos y como mucho 3
por marca en `topnote/src/app.jsx`).

## Relación con la spec 004
La 004 sigue vigente en todo lo que no se nombra aquí (sistema visual,
formulario, colección como contenido, rutas, SEO, analítica, privacidad,
movimiento, lo que no se publica). La 004 no se edita: esta tabla es la
que vale.

| RF de la 004 | Qué pasa | Por |
|---|---|---|
| RF-6 (enlaces de la barra) | Sustituido | RF-6 de la 005 |
| RF-12 (fuente de los textos) | Sustituido para portada, proyectos y 404: la fuente es la `textos.md` de la 005. Privacidad sigue con la 004. | RF-1 |
| RF-13 (lo no nombrado se conserva) | Ajustado: se conserva lo que publica hoy `nueva-base` | RF-2 |
| RF-14 (H1 «de principio a fin») | Sustituido | RF-8 |
| RF-15 (franja y subtítulo) | Ajustado: misma franja, subtítulo nuevo | RF-9 |
| RF-16 (un solo botón en el hero) | Sustituido: dos botones | RF-10 |
| RF-17 (retrato) | Sigue | — |
| RF-18, RF-19 (cinta «Con lo que trabajo») | Sin efecto | RF-5 |
| RF-20 (tres capas) | Sustituido por el bloque de habilidades | RF-15 a RF-17 |
| RF-21 (banda de cierre) | Sin efecto | RF-5 |
| RF-22 (cabecera de proyectos) | Sustituido | RF-12 |
| RF-23 a RF-25 (paneles, fijado y apilado) | Siguen | — |
| RF-26 (Quién soy) | Sustituido | RF-18 |
| RF-27 (Cómo trabajo, cinco pasos) | Sustituido | RF-19 |
| RF-28, RF-29 (carril con scroll-snap y foco) | Siguen, con cuatro pasos | RF-20 |
| RF-30 (contacto) | Ajustado: entradilla nueva con LinkedIn y GitHub | RF-23 |
| RF-31 (sin vídeo ni ensamblado) | Ajustado: sigue sin vídeo ni ensamblado, pero se admite el frasco animado del hero y su reacción al desplazamiento mientras el hero está a la vista (D13) | RF-42 a RF-50 |
| RF-32, RF-33, RF-35, RF-36, RF-38, RF-39 (formulario) | Siguen | RF-28 |
| RF-34 (errores de validación) | Ajustado: cambian dos mensajes | RF-24, RF-25 |
| RF-37 (avisos de fallo) | Ajustado: cambian dos avisos y el motivo técnico sale de la página | RF-26, RF-27 |
| RF-40 (datos de cada proyecto) | Ajustado: el aviso pasa a ser un bloque del cuerpo | RF-35 |
| RF-41 (construcción que falla) | Sigue, más el límite de decisiones | RF-34 |
| RF-43 (colores de los proyectos) | Ajustado: Top Note en tinta, PiezaxPieza en fondo | RF-14 |
| RF-44 (orden de los proyectos) | Sustituido | RF-13 |
| RF-45 («Proyecto principal» solo en Brasa) | Sigue | — |
| RF-48 (secciones y rótulos de las páginas) | Sustituido | RF-33 |
| RF-50 (banda final) | Ajustado: textos nuevos | RF-36 |
| RF-52 (404) | Ajustado: texto nuevo | RF-40 |
| RF-54 (entrada de 1 s como máximo) | Sigue para los bloques que aparecen; la entrada del frasco (unos 1,5 s) es aparte y no retrasa ningún bloque (D13) | RF-46 |
| RF-55 (movimiento reducido) | Ajustado: ya no hay cinta que parar, y el frasco queda quieto en su pose de reposo | RF-5, RF-51 |
| RF-56 (sin JS, todo visible) | Sigue: sin JS se ve el frasco SVG estático, que también enlaza a `/topnote` | RF-52 |
| RF-73 (sin vídeo ni `hero-*.jpg`) | Sigue: el frasco no añade archivos a `public/assets/` | RF-55 |
| Requisitos no funcionales, rendimiento (D3) | Ajustado: el JS propio de la portada incluye el frasco, con el presupuesto de «Rendimiento del hero» | D13 |
| «Fuera de alcance»: animaciones ligadas al scroll | Ajustado: solo la del frasco (RF-50) | D13 |
| RF-63 (metadatos) | Sigue, con los textos de la 005 | RF-1 |
| RF-64 (`og.jpg` nueva) | Ajustado: muestra el H1 nuevo | RF-41 |
| RF-65 (datos estructurados) | Ajustado: `description` y `knowsAbout` nuevos | RF-39 |
| `textos.md` de la 004 | Sustituida en portada, proyectos y 404; su sección 5 (voz) la sustituye la sección 0 de la `textos.md` de la 005 | RF-1 |

Tareas de la 004 en pausa (T11 limpieza y caché, T12 `DESIGN.md`, T13
`og.jpg`): se hacen **después** de las tareas de contenido de esta spec,
con los ajustes de `tasks.md`, y las dos specs se cierran y se fusionan en
`main` juntas (D5 de la 004 y D8 de esta).

## Usuarios / actores
- Persona de una empresa que evalúa a Hugo para contratarlo (primera
  lectura).
- Persona o negocio que quiere encargarle una web o una aplicación
  (segunda lectura).
- Visitante que llega a un proyecto concreto desde un enlace o un buscador.
- Hugo, que revisa y aprueba los textos.

## Historias de usuario
- H1: Como persona que contrata quiero saber en la primera pantalla qué
  estudió Hugo, dónde ha trabajado y qué busca, y llegar a sus proyectos con
  un clic.
- H2: Como persona que contrata quiero ver cada herramienta junto al
  proyecto o el trabajo donde Hugo la usó.
- H3: Como cliente posible quiero saber qué tipo de encargos hace y qué
  pasos seguiremos, y escribirle desde ahí.
- H4: Como visitante de un proyecto quiero leer en unos minutos el
  problema, qué hace, con qué está hecho y las decisiones.
- H5: Como cualquier visitante quiero que lo que leo sea comprobable y no
  suene a texto de relleno.

## Requisitos funcionales (criterios de aceptación en EARS)

### Textos
- RF-1: EL SISTEMA tomará de `specs/005-lavado-de-cara/textos.md` todo el
  texto visible, los metadatos (`<title>`, descripción, Open Graph,
  `og:image:alt` y datos estructurados), los rótulos de botones y enlaces y
  los avisos del formulario de la portada, de las páginas de proyecto y de
  la 404. Se verifica cotejando el texto de cada página del preview con
  `textos.md`.
- RF-2: DONDE `textos.md` de la 005 diga «sin cambios» o no nombre un
  texto, EL SISTEMA conservará el que publica hoy la rama `nueva-base` en
  ese lugar (incluidos los textos alternativos de las imágenes y las
  etiquetas de los campos del formulario).
- RF-3: SI un texto de `textos.md` lleva una marca `[CONFIRMAR: …]` que Hugo
  no ha respondido al implementar su tarea, ENTONCES EL SISTEMA publicará la
  alternativa que indica la propia marca (en general, la frase sin el dato
  o sin la frase).

### Portada: estructura y barra
- RF-4: EL SISTEMA mostrará la portada con estos bloques y en este orden:
  hero, proyectos (`#proyectos`), habilidades (`#habilidades`), quién soy
  (`#sobre-mi`), cómo trabajo (`#como-trabajo`), encargos (`#encargos`) y
  contacto (`#contacto`).
- RF-5: EL SISTEMA no mostrará en la portada la cinta de tecnologías, las
  tres capas ni la banda de cierre «Todo conectado…».
- RF-6: EL SISTEMA mostrará en la barra de todas las páginas los enlaces
  Proyectos, Habilidades, Quién soy, Encargos y Contacto, en ese orden,
  apuntando a `/#proyectos`, `/#habilidades`, `/#sobre-mi`, `/#encargos` y
  `/#contacto`.
- RF-7: MIENTRAS la ventana mida más de 720 px de ancho, EL SISTEMA
  mostrará los cinco enlaces de la barra en una sola línea, sin
  desbordamiento horizontal (comprobado a 721 px y a 1440 px).

### Hero
- RF-8: EL SISTEMA mostrará un H1 en tres líneas a gran escala, «Soy Hugo
  Galiana,», «desarrollador» y «full-stack.», que los lectores de pantalla
  leen como una sola frase: «Soy Hugo Galiana, desarrollador full-stack.»
  (D12).
- RF-9: EL SISTEMA mostrará encima del H1 la franja «Hugo Galiana ·
  Full-stack · Valencia» y, bajo él, el subtítulo de `textos.md`.
- RF-10: EL SISTEMA mostrará en el hero dos botones: «Ver proyectos», con
  el estilo principal, que lleva a `#proyectos`, y «Escríbeme», con el
  estilo de línea, que lleva a `#contacto`.

### Proyectos
- RF-11: EL SISTEMA no mostrará en ninguna página un enlace a un CV ni una
  línea de disponibilidad.
- RF-12: EL SISTEMA mostrará la sección de proyectos con el titular
  «Proyectos.» y la entradilla de `textos.md`.
- RF-13: EL SISTEMA ordenará los proyectos en la portada, el pie y la
  cadena «Siguiente proyecto» así: Brasa y Ascuas, Aperture Technologies,
  Top Note, PiezaxPieza.
- RF-14: EL SISTEMA asignará como campo de color acento a Brasa y Ascuas,
  papel a Aperture, tinta a Top Note y fondo a PiezaxPieza, de modo que dos
  paneles seguidos de la portada no compartan color ni sean los dos claros
  de papel y fondo.

### Habilidades
- RF-15: EL SISTEMA mostrará la sección de habilidades con el titular «Con
  lo que trabajo.», su entradilla y cuatro bandas numeradas del 01 al 04
  (Interfaz, Servidor, Datos y Pruebas), cada una con sus líneas
  «herramienta — dónde» de `textos.md`.
- RF-16: EL SISTEMA no mostrará en las habilidades niveles, barras,
  porcentajes, años de experiencia ni logotipos.
- RF-17: EL SISTEMA dará a cada banda de habilidades un campo de color de la
  paleta distinto del de la banda anterior y del bloque que la precede.

### Quién soy
- RF-18: EL SISTEMA mostrará la sección «Quién soy» con el titular «Hugo
  Galiana Real.» y los párrafos de `textos.md` (tres, o cuatro si Hugo da el
  detalle personal).

### Cómo trabajo
- RF-19: EL SISTEMA mostrará la sección «Cómo trabajo» con el titular
  «Cómo trabajo.», su entradilla, cuatro pasos numerados con título y texto
  de `textos.md` y los enlaces «Ver el código de esta web ↗» y «Leer los
  planes (specs) ↗».
- RF-20: EL SISTEMA presentará los cuatro pasos en el carril de la 004
  (RF-28 y RF-29), con el nombre accesible de `textos.md`.

### Encargos
- RF-21: EL SISTEMA mostrará la sección de encargos (`#encargos`) con el
  titular «Si tienes un proyecto.», su texto, tres pasos numerados y un
  botón «Cuéntame tu proyecto» que lleva a `#contacto`.
- RF-22: EL SISTEMA no mostrará en ninguna página precios, plazos de
  entrega ni la palabra «autónomo».

### Contacto (delicado)
- RF-23: EL SISTEMA mostrará en la entradilla del contacto los enlaces
  «LinkedIn» y «GitHub», con las mismas direcciones que el pie.
- RF-24: SI se envía el formulario sin nombre, ENTONCES EL SISTEMA no
  enviará nada, marcará el campo con `aria-invalid` y mostrará «Escribe tu
  nombre para poder responderte.».
- RF-25: SI el mensaje tiene menos de 10 caracteres, ENTONCES EL SISTEMA no
  enviará nada, marcará el campo con `aria-invalid` y mostrará «Cuéntame un
  poco más, aunque sea en dos líneas.».
- RF-26: SI la clave de Web3Forms falta o no tiene forma de UUID, ENTONCES
  EL SISTEMA mostrará «Ahora mismo no puedo enviarlo desde aquí. Te abro tu
  correo con el mensaje ya escrito para que lo mandes desde ahí.» y abrirá
  el `mailto`, como hoy.
- RF-27: SI Web3Forms responde con algo distinto de 200 con
  `success: true` y distinto de 429, ENTONCES EL SISTEMA mostrará «No he
  podido confirmar que el mensaje haya llegado. Te abro tu correo con el
  mensaje ya escrito para que lo mandes desde ahí.», sin el motivo técnico
  en la página, y escribirá ese motivo en la consola.
- RF-28: EL SISTEMA conservará el resto del formulario como en la 004: la
  clave, los campos y su orden de comprobación, el asunto y el remitente, la
  casilla y su texto, la casilla trampa, los tiempos de 20 y 25 s, el
  `mailto`, «Enviando...», la confirmación y el envío por POST sin JS
  (RF-32, RF-33 y RF-35 a RF-39 de la 004).

### Voz y datos
- RF-29: EL SISTEMA no publicará ninguna de las frases de la sección 4 de
  `textos.md` (comparación sin distinguir mayúsculas) en el texto de las
  páginas fuera de `/topnote` (texto visible, `<title>`, metas y datos
  estructurados) ni en las cadenas del JS propio.
- RF-30: EL SISTEMA no publicará ninguna marca `[CONFIRMAR`, `[PENDIENTE`
  ni `NECESITA ACLARACIÓN` en ninguna página.
- RF-31: EL SISTEMA no nombrará la IA (las palabras «IA», «inteligencia
  artificial», «Gemini», «agente» o «agentes») en el texto visible de la
  portada, salvo en el panel de Top Note y en el paso 4 de «Cómo trabajo».
- RF-32: EL SISTEMA no nombrará la IA en el texto visible de las páginas de
  Brasa y Ascuas, Aperture y PiezaxPieza, salvo la expresión «datos e IA»
  de la lista de servicios de Aperture y la etiqueta de Top Note en la
  banda «Siguiente proyecto» (como su panel en la portada, RF-31).

### Páginas de proyecto
- RF-33: EL SISTEMA mostrará en cada página de proyecto las secciones con
  los rótulos y el orden de `textos.md`: «El problema» (en Aperture, «El
  encargo»), «Qué hace», «Pruébalo tú» (solo Brasa y Ascuas),
  «Tecnología» y «Decisiones». No hay sección «Qué cambiaría» (D11).
- RF-34: SI una entrada de proyecto tiene más de tres decisiones, ENTONCES
  EL SISTEMA fallará la construcción con un mensaje que nombra el proyecto y
  el campo.
- RF-35: DONDE una entrada de proyecto tenga un aviso (y, opcionalmente, su
  botón), EL SISTEMA lo mostrará dentro de la sección donde la entrada lo
  coloca, con el estilo de aviso actual.
- RF-36: EL SISTEMA cerrará cada página de proyecto con la banda final de
  `textos.md` (titular, texto y botón) y la banda «Siguiente proyecto» de
  la 004 (RF-50 y RF-51).
- RF-37: EL SISTEMA mostrará en cada página de proyecto un cuerpo
  (entradilla, tabla, secciones y banda final) de entre 300 y 750 palabras.
  El objetivo por proyecto de `textos.md` (400 a 600; Brasa y Ascuas hasta
  700; PiezaxPieza de 250 a 450) lo comprueba el Inspector.
- RF-38: EL SISTEMA mostrará en la tarjeta de la portada y en la página de
  cada proyecto la etiqueta, el texto, los rasgos y los enlaces de
  `textos.md`; la etiqueta de Aperture dice «Prácticas en Metalls del Camp ·
  En uso».

### Datos estructurados, 404 e imagen para redes
- RF-39: EL SISTEMA dará al bloque `Person` de la portada la `description`
  y la lista `knowsAbout` de `textos.md`, sin PostgreSQL.
- RF-40: CUANDO se pida una ruta que no existe, EL SISTEMA mostrará el
  texto de la 404 de `textos.md`, sin «No es culpa tuya».
- RF-41: EL SISTEMA usará como imagen para redes de la portada la `og.jpg`
  de la T13 de la 004, con el H1 de RF-8 en lugar del de la 004 y el
  `og:image:alt` de `textos.md`.

### Hero: el frasco «Cristal» (D13)
Valores tomados del prototipo pulido de
`hugogaliana-web-prueba-hero-2` (17/12/2026). «Escritorio» es puntero fino
(`pointer: fine`) y más de 720 px; «táctil» es `pointer: coarse`.

- RF-42: EL SISTEMA mostrará en el hero un frasco de perfume de cristal
  grueso dibujado en WebGL con código propio, sin bibliotecas, que refracta
  con aberración cromática las letras del H1 que tiene debajo y que es un
  enlace a `/topnote`. El diseño es el clásico facetado (duda 19): bloque
  de cristal tallado con doble bisel, líquido terracota con nivel y
  menisco, tapón cúbico negro y etiqueta de papel «Top Note» con una franja
  en acento. Se verifica en el preview (al pasar el frasco sobre
  el H1 las letras se ven desviadas y con borde de color) y con `git diff
  package.json` sin dependencias nuevas.
- RF-43: EL SISTEMA servirá el H1 de RF-8 como texto en el HTML construido,
  visible sin esperar al JS ni al WebGL; el lienzo solo pinta el frasco y su
  sombra. Se verifica con `portada.test.mjs` (el texto del H1 está en
  `dist/index.html`) y con Lighthouse, cuyo elemento LCP es el H1 y nunca el
  lienzo ni el SVG del frasco.
- RF-44: EL SISTEMA marcará el lienzo con `aria-hidden="true"`, sin foco y
  sin recibir clics (`pointer-events: none`), de modo que no aparece en el
  árbol de accesibilidad ni impide seleccionar el H1 o pulsar los botones.
  Se verifica con `portada.test.mjs` y en el árbol de accesibilidad.
- RF-45: EL SISTEMA dará al frasco un único enlace a `/topnote` en la misma
  pestaña, alcanzable con el tabulador después de los botones del hero, con
  el nombre accesible de `textos.md`, un objetivo de al menos 44 × 44 px y
  un foco visible de 4 px. CUANDO se haga clic, se toque o se pulse Intro
  sobre él, EL SISTEMA abrirá `/topnote`. MIENTRAS el puntero sea táctil,
  EL SISTEMA mostrará siempre la etiqueta «Top Note →»; en escritorio, solo
  CUANDO el puntero esté sobre el frasco o el enlace tenga el foco. Se
  verifica con `portada.test.mjs` (enlace, `href` y nombre) y en el
  navegador con ratón, teclado y emulación táctil.
- RF-46: CUANDO la portada haya terminado de cargar (`load`) y el navegador
  quede libre (`requestIdleCallback`, con un límite de 1,5 s), EL SISTEMA
  arrancará el WebGL; mientras tanto no se ven ni el lienzo ni el enlace del
  frasco. A los 0,45 s de arrancar, si no está activo el movimiento
  reducido, el frasco entrará desde la derecha girando, con un resorte, y
  quedará en reposo en unos 1,5 s. La entrada no mueve ni oculta la franja,
  el H1, el subtítulo, el retrato ni los botones. Se verifica grabando la
  carga en el panel Performance (el arranque va después de `load`) y con el
  CLS de «Rendimiento del hero».
- RF-47: EL SISTEMA dará al frasco un alto del 56 % del alto del H1 en
  escritorio, con 380 px como máximo, y del 42 % a 720 px o menos, y lo
  dejará en reposo y en deriva en la esquina inferior derecha del H1
  (hacia el 86 % del ancho del texto), sin tapar las letras. Solo el puntero
  o el dedo pueden llevarlo encima del H1. En ningún momento tapa el
  subtítulo, el retrato ni los botones ni intercepta sus clics. Se verifica
  a 1440 px, 1024 px, 390 px y 360 px midiendo con `getBoundingClientRect`
  el frasco en reposo frente a las líneas del H1 y a los botones.
- RF-48: MIENTRAS el puntero fino se mueva sobre el hero, EL SISTEMA hará
  que el frasco lo siga con inercia, inclinándose según su velocidad, sin
  salir de la zona del H1. CUANDO el puntero salga del hero o lleve 2,2 s
  quieto, EL SISTEMA volverá a la deriva: un vaivén lento alrededor de la
  posición de reposo, que no se para (duda 14, opción c). Se
  verifica en escritorio en el preview.
- RF-49: MIENTRAS el puntero sea táctil, EL SISTEMA hará que el frasco siga
  al dedo que se desliza por el hero y, sin dedo, derive. Usará la
  inclinación del teléfono solo donde el navegador la dé sin pedir permiso
  (Android); en iOS no pedirá nunca el permiso de orientación. El
  desplazamiento vertical de la página no se bloquea ni se retrasa. Se
  verifica a 390 px con emulación táctil (el desplazamiento vertical
  funciona empezando sobre el hero) y en un iPhone y un Android reales
  (Hugo): ningún aviso de permiso en iOS.
- RF-50: MIENTRAS el hero esté a la vista y no esté activo el movimiento
  reducido, CUANDO la página se desplace, EL SISTEMA dará al frasco un
  empujón proporcional al desplazamiento; nada más de la página reacciona al
  desplazamiento (salvo RF-24 y RF-54 de la 004). Se verifica en el preview.
- RF-51: MIENTRAS esté activo `prefers-reduced-motion: reduce`, EL SISTEMA
  mostrará el frasco quieto en su pose de reposo (con refracción si hay
  WebGL), sin entrada, deriva, seguimiento, inclinación, empujón ni
  crecimiento al pasar el ratón, y sin bucle de animación; el enlace sigue
  funcionando. Se verifica emulando el movimiento reducido en DevTools y
  grabando 5 s en Performance: ningún «Animation frame fired» del frasco
  tras el primer dibujo.
- RF-52: SI el JS no se carga, el navegador no da contexto WebGL, falla la
  compilación de los shaders o se pierde el contexto (`webglcontextlost`),
  ENTONCES EL SISTEMA mostrará un frasco SVG estático, en línea, que es el
  mismo enlace a `/topnote` con el mismo nombre accesible. Nunca se ven a la
  vez el SVG y el frasco WebGL. Se verifica con el JS desactivado, forzando
  `getContext('webgl')` a `null` y perdiendo el contexto con la extensión
  `WEBGL_lose_context` desde la consola: en los tres casos se ve el SVG y el
  enlace lleva a `/topnote`.
- RF-53: MIENTRAS el hero esté fuera de la ventana (IntersectionObserver) o
  la pestaña esté oculta (`document.hidden`), EL SISTEMA no ejecutará el
  bucle de animación del frasco (ninguna llamada a `requestAnimationFrame`
  ni dibujo). CUANDO vuelva a verse, lo reanudará sin salto. Se verifica
  grabando 5 s en Performance con la página bajada hasta el contacto, y
  cambiando de pestaña y volviendo.
- RF-54: EL SISTEMA colocará el frasco y su lienzo fuera del flujo del
  documento, de modo que aparecer, pasar del SVG al WebGL, girar la
  pantalla o cambiar el tamaño de la ventana no mueve ningún otro elemento.
  Se verifica con el CLS de «Rendimiento del hero», a 390 px y en
  escritorio.
- RF-55: EL SISTEMA dibujará el frasco (SVG, CSS y texturas del lienzo)
  solo con los colores de la paleta y sus mezclas, con las fuentes que ya
  carga la portada, sin imágenes, fuentes ni archivos nuevos en `public/` y
  sin recursos de terceros. Se verifica con `terceros.test.mjs` en verde y
  `git diff --stat public/`.

## Requisitos no funcionales
- **Los de la 004 siguen**: accesibilidad (contraste AA medido en la 004,
  un H1 por página, foco visible, mayúsculas por CSS), objetivos táctiles de
  44 × 44 px, 390 px sin desplazamiento horizontal, presupuestos de
  rendimiento (D3 de la 004) y sin cookies.
- **Titulares a 390 px.** «desarrollador», «Con lo que trabajo.» y «Si tienes un
  proyecto.» no se cortan ni desbordan a 390 px ni a 360 px.
- **Peso.** Esta spec no añade imágenes, fuentes ni JS de terceros. El
  hero Cristal añade JS propio y un SVG en línea, dentro del presupuesto de
  abajo. Si el JS propio de la portada cambia de tamaño, el commit lo
  declara (constitución, principios 1 y 7).
- **Rendimiento del hero (D13, duda 16).** Sustituye en la
  portada al límite de JS de D3 de la 004 («JS propio ≤ 10 KB comprimido»,
  limitado a menú, apariciones y formulario). El resto de D3 sigue.
  - JS propio de la portada ≤ 12 KB con gzip en total, y el módulo del
    frasco ≤ 7 KB con gzip. Referencia del 17/12/2026: el JS en línea que
    carga hoy `dist/index.html` de `nueva-base` ocupa unos 2,5 KB con gzip
    (medido en conjunto) y `cristal.js` empaquetado, 15.399 B (6.370 B con
    gzip). Se mide con una comprobación nueva en `portada.test.mjs` que
    comprime con gzip (zlib, nivel por defecto), uno a uno, los scripts en
    línea y los módulos de `dist/_astro/` que carga `dist/index.html`, sin
    contar `application/ld+json` ni `/_vercel/`, y suma.
  - SVG de reserva ≤ 2 KB en el HTML. Ninguna petición nueva aparte del
    módulo del frasco. Portada ≤ 400 KB transferidos a 390 px (D3, sigue).
  - Lienzo del tamaño de la caja del frasco (no de pantalla completa), con
    `devicePixelRatio` limitado a 2 y un solo dibujo por fotograma.
  - Lighthouse móvil en el preview, mediana de tres pasadas: rendimiento
    ≥ 90, accesibilidad 100, LCP ≤ 2,5 s y con el H1 como elemento LCP,
    TBT ≤ 200 ms y CLS ≤ 0,05.
  - Fluidez en escritorio: 10 s grabados en Performance moviendo el ratón
    sobre el hero, con el fotograma p95 ≤ 20 ms y ninguna tarea larga
    (> 50 ms) del frasco tras el arranque. Referencia del prototipo: p95
    de 17,6 ms a 60 fps.
  - Móvil con la CPU a 4× en DevTools: el arranque del frasco no produce
    ninguna tarea de más de 200 ms. Sin medir en el prototipo: lo comprueba
    el Inspector, y Hugo en un teléfono real.
- **Movimiento y WCAG 2.2.2.** La deriva del frasco empieza sola y no
  acaba; el criterio 2.2.2 (nivel A) pide poder pararla si dura más de
  5 s. Hugo asume no cumplirlo (duda 14, opción c).
- **Privacidad.** El formulario no cambia qué datos recoge ni a quién los
  envía, y la casilla no cambia, así que `/privacidad` no se toca
  (constitución, principio 5).
- **Voz.** Todo texto que la implementación necesite y `textos.md` no
  traiga sigue la sección 0 de `textos.md` y se enseña a Hugo en el
  preview.

## Casos límite
- Hugo no responde a un `[CONFIRMAR]`: se publica la alternativa de la
  marca (RF-3) y la prueba impide que la marca llegue a `dist/` (RF-30).
- Un proyecto nuevo añadido a la colección: su página debe cumplir RF-33,
  RF-34 y RF-37. La entradilla de proyectos no da un número de proyectos,
  así que no se queda vieja.
- La lista de habilidades cita proyectos por su nombre: si un proyecto
  cambia de nombre o desaparece, hay que tocar `textos.md` y el bloque de
  habilidades (no se genera desde la colección).
- Un aviso del formulario con el motivo técnico: ya no se ve en la página;
  está en la consola para depurar (RF-27).
- Menú a 721 px con cinco enlaces: si no cabe en una línea, la Estilista
  ajusta tamaños o espaciado dentro de los tokens; si aun así no cabe, se
  para y se pregunta (duda abierta 9).
- Frasco: las fuentes tardan o fallan. El lienzo copia las letras del H1
  con las fuentes cargadas; si cambian después (llega la fuente, zoom,
  giro de pantalla), vuelve a copiarlas, sin redibujar más de una vez por
  fotograma (en Safari móvil la barra de direcciones cambia el alto a
  menudo: pendiente de la Estilista).
- Frasco a 390 px cuando la deriva sube: hoy roza la última letra de
  «desarrollador». La T7b no se cierra hasta que no la tape en reposo ni en
  deriva (RF-47).
- Frasco con teclado: el foco viaja con el frasco; si está derivando, el
  contorno de 4 px se mueve con él.
- Navegador con WebGL pero muy lento (bajo consumo, iOS a 30 fps): se
  acepta; el bucle sigue el ritmo de `requestAnimationFrame`.

## Fuera de alcance
- Cambiar el sistema visual de la 004 (tokens, tipos, paleta, componentes)
  más allá de reutilizar las bandas y el carril para los bloques nuevos y
  del frasco «Cristal» del hero (D13).
- Bibliotecas 3D (Three.js u otras), los otros tres prototipos del hero
  (Ventanas, Dos tintas, Galerada), las páginas `/prueba/*` y la fuente
  Caveat Brush de la copia de pruebas.
- Un CV descargable, una línea de disponibilidad, precios, plazos de
  entrega, testimonios o preguntas frecuentes.
- Añadir proyectos (astag, Gajo Match u otros) o quitar alguno.
- Cambiar la lógica de envío del formulario, sus campos, la clave, el
  asunto o el remitente (solo cambian los textos de RF-24 a RF-27).
- Reescribir la política de privacidad.
- Nuevas capturas, retrato o logo.
- Cambiar las demos (Brasa y Ascuas, PiezaxPieza, `/topnote`) o la API.
- Decir en la web que PiezaxPieza está inactivo.
- Editar la spec 004 (ver «Relación con la spec 004»).

## Criterios de finalización
- Todos los RF de la 005 comprobados en el preview de la rama, a 390 px y
  en escritorio, por un Inspector distinto de quien implementó.
- Texto visible y metadatos de portada, proyectos y 404 cotejados con
  `textos.md`, sin ninguna marca `[CONFIRMAR]` publicada.
- `npm test` en verde con las pruebas nuevas y cambiadas del plan.
- Recorrido del formulario en el preview: cada error de RF-24 y RF-25 con
  su mensaje; con la red cortada, aviso y `mailto`; un envío real llega al
  correo de Hugo.
- Hero Cristal (RF-42 a RF-55) comprobado en el preview con ratón,
  teclado, táctil, movimiento reducido, sin JS y sin WebGL, y dentro de
  «Rendimiento del hero»; Hugo lo ha probado en un iPhone y un Android.
- T11 a T13 de la 004 hechas con los ajustes de `tasks.md`.
- Criterios de finalización de la 004 cumplidos a la vez (cierre conjunto).
- Aprobación de Hugo en el preview. Solo entonces, fusión en `main` de las
  dos specs juntas.

## Decisiones
Tomadas por Hugo el 16/12/2026 (respuestas al estudio) o propuestas aquí
para su aprobación con la spec:
- **D1. Estructura (propuesta).** La opción A del estudio, con un bloque de
  encargos: hero, proyectos, habilidades, quién soy, cómo trabajo, encargos
  y contacto. Primero lo que mira quien contrata y después lo que mira un
  cliente. Las dos llamadas a la acción que pide Hugo son «Ver proyectos» y
  «Escríbeme» en el hero; el bloque de encargos añade «Cuéntame tu
  proyecto» y el contacto, LinkedIn y GitHub (duda abierta 1).
- **D2. Orden y colores (propuesta).** Brasa y Ascuas, Aperture, Top Note,
  PiezaxPieza: primero el trabajo de fin de grado y la web hecha en
  prácticas, que sigue en uso. Top Note pasa a tinta y PiezaxPieza a fondo
  para que los paneles no queden papel y fondo seguidos (RF-14).
- **D3. PiezaxPieza, proyecto menor (Hugo, 16/12/2026).** Se presenta como
  un proyecto más, al final: tarjeta con tres rasgos, página de 250 a 450
  palabras, dos decisiones, sin «En números» propio ni «Cómo lo
  construí». No se dice que está inactivo. La afiliación con Amazon.es se
  cuenta en una frase y en la decisión de los precios. Cifras del
  repositorio del 16/12/2026: 58 componentes, 7 categorías, 72 páginas y
  «más de 300 pruebas automáticas» (hay 325 funciones de prueba; el total
  con los casos parametrizados no se conoce sin ejecutar). Nada sobre qué
  escribió una persona o un asistente.
- **D4. Sin CV ni disponibilidad (Hugo).** El contacto es el formulario,
  LinkedIn y GitHub.
- **D5. La IA, una vez (Hugo).** Solo en el paso 4 de «Cómo trabajo», más
  Top Note, donde es el producto. Fuera «con agentes de IA» y «20 specs» de
  PiezaxPieza.
- **D6. Cifras del repositorio actual (Hugo).** Top Note: 5.000 perfumes en
  la demo; fuera «+30.000» y «dos fuentes» como catálogo completo, y fuera
  las cifras sin medir («136 KB», «−2,8 MB»), que desaparecen al quitar
  esa decisión.
- **D7. Aperture (Hugo).** Se hizo durante las prácticas de tres meses en
  Metalls del Camp, de la que Aperture forma parte. No se presenta como
  cliente independiente. La web sigue en uso.
- **D8. Publicación conjunta (Hugo).** Las tareas de esta spec y las T11 a
  T13 de la 004 se hacen en `nueva-base` y no se fusiona en `main` hasta
  cerrar las dos.
- **D9. Habilidades (Hugo y estudio).** Por áreas, sin niveles, cada una
  con su sitio. C#, Java, Spring Boot y SQL se mantienen porque Hugo los ha
  usado. PostgreSQL sale de la web porque solo hay uso en un repositorio que
  no se enseña.
- **D10. Privacidad sin cambios.** La casilla habla de presupuesto, lo que
  encaja con los encargos, y coincide con la política actual.
- **D11. Sin apartado «Qué cambiaría».** Se quita de las cuatro páginas de
  proyecto (decisión de Hugo, 17/12/2026). Motivo: decir qué cambiaría da
  desconfianza cuando puede cambiarlo cuando quiera.
- **D12. H1 nuevo (Hugo, 17/12/2026).** «Soy Hugo Galiana, desarrollador
  full-stack.», en tres líneas. Sustituye a «Soy Hugo. Programo webs y
  apps.», que a Hugo le parecía poco profesional. Elegida entre seis
  propuestas.
- **D13. Hero «Cristal» (Hugo, 17/12/2026; los RF y el presupuesto,
  pendientes de aprobación).** Hugo pidió una portada más llamativa y
  eligió entre cuatro prototipos navegables (Ventanas, Dos tintas, Cristal
  y Galerada) el «Cristal»: un frasco de perfume de cristal grueso, guiño a
  Top Note, hecho en WebGL a mano, que flota junto al H1, lo refracta, sigue
  al puntero y lleva a la demo con un clic. Se levanta, solo para el
  frasco: (a) la prohibición de animaciones ligadas al scroll de RF-31 de
  la 004 (RF-50); (b) el máximo de 1 s de RF-54 de la 004, que sigue para
  los bloques (RF-46); (c) el límite de D3 de la 004 a un JS propio de
  10 KB con gzip dedicado a menú, apariciones y formulario, que pasa a
  12 KB con el frasco incluido («Rendimiento del hero»); (d) el «solo
  cambian textos y orden» de esta spec. Se mantiene: el H1 real como texto
  y como LCP, el retrato (RF-17 de la 004), los botones, el movimiento
  reducido, que todo se vea sin JS, la paleta, ningún recurso de terceros y
  ninguna dependencia nueva. A cambio, la portada carga unos 6,4 KB más de
  JS y depende de la GPU del visitante; sin WebGL queda el frasco SVG.

## Dudas abiertas
Numeradas. Las marcadas **bloquea** impiden cerrar la tarea indicada con
el texto definitivo. Las demás tienen un valor por defecto que se aplica si
Hugo no dice otra cosa.

1. **Bloquea T7.** ¿Las «dos llamadas a la acción» son «Ver proyectos» y
   «Escríbeme» en el hero, como propone D1? ¿O quieres dos botones
   separados por público, por ejemplo «Tengo una oferta» y «Tengo un
   proyecto»? Esa segunda opción cambiaría el formulario, que es delicado.
2. **Resuelta el 17/12/2026.** H1 «Soy Hugo Galiana, / desarrollador /
   full-stack.» (ver D12).
3. Encargos: ¿quieres añadir zona de trabajo (Valencia, remoto), un plazo
   orientativo o a quién pertenece el código? Por defecto no se añade nada.
4. **Bloquea T7.** ¿Dónde usaste Java, Spring Boot y SQL (por ejemplo, en
   el grado o en las prácticas)? Si no lo dices, se nombran sin el «dónde».
5. **Bloquea T8.** ¿En qué año terminaste el grado? ¿Quieres un detalle
   personal en «Quién soy»? Ninguno de los dos es obligatorio.
6. **Bloquea T8.** ¿Top Note y PiezaxPieza los hiciste por tu cuenta?
7. **Resuelta el 17/12/2026: el apartado se quita.** «Qué cambiaría» de cada
   proyecto (ver D11).
8. **Bloquea T5.** Top Note: ¿la preparación del catálogo usa Python y
   está en el repositorio de GitHub? ¿De dónde salen los datos? (La demo
   enlaza a fichas de Fragrantica y Parfumo.)
9. Menú de cinco entradas (Proyectos, Habilidades, Quién soy, Encargos,
   Contacto). Si prefieres cuatro, sale «Encargos» y el bloque se alcanza
   desde la portada.
10. PiezaxPieza, «Mi papel»: por defecto «Proyecto personal». ¿Quieres otra
    forma?
11. Pila de Brasa y Ascuas (Ionic, Angular, NestJS, Socket.io, Stripe,
    MongoDB, Jest, JWT) y de Aperture (React, Vite, EmailJS): no hay copia
    local de esos repositorios. Por defecto se mantiene la publicada.
12. **Resuelta el 18/12/2026 (Hugo): correcto.** Aperture: «La diseñé y la
    programé», «empresa de software para la gestión de residuos» y el resto
    de las prácticas dedicado a la aplicación interna en C#.
13. Colores: Top Note pasa a tinta y PiezaxPieza a fondo (D2). Por defecto
    se aplica; la Estilista lo comprueba en el preview.
14. **Resuelta el 17/12/2026 (Hugo): opción (c).** La deriva del frasco
    sigue sin pararse. Hugo asume conscientemente que no cumple WCAG 2.2.2
    (nivel A, poder parar lo que se mueve solo más de 5 s); con movimiento
    reducido el frasco sigue quieto (RF-51).
15. **Resuelta el 17/12/2026 (Hugo): por defecto.** Nombre accesible
    «Probar Top Note, el buscador de perfumes», sin «IA».
16. **Resuelta el 17/12/2026 (Hugo): aprobado.** JS propio de la portada
    hasta 12 KB con gzip («Rendimiento del hero»), en lugar de los 10 KB de
    D3 de la 004.
17. **Resuelta el 17/12/2026 (Hugo): se mantiene** la sacudida del frasco
    al desplazar la página (RF-50).
18. **Resuelta el 17/12/2026 (Hugo): por defecto.** `og.jpg` lleva solo el
    H1, sin el frasco.
19. **Resuelta el 18/12/2026 (Hugo): el clásico facetado**, elegido entre
    cinco diseños vistos en prototipo (ver RF-42).

Observación sin cambio: el asunto que envía el JS del formulario dice
«Nuevo proyecto desde hugogaliana.com — <nombre>», aunque escriba una
empresa con una oferta. No se cambia en esta spec (RF-28); si lo quieres
cambiar, se añade aquí.

## Plan técnico
Se incluye, como en la 004, porque cambia el esquema de la colección y las
pruebas.

### Esquema de la colección (`src/content.config.ts`)
- Nuevo bloque `note`: `{ type: 'note', text, action?: link }`. Sustituye a
  los campos de primer nivel `note` y `noteAction`, que se quitan. La
  plantilla de proyecto deja de pintar el aviso al final de la última
  sección; lo pinta `Blocks.astro` donde esté el bloque (RF-35).
- Nuevo bloque `list`: `{ type: 'list', items: text[] }`, una lista simple
  para PiezaxPieza.
- `decisions.items` con `.max(3)` y mensaje que nombra el campo (RF-34).
  Se activa en la tarea que deja las cuatro entradas con tres decisiones o
  menos.
- Sin otros cambios de campos. Los rótulos los comprueba la prueba (RF-33);
  no hay sección «Qué cambiaría» (D11).

### Entradas (`src/content/proyectos/*.yaml`)
- `order`: Brasa y Ascuas 1, Aperture 2, Top Note 3, PiezaxPieza 4.
- `color`: Top Note `ink`, PiezaxPieza `bg` (Brasa `accent`, Aperture
  `paper`, sin cambios).
- Textos, secciones, `seo`, `structuredData.description`, `cta` y
  `updated` según `textos.md`. El comentario de cabecera de cada archivo
  pasa a citar la `textos.md` de la 005.

### Portada y componentes
- `src/pages/index.astro`: metadatos y `ld` nuevos (RF-39); hero con H1 y
  dos botones; se quitan `techs`, `layers`, la cinta y el cierre; orden de
  bloques de RF-4.
- Nuevo `src/components/Habilidades.astro` (`id="habilidades"`), con las
  bandas numeradas reutilizando el estilo de las capas (`.layer`), sin la
  línea pequeña de herramientas.
- Nuevo `src/components/Encargos.astro` (`id="encargos"`), con una banda y
  una lista ordenada de tres pasos; reutiliza tokens, botones y tamaños
  existentes.
- `QuienSoy.astro`, `ComoTrabajo.astro` (cuatro pasos y sus colores sin
  repetir seguidos), `Proyectos.astro` (cabecera), `Contacto.astro`
  (entradilla y avisos), `Bar.astro` (menú) y `404.astro`.
- `src/styles/portada.css`: se quitan las reglas de la cinta (`.band`,
  `.track`, `.grp`, la animación `rail` si solo la usa la cinta) y del
  cierre (`.closing`), y lo de movimiento reducido que solo les afectaba.
- Comentarios de cabecera de los componentes: pasan a citar la spec 005.

### Formulario (`src/components/Contacto.astro`)
Solo cambian los literales de RF-24 a RF-27 y, en el caso de «otra
respuesta», el motivo (`why`) pasa del texto de la página a
`console.warn('[contacto] no entregado:', why)`. El resto de la lógica no
se toca (RF-28).

### Pruebas
Con `node --test`, sin dependencias, sobre `dist/`:
- **Nueva `tests/voz.test.mjs`.** (a) Ninguna frase de la sección 4 de
  `textos.md` en el texto de las páginas fuera de `topnote/` (texto sin
  etiquetas, más `<title>`, `content` de las metas y los JSON-LD) ni en los
  JS de `dist/_astro/` (RF-29); la lista se copia en la prueba. (b) Ninguna
  marca `[CONFIRMAR`, `[PENDIENTE` o `NECESITA ACLARACIÓN` en `dist/`
  fuera de `topnote/` (RF-30). (c) En la portada, quitados el panel de Top
  Note y el paso marcado como el de la IA, ninguna coincidencia de
  `\bIA\b|inteligencia artificial|Gemini|\bagentes?\b`; y exactamente un
  paso marcado (RF-31). (d) Lo mismo en las páginas de Brasa, Aperture y
  PiezaxPieza, admitiendo solo «datos e IA» en Aperture (RF-32). Incluye una
  autocomprobación: la regla rechaza un texto de ejemplo con una frase
  prohibida y acepta uno limpio. Mientras dura la spec, (a), (c) y (d) se
  aplican solo a las páginas de una lista `REVISADAS` que crece en cada
  tarea y desaparece en la T11 de esta spec; (b) se aplica siempre.
- **Nueva `tests/portada.test.mjs`.** Bloques con sus `id` en el orden de
  RF-4; sin cinta ni cierre: ninguna lista de tecnologías duplicada con
  `aria-hidden` para el bucle, ni «Todo conectado» (RF-5); barra con los cinco enlaces de RF-6 en
  todas las páginas; H1 de RF-8 leído como una frase; hero con los dos
  enlaces de RF-10; cuatro bandas en `#habilidades` (RF-15); cuatro pasos
  en el carril (RF-19); botón de `#encargos` a `#contacto` (RF-21). Del
  hero Cristal (T7b): texto del H1 en el HTML (RF-43); un `canvas` con
  `aria-hidden="true"` (RF-44); un enlace a `/topnote` con el nombre
  accesible de `textos.md` que contiene el SVG de reserva con
  `aria-hidden="true"` y `focusable="false"` (RF-45, RF-52); presupuesto de
  JS de «Rendimiento del hero», con una autocomprobación de la suma.

### Hero Cristal (T7b)
Se lleva del prototipo pulido solo el hero: el marcado de
`src/pages/prueba/cristal.astro` pasa a `src/pages/index.astro`, sus
reglas de `src/styles/prueba-cristal.css` a `src/styles/portada.css` y
`src/components/prueba/cristal.js` a un módulo propio (por ejemplo
`src/scripts/frasco.js`) que se importa en un `<script>` de la portada.
Cambios respecto al prototipo de hoy: nombre accesible de `textos.md`;
`webglcontextlost` muestra el SVG (RF-52); la sombra del SVG con una mezcla
de la paleta en lugar de `rgba(23, 26, 34, .18)`, que `terceros` rechaza;
la deriva sin parada, como en el prototipo (duda 14); los dos pendientes de la Estilista (casos
límite).
- **`tests/proyectos.test.mjs`.** El orden esperado de RF-13 escrito en la
  prueba; rótulos y orden de las secciones de RF-33 por página; como mucho
  tres decisiones por página en el HTML (RF-34); recuento de palabras del
  cuerpo entre 300 y 750 (RF-37), contado en `<main>` sin la banda
  «Siguiente proyecto» ni la ruta; colores de RF-14 en la clase del panel.
- **`tests/formulario.test.mjs`.** Mensajes de RF-24 y RF-25 en lugar de
  los antiguos; avisos de RF-26 y RF-27; el JS ya no contiene «le doy
  salida», «de tu proyecto, aunque» ni «confirmar la entrega (»; la casilla
  conserva su texto; el resto, igual.
- **`seo`, `rutas`, `terceros` y `skills`**: sin cambios en esta spec (la
  T11 de la 004 amplía `terceros`).

Lo visual (390 px, 721 px, colores seguidos, foco del carril, recuento
objetivo por proyecto, cotejo con `textos.md`) lo comprueba el Inspector en
el navegador.

## Estado
Aprobada por Hugo el 17/12/2026. Las dudas que bloquean siguen abiertas y
frenan solo las tareas que indican.

El hero «Cristal» (D13, RF-42 a RF-55, «Rendimiento del hero», dudas 14 a
19, T7b y su apartado de `textos.md`), añadido el 17/12/2026, lo aprobó
Hugo el 18/12/2026. El JS del frasco final del prototipo pesa 6.352 B con
gzip, dentro del límite de 7 KB, que se mantiene.
