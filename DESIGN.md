# DESIGN.md — hugogaliana.com

Sistema visual «Tinta y papel», sacado de lo que hay en `src/`. Si algo de
aquí contradice el código, manda el código y este documento se corrige. No se
publica (está en `.vercelignore`).

Archivos: tokens en `src/styles/tokens.css`; barra, pie y botones en
`src/styles/base.css`; portada en `src/styles/portada.css`; páginas de proyecto
en `src/styles/proyecto.css`. Marcado en `src/components/*.astro`,
`src/layouts/Base.astro`, `src/pages/index.astro` y
`src/pages/proyectos/[slug].astro`.

## 1. Tokens

Todo sale de `:root` en `src/styles/tokens.css`. No se escribe un color, un
tamaño de letra ni un espaciado sueltos si hay token. `npm test` falla si una
página usa un color fuera de la paleta.

### Colores

Solo hay cuatro; lo demás se mezcla con `color-mix` (sombra del frasco, fondo
de campo con error).

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#E9E6DF` | Fondo cálido; texto sobre tinta; hero |
| `--accent` | `#CB6F4E` | Campos de color, marco del retrato, sombra de botón |
| `--ink` | `#171A22` | Texto, barra, pie, bandas oscuras |
| `--paper` | `#F6F4EF` | Fondo base del cuerpo, bandas claras |

Contrastes (WCAG, calculados con la fórmula de luminancia relativa):

| Texto sobre fondo | Ratio | Uso permitido |
|---|---:|---|
| tinta sobre papel | 15,82 | Todo texto |
| papel sobre tinta | 15,82 | Todo texto |
| tinta sobre fondo | 13,96 | Todo texto |
| fondo sobre tinta | 13,96 | Todo texto |
| tinta sobre acento | 4,91 | Todo texto (AA) |
| acento sobre tinta | 4,91 | Todo texto (AA); títulos de bandas oscuras |
| acento sobre papel | 3,23 | Solo texto grande (≥ 24 px, o ≥ 19 px en negrita) y adornos; no se usa para texto |
| papel sobre acento | 3,23 | Solo texto grande; **prohibido** en la práctica: sobre acento solo tinta |
| acento sobre fondo | 2,84 | **Prohibido** para texto e iconos con significado |
| fondo sobre acento | 2,84 | **Prohibido** |
| papel sobre fondo | 1,13 | Solo para separar superficies, nunca texto |

Reglas: sobre acento se escribe en tinta. Sobre tinta, el texto es papel
(cuerpo) o fondo (barra, pie, botones, etiquetas). El foco es `--focus`: tinta
sobre fondos claros; en `.on-ink`, `.k-ink`, `.pj.k-ink`, `.skills-head` y `.sk3` vale `--bg`.

### Tipos y pesos

| Token | Valor |
|---|---|
| `--font-display` | `'Big Shoulders Display', 'Arial Narrow', sans-serif` |
| `--font-body` | `'Hanken Grotesk', system-ui, sans-serif` |
| `--weight-display` | 900 (solo Big Shoulders) |
| `--weight-bold` | 700 (solo Hanken Grotesk) |
| `--weight-regular` | 400 (solo Hanken Grotesk) |

Las dos fuentes están en `public/fonts/` (woff2, subconjunto latino, con
`font-display: swap`) y se precargan en `Base.astro`. No hay más pesos ni más
fuentes. Titulares (`h1`, `h2`, `.display`): Big Shoulders 900, mayúsculas por
CSS (el texto del HTML va en minúsculas y mayúsculas normales),
`line-height: .84`, `text-wrap: balance`.

### Escala de texto

| Token | Valor |
|---|---|
| `--fs-body` | `18px` |
| `--fs-small` | `15px` |
| `--fs-lead` | `clamp(22px, 2.4vw, 36px)` |
| `--fs-h1` | `clamp(56px, 11.4vw, 200px)`; ≤ 720 px: `clamp(52px, 14vw, 120px)` |
| `--fs-h2` | `clamp(40px, 9vw, 160px)`; ≤ 720 px: `clamp(40px, 14vw, 120px)` |
| `--fs-footer-name` | `15.6vw`; ≤ 720 px: `17vw` |
| `--lh-body` | `1.55` |
| `--lh-display` | `.84` |

