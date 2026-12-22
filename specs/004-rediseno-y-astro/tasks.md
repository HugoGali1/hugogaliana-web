# Tareas — Spec 004

Una cada vez, en este orden, cada una en su propio commit, que marca su
casilla `[x]`. Cada tarea termina con `npm test` en verde y, si se ve en la
web, comprobada en el preview de la rama a 390 px y en escritorio.
**Delicada** = la valida el Inspector con Opus (despliegue, formulario o
datos personales); el resto, con Sonnet. Toda tarea que pinte texto lo toma
de `textos.md` (RF-12, RF-13) y su verificación incluye cotejarlo.

Orden: primero el andamiaje de Astro sin cambiar el aspecto, para aislar el
riesgo del despliegue (que la API, la demo, las redirecciones y la analítica
sigan igual) del riesgo del diseño. Después el sistema visual sobre la
página más pequeña (la 404), luego proyectos y privacidad, y la portada al
final, porque reutiliza todo lo anterior. Se fusiona en `main` tras la T3 y
no otra vez hasta el cierre (D5): entre la T4 y el cierre el preview puede
mostrar la portada a medias.

## Base, sin cambio visible

- [x] T1 · **Delicada (despliegue).** Andamiaje de Astro con el sitio actual
      servido tal cual: instalar `astro`, `astro.config.mjs` (plan), mover a
      `public/` los HTML actuales, `assets/`, la parte servida de `topnote/`
      a `public/topnote/` (D6), `robots.txt` y `sitemap.xml`;
      `build:topnote` escribe en `public/topnote/app.js`; scripts `build`,
      `dev`, `preview`; `vercel.json` con framework, comando y salida;
      `.vercelignore` según el plan. Sin `"type": "module"`.
      Verificación: `npm run build` genera en `dist/` los mismos archivos
      que hoy se sirven; `npm run build:topnote` deja `public/topnote/app.js`
      sin diferencias; en el preview, con `vercel curl`, todas las rutas de
      RF-57 dan 200, `/proyectos` y `/buffet` redirigen (RF-58, RF-59),
      `/index.html` y `/privacidad/` redirigen a la limpia (RF-60), una
      ruta inventada da 404, `POST /api/recommendations/rank` responde como
      en producción (RF-62), `/topnote` busca y recomienda (RF-61), los
      scripts de `/_vercel/` responden y `/specs/004-rediseno-y-astro/spec.md`,
      `/CONTEXTO.md` y `/package.json` no dan 200 (RF-72). Captura de la
      portada idéntica a producción.
- [x] T2 · Pruebas sobre `dist/`: `test` construye antes; `rutas`, `seo` y
      `terceros` en verde contra el sitio actual migrado. Las reglas que el
      sitio viejo incumple (Google Fonts, colores fuera de la paleta, recursos
      `hero-*` de RF-73) se aplican solo a las páginas ya migradas, con una
      lista que crece en cada tarea y desaparece en la T11.
      Verificación: `npm test` en verde; romper a propósito una canónica en
      local hace fallar `seo` (y se deshace).
- [x] T3 · Documentación del cambio de base: principios 1 y 4 de
      `docs/constitution.md` con la redacción del plan; `AGENTS.md`
      (comandos, tabla de archivos con las rutas nuevas, incluida
      `public/topnote/`, sin la nota de que no hay build);
      `docs/flujo-agentes.md` donde cite rutas; comentario de
      `scripts/build-topnote.mjs`.
      Verificación: ninguna mención a «sin build en el despliegue» ni a
      rutas que ya no existen (`grep`); `npm test` en verde.
      Después, fusión en `main` (D5) y comprobación de producción con las
      mismas rutas de la T1.

## Sistema visual

- [x] T4 · Tokens, fuentes y plantilla base con la 404: woff2
      autohospedados de Big Shoulders Display 900 y Hanken Grotesk 400 y 700
      (D4) con su licencia y su peso en el commit; `src/styles/` con la
      paleta, los tipos y el espaciado de la referencia; `Base.astro` con
      `<head>` (RF-63), analítica (RF-69), «Saltar al contenido» (RF-11),
      barra con logo (RF-6 a RF-9) y pie (RF-10, de momento con los proyectos
      escritos a mano); `404.astro` (RF-52, RF-68) con el texto de
      `textos.md` sustituye a `public/404.html` y entra en la lista de
      páginas migradas de `terceros`.
      Verificación: en el preview, una ruta inventada da 404 con el nuevo
      diseño, un solo «404» y el texto de `textos.md`; menú con teclado y
      Escape; 390 px sin desborde; contraste de barra, pie y foco; fuentes
      ≤ 120 KB (D3); `npm test` en verde.
- [x] T5 · Colección de proyectos y su página: esquema (RF-40, RF-41), las
      cuatro entradas con los textos y metadatos de `textos.md` y, donde no
      los trae, los de su página actual; color (RF-43), orden (RF-44) y
      etiqueta (RF-45); `proyectos/[slug].astro` (RF-46 a RF-51, RF-65)
      sustituye a `public/proyectos/`; el pie de la T4 pasa a leer la
      colección; `sitemap.xml` generado (RF-67) sustituye al estático;
      prueba `proyectos`.
      Verificación: el texto visible y las metas de cada página coinciden
      con `textos.md` (rótulos «Por dentro (para quien quiera el detalle
      técnico)» y «Decisiones que tomé, y por qué», «470 comprobaciones
      automáticas», «Es un cliente real y la web sigue en uso.») y, en lo
      demás, con producción; una entrada con un color inválido rompe la
      construcción con un mensaje claro (y se deshace); cada página a 390 px
      y en escritorio; `npm test` en verde.
