# Spec 006 — Rediseño de los rótulos, las cargas y el frasco de Top Note

## Contexto y objetivo
La demo `/topnote` repite un recurso muy visto: un punto azul con una onda
que se expande. Está en el rótulo «Catálogo», en «Tu colección» y en la
pantalla de carga inicial. La carga de la búsqueda con IA dibuja un anillo
que recuerda a un spinner, y el frasco 3D del inicio no responde a quien lo
mira y sigue dibujándose cuando no se ve.

El objetivo es cambiar esas cuatro piezas por otras propias del perfume,
sin cambiar el resto de la demo ni el diseño del frasco.

**Decisiones de Hugo (22/12/2026)**, elegidas en una página de prueba:

| Id | Pieza | Decisión |
|---|---|---|
| D1 | Rótulos de «Catálogo» y «Tu colección» | 1A, índice con puntos guía |
| D2 | Carga al abrir | 2A, el logo se llena como un frasco |
| D3 | Carga de la búsqueda con IA | 3E, «Anillo de bruma» |
| D4 | Frasco 3D del inicio | 4A a 4D, todas, manteniendo exactamente su diseño actual |
| D5 | Dónde se hace | En este repositorio, antes de unificar con el repo `topnote` |

La página de prueba es temporal y no se publica. Lo que hay que conservar
de ella está escrito en esta spec. Sus cifras (3.412 fragancias, 7 frascos)
son inventadas. Su frasco 3D también es de prueba: **no** es la referencia
de diseño; lo es el que publica hoy la demo.

## Usuarios / actores
- Visitante que llega desde el portfolio y prueba la demo.
- Visitante con lector de pantalla, solo teclado o movimiento reducido.
- Hugo, que aprueba el resultado.

## Historias de usuario
- H1: Como visitante quiero ver que la demo avanza mientras carga, para
  saber que no se ha quedado parada.
- H2: Como visitante quiero saber cuántas fragancias hay y cuántas he
  guardado al entrar en cada sección.
- H3: Como visitante quiero que el frasco responda cuando lo señalo o lo
  pulso, sin que me impida desplazarme por la página.
- H4: Como persona con movimiento reducido quiero la misma información sin
  animaciones.

## Requisitos funcionales (criterios de aceptación en EARS)
Entre paréntesis, cómo se verifica: **prueba** = `npm test`; **navegador** =
la comprueba el Inspector.

### Rótulo de sección (1A)
- RF-1: EL SISTEMA mostrará sobre el titular del catálogo una línea con
  «Catálogo» en cursiva a la izquierda, puntos guía en el centro y
  «N fragancias» a la derecha (navegador).
- RF-2: EL SISTEMA mostrará sobre el titular de la colección la misma línea
  con «Tu colección» y «N frascos» (navegador).
- RF-3: EL SISTEMA tomará N del catálogo del número de fragancias cargadas,
  con el mismo formato que las demás cifras de la demo (navegador: coincide
  con la cifra del pie).
- RF-4: EL SISTEMA tomará N de la colección del número de frascos guardados
  que muestra la lista «Guardados» (navegador: 0, 1 y varios guardados; las
  dos cifras coinciden).
- RF-5: SI hay exactamente un frasco guardado, ENTONCES EL SISTEMA escribirá
  «1 frasco» (navegador).
- RF-6: CUANDO se quite un guardado desde la propia colección, EL SISTEMA
  actualizará la cifra sin volver a contar desde cero (navegador).
- RF-7: CUANDO el rótulo entre en pantalla por primera vez, EL SISTEMA
  extenderá los puntos de izquierda a derecha y contará la cifra desde cero,
  en 1,1 s como máximo (navegador).
- RF-8: EL SISTEMA dará a los lectores de pantalla el rótulo como texto con
  la cifra final («Catálogo: N fragancias»), sin los puntos ni los valores
  intermedios (navegador: árbol de accesibilidad durante y después de la
  animación).
- RF-9: EL SISTEMA no mostrará en la demo la pastilla con punto ni la onda
  expansiva (prueba: `tn-pill`, `tn-ping`, `__bootping` y `__bootbreathe`
  no aparecen en lo publicado).
- RF-10: EL SISTEMA conservará los puntos de la insignia y del pie de la
  demo, que son otros elementos (navegador).
- RF-60: EL SISTEMA mostrará bajo el titular del catálogo «Filtra por
  familia, género o estación; busca por nombre o casa.», sin la frase
  «N fragancias indexadas.» (prueba: «fragancias indexadas» no aparece en lo
  publicado).