El H1 del hero usa `--fs-hero` (local de `.hero`): `clamp(44px, 12.4vw, 200px)`
y `12.2vw` a ≤ 720 px.

### Espaciado, barra y capas

| Token | Valor |
|---|---|
| `--gutter` | `clamp(16px, 2.4vw, 32px)` |
| `--space-xs` | `8px` |
| `--space-s` | `clamp(16px, 2vw, 24px)` |
| `--space-m` | `clamp(24px, 3.4vw, 48px)` |
| `--space-l` | `clamp(40px, 6vw, 88px)` |
| `--space-xl` | `clamp(64px, 9vw, 140px)` |
| `--bar` | `56px` (alto de la barra) |
| `--touch` | `44px` (mínimo de todo objetivo táctil) |
| `--z-bar` | `20` |

Capas z en uso: barra 20; «Saltar al contenido» 21 (`--z-bar + 1`); lienzo del
frasco 3; enlace del frasco 4. Los paneles de proyecto se apilan por orden del
documento, sin z propio.

## 2. Componentes

Cada banda ocupa todo el ancho con un campo de color plano. Orden de la
portada: barra, hero, Proyectos, Habilidades, Quién soy, Cómo trabajo,
Encargos, Contacto, pie. Los bloques con clase `.rv` aparecen al entrar en
pantalla (sección 3).

### Barra — `Bar.astro`, `base.css`
Tinta, fija (`position: sticky`), 56 px. Marca a la izquierda (monograma «HG» en SVG, 31 × 26 px, sin cuadrado, degradado papel a acento: `public/assets/logo-hg.svg`)
+ «Hugo Galiana», cinco enlaces a la portada (`/#proyectos`, `/#habilidades`,
`/#sobre-mi`, `/#encargos`, `/#contacto`). A ≤ 720 px con JS (`.js`) los
enlaces pasan a un menú con un botón de tres rayas en acento, sin caja (SVG en línea, `currentColor` = `--accent`, acento sobre tinta 4,91; 44 × 44 px; nombre accesible «Menú», `aria-expanded`); se cierra al pulsar
un enlace y con Escape (el foco vuelve al botón). Sin JS los enlaces siguen a
la vista y la barra crece. Clase `.on-ink`.

Iconos de pestaña: el mismo monograma sobre cuadrado redondeado de tinta
(`favicon.svg`, `favicon.ico` 16 y 32, `favicon-32.png`, `apple-touch-icon.png`
180 px cuadrado sin esquinas redondeadas), en `public/assets/`.

### Pie — `Footer.astro`, `base.css`
Tinta. Nombre gigante en `--fs-footer-name` (decorativo, `aria-hidden`) y tres
filas: copyright, redes, y un enlace por proyecto (de la colección, en su
orden) más Privacidad. Los enlaces miden 44 px de alto.

### Hero con el frasco «Cristal» — `index.astro`, `portada.css`, `src/scripts/frasco.js`
Fondo `--bg`. Una franja `.strip` en tinta, el H1 de tres líneas (`.ln`, cada
una recortada y animada con `up`) y `.aside` con el retrato (marco plano de
acento, máx. 200 px hasta 1000 px de ancho, sin filtro), el subtítulo y dos botones («Ver proyectos»
sólido, «Escríbeme» `.line`). Por encima
de 1000 px el bloque crece: retrato `clamp(240px, 21vw, 340px)`, subtítulo
`clamp(21px, 1.75vw, 28px)` en columna de 48ch y botones de 68 px con letra de
18 px. El hero tiene `touch-action: pan-y pinch-zoom`.

El frasco es un enlace `a.frasco` a `/topnote` con un SVG de reserva dentro y
una etiqueta `.tag` («Top Note →»). `canvas.frasco-gl` (`aria-hidden`) lo
pinta en WebGL a mano, sin bibliotecas, con los colores de los tokens leídos
del CSS. Estados: con WebGL (`.gl-ok`) se ve el lienzo y el SVG se oculta; sin
JS, sin WebGL o con el contexto perdido (`.gl-fail`) se ve el SVG enlazado; con
JS pero sin arrancar, el SVG sigue oculto hasta 5 s (`frasco-reserva`) por si
el script no llega. La etiqueta aparece al pasar o enfocar; en táctil
(`pointer: coarse`) se ve siempre. Foco: 4 px, desfase 6 px. Tamaño mínimo
44 × 44 px. Ver movimiento (sección 3).

