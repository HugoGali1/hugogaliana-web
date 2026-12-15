# Spec 004 — Rediseño completo y migración a Astro

## Contexto y objetivo
La web actual (specs 001 a 003) es un conjunto de HTML escritos a mano: la
portada pesa 90 KB con el CSS y el JS en línea, cada página de proyecto repite
cabecera, pie y metadatos, y añadir un proyecto obliga a tocar la portada, la
página nueva, la anterior de la cadena, el pie de todas las páginas y el mapa
del sitio (lo que hizo la spec 003 en cuatro tareas). Su identidad visual
(fondo oscuro, hero con vídeo que avanza con el scroll y ensamblado 3D) ya no
es la que Hugo quiere, y sus textos hablan solo a un público técnico.

El objetivo es triple: rediseñar toda la web con la dirección visual elegida
(maqueta «B5», paleta «Tinta y papel»), cambiar sus textos por los aprobados
en [`textos.md`](textos.md), para que también los entienda quien no es
técnico, y pasarla a Astro, que genera HTML estático sin JS por defecto, para
que los proyectos sean contenido y el sistema visual viva en un solo sitio.
La API de recomendaciones y la demo de Top Note siguen funcionando igual.

**Referencia visual.** La composición, los colores, los tipos y los
componentes de la portada salen de
[`referencia/portada-b5.html`](referencia/portada-b5.html): la maqueta B5 sin
el selector de paletas y con la paleta Tinta y papel fija. Se abre en local
(usa las imágenes de `assets/` del repo y carga sus fuentes de Google solo
como maqueta). **Sus textos no valen**: son los antiguos. Donde la referencia
y `textos.md` difieren, la referencia manda en la forma y `textos.md` en el
texto. Diferencias que afectan a la composición:
- El H1 del hero pasa a «SOY HUGO. / HAGO WEBS / Y APPS DE / PRINCIPIO A
  FIN.» (sigue en cuatro líneas) y su botón pasa de «Ver proyectos ↓» a
  «Escríbeme», que lleva a `#contacto`. Encima del H1 vuelve la franja
  pequeña «Hugo Galiana · Full-stack · Valencia».
- La cinta de tecnologías lleva delante la etiqueta «Con lo que trabajo».
- Las capas cambian su título grande («Interfaz», «Lógica», «Datos») por «Lo
  que ves», «Lo que funciona» y «Lo que se guarda», y añaden una línea
  pequeña con las herramientas.
- La banda de cierre de las capas tiene dos botones, «Ver proyectos»
  (`#proyectos`) y «Escríbeme» (`#contacto`), en vez de uno.
- «Cómo trabajo» titula «Así trabajo, y puedes comprobarlo.» y el contacto,
  «Hablemos.».

## Relación con specs anteriores
- La 004 deja sin efecto, de la spec 002, los RF-1 y RF-2 (titular y
  subtítulo literales del hero, sin otro texto), el RF-3 (una única llamada a
  la acción, «Ver proyectos», en la presentación y el cierre: ahora el hero
  lleva «Escríbeme» y el cierre, los dos botones) y el RF-5 (prohibición de
  «Cuéntame…»: el contacto dice «Cuéntamelo con tus palabras»).
- Por la dirección visual y los textos de esta spec quedan también sin efecto
  de la 002: el RF-6 (los proyectos dejan de ser la primera sección tras el
  hero: antes van la cinta y las capas, como en la referencia), los RF-8 a
  RF-10 (el ensamblado desaparece; su cierre lleva ahora «Escríbeme») y, en
  lo que nombra herramientas, el RF-13 (`textos.md` no nombra a Claude ni a
  Codex: habla de «asistentes de inteligencia artificial»).
- El público cambia: además de la persona de una empresa que evalúa a Hugo,
  la web se dirige a personas no técnicas que quieran contratarlo.
- La spec 002 no se edita; este apartado es el que vale.

## Usuarios / actores
- Persona de una empresa que evalúa a Hugo para contratarlo.
- Persona no técnica que quiere contratar a Hugo para una web o una
  aplicación.
- Visitante que llega a un proyecto concreto desde un enlace o un buscador.
- Hugo, que añade o cambia proyectos.

## Historias de usuario
- H1: Como persona que quiere contratar quiero entender en la primera
  pantalla quién es Hugo y qué hace, con su cara, y poder escribirle desde
  ahí.
- H2: Como persona no técnica quiero entender qué hace cada capa y cada
  proyecto sin conocer las herramientas.
- H3: Como persona que contrata quiero recorrer los proyectos uno a uno, con
  capturas y enlaces a su página y a su demo.
- H4: Como visitante quiero que cada página (proyecto, privacidad, 404) se
  reconozca como parte de la misma web.
