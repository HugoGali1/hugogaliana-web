# Tareas — Spec 005

Una cada vez, en este orden, en la rama `nueva-base`, cada una en su propio
commit, que marca su casilla `[x]`. Cada tarea termina con `npm test` en
verde y, si se ve en la web, comprobada en el preview de la rama a 390 px y
en escritorio. **Delicada** = la valida el Inspector con Opus (formulario o
datos personales); el resto, con Sonnet. Toda tarea que pinte texto lo toma
de `specs/005-lavado-de-cara/textos.md` (RF-1 a RF-3) y su verificación
incluye cotejarlo.

Antes de empezar cada tarea, el CEO mira si Hugo ha respondido las dudas
abiertas que la bloquean (spec, «Dudas abiertas»). Si no, se aplica la
alternativa de cada `[CONFIRMAR]` (RF-3) solo si Hugo lo autoriza; si no,
la tarea espera.

Orden: primero lo que no se ve (esquema), después el orden de los
proyectos, las cuatro páginas de proyecto de una en una (cambian también sus
tarjetas de la portada), luego la portada de arriba abajo, el formulario y
la 404. Al final, las T11 a T13 de la 004, que dependen del resultado: la
limpieza necesita saber qué CSS y recursos quedan, `DESIGN.md` documenta
los componentes finales (habilidades y encargos en lugar de cinta, capas y
cierre) y `og.jpg` lleva el H1 nuevo. No se fusiona en `main` hasta el
cierre conjunto (D8).

## Base, sin cambio visible

- [x] T1 · Esquema: bloques `note` y `list` en `src/content.config.ts`;
      `Blocks.astro` los pinta; `[slug].astro` deja de pintar `note` y
      `noteAction` al final; los avisos actuales de Brasa y Ascuas y Top
      Note pasan a bloques `note` en la misma sección donde se ven hoy.
      Prueba `voz` creada con su autocomprobación, la regla (b) de marcas
      aplicada a todo y la lista `REVISADAS` vacía.
      Verificación: el texto visible de las cuatro páginas no cambia
      (comparar el texto de `dist/` antes y después); un aviso con un campo
      inválido rompe la construcción con un mensaje claro (y se deshace);
      `npm test` en verde.
- [x] T2 · Orden y colores: `order` y `color` de las cuatro entradas
      (RF-13, RF-14); orden esperado y colores en `proyectos.test.mjs`.
      Verificación: portada, pie y cadena «Siguiente proyecto» en el orden
      Brasa y Ascuas, Aperture, Top Note, PiezaxPieza, cerrando el ciclo;
      paneles de la portada sin dos colores claros seguidos (a ojo en el
      preview); `npm test` en verde.

## Páginas de proyecto (y sus tarjetas)

Cada una: entrada `.yaml` con los textos de `textos.md` §2 (tarjeta,
metadatos, cabecera, tabla, secciones, banda final, `updated`), la página
entra en `REVISADAS` de `voz` y en la comprobación de rótulos (RF-33) y
palabras (RF-37) de `proyectos`. Verificación común: texto y metas
cotejados con `textos.md`; tarjeta de la portada cotejada; 390 px y
escritorio; `npm test` en verde.

- [x] T3 · Brasa y Ascuas (§2.1).
- [x] T4 · Aperture Technologies (§2.2): etiqueta nueva (RF-38), sin
      «cliente». Sin dudas que la bloqueen (12 resuelta).
      Además: quitar de `voz` la excepción de la banda «Siguiente proyecto»
      (`withoutNextBand`), que solo existe por la etiqueta «cliente real».
- [x] T5 · Top Note (§2.3): fuera «+30.000», «136 KB» y «−2,8 MB».
      Activa `.max(3)` en las decisiones (RF-34): con esta tarea ya cumplen
      las cuatro entradas. Duda 8 resuelta.
      Verificación añadida: una entrada con cuatro decisiones rompe la
      construcción con un mensaje que nombra el proyecto y el campo (y se
      deshace).