### Panel de proyecto de la portada — `Proyectos.astro`, `portada.css`
`article.pj.k-<color>` por proyecto, en el orden de la colección. Dos
columnas 6/6 (texto y captura); a ≤ 720 px, una. Texto: etiqueta `.tag`,
nombre en `h3.display`, resumen, chips opcionales y enlaces (botón «Ver el
proyecto →» y los enlaces de la entrada, con `aria-label`). Captura: `.shot`
con marco de 4 px, más `.phone` superpuesto girado 4°. Colores: `k-bg`,
`k-accent`, `k-paper` y `k-ink` (en `k-ink` se invierten etiqueta, chips y
botón). Por encima de 720 px y con 700 px de alto o más, con movimiento permitido, los
paneles quedan fijos bajo la barra y el siguiente tapa al anterior; si no, se
apilan.

### Banda de habilidades — `Habilidades.astro`, `portada.css`
Cabecera tinta (`.skills-head`, título en acento) y cuatro bandas `.layer`
numeradas 01 a 04 (Interfaz, Servidor, Datos, Pruebas) en `sk1` acento, `sk2`
papel, `sk3` tinta, `sk4` acento. Cada una: número, `h3.display` y una lista
`.uses` de líneas «herramienta — dónde» (la herramienta en negrita, el guion
solo para lectores de pantalla). Sin niveles, barras, años ni logotipos. Dos
bandas seguidas no repiten color.

### Carril de cuatro pasos — `ComoTrabajo.astro`, `portada.css`
Fondo tinta. Lista ordenada `.rail` con `scroll-snap`, foco por teclado
(`tabindex="0"`, nombre accesible) y desbordo contenido dentro de la lista
(la página no se ensancha). Cada `.step` (mín. 420 px de alto) lleva un número
grande, título en negrita y texto, sobre `c-accent`, `c-bg`, `c-paper`,
`c-accent`; texto siempre en tinta. Ancho: 84 vw (máx. 440 px) en móvil, 42 vw
> 720 px, 30 vw desde 1000 px y, desde 1360 px, caben las cuatro. Siempre asoma la
tarjeta siguiente. El paso de la IA lleva `data-ia`. Debajo, dos enlaces a
GitHub (`.method-links`).

### Bloque de encargos — `Encargos.astro`, `portada.css`
Banda de papel (`.jobs`): título y texto de cabecera, tres pasos en `ol.jobs-steps`
(cifra de contador en Big Shoulders 56 px, filete de tinta de 3 px; tres columnas
a más de 1000 px) y un botón «Cuéntame tu proyecto» a `#contacto`. Sin precios,
plazos ni zona.

### Botones — `base.css`
`.btn`: tinta con texto fondo, 60 px de alto, Hanken 700 de 16 px en
mayúsculas con 0,05 em de espaciado. `.btn.line`: transparente con contorno de
3 px del color del texto. Hover: sube 4 px a la izquierda y arriba y proyecta
una sombra dura de 6 px (`--accent`; `--bg` sobre `.on-accent`, `.k-accent` y
en `.btn.line`). Sobre `k-ink` el botón es fondo con texto tinta. En los paneles de la portada, `.pj .btn` baja a 52 px. Con movimiento reducido no se
mueve.

### Formulario — `Contacto.astro`, `portada.css`
Banda de acento con texto tinta. Campos con solo línea inferior de 4 px
(tinta), 52 px de alto, etiqueta visible (el placeholder no la sustituye),
cuadrícula de 3 columnas (1 a ≤ 720 px). Foco: fondo
papel y anillo de tinta de 4 px. Error: `aria-invalid="true"` con línea
discontinua y fondo papel al 60 %. Casilla de consentimiento de 28 px con
etiqueta pulsable (área de 44 px). Mensaje de error `.cnote.bad` en papel con
filete de tinta; éxito `.form-ok`, que solo se muestra con respuesta 200 y
`success:true`. Sin JS el formulario hace un POST normal a Web3Forms. El
campo `botcheck` (`.vh`) es el antispam.