- H5: Como Hugo quiero añadir un proyecto creando un único archivo de
  contenido, sin tocar código, la portada, el pie, la cadena de proyectos ni
  el mapa del sitio.
- H6: Como visitante quiero escribir a Hugo desde el formulario con la misma
  garantía de entrega que hoy.

## Requisitos funcionales (criterios de aceptación en EARS)

### Identidad visual común
- RF-1: EL SISTEMA usará en todas las páginas, salvo `/topnote`, solo estos
  cuatro colores de interfaz: fondo `#E9E6DF`, acento `#CB6F4E`, tinta
  `#171A22` y papel `#F6F4EF`. Las capturas y el retrato quedan fuera de la
  regla. Se verifica buscando colores en el CSS generado.
- RF-2: EL SISTEMA compondrá los titulares (H1, H2 y el nombre del pie) en
  Big Shoulders Display de peso 900, en mayúsculas.
- RF-3: EL SISTEMA compondrá el texto corrido, los botones y los formularios
  en Hanken Grotesk, solo en los pesos 400 y 700.
- RF-4: EL SISTEMA servirá las dos tipografías desde el propio dominio, sin
  peticiones a `fonts.googleapis.com` ni a `fonts.gstatic.com` desde ninguna
  página salvo `/topnote`.
- RF-5: EL SISTEMA organizará cada página en campos de color plano que ocupan
  todo el ancho de la ventana, sin degradados, sombras difusas ni
  transparencias decorativas.
- RF-6: EL SISTEMA mostrará en todas las páginas una barra superior de color
  tinta que permanece visible al desplazarse, con el logo y la marca «Hugo
  Galiana» enlazados a la portada y los enlaces Proyectos, Quién soy, Cómo
  trabajo y Contacto.
- RF-7: MIENTRAS la ventana mida 720 px de ancho o menos, EL SISTEMA agrupará
  los enlaces de la barra tras un botón «Menú» que indica su estado con
  `aria-expanded`.
- RF-8: CUANDO se pulse un enlace del menú desplegado, EL SISTEMA cerrará el
  menú.
- RF-9: CUANDO se pulse Escape con el menú desplegado, EL SISTEMA cerrará el
  menú y devolverá el foco al botón «Menú».
- RF-10: EL SISTEMA mostrará en todas las páginas un pie de color tinta con el
  nombre «Hugo Galiana» a todo el ancho y el contenido del pie actual
  (copyright, GitHub, LinkedIn, un enlace a cada proyecto y otro a
  Privacidad).
- RF-11: EL SISTEMA ofrecerá en todas las páginas un enlace «Saltar al
  contenido» como primer elemento enfocable.

### Textos
- RF-12: EL SISTEMA tomará de `textos.md` todo el texto visible, los
  metadatos (`<title>`, descripción, Open Graph y `og:image:alt`), los
  rótulos de botones y enlaces y los avisos del formulario, salvo los nombres
  propios y las direcciones de los enlaces. Se verifica comparando el texto
  visible de cada página del preview con `textos.md`.
- RF-13: DONDE `textos.md` marque un texto «sin cambios» o no lo nombre, EL
  SISTEMA conservará el texto que hoy publica la web en ese lugar, incluidos
  los textos alternativos de las imágenes.

### Portada (`/`)
- RF-14: EL SISTEMA abrirá la portada con un hero de color fondo cuyo H1
  muestra, en mayúsculas y en cuatro líneas a gran escala, «Soy Hugo.»,
  «Hago webs», «Y apps de» y «principio a fin.», y que los lectores de
  pantalla leen como una sola frase: «Soy Hugo. Hago webs y apps de principio
  a fin.».
- RF-15: EL SISTEMA mostrará en el hero, encima del H1, la franja «Hugo
  Galiana · Full-stack · Valencia» y, bajo él, el subtítulo de `textos.md`.
- RF-16: EL SISTEMA mostrará en el hero un único botón, «Escríbeme», que
  lleva a la sección de contacto (`#contacto`).
- RF-17: EL SISTEMA mostrará en el hero el retrato `hugo-retrato.jpg` a color
  natural, sin filtro, sin modo de mezcla y sin recolorear, dentro de un
  marco plano de color acento, con el texto alternativo «Retrato de Hugo
  Galiana Real».
- RF-18: EL SISTEMA mostrará tras el hero una cinta de color tinta con la
  etiqueta «Con lo que trabajo» y las tecnologías Angular, Ionic, React,
  NestJS, Socket.io, Stripe, MongoDB y PostgreSQL, que se desplazan en bucle
  continuo.
- RF-19: EL SISTEMA ocultará a los lectores de pantalla la parte de la cinta
  que se repite para hacer el bucle, de modo que la etiqueta y cada
  tecnología se anuncien una sola vez.