### Carga inicial (2A)
- RF-11: MIENTRAS se carga la demo, EL SISTEMA mostrará el logo actual en
  gris tenue y, encima, el mismo logo en color, visible desde abajo hasta el
  nivel de avance, con el borde superior ondulado (navegador).
- RF-12: EL SISTEMA mostrará bajo el logo el nombre «Top *Note*» y el avance
  en tanto por ciento (navegador).
- RF-13: MIENTRAS se descarga el catálogo, EL SISTEMA calculará el avance
  con los bytes ya recibidos y descomprimidos sobre el tamaño total sin
  comprimir del catálogo, fijo en el código (navegador, con la red limitada;
  prueba: el tamaño fijado coincide con el del archivo).
- RF-14: EL SISTEMA repartirá el nivel entre el borde inferior y el superior
  del dibujo del logo, no entre los de la imagen, que tiene márgenes blancos
  (navegador: al 10 % ya se ve color; al 90 % aún queda gris).
- RF-15: EL SISTEMA no hará retroceder el avance en ningún momento de la
  carga (navegador).
- RF-16: SI los bytes recibidos superan el tamaño esperado o el catálogo aún
  no está listo para usarse, ENTONCES EL SISTEMA mantendrá el avance en el
  99 % como máximo (navegador).
- RF-17: CUANDO la pantalla de carga pase del HTML inicial a la que pinta la
  aplicación, EL SISTEMA conservará posición, tamaño, fondo, textos y nivel
  de avance (navegador: captura justo antes y después, sin desplazamiento).
- RF-18: MIENTRAS solo esté el HTML inicial, EL SISTEMA mostrará «0 %», con
  un nivel mínimo de líquido ondulando en la base del dibujo (navegador).
- RF-19: CUANDO el catálogo esté listo, EL SISTEMA mostrará la demo sin
  añadir ninguna espera para terminar la animación (navegador: con el
  catálogo en caché, la carga no se alarga).
- RF-20: SI el navegador no permite leer la descarga por partes, ENTONCES EL
  SISTEMA cargará el catálogo igualmente, con el líquido ondulando y sin
  cifra de avance (navegador, anulando esa función).
- RF-21: SI la descarga falla o se corta a medias, ENTONCES EL SISTEMA
  mostrará la pantalla de error actual (navegador, bloqueando la petición y
  cortándola).
- RF-22: EL SISTEMA expondrá la carga como barra de progreso con el nombre
  «Cargando el catálogo» y su valor, sin anunciar cada cambio de cifra
  (navegador: árbol de accesibilidad). Sin cifra (RF-20), la barra no lleva
  valor.

### Carga de la búsqueda con IA (3E)
- RF-23: MIENTRAS la búsqueda esté en curso, EL SISTEMA mostrará el mismo
  frasco dibujado de hoy (silueta, tapa plateada, etiqueta y líquido), con
  los trazos más finos (navegador).
- RF-24: CUANDO empiece cada ciclo, EL SISTEMA hundirá la tapa y la devolverá
  a su sitio antes de que aparezca la primera gota (navegador).
- RF-25: EL SISTEMA formará en cada ciclo un círculo de unas 40 gotas de
  tamaño y opacidad distintos alrededor del frasco, precedidas por 4 gotas
  guía, y las disipará hacia fuera (navegador).
- RF-26: EL SISTEMA no dibujará ningún anillo, ni de trazo ni de fondo
  (navegador).
- RF-27: EL SISTEMA usará bajo el frasco una sombra gris corta en lugar del
  resplandor azul (navegador).
- RF-28: EL SISTEMA alternará las cuatro frases actuales, sin cambiar su
  texto ni su orden, con un fundido y un desenfoque suave (prueba: las cuatro
  frases están en lo publicado; navegador: transición).
- RF-29: CUANDO empiece la búsqueda, EL SISTEMA anunciará una sola vez a los
  lectores de pantalla «Buscando fragancias» y no anunciará cada frase
  (navegador: árbol de accesibilidad; la región de estado no cambia).
- RF-30: CUANDO termine o falle la búsqueda, EL SISTEMA retirará la carga y
  detendrá su animación sin esperar al final del ciclo (navegador).
- RF-31: EL SISTEMA no repetirá ningún identificador en la página mientras se
  ve la carga (navegador: recuento de `id`).