### Páginas de proyecto — `[slug].astro`, `Blocks.astro`, `proyecto.css`
Cada franja es un campo de color a todo el ancho (`k-<color>`), y lo reparte
`palette()` en `src/lib/projects.ts`: dos franjas seguidas nunca repiten
color. Orden de franjas:

1. Cabecera `.ph`: migas (`.crumbs`), etiqueta, H1 con el nombre, entradilla `.lead` y botones (el primero sólido, los siguientes `.line`). Color del proyecto.
2. Capturas `.shots`: marco plano de tinta de 4 px con barra de dominio, y móvil superpuesto (`.phone`) girado 3°. Papel o fondo.
3. Ficha `.facts`: lista de 4 columnas (2 a ≤ 1000 px, 1 a ≤ 720 px) con filete de 4 px.
4. Secciones numeradas `.sec` (número grande + `h2`): «El problema» (o «El encargo» en Aperture), «Qué hace», «Pruébalo tú» (solo Brasa y Ascuas), «Tecnología» y «Decisiones». `palette()` prefiere tinta para las que llevan `stack` y acento para las de `decisions`, sin repetir la franja anterior.
5. Llamada a la acción `.cta`.
6. «Siguiente proyecto» `.next`: todo el bloque es un enlace al proyecto siguiente (el primero tras el último), con el color del siguiente.

Bloques del cuerpo (los pinta `Blocks.astro`; los textos admiten `**negrita**`,
`[enlace](url)` y `` `código` ``): `text` (`.txt`), `stats` (cifras grandes; cada una puede llevar un `prefix` opcional, un rótulo pequeño en mayúsculas encima de la cifra, como «Más de» sobre «300»; el texto se lee seguido, «Más de 300»),
`columns` (`.cols`, tres columnas), `stack` (lista técnica `dl`), `decisions`
(`.decision`; de una a tres, con «A cambio» en `.trade`), `note` (`.note`, con
botón opcional) y `list`.

## 3. Movimiento y adaptación

### Movimiento

| Qué | Cómo | Movimiento reducido |
|---|---|---|
| Líneas del H1 | `up` de .7 s, escalonadas .08 s | Sin animación |
| Aparición de bloques | `.rv`: el script añade `.pre` (opacidad 0, baja 40 px) solo a lo que aún no se ve y solo si el movimiento está permitido; `.in` lo suelta con .7–.8 s | Todo visible, sin transición |
| Botones, enlaces de la barra | Transición de .15–.2 s | Sin transición, sin desplazamiento |
| Panel de proyecto | `.pj:hover .shot` inclina 1° y amplía 1 % | Sin efecto |
| Etiqueta del frasco | Aparece en .2 s | Sin transición |
| Frasco (script) | Arranca tras `load`, a los .45 s entra desde la derecha girando con resorte; luego deriva sin parar, sigue al ratón o al dedo con inercia, se inclina con el giroscopio (donde el navegador lo da sin permiso) y el desplazamiento lo empuja | Frasco quieto, sin bucle; el cambio de preferencia se atiende en vivo |
| Bucle del frasco | Solo existe con el hero a la vista, la pestaña visible y movimiento permitido; fuera de eso, solo un fotograma suelto al cambiar el tamaño o las fuentes | — |

Nada queda oculto en el CSS de partida: sin JS todo se ve.

**Aviso: no mezclar `translate` y `transform` en un mismo elemento.** El
minificador los combina mal. Se usa solo `transform` (ejemplo: la etiqueta del
frasco usa `--tx` dentro de un único `transform`).

### Anchos