- RF-20: EL SISTEMA presentará las tres capas como tres bandas consecutivas a
  todo el ancho, cada una con «Capa 01/02/03», su título grande, su titular,
  su texto y su línea pequeña de herramientas de `textos.md`.
- RF-21: EL SISTEMA cerrará las capas con una banda «Todo conectado, de los
  datos a la pantalla.», su texto y dos botones: «Ver proyectos»
  (`#proyectos`) y «Escríbeme» (`#contacto`).
- RF-22: EL SISTEMA mostrará la sección de proyectos con el titular
  «Construido, publicado, funcionando.» y la entradilla de `textos.md`.
- RF-23: EL SISTEMA mostrará cada proyecto de la colección (ver RF-40) como un
  panel con su campo de color, su etiqueta, su nombre en grande, su texto, sus
  rasgos, sus enlaces y sus capturas, en el orden de la colección.
- RF-24: MIENTRAS la ventana mida más de 720 px de ancho y no esté activo
  `prefers-reduced-motion: reduce`, EL SISTEMA mostrará cada panel de proyecto
  a pantalla completa bajo la barra y fijo mientras se desplaza, de modo que
  el siguiente panel lo tapa al subir.
- RF-25: MIENTRAS la ventana mida 720 px de ancho o menos, EL SISTEMA apilará
  los paneles de proyecto uno tras otro sin fijarlos.
- RF-26: EL SISTEMA mostrará la sección «Quién soy» con el titular «Hugo
  Galiana Real.» y sus cuatro párrafos de `textos.md`.
- RF-27: EL SISTEMA mostrará la sección «Cómo trabajo» en color tinta, con el
  titular «Así trabajo, y puedes comprobarlo.», su entradilla, los cinco
  pasos numerados de `textos.md` y los enlaces «Ver el código de esta web ↗»
  (al repositorio de esta web) y «Leer los planes (specs) ↗» (a su carpeta
  `specs`).
- RF-28: EL SISTEMA presentará los cinco pasos del método en un carril
  horizontal que se desplaza con ajuste a cada paso (scroll-snap).
- RF-29: EL SISTEMA permitirá recorrer el carril del método con el teclado,
  porque el carril recibe el foco y tiene nombre accesible.
- RF-30: EL SISTEMA mostrará la sección de contacto (`#contacto`) en color
  acento, con el titular «Hablemos.», su entradilla y el formulario.
- RF-31: EL SISTEMA no incluirá en la portada el vídeo del hero, el
  ensamblado de capas «Mantén pulsado» ni ninguna animación ligada al scroll
  más allá de RF-24 y de la aparición de bloques (RF-54).

### Formulario de contacto (delicado)
- RF-32: EL SISTEMA enviará el formulario a Web3Forms con la misma clave
  pública de acceso que hoy, los mismos campos (`name`, `email`, `phone`,
  `message`, `replyto`, `privacidad` con la fecha de aceptación, `from_name`,
  `subject`) y los mismos textos de asunto y remitente.
- RF-33: EL SISTEMA conservará los campos nombre, correo, teléfono (opcional)
  y mensaje con sus etiquetas y ejemplos actuales, y la casilla de aceptación
  con el texto de `textos.md`, enlazada a `/privacidad`.
- RF-34: SI falta el nombre, el correo no es válido, el mensaje tiene menos de
  10 caracteres o la casilla no está marcada, ENTONCES EL SISTEMA no enviará
  nada, marcará el campo con `aria-invalid` y mostrará el mismo mensaje de
  error que hoy en una línea de estado anunciada a lectores de pantalla.
- RF-35: SI la casilla trampa para robots (`botcheck`) llega marcada,
  ENTONCES EL SISTEMA no enviará nada y no mostrará error.
- RF-36: CUANDO Web3Forms responda 200 con `success: true`, EL SISTEMA
  mostrará «Recibido. Tu mensaje ya está en mi correo. Te escribo en menos de
  24 h.» y solo en ese caso.
- RF-37: SI el envío falla (sin clave válida, error de red, 429, otra
  respuesta, 20 s sin respuesta o 25 s sin resolverse), ENTONCES EL SISTEMA
  mostrará el aviso de ese caso, reactivará el botón, conservará lo escrito y
  abrirá el correo del visitante con el mensaje ya redactado (`mailto`). Los
  avisos son los actuales con los dos cambios de `textos.md`: «envío» con
  tilde y, en los que abren el correo, la frase final «para que lo mandes
  desde ahí» (por ejemplo: «El envío se ha quedado a medias. Te abro tu
  correo con el mensaje ya escrito para que lo mandes desde ahí.»).
- RF-38: MIENTRAS el envío está en curso, EL SISTEMA desactivará el botón y
  mostrará «Enviando...».