### Frasco 3D: diseño que se conserva
- RF-32: EL SISTEMA conservará la forma, los colores, los materiales base, la
  etiqueta, las luces, el encuadre, la sombra, la entrada, la flotación, la
  velocidad de giro y el ciclo del líquido (9 s) del frasco actual
  (navegador: en reposo, capturas antes y después con el mismo giro y nivel;
  solo cambian los reflejos del cristal).
- RF-33: EL SISTEMA no añadirá al frasco piezas visibles, como la boquilla
  del frasco de prueba (navegador).

### 4A · Inclinación
- RF-34: MIENTRAS el ratón esté sobre el frasco, EL SISTEMA lo inclinará
  hacia el puntero, con un pequeño rebote al llegar y un máximo de 16° en
  vertical y 32° en horizontal, sin detener su giro (navegador).
- RF-35: CUANDO el ratón salga del frasco, EL SISTEMA lo devolverá a su
  posición de reposo sin saltos (navegador).
- RF-36: MIENTRAS el frasco se incline, EL SISTEMA ladeará la superficie del
  líquido como un chapoteo (navegador).
- RF-37: EL SISTEMA mantendrá la superficie unida al líquido y dentro del
  cristal en cualquier inclinación y nivel (navegador: extremos de
  inclinación con el líquido al mínimo y al máximo).
- RF-38: MIENTRAS un dedo arrastre en horizontal sobre el frasco, EL SISTEMA
  lo inclinará hacia el dedo (navegador táctil).
- RF-39: CUANDO el gesto táctil sobre el frasco sea vertical, EL SISTEMA
  desplazará la página como en cualquier otro punto (navegador táctil).
- RF-40: CUANDO el dedo se levante o el navegador se quede el gesto, EL
  SISTEMA devolverá el frasco al reposo (navegador táctil).

### 4B · Reflejos del cristal
- RF-41: EL SISTEMA reflejará en el cristal del frasco una luz de ventana con
  franjas verticales, que recorren el cristal al girar (navegador).
- RF-42: EL SISTEMA conservará el reflejo actual de la tapa, el collarín y el
  líquido (navegador: mismas capturas de RF-32).

### 4C · Bruma al pulsar
- RF-43: CUANDO se pulse el frasco, EL SISTEMA emitirá desde la tapa una nube
  de unas 90 gotas que se frena y se desvanece en menos de 2 s (navegador).
- RF-44: CUANDO se emita la bruma, EL SISTEMA dará al frasco un retroceso
  corto y lo devolverá a su sitio (navegador).
- RF-45: EL SISTEMA desvanecerá las gotas antes de que lleguen al borde del
  lienzo, sin cortes visibles (navegador, a 390 px y en escritorio).
- RF-46: SI el gesto táctil acaba en un desplazamiento o un arrastre,
  ENTONCES EL SISTEMA no emitirá bruma (navegador táctil).
- RF-47: SI se pulsa muchas veces seguidas, ENTONCES EL SISTEMA reutilizará
  las mismas gotas, sin acumular más (navegador: 30 pulsaciones; el número de
  geometrías y texturas no crece).
- RF-48: DONDE la bruma esté disponible, EL SISTEMA permitirá activarla con
  teclado mediante un botón con el nombre «Rociar el frasco», con Intro y con
  Espacio (navegador).
- RF-49: MIENTRAS ese botón tenga el foco del teclado, EL SISTEMA mostrará un
  contorno visible (navegador).
- RF-50: EL SISTEMA no dejará ningún elemento enfocable dentro de una zona
  oculta a los lectores de pantalla (navegador: árbol de accesibilidad).
- RF-61: DONDE la bruma esté disponible, EL SISTEMA mostrará el cursor de
  mano sobre el frasco, sin ningún texto de pista (navegador).

### 4D · Pausa del dibujo
- RF-51: MIENTRAS el frasco esté fuera de la pantalla, EL SISTEMA no pedirá
  fotogramas ni dibujará el frasco (navegador: contador de dibujos sin
  cambios durante 5 s).
- RF-52: MIENTRAS la pestaña esté oculta, EL SISTEMA no dibujará el frasco
  (navegador: igual que RF-51).
- RF-53: CUANDO el frasco vuelva a verse, EL SISTEMA seguirá desde el mismo
  giro, flotación y nivel de líquido, sin saltos (navegador).
