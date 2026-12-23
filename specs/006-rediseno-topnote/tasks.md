# Tareas — Spec 006

**Aprobada por Hugo el 22/12/2026.** Sus cinco dudas quedaron resueltas el
mismo día.

Una cada vez, en este orden, en una rama con preview (recomendada:
`nueva-base`), cada una en su propio commit, que marca su casilla `[x]`.
Ninguna es **delicada**: no tocan datos personales, claves ni la API. La T1
muestra el recuento de guardados que la demo ya lee de `localStorage`, sin
escribir ni enviar nada. Valida el Inspector con Sonnet.

Toda tarea termina con:
- `npm run build:topnote` y `git diff --stat` revisado: `app.js` sale de su
  fuente y no cambian otros archivos de `public/topnote/` salvo los nombrados;
- `npm test` en verde, con su parte de `tests/topnote.test.mjs`;
- tamaño de `app.js` antes y después, con y sin gzip, en el commit;
- comprobación a 390 px y en escritorio, con movimiento normal y reducido,
  sin errores nuevos en la consola.

Orden: primero lo pequeño, que crea la prueba; después las dos cargas; al
final el frasco, con la pausa por delante porque cambia el bucle sobre el que
se apoyan la inclinación y la bruma.

## Rótulos y cargas

- [x] T1 · Rótulo con puntos guía en «Catálogo» y «Tu colección» (RF-1 a
      RF-10, RF-56, RF-60). Quita la pastilla, `tn-ping` y la
      frase «N fragancias indexadas.» del texto del catálogo. Crea
      `tests/topnote.test.mjs` con los límites de peso, los `script` externos
      y la ausencia de `tn-pill`, `tn-ping` y «fragancias indexadas».
      Verificación: cifras iguales a las del pie y «Guardados»; 0, 1 y varios
      frascos; quitar uno desde la colección; lectura en el árbol de
      accesibilidad; una línea a 360 px; insignia y pie sin cambios.
- [x] T2 · Carga inicial, HTML y aplicación a la vez (RF-11 a RF-22, RF-57).
      Toca también `public/topnote/index.html`. Añade a la prueba el tamaño
      del catálogo y la ausencia de `__bootping` y `__bootbreathe`.
      Verificación: con red limitada, avance creciente, sin retroceso y sin
      salto al arrancar la aplicación; con caché, sin espera añadida;
      petición bloqueada y cortada, pantalla de error; sin lectura por
      partes, carga sin cifra; barra de progreso en el árbol de
      accesibilidad; tiempo hasta la demo lista, antes y después (≤ 5 %).
- [x] T3 · Carga de la búsqueda, «Anillo de bruma» (RF-23 a RF-31, RF-58).
      Añade a la prueba las frases y la ausencia de la animación antigua.
      Verificación: búsqueda real en el preview, con resultado y con fallo;
      la tapa se hunde antes de la primera gota; sin anillo ni resplandor
      azul; un solo anuncio; ningún `id` repetido; al terminar no queda bucle
      activo; fluidez en Performance.

## Frasco 3D

Antes de la T4, guardar capturas del frasco actual en reposo (frente, tres
cuartos y perfil, con el líquido al mínimo y al máximo) y el p95 con la CPU a
4×. Son la referencia de RF-32 y de la fluidez en móvil.

- [x] T4 · 4D, pausa y reanudación (RF-51 a RF-55; de RF-59, frasco quieto y
      sin bucle). Sin cambio visible.
      Verificación: contador de dibujos parado 5 s fuera de pantalla, con la
      pestaña oculta y con movimiento reducido; vuelve sin saltos; cambio de
      tamaño en pausa sin quedar en blanco; diez idas y vueltas sin bucles
      acumulados.
- [x] T5 · 4B, reflejo de ventana solo en el cristal (RF-32, RF-33, RF-41,
      RF-42).
      Verificación: capturas comparadas con la referencia; tapa, collarín,
      líquido y etiqueta iguales. Hugo ve la comparación antes de la T6.
- [x] T6 · 4A, inclinación y chapoteo (RF-34 a RF-40; de RF-59, sin
      inclinación).
      Verificación: extremos de inclinación con el líquido al mínimo y al
      máximo, sin separación ni salida del cristal; en táctil, arrastre
      horizontal inclina y vertical desplaza; vuelve al reposo; en reposo,
      igual que tras la T5; fluidez.
- [x] T7 · 4C, bruma y retroceso (RF-43 a RF-50, RF-61; de RF-59, sin bruma ni
      botón).
      Verificación: gotas sin corte en el borde a 390 px y en escritorio;
      desplazar o arrastrar no rocía; 30 pulsaciones sin crecer recursos;
      Intro, Espacio y foco visible; cursor de mano y sin texto de pista; nada enfocable en zona oculta; sin
      WebGL no hay botón; fluidez.

## Cierre

No es una tarea de implementación.

- [x] Todos los RF revisados en el preview por un Inspector distinto de quien
      implementó, a 390 px y en escritorio, con movimiento normal y reducido.
- [x] Pesos y fluidez dentro de los límites de la spec (fluidez solo con
      GL por software; sin empeoramiento medible).
- [x] Hugo lo prueba en su teléfono y en escritorio, y lo aprueba (23/12/2026,
      «déjemoslo así»).
- [ ] Fusión en `main` y `/topnote` comprobada en producción.
- [x] `CONTEXTO.md` al día, con los commits que hay que llevar al repo
      `topnote` en la unificación.