- RF-39: SI el JS no se carga, ENTONCES EL SISTEMA enviará el formulario por
  POST normal a `https://api.web3forms.com/submit`, como hoy.

### Proyectos como contenido
- RF-40: EL SISTEMA obtendrá todos los datos de cada proyecto (nombre, slug,
  orden, etiqueta, dominio, texto de la portada, rasgos, color, capturas con
  su texto alternativo, enlaces a demo y código, metadatos para buscadores y
  redes, datos estructurados y cuerpo de la página) de una única entrada de
  contenido por proyecto.
- RF-41: SI una entrada de proyecto no tiene alguno de los campos
  obligatorios o un campo con un valor no permitido (por ejemplo, un color
  fuera de la paleta), ENTONCES EL SISTEMA fallará la construcción con un
  mensaje que nombra el proyecto y el campo.
- RF-42: CUANDO se añada una entrada de proyecto válida, EL SISTEMA generará
  su página, su panel en la portada, su enlace en el pie de todas las páginas,
  su lugar en la cadena «Siguiente proyecto» y su línea en el mapa del sitio,
  sin editar ningún otro archivo.
- RF-43: EL SISTEMA asignará a cada proyecto uno de los cuatro colores de la
  paleta como campo de color: Brasa y Ascuas en acento, PiezaxPieza en tinta,
  Aperture en papel y Top Note en fondo, como en la referencia.
- RF-44: EL SISTEMA mantendrá el orden actual de los proyectos: Brasa y
  Ascuas, PiezaxPieza, Aperture, Top Note.
- RF-45: EL SISTEMA mantendrá a Brasa y Ascuas como el único proyecto cuya
  etiqueta dice «Proyecto principal».

### Páginas de proyecto (`/proyectos/<slug>`)
- RF-46: EL SISTEMA abrirá cada página de proyecto con una cabecera en el
  campo de color del proyecto, con la ruta «Proyectos / <nombre>», la etiqueta
  y el nombre del proyecto como H1 en Big Shoulders Display a gran escala, la
  entradilla y sus enlaces de acción.
- RF-47: EL SISTEMA mostrará bajo la cabecera la captura principal del
  proyecto (y la de móvil, si la tiene), con el marco plano de tinta de la
  referencia.
- RF-48: EL SISTEMA mostrará el cuerpo de cada página con las secciones
  numeradas, cifras, listas, decisiones, tabla «Qué es / Mi papel /
  Tecnología / Estado» y enlaces de hoy, con los textos de `textos.md`
  (incluidos los rótulos «Por dentro (para quien quiera el detalle técnico)»
  y «Decisiones que tomé, y por qué»).
- RF-49: EL SISTEMA alternará los campos de color de las secciones del cuerpo
  usando solo la paleta, de forma que dos secciones consecutivas no compartan
  color.
- RF-50: EL SISTEMA cerrará cada página de proyecto con la banda de llamada a
  la acción actual de ese proyecto (por ejemplo «El código, a la vista.» o «La
  demo, abierta.») y una banda «Siguiente proyecto» en el campo de color del
  siguiente, con su nombre en grande, enlazado a su página.
- RF-51: EL SISTEMA encadenará «Siguiente proyecto» en el orden de la
  colección y volverá al primero desde el último.

### 404 y privacidad
- RF-52: CUANDO se pida una ruta que no existe, EL SISTEMA responderá con
  código 404 y una página con la barra, el pie, un H1 «Esta página no existe.»
  en Big Shoulders Display sobre campo de color acento, el texto de
  `textos.md`, un solo rótulo «404» y los enlaces actuales («Volver al
  inicio», «Escríbeme» y, bajo «Quizá buscabas», Proyectos y Top Note).
- RF-53: EL SISTEMA mostrará `/privacidad` con el H1 «Política de privacidad»
  sobre campo de color, un índice de sus diez secciones y el cuerpo en una
  columna de lectura sobre papel, con los mismos textos salvo el cambio de
  RF-66.

### Movimiento
- RF-54: CUANDO un bloque marcado para aparecer entre en la ventana, EL
  SISTEMA lo mostrará con una transición de entrada de 1 s como máximo.
- RF-55: MIENTRAS esté activo `prefers-reduced-motion: reduce`, EL SISTEMA
  mostrará todo el contenido en su estado final, sin la entrada del H1, sin
  apariciones, sin el bucle de la cinta y sin fijar los paneles de proyecto.
- RF-56: SI el JS no se carga, ENTONCES EL SISTEMA mostrará todo el contenido
  visible (ningún bloque queda oculto esperando a una animación).