- RF-54: CUANDO cambie el tamaño del frasco mientras el dibujo está parado,
  EL SISTEMA lo volverá a dibujar al menos una vez, sin dejarlo en blanco
  (navegador: girar el móvil con movimiento reducido).
- RF-55: CUANDO se salga del inicio, EL SISTEMA detendrá el dibujo y retirará
  los escuchadores del frasco (navegador: diez idas y vueltas sin que crezca
  el número de bucles activos).

### Movimiento reducido
- RF-56: DONDE el sistema pida movimiento reducido, EL SISTEMA mostrará los
  rótulos completos y con la cifra final desde el principio (navegador).
- RF-57: DONDE se pida movimiento reducido, EL SISTEMA mostrará el avance de
  la carga inicial con el borde recto y en saltos de 25 %, sin ondas; la
  cifra será la del salto (navegador).
- RF-58: DONDE se pida movimiento reducido, EL SISTEMA mostrará en la carga
  de la búsqueda un fotograma fijo con las gotas visibles y la primera frase
  (navegador).
- RF-59: DONDE se pida movimiento reducido, EL SISTEMA mostrará el frasco 3D
  quieto, sin inclinación, bruma ni botón de rociar, y sin bucle de dibujo
  (navegador: contador de dibujos).

## Requisitos no funcionales
Los límites de peso y fluidez los propone esta spec; Hugo los aprueba con
ella.

- **Peso.** Medido el 22/12/2026: `app.js` 141.058 B (33.911 B con gzip de
  Node) e `index.html` 6.456 B (2.530 B con gzip).
  - `app.js`: como mucho 12 KB más sin comprimir y 4 KB más con gzip en el
    total de la spec, es decir, ≤ 153.346 B y ≤ 38.007 B (prueba).
  - `index.html`: ≤ 8.504 B, 2 KB más (prueba).
  - El commit de cada tarea declara el tamaño antes y después (constitución,
    principio 7).
- **Recursos.** Ninguna dependencia, petición, imagen, fuente o servicio
  nuevo; se usan las bibliotecas que la demo ya carga, sin cambiar de versión
  (prueba: los `script` externos de `/topnote` son los de hoy).
- **Fluidez en escritorio.** 10 s en Performance moviendo el ratón y pulsando
  el frasco: fotograma p95 ≤ 20 ms y ninguna tarea del frasco de más de 50 ms
  tras el arranque. Lo mismo en la carga de la búsqueda.
- **Fluidez en móvil.** Con la CPU a 4× en DevTools, el p95 del frasco no
  empeora más de un 10 % respecto a la versión anterior, medida en el mismo
  equipo. Hugo lo prueba en un teléfono real.
- **Carga.** Leer el catálogo por partes no alarga más de un 5 % el tiempo
  hasta que la demo está lista (mediana de cinco pasadas, misma red limitada).
- **Accesibilidad.** Textos con contraste AA (≥ 4,5:1); zona de pulsación del
  frasco ≥ 44 × 44 px.
- **Ancho.** Sin desplazamiento horizontal a 390 y 360 px; cada rótulo cabe
  en una línea.
- **Privacidad.** La colección ya se lee de `localStorage`. No se guarda ni
  se envía nada nuevo, así que `/privacidad` no cambia.

## Casos límite
- Colección vacía: «0 frascos», con el estado vacío actual debajo.
- Guardados que ya no están en el catálogo: no cuentan, igual que hoy en la
  lista «Guardados».
- El catálogo cambia de tamaño y no se actualiza el valor esperado: el avance
  no pasa del 99 % ni retrocede (RF-15, RF-16) y la prueba falla.
- Preparar el catálogo tras la descarga puede bloquear el navegador un
  instante: la onda se para en el 99 % y no se considera fallo.
- Sin JavaScript: se ve la carga con «0 %», igual que hoy se queda en
  «cargando».
- Sin WebGL o sin la biblioteca 3D: el hueco del frasco queda vacío, como
  hoy, y no aparece el botón de rociar.
- El usuario cambia la preferencia de movimiento con la demo abierta: se
  aplica al recargar o al volver a mostrar la pieza.
- Búsqueda que responde en menos de un ciclo: la carga se retira al momento.
- Se pulsa el frasco durante su entrada: se admite la bruma; no se corta la
  entrada.