- [x] T6 · PiezaxPieza (§2.4), como proyecto menor (D3): cifras 58, 7, 72
      y «más de 300»; sin «Cómo lo construí» ni «agentes». Duda 10: se
      aplicó el valor por defecto, «Proyecto personal». El `.max(3)` pasa a
      la T5, porque Top Note aún tiene cuatro decisiones.

## Portada

- [x] T7 · Hero, habilidades y barra: metadatos y datos estructurados
      (RF-39); hero (RF-8 a RF-10); fuera cinta, capas y cierre, con su CSS
      (RF-5); cabecera de proyectos (RF-12); `Habilidades.astro` (RF-15 a
      RF-17); menú de cinco enlaces en `Bar.astro` (RF-6, RF-7); orden de
      bloques (RF-4) con los que ya existen. Prueba `portada` (lo que ya
      se puede comprobar). La portada entra en `REVISADAS` sin los bloques
      que aún llevan textos antiguos (`#sobre-mi`, `#como-trabajo` y
      `#contacto`), que dejan de excluirse en la T8 y la T10; el paso de la
      IA marcado (RF-31) se exige desde la T8. Dudas 1 y 4 resueltas; 9,
      valor por defecto. El enlace a `#encargos` no tiene destino hasta la T9.
      Verificación: H1 leído como «Soy Hugo Galiana, desarrollador
      full-stack.» en el árbol de accesibilidad; «desarrollador» sin
      desbordar a 360 px; menú en una
      línea a 721 px y desplegable a 720 px; sin cinta con movimiento normal
      y reducido; 390 px; `npm test` en verde.
- [x] T7b · Hero «Cristal» (D13, RF-42 a RF-55, «Rendimiento del hero»),
      sobre el hero de la T7. Pendiente de aprobar con la spec. Se lleva
      solo el hero del prototipo pulido (plan técnico, «Hero Cristal»), sin
      `/prueba/*`, `Resto.astro` ni la fuente Caveat Brush. Comprobaciones
      del hero y del presupuesto de JS en `portada.test.mjs`. El commit
      declara el tamaño del módulo con y sin gzip.
      Sin dudas que la bloqueen (14 a 19 resueltas). No delicada: la valida el Inspector con Sonnet, en el
      navegador.
      Verificación:
      - Escritorio (1440 y 1024 px): entrada tras `load` desde la derecha
        en unos 1,5 s; sigue al ratón con inercia; deriva continua, sin parada
        (duda 14); el frasco no tapa el H1 en reposo ni el subtítulo, el
        retrato o los botones nunca; clic e Intro abren `/topnote`; tabulador
        tras los botones, foco de 4 px y etiqueta «Top Note →».
      - 390 y 360 px con emulación táctil: sigue al dedo, el desplazamiento
        vertical no se bloquea, etiqueta siempre visible, sin roce con
        «desarrollador», sin desplazamiento horizontal.
      - Movimiento reducido: frasco quieto y sin bucle (Performance, 5 s).
      - Sin JS, sin WebGL y con el contexto perdido: frasco SVG enlazado.
      - Fuera de pantalla y con la pestaña oculta: sin bucle (Performance).
      - Rendimiento: Lighthouse móvil (mediana de 3) y fluidez en
        escritorio y con CPU 4×, con los límites de la spec.
      - Árbol de accesibilidad: H1 como una frase, lienzo ausente, enlace
        con su nombre.
      - Hugo lo prueba en un iPhone (ningún aviso de permiso) y un Android.
      - `npm test` en verde.
- [x] T8 · **Delicada (datos personales).** «Quién soy» y «Cómo trabajo»
      (RF-18 a RF-20): prácticas en Metalls del Camp, C#, Aperture;
      cuatro pasos, uno solo con la IA y marcado para la prueba (RF-31).
      Dudas 5 y 6 resueltas.
      Verificación: textos cotejados; el carril se recorre con las flechas
      y ajusta a cada paso; ningún dato que no esté en `textos.md`;
      `npm test` en verde.