### Direcciones y redirecciones
- RF-57: EL SISTEMA responderá 200 en `/`, `/proyectos/brasa-y-ascuas`,
  `/proyectos/piezaxpieza`, `/proyectos/aperture`, `/proyectos/top-note`,
  `/privacidad` y `/topnote`, sin barra final.
- RF-58: CUANDO se pida `/proyectos`, EL SISTEMA redirigirá a
  `/#proyectos`.
- RF-59: CUANDO se pida `/buffet` o `/buffet/<ruta>`, EL SISTEMA redirigirá a
  `https://buffet.hugogaliana.com` con la misma ruta, como hoy.
- RF-60: CUANDO se pida una dirección con `.html` o con barra final de una
  página existente, EL SISTEMA redirigirá a su dirección limpia, como hoy.
- RF-61: EL SISTEMA servirá `/topnote` y sus recursos (`app.js`, `data/`,
  `assets/`) con el mismo contenido byte a byte que antes de la migración,
  desde `public/topnote/`.
- RF-62: CUANDO la demo de Top Note llame a `/api/recommendations/rank`, EL
  SISTEMA responderá igual que antes de la migración (mismo código de estado y
  misma forma de respuesta para la misma petición).

### Buscadores, redes, analítica y privacidad
- RF-63: EL SISTEMA dará a cada página indexable un `<title>`, una
  descripción, una dirección canónica absoluta en `https://hugogaliana.com`
  sin barra final, metadatos Open Graph (tipo, título, descripción, URL,
  imagen, nombre del sitio y `es_ES`) y tarjeta de Twitter, con los textos de
  `textos.md` (RF-12, RF-13).
- RF-64: EL SISTEMA usará como imagen para redes de la portada una `og.jpg`
  nueva de 1200 × 630 con la identidad de esta spec (titular en Big
  Shoulders, paleta Tinta y papel y el retrato en su marco de acento), sin
  los chips de tecnologías de la actual, con el `og:image:alt` de
  `textos.md`.
- RF-65: EL SISTEMA mantendrá los datos estructurados actuales: `Person` y
  `WebSite` en la portada y, en cada proyecto, el bloque que tiene hoy su
  página, generado desde su entrada de contenido. La `description` del
  bloque `Person` de la portada pasa a ser la nueva meta description de
  `textos.md` (decisión del 15/12/2026).
- RF-66: EL SISTEMA actualizará en `/privacidad` la línea de Google Fonts
  para decir que solo la demo de Top Note carga tipografías desde servidores
  de Google, en el mismo cambio que deja de usarlas el resto de la web
  (constitución, principio 5).
- RF-67: EL SISTEMA servirá `/sitemap.xml` con exactamente las páginas
  indexables (portada, cada proyecto de la colección, `/topnote` y
  `/privacidad`) y sin la 404.
- RF-68: EL SISTEMA marcará la página 404 con `noindex,follow`.
- RF-69: EL SISTEMA cargará en todas las páginas Vercel Web Analytics y Speed
  Insights desde `/_vercel/insights/script.js` y
  `/_vercel/speed-insights/script.js`, sin cookies, como hoy.
- RF-70: EL SISTEMA no cargará recursos de terceros en ninguna página salvo
  `/topnote` (que sigue como está) y el envío a Web3Forms.
- RF-71: EL SISTEMA servirá `robots.txt` apuntando a
  `https://hugogaliana.com/sitemap.xml`.

### Lo que no se publica
- RF-72: EL SISTEMA no publicará documentación, specs (incluidas la
  referencia y `textos.md`), agentes, pruebas, notas de trabajo, `DESIGN.md`,
  la fuente de la demo (`app.jsx`) ni los archivos de construcción: ninguno
  responde 200 en el preview.
- RF-73: EL SISTEMA no servirá el vídeo del hero (`hero-scrub.mp4`) ni las
  imágenes `hero-*.jpg`, que se borran del repositorio.

## Requisitos no funcionales
- **Accesibilidad.** Contraste AA en todo texto: texto normal ≥ 4,5:1 y
  grande ≥ 3:1. Medido sobre la paleta: tinta sobre fondo 13,96; tinta sobre
  papel 15,82; tinta sobre acento 4,91; papel sobre tinta 15,82; fondo sobre
  tinta 13,96; acento sobre tinta 4,91. **No pasan:** papel o fondo sobre
  acento (3,23 y 2,84) y acento sobre papel o fondo: quedan prohibidos para
  texto normal y para iconos con significado; sobre acento solo se escribe en
  tinta. Un solo H1 por página y H2 por sección, sin saltos. Foco visible en
  todo elemento interactivo, en tinta sobre fondos claros y en fondo sobre
  tinta. Los placeholders no sustituyen a las etiquetas. Las mayúsculas de
  los titulares se aplican con CSS, no en el texto.
- **Objetivos táctiles.** Todo enlace, botón y casilla mide al menos 44 ×
  44 px (las casillas, contando su etiqueta pulsable).
