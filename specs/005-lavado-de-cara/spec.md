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
de bloques y el contenido de la colección de proyectos. Los textos finales
están en [`textos.md`](textos.md).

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
| RF-31 (sin vídeo ni ensamblado) | Sigue | — |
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
| RF-55 (movimiento reducido) | Ajustado: ya no hay cinta que parar | RF-5 |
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
  de la lista de servicios de Aperture.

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

## Requisitos no funcionales
- **Los de la 004 siguen**: accesibilidad (contraste AA medido en la 004,
  un H1 por página, foco visible, mayúsculas por CSS), objetivos táctiles de
  44 × 44 px, 390 px sin desplazamiento horizontal, presupuestos de
  rendimiento (D3 de la 004) y sin cookies.
- **Titulares a 390 px.** «desarrollador», «Con lo que trabajo.» y «Si tienes un
  proyecto.» no se cortan ni desbordan a 390 px ni a 360 px.
- **Peso.** Esta spec no añade imágenes, fuentes ni JS de terceros. Si el
  JS propio de la portada cambia de tamaño, el commit lo declara
  (constitución, principio 7).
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

## Fuera de alcance
- Cambiar el sistema visual de la 004 (tokens, tipos, paleta, componentes)
  más allá de reutilizar las bandas y el carril para los bloques nuevos.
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
12. Aperture: por defecto se mantiene «La diseñé y la programé» y «empresa
    de software para la gestión de residuos», como hoy. ¿Es correcto?
13. Colores: Top Note pasa a tinta y PiezaxPieza a fondo (D2). Por defecto
    se aplica; la Estilista lo comprueba en el preview.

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
  en el carril (RF-19); botón de `#encargos` a `#contacto` (RF-21).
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