## Fuera de alcance
- La página `/proyectos/top-note`, la portada y el resto de la web.
- El logo de `/topnote`, el icono, los metadatos y la imagen para redes.
- La forma o los materiales del frasco; una refracción real del cristal.
- Las opciones descartadas: 1B, 1C, 2B, 2C, 3A a 3D.
- Otras vistas y piezas de la demo: tarjetas, filtros, ficha, historial,
  cuentas (`CUENTAS` sigue en `false`), pantalla de error.
- La recomendación con Gemini, su API y sus límites.
- Reducir, dividir o adelantar la descarga del catálogo.
- Autohospedar React, three.js o Framer Motion, o las fuentes.
- La unificación con el repo `topnote`: tiene su propia spec, posterior.

## Riesgos
| Riesgo | Cómo se reduce |
|---|---|
| El entorno de ventana oscurece la plata y cambia el aspecto, porque hoy un único entorno ilumina todo el frasco | Aplicarlo solo al cristal (RF-42) y comparar capturas (RF-32) |
| Al inclinarse, la superficie del líquido se separa del corte o sale del cristal: hoy el corte es horizontal y la superficie va aparte | Limitar el chapoteo y probar los extremos (RF-37) |
| La carga salta al pasar del HTML a la aplicación | Cambiar las dos pantallas en la misma tarea y con el mismo cálculo (RF-17) |
| El frasco bloquea el desplazamiento en móvil | RF-39 y RF-46, con prueba en teléfono real |
| La pausa deja el frasco congelado o en blanco | RF-53 y RF-54 |
| Un tamaño de catálogo desfasado falsea el avance | Prueba que lo compara con el archivo |
| La unificación pierde los cambios | Un commit por pieza y anotarlo en `CONTEXTO.md` al cerrar |

## Dudas abiertas
Ninguna. Hugo resolvió las cinco el 22/12/2026, todas con la opción
recomendada:

1. **Resuelta (22/12/2026). ¿Cómo se mide el avance?** Avance real, con el
   tamaño del catálogo sin comprimir fijo en el código y una prueba que falla
   si no coincide con el archivo (RF-13). Comprobado en producción el
   22/12/2026: el catálogo llega comprimido (Brotli) y sin `Content-Length`;
   sin comprimir son 3.386.892 B.
2. **Resuelta (22/12/2026). ¿Qué se ve antes de que arranque la
   aplicación?** «0 %» con un poco de líquido ondulando en la base (RF-18).
   La descarga del catálogo no se adelanta.
3. **Resuelta (22/12/2026). ¿Se puede rociar con teclado?** Sí, con un botón
   «Rociar el frasco» que añade una parada de tabulador (RF-48 a RF-50).
4. **Resuelta (22/12/2026). ¿Se muestra la pista «Pulsa para rociar»?** No;
   solo el cursor de mano (RF-61).
5. **Resuelta (22/12/2026). ¿Se quita la cifra repetida del texto del
   catálogo?** Sí, se quita «N fragancias indexadas.» (RF-60).

## Criterios de finalización
- Todos los RF comprobados en el preview por un Inspector distinto de quien
  implementó, a 390 px y en escritorio, con movimiento normal y reducido.
- Búsqueda real con IA hecha en el preview, con resultado y con fallo.
- `npm test` en verde y pesos dentro de los límites.
- `public/topnote/app.js` recompilado desde su fuente, sin diferencias.
- Hugo prueba el preview en su teléfono y en escritorio, y lo aprueba. Solo
  entonces se fusiona en `main`, y se comprueba `/topnote` en producción.

## Plan técnico
Orientativo; no añade comportamiento. Líneas de `topnote/src/app.jsx` a
22/12/2026: se desplazan con cada tarea, localizar con `grep -n`.

- **Rótulo.** Componente único para las vistas de catálogo (`:4692`) y
  colección (`:4514-4517`); cifras de `CATALOG.length` y `saved.length`, con
  `fmtInt`. Sustituye el CSS de `.tn-pill` y `tn-ping` (`:1858-1878`).
  `Stagger` envuelve cada hijo en un `div`: el ancho del rótulo (420 px como
  máximo en la prueba) va en el propio componente. No hay clase de texto solo
  para lectores de pantalla; hay que crearla.
- **Carga inicial.** HTML y CSS `__boot*` en `public/topnote/index.html`
  (`:43-79` y `:84-88`) y pantalla de React (`:1123-1135`). Para no duplicar
  el cálculo de la onda, una función en el script de `index.html`, que
  también llama React, con la fase tomada de `performance.now()`. El dibujo
  del logo ocupa del 21 % al 72 % del alto de la imagen (medido: filas 54 a
  184 de 256), sin transparencia; vale porque el fondo es blanco en las dos
  pantallas.