- **Móvil.** A 390 px de ancho (y a 360 px, el mínimo de la spec 003) ninguna
  página tiene desplazamiento horizontal: `document.documentElement.scrollWidth`
  igual a `innerWidth`. Los titulares a gran escala se ajustan con unidades de
  ventana y no se cortan («PRINCIPIO A FIN.» y «Aperture Technologies»
  incluidos); el nombre del pie no desborda.
- **Rendimiento (aprobado, D3).** Portada ≤ 400 KB transferidos en la primera
  carga a 390 px, sin contar la analítica; fuentes ≤ 120 KB en total (woff2,
  subconjunto latino); JS propio ≤ 10 KB comprimido; Lighthouse móvil en el
  preview ≥ 90 en rendimiento y 100 en accesibilidad. Ninguna página fuera de
  `/topnote` carga JS de terceros; el JS propio se limita a menú, apariciones
  y formulario. Cada recurso nuevo o cambiado declara su tamaño en el commit
  (constitución, principio 7).
- **Imágenes.** Toda `<img>` lleva `width`, `height` y `alt` (vacío solo si es
  decorativa); las que no están en la primera pantalla cargan en diferido. El
  retrato se sirve en dos tamaños.
- **Voz.** Cualquier texto que la implementación necesite y `textos.md` no
  traiga (por ejemplo, el rótulo «Menú» o nombres accesibles) sigue sus
  reglas de voz (sección 5) y se enseña a Hugo en el preview.
- **Sin cookies ni banner** (constitución, principio 5).
- **Idioma.** Contenido en español; código e identificadores en inglés.

## Casos límite
- Un proyecto sin demo, sin código o sin captura de móvil: su panel y su
  página omiten ese enlace o esa captura sin dejar huecos (hoy Aperture no
  tiene captura de móvil ni enlace al código; PiezaxPieza no tiene código).
- Un proyecto con el color tinta: etiquetas, rasgos y bordes de captura se
  invierten a fondo sobre tinta, como el panel de PiezaxPieza de la
  referencia.
- Un proyecto nuevo (por ejemplo, el cliente real que Hugo añadirá): se añade
  con una entrada de contenido y sus capturas, sin tocar código (RF-42). Su
  color repite la paleta; RF-41 solo exige que sea uno de los cuatro.
- Un nombre de proyecto largo («Aperture Technologies») en el H1 a 390 px: se
  parte en líneas sin desbordar.
- Enlaces antiguos con `.html` o con barra final: RF-60.
- Enlaces externos a `/assets/hero-*.jpg` o al vídeo: dan 404 tras RF-73.
- La 404 con analítica: se sigue midiendo, como hoy.
- Un fallo de construcción en Vercel: el despliegue anterior sigue
  publicado; nada llega a producción.
- Preview protegido: desde la terminal se comprueba con `vercel curl`.

## Fuera de alcance
- Rediseñar la demo de Top Note (`/topnote`) o cambiar sus dependencias de
  terceros, su fuente o su forma de compilarse.
- Cambiar la API de recomendaciones o moverla a un endpoint de Astro.
- Escribir textos que no estén en `textos.md` o en la web actual (salvo los
  mínimos de la regla de voz) y reescribir la política de privacidad (solo
  cambia RF-66).
- Modo oscuro, selector de paletas, otro idioma o un blog.
- Nuevas capturas de los proyectos o un retrato nuevo.
- Cambios en las demos externas (Brasa y Ascuas, PiezaxPieza).
- Conservar el hero con vídeo, el ensamblado de capas o cualquier pieza del
  diseño actual.
- Renderizado en servidor de las páginas: todo sigue siendo estático.
- Editar la spec 002 (ver «Relación con specs anteriores»).

### Pendiente para el futuro
Apuntado, no se hace en esta spec:
- **Un cliente real nuevo** que Hugo añadirá pronto como proyecto. La
  colección de contenido ya debe permitirlo sin tocar código (RF-42); no se
  menciona en la web hasta que exista.
- **Testimonios.** No hay ninguno publicable.
- **Línea de disponibilidad y encargos** (autónomo, tipos de encargo, solo
  Valencia o en remoto). Hasta tenerla, la web no dice «autónomo», «a medida»
  ni «disponible».
- **Precio o primera conversación.** Sin datos, no se dice nada.

## Criterios de finalización
- Todos los RF comprobados en el preview de la rama, en escritorio y a
  390 px, por un Inspector distinto de quien implementó.
- Texto visible y metadatos de cada página cotejados con `textos.md`
  (RF-12, RF-13).
- `npm test` en verde, con las pruebas nuevas de la sección «Pruebas» del
  plan.