- [x] T6 · **Delicada (datos personales).** Privacidad: `privacidad.astro`
      (RF-53) con los textos actuales y la línea de Google Fonts cambiada
      (RF-66); sustituye a `public/privacidad.html`.
      Verificación: diff del texto visible contra producción, con solo el
      cambio de RF-66; índice navegable; 390 px; `npm test` en verde.

## Portada

- [x] T7 · Portada, primera mitad: `index.astro` sustituye a
      `public/index.html` con hero (RF-14 a RF-17), cinta (RF-18, RF-19),
      capas y cierre (RF-20, RF-21), metadatos y datos estructurados de la
      portada (RF-63, RF-65), sin vídeo ni ensamblado (RF-31), apariciones y
      movimiento reducido (RF-54 a RF-56). El resto de secciones aún no
      está; los botones «Escríbeme» apuntan a `#contacto`, que llega en la
      T10.
      Verificación: H1 en cuatro líneas y leído como «Soy Hugo. Hago webs y
      apps de principio a fin.» (árbol de accesibilidad); textos y metas
      cotejados con `textos.md`; retrato sin `filter` ni `mix-blend-mode`
      (estilos calculados); la etiqueta y cada tecnología de la cinta se
      anuncian una vez; con movimiento reducido, cinta quieta y todo
      visible; sin JS, todo visible; 390 px con «PRINCIPIO A FIN.» sin
      desbordar; `npm test` en verde.
- [x] T8 · Portada, proyectos: sección de proyectos leída de la colección
      (RF-22 a RF-25), con los paneles fijos en escritorio y apilados en
      móvil.
      Verificación: textos de los paneles cotejados con `textos.md`; en
      escritorio cada panel ocupa la pantalla bajo la barra y el siguiente lo
      tapa; a 720 px o menos y con movimiento reducido, no se fijan; añadir
      una entrada de prueba a la colección la hace aparecer en portada, pie,
      cadena y mapa sin tocar código (RF-42) y se deshace; `npm test` en
      verde.
- [x] T9 · Portada, «Quién soy» y método: RF-26 a RF-29.
      Verificación: textos y enlaces cotejados con `textos.md`; el carril se
      recorre con el ratón, con el dedo y con las flechas tras enfocarlo, y
      ajusta a cada paso; 390 px; `npm test` en verde.
- [x] T10 · **Delicada (formulario y datos personales).** Contacto y
      formulario: RF-30, RF-32 a RF-39, con la lógica de envío actual
      portada sin cambios de comportamiento y con los cambios de texto de
      `textos.md`: casilla nueva (RF-33), errata «El envio» corregida a «El
      envío» y la frase «para que lo mandes desde ahí» al final de los avisos
      que abren el correo (RF-37); prueba `formulario`.
      Verificación: titular «Hablemos.» y entradilla de `textos.md`; cada
      error de RF-34 con su mensaje y `aria-invalid`; un envío real llega al
      correo de Hugo con todos los campos; con la red cortada, aviso
      corregido y `mailto` (RF-37); con JS desactivado, POST a Web3Forms
      (RF-39); los botones «Escríbeme» de la T7 llevan aquí; casillas y botón
      de 44 px; `npm test` en verde.

## Cierre técnico

- [x] T11 · Limpieza y caché: borrar `hero-scrub.mp4` y las `hero-*.jpg`
      (D1, RF-73), `caso.css` y los HTML viejos que queden en `public/`;
      cabecera de caché inmutable para `/_astro/*` y patrón de `vercel.json`
      sin `mp4`; las reglas de `terceros` pasan a aplicarse a todas las
      páginas salvo `topnote/`.
      Verificación: ningún archivo de `dist/` sin referencia desde una
      página (salvo favicones, `robots.txt`, `og.jpg` y `topnote/`); peso de
      la portada ≤ 400 KB y JS propio ≤ 10 KB comprimido (D3); `npm test` en
      verde.
- [x] T12 · `DESIGN.md` en la raíz, sacado de lo implementado: tokens
      (colores con sus contrastes permitidos y prohibidos, tipos y pesos,
      escala, espaciado, barra), componentes (barra, pie, panel de proyecto,
      cinta, capa, carril, botones, formulario), reglas de movimiento y de
      390 px, y cómo añadir un proyecto. Excluido en `.vercelignore`.
      Verificación: cada token de `DESIGN.md` existe en `src/styles/` con el
      mismo valor; `npm test` en verde.
- [x] T13 · Imagen para redes (D2, RF-64): `og.jpg` nueva de 1200 × 630 con
      la identidad de la spec y sin chips de tecnologías, con su peso en el
      commit y el `og:image:alt` de `textos.md`.
      Verificación: la imagen se ve en un validador de Open Graph sobre el
      preview; `npm test` en verde.

## Cierre de la spec

No es una tarea de implementación: son los criterios de finalización.

- [x] Todos los RF revisados en el preview por un Inspector distinto de quien
      implementó, a 390 px y en escritorio, con movimiento reducido y sin JS.
- [x] Texto visible y metadatos de todas las páginas cotejados con
      `textos.md`.
- [x] Lighthouse móvil ≥ 90 en rendimiento y 100 en accesibilidad, y pesos
      dentro de D3.
- [x] Envío real del formulario recibido y `mailto` de respaldo comprobado.
- [x] `/topnote` y la API funcionando en el preview.
- [x] Aprobación de Hugo en el preview. Solo entonces, fusión en `main` y
      comprobación de producción con las rutas de la T1.

Cerrada el 22/12/2026 (fusión en `main`, `a2716e1`). Movimiento reducido revisado solo en el código; CPU a 4× no medida aparte (Lighthouse móvil simulado, mediana 100); táctil probado por Hugo en un iPhone y un Android.