- **Lectura del catálogo** (`:891-917`). Lector del cuerpo de la respuesta,
  que cuenta bytes ya descomprimidos. El avance se escribe directamente en el
  DOM; no se pide un pintado de React por trozo. Se conservan los errores y
  la caché de hoy.
- **Carga de la búsqueda** (`:4328-4499`, CSS `:2342-2368`). Un solo
  `requestAnimationFrame` que escribe atributos por referencia, en lugar de
  SMIL. Valores de la prueba: ciclo de 2,8 s; tapa en el primer 14 %, con
  2,2 unidades de recorrido; gotas entre el 10 % y el 76 %; disipación desde
  el 70 %; 40 gotas de radio 0,8 a 2,5 en un círculo de radio 95;
  frases cada 1,8 s con fundido de 0,35 s; fotograma fijo en el 76 %. Según
  esos tiempos, la primera gota sale al 10 %, antes de que la tapa vuelva:
  ajustar para cumplir RF-24. Identificadores con prefijo propio.
- **Frasco** (`:3567-3590`, `:3600-4061`; CSS `:1927-1966` y `:2818-2838`).
  - 4A: grupo exterior para la inclinación y el retroceso; el giro y la
    flotación siguen en el actual. Muelle con el tiempo real del fotograma,
    limitado a 0,05 s. El plano de corte está en coordenadas del mundo y la
    superficie es hija del frasco: calcular los dos desde la misma normal.
    `touch-action: pan-y` y escuchar `pointercancel`.
  - 4B: segundo entorno asignado solo al material del cristal. Liberarlo al
    desmontar.
  - 4C: un único `Points` con 90 gotas; emitir con `click`, no con
    `pointerdown`. La tapa es una caja sin boquilla: las gotas salen de su
    parte superior. Con las velocidades de la prueba se saldrían del lienzo
    (RF-45): reducirlas. `aria-hidden` está en las dos ramas de
    `HeroBottleColumn` y en el contenedor del lienzo; debe quedar solo en el
    lienzo.
  - 4D: `IntersectionObserver` y `visibilitychange`. Tiempo acumulado propio
    en lugar de `THREE.Clock`, que sigue contando en pausa. Con movimiento
    reducido, un dibujo y otro en cada cambio de tamaño; hoy el bucle sigue
    activo.

### Pruebas
Nueva `tests/topnote.test.mjs`, con `node --test` y sin dependencias, sobre
`dist/topnote/`. Cada tarea añade su parte:
- textos retirados de RF-9 y RF-60 ausentes de `index.html` y `app.js`; nombres
  internos de la carga antigua (`sprayPath`, `animateMotion`) ausentes;
- las cuatro frases de RF-28, «Buscando fragancias», «Cargando el catálogo» y
  «Rociar el frasco» presentes en lo publicado;
- tamaño esperado del catálogo igual al del archivo servido;
- límites de peso de `app.js` e `index.html`, con una autocomprobación;
- lista de `script` externos igual a la de hoy.

`rutas`, `seo` y `terceros` no cambian. Lo visual, el táctil, la pausa y la
accesibilidad no se pueden probar sobre `dist/`: los comprueba el Inspector.

## Estado
Aprobada por Hugo el 22/12/2026, con los límites de peso y fluidez propuestos.

### Cambios aprobados por Hugo durante la implementación (23/12/2026)
- **4B descartado (RF-41 y RF-42 retirados).** Tras tres versiones del reflejo
  de ventana (`329d50f`, `815cf4c`), Hugo vio demasiados reflejos al girar y
  pidió volver al cristal original (`814a69a`). Se conserva el repintado de la
  etiqueta al cargar Playfair, que se hizo en la T5.
- **Ranura del atomizador (relaja RF-33 en lo justo).** La bruma sale de una
  ranura discreta en la cara frontal de la tapa (la de la etiqueta), que gira con el frasco y no
  sobresale (`6a178fa`). Nube más grande y en abanico: 120 gotas de tamaño
  0,35, 1,9 s (`66ba810`).
- **Inclinación:** se mantienen los máximos de RF-34 (32° y 16°), con un
  muelle limitado que nunca los supera (`46fdb39`).
- **Caché:** `app.js?v=010` en `public/topnote/index.html`.