- Recorrido manual del formulario en el preview: un envío real llega al
  correo de Hugo y un envío con la red cortada muestra el aviso corregido y
  abre el `mailto` (RF-36 y RF-37).
- `/topnote` buscando y recomendando en el preview (RF-61 y RF-62).
- Contraste comprobado con una herramienta sobre cada combinación usada.
- Presupuestos de rendimiento cumplidos (D3).
- `DESIGN.md` escrito en la raíz con el sistema que quedó implementado.
- Aprobación de Hugo en el preview antes de fusionar en `main`.

## Decisiones
Tomadas por Hugo el 15/12/2026, todas con la opción recomendada:
- **D1. Diseño actual.** No se conserva nada. Se borran `hero-scrub.mp4`
  (6,2 MB) y las cuatro `hero-*.jpg` (561 KB) (RF-31, RF-73; T11).
- **D2. Imagen para redes.** `og.jpg` nueva en la T13, que es obligatoria:
  la actual tiene la estética cian antigua y los chips Angular, NestJS,
  TypeScript y MongoDB, que no casan con el nuevo mensaje (RF-64).
- **D3. Rendimiento.** Presupuestos aprobados tal como están en los
  requisitos no funcionales.
- **D4. Pesos de fuente.** Solo Big Shoulders Display 900 y Hanken Grotesk
  400 y 700 (RF-2, RF-3). El CSS de la referencia se ajusta a esos pesos.
- **D5. Fusión en `main`.** Tras la T3, sin cambio visible; después, no se
  fusiona hasta cerrar la spec, para no publicar una web con dos identidades.
- **D6. Demo de Top Note.** Lo servido pasa a `public/topnote/`
  (`index.html`, `app.js`, `assets/`, `data/`); la fuente sigue en
  `topnote/src/app.jsx` y `build:topnote` escribe en `public/topnote/app.js`
  (RF-61).
- **D7. Logo.** `logo-hg.png` se mantiene de momento en la barra (RF-6).
- **D8. Retrato.** Es `assets/hugo-retrato.jpg` (1000 × 1000, 71 KB),
  servido en dos tamaños (RF-17).

## Dudas abiertas
- Ninguna que bloquee. Observación de `textos.md` para quien revise lo legal:
  el plazo de retención del alojamiento en privacidad («del orden de días o
  pocas semanas») es vago; no se cambia en esta spec.

## Plan técnico
La plantilla de spec deja el «cómo» para el plan; se incluye aquí porque el
encargo lo pide y porque cambia la constitución.

### Cambio en la constitución
El principio 1 pasa a decir:

> 1. **Estático, construido en el despliegue**: el sitio se genera con Astro
>    como HTML estático (`astro build`) y Vercel ejecuta esa construcción en
>    cada despliegue. Ninguna página se renderiza en servidor. El JS que llega
>    al navegador es solo el que una página necesita y se declara en su spec.
>    Excepciones: la demo de Top Note, que se compila en local
>    (`npm run build:topnote`) y se commitea, y la función
>    `api/recommendations/rank.js`. Añadir otro paso de construcción, un
>    adaptador de servidor o una integración exige una spec previa.

El principio 4 añade: «Lo publicado es la salida de la construcción
(`dist/`); `.vercelignore` reduce además lo que se sube».

### Dependencias nuevas
- `astro` (dependencia de desarrollo; versión estable vigente al implementar,
  fijada en `package-lock.json`). Única dependencia nueva. Justificación:
  componentes y una sola plantilla por tipo de página, colecciones de
  contenido con esquema validado en la construcción (RF-40 a RF-42) y salida
  HTML sin JS por defecto.
- Sin `@astrojs/sitemap` (genera `sitemap-index.xml` y cambiaría la URL): el
  mapa es una ruta propia que lee la colección.
- Sin `@astrojs/vercel` (no hay páginas de servidor) ni `@vercel/analytics`
  (los scripts de `/_vercel/` bastan, como hoy).
- Fuentes como archivos woff2 autohospedados (D4) con su licencia OFL, sin
  paquete.
- `package.json` **no** declara `"type": "module"`: `rank.js` es CommonJS y
  dejaría de cargar. La configuración va en `astro.config.mjs`.

### Estructura
- `src/pages/`: `index.astro`, `proyectos/[slug].astro`, `privacidad.astro`,
  `404.astro`, `sitemap.xml.ts`.
- `src/content/proyectos/<slug>.md` (o `.yaml`) con esquema en
  `src/content.config.ts`: los campos de RF-40; el color como enumeración de
  los cuatro nombres de la paleta. Los textos de cada entrada salen de
  `textos.md` (RF-12) y, donde no los trae, de la página actual (RF-13).