| Ancho | Qué cambia |
|---|---|
| ≥ 1360 px | Las cuatro tarjetas del carril caben a la vez |
| > 1000 px | Dos columnas de cabeceras (8/4), ficha de 4 columnas, tres pasos de encargos en fila |
| ≤ 1000 px | Cabeceras, ficha (2 columnas), secciones, cifras, columnas y decisiones pasan a una columna; el hero y «Quién soy» se recolocan |
| 721 px | Por encima: menú en fila, paneles fijos (si hay 700 px de alto) y hueco bajo el H1 para la etiqueta del frasco |
| ≤ 720 px | Menú con botón de tres rayas (con JS); paneles apilados, sin altura mínima ni fijación; retrato de 170 px y el frasco a su derecha, tan alto como el H1, con la etiqueta junto al retrato; titulares con `vw` propios; formulario de una columna; ficha en una columna |
| 390 px | Referencia de diseño; sin desplazamiento horizontal |
| 360 px | Mínimo admitido; sin desplazamiento horizontal |

Regla: en 360 y 390 px `document.documentElement.scrollWidth` es igual a
`innerWidth` en todas las páginas, los titulares no se cortan y todo objetivo
táctil mide al menos 44 × 44 px.

## 4. Cómo añadir un proyecto

Una entrada crea la página, el panel de la portada, su enlace en el pie, su
lugar en «Siguiente proyecto» y su línea en el mapa del sitio.

1. Crea `src/content/proyectos/<slug>.yaml`. El nombre del archivo es la ruta
   (`/proyectos/<slug>`). Copia una existente como molde.
2. Rellena lo que exige el esquema (`src/content.config.ts`); si falta un campo
   o es inválido, la construcción para y el error nombra proyecto y campo:
   `name`, `order` (entero positivo, distinto de los demás), `tag`, `domain`,
   `color` (`bg`, `accent`, `ink` o `paper`), `summary`, `lead`, `facts`
   (mín. 1), `shots.main` (`src`, `width`, `height`, `alt`; `shots.mobile`
   opcional), `links.live` (`href`, `label`), `seo` (los seis campos, con
   `ogImage` como URL), `structuredData`, `sections` (mín. 1, cada una con
   mín. 1 bloque), `cta` y `updated` (`AAAA-MM-DD`). Opcionales: `shortName`,
   `chips`, `links.code`, y `cardLabel` en un enlace.
3. Las imágenes van en `public/assets/`, con `width`, `height` y `alt`; se cargan en diferido.
4. Secciones: los rótulos son los de la página de proyecto (sección 2) y como
   mucho tres decisiones; el cuerpo, entre 300 y 750 palabras. Los textos se
   escriben con las reglas de voz (sección 5).
5. Actualiza las pruebas que fijan la lista: `EXPECTED_ORDER` y
   `EXPECTED_COLOR` en `tests/proyectos.test.mjs`, y
   `expectedSections` si el rótulo de la primera sección es distinto. El color
   no puede repetir el de un panel contiguo ni ser claro dos veces seguidas
   (papel y fondo). Solo Brasa y Ascuas puede decir «Proyecto principal». Ninguna página de proyecto, salvo la de Top Note, nombra la IA (lo vigila `tests/voz.test.mjs`).
6. `npm test`. Comprueba además el panel y la página en el preview a 390 px y
   en escritorio.

## 5. Voz

Las reglas de voz de todo texto visible están en la sección 0 de
`specs/005-lavado-de-cara/textos.md`. No se copian aquí: se leen allí antes
de escribir. `tests/voz.test.mjs` hace cumplir las que se pueden comprobar.

## 6. Presupuestos de peso

| Qué | Límite | Dónde se comprueba |
|---|---|---|
| Portada, primera carga a 390 px, sin analítica | ≤ 400 KB transferidos | Preview, a mano |
| Fuentes (woff2, subconjunto latino) | ≤ 120 KB en total | Preview, a mano |
| JS propio de la portada | ≤ 12 KB con gzip | `tests/portada.test.mjs` |
| Módulo del frasco (`frasco.js`) | ≤ 7 KB con gzip | `tests/portada.test.mjs` |
| Lighthouse móvil, en el preview | ≥ 90 rendimiento, 100 accesibilidad | A mano |

Cada recurso nuevo o cambiado declara su tamaño en el commit. Ninguna página
fuera de `/topnote` carga JS de terceros; solo los dos scripts de `/_vercel/`.