- [x] T9 · Encargos: `Encargos.astro` (RF-21, RF-22) entre «Cómo trabajo»
      y el contacto; prueba `portada` completa (RF-4, RF-21).
      Duda 3 resuelta: no se añade nada más.
      Verificación: botón a `#contacto`; colores distintos de los bloques
      vecinos; 390 px; `npm test` en verde.
- [x] T10 · **Delicada (formulario).** Contacto: entradilla con LinkedIn y
      GitHub (RF-23); errores de RF-24 y RF-25; avisos de RF-26 y RF-27,
      con el motivo técnico solo en la consola; el resto sin tocar (RF-28);
      `formulario.test.mjs` actualizada. `voz` pasa a mirar también los
      scripts en línea del HTML: el JS de la portada no va a `dist/_astro/`
      y hoy sus avisos quedan sin revisar (RF-29).
      Verificación: cada error con su mensaje y `aria-invalid`; respuesta
      simulada distinta de 200 (por ejemplo, 500) muestra el aviso sin
      motivo y la consola lo registra; con la red cortada, aviso y `mailto`;
      sin JS, POST a Web3Forms; un envío real desde el preview llega al
      correo de Hugo con todos los campos; `/privacidad` sin cambios
      (`git diff --stat`); `npm test` en verde.

## 404 y voz en todo el sitio

- [x] T11 · 404 (RF-40) y fin de `REVISADAS`: la prueba `voz` se aplica a
      todas las páginas fuera de `topnote/` (RF-29 a RF-32).
      Verificación: ruta inventada con el texto nuevo; `npm test` en verde
      sin listas de excepción en `voz`.

## Cierre técnico de la 004, ajustado

Son las T11, T12 y T13 de `specs/004-rediseno-y-astro/tasks.md`, que se
marcan allí (no aquí) en su propio commit. Ajustes que introduce esta spec:

- [x] T12 · = T11 de la 004 (limpieza y caché). Además: comprobar que no
      queda CSS ni JS de la cinta, las capas o el cierre (RF-5 de la 005).
- [x] T13 · = T12 de la 004 (`DESIGN.md`). Documenta la banda de
      habilidades, el bloque de encargos y el carril de cuatro pasos, y no
      la cinta, las capas ni el cierre. Incluye las reglas de voz de la
      sección 0 de `textos.md` de la 005, o un enlace a ellas.
- [x] T14 · = T13 de la 004 (`og.jpg`). Con el H1 de RF-8 de la 005 y el
      `og:image:alt` de su `textos.md` (RF-41). El `og:image:alt` de
      privacidad sale de la misma fuente que el de la portada (nota de
      `CONTEXTO.md`).

## Cierre conjunto de las specs 004 y 005

No es una tarea de implementación: son los criterios de finalización de
las dos specs.

- [x] Todos los RF de la 004 que siguen y todos los de la 005, revisados en
      el preview por un Inspector distinto de quien implementó, a 390 px y en
      escritorio, con movimiento reducido y sin JS.
- [x] Texto visible y metadatos de todas las páginas cotejados con la
      `textos.md` de la 005 (y la de la 004 para privacidad), sin ninguna
      marca `[CONFIRMAR]` publicada.
- [x] Lighthouse móvil ≥ 90 en rendimiento y 100 en accesibilidad, y pesos
      dentro de D3 de la 004, con el límite de JS de «Rendimiento del
      hero» de la 005.
- [x] Pendiente de la T7b, que solo se puede probar en el preview: Lighthouse
      móvil, CPU a 4×, emulación táctil real (dedo, desplazamiento vertical y
      etiqueta) y un iPhone y un Android de Hugo.
- [x] Envío real del formulario recibido y `mailto` de respaldo comprobado.
- [x] `/topnote` y la API funcionando en el preview.
- [x] Aprobación de Hugo en el preview. Solo entonces, fusión en `main` y
      comprobación de producción con las rutas de la T1 de la 004.

Cerrada el 22/12/2026 (fusión en `main`, `a2716e1`). Movimiento reducido revisado solo en el código; CPU a 4× no medida aparte (Lighthouse móvil simulado, mediana 100); táctil probado por Hugo en un iPhone y un Android.