- `src/layouts/Base.astro`: `<head>` (metadatos de RF-63, canónica, fuentes,
  analítica), barra, «Saltar al contenido» y pie.
- `src/components/`: barra, pie, panel de proyecto, cinta, carril, formulario.
- `src/styles/`: tokens (colores, tipos, espaciado, barra) y base.
- `public/`: `assets/` (imágenes que se sirven con su URL actual), `fonts/`,
  `topnote/` (D6), `robots.txt`, favicones.
- `astro.config.mjs`: `site: 'https://hugogaliana.com'`, `output: 'static'`,
  `trailingSlash: 'never'`, `build.format: 'file'` (genera
  `proyectos/aperture.html`, igual que hoy, para que `cleanUrls` siga
  funcionando).

### Vercel
- `vercel.json` declara `framework: "astro"`, `buildCommand: "npm run
  build"` y `outputDirectory: "dist"`, para que la configuración viva en el
  repo y no en el panel. Se conservan `cleanUrls`, `trailingSlash`, las tres
  redirecciones y las cabeceras; se añade caché larga e inmutable para
  `/_astro/*` (nombres con hash) y se quita `mp4` del patrón de caché al
  borrar el vídeo (D1).
- Riesgo a comprobar en T1: que Vercel siga desplegando `api/` como función
  con el preset de Astro, y que la versión de Node del proyecto en Vercel
  cumpla la que pide Astro. Si alguna falla, el Obrero para y lo devuelve.

### `.vercelignore`
Salen de la lista `package.json`, `package-lock.json` y `scripts`, porque
Vercel ahora necesita construir (`src/` y `astro.config.mjs` tampoco se
excluyen). La lista final excluye `docs`, `specs`, `tests`, `CONTEXTO.md`,
`AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `orca.yaml`, `.claude`, `.agents`,
`.codex`, `graphify-out`, `topnote/src` y los binarios sueltos. El
comentario del archivo se reescribe.

### Scripts
- `build`: `astro build`. Ahora existe a propósito; el truco del nombre
  `build:topnote` deja de ser necesario, pero el script conserva su nombre y
  **no** se encadena en `build`: `app.js` sigue precompilado y commiteado, de
  modo que la demo no cambia (RF-61) y Vercel no necesita Babel. Se actualiza
  el comentario de `scripts/build-topnote.mjs` y su ruta de salida (D6).
- `dev` y `preview`: los de Astro, para trabajar en local.
- `test`: `astro build && node --test tests/*.test.mjs`. Las pruebas leen
  `dist/`, así que construyen antes; tarda más, pero no puede pasar en verde
  con una salida vieja.

### Pruebas
Con `node --test`, sin dependencias, sobre `dist/`:
- `skills.test.mjs`: se queda igual.
- `rutas.test.mjs`: existen los HTML de RF-57 y `404.html`; `dist/topnote/`
  es idéntico byte a byte a `public/topnote/` (RF-61); no hay en `dist/`
  nada de RF-72 ni de RF-73; `vercel.json` conserva las redirecciones de
  RF-58 y RF-59.
- `seo.test.mjs`: por página indexable, un `<title>`, descripción, canónica
  absoluta sin barra final que coincide con su ruta, Open Graph completo y un
  solo H1 (RF-63, RF-68); el mapa del sitio lista exactamente las páginas
  indexables (RF-67); `robots.txt` (RF-71).
- `proyectos.test.mjs`: una página y un enlace en el pie por proyecto; la
  cadena «Siguiente proyecto» recorre la colección y cierra el ciclo (RF-42,
  RF-51); solo Brasa y Ascuas lleva «Proyecto principal» (RF-45).
- `formulario.test.mjs`: la portada tiene el formulario con `action` de
  Web3Forms, la clave actual, los campos de RF-33, `botcheck` y el enlace a
  `/privacidad`; el JS generado contiene los mensajes de RF-34 y los avisos
  corregidos de RF-37, y ya no contiene «El envio».
- `terceros.test.mjs`: ninguna página fuera de `topnote/` referencia un
  dominio externo en `src` o `href` de `script`, `link` o `img` (RF-4,
  RF-70); todas cargan los dos scripts de `/_vercel/` (RF-69); ningún HTML ni
  CSS fuera de `topnote/` usa un color hexadecimal, `rgb()` o `hsl()` fuera
  de la paleta (RF-1; se admiten `transparent`, `currentColor` y mezclas de
  colores de la paleta).

Lo visual (fijado de paneles, 390 px, contraste, movimiento reducido, foco) y
el cotejo con `textos.md` los comprueba el Inspector en el navegador; no se
añaden pruebas de navegador.

## Estado
Decisiones D1 a D8 tomadas el 15/12/2026. Pendiente de aprobación explícita
de Hugo de la spec completa; no se implementa nada hasta entonces.
