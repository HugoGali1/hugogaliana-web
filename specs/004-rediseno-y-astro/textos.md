# Textos finales de la web (spec 004)

Versión cerrada con las decisiones de Hugo. Lo que no se nombra aquí se
queda como está hoy. Los motivos y lo descartado están en el apéndice.

Nota de alcance: estos textos cambian lo que fijan los RF-1, RF-2, RF-3 y
RF-5 de la spec 002 (hero literal, un solo botón «Ver proyectos», sin
«Cuéntame…») y el «fuera de alcance» de la spec 004 («se migran los textos
actuales»). Hay que actualizar esas specs antes de construir.

Reglas aplicadas: no hay datos sin verificar. No aparecen disponibilidad,
«autónomo», «a medida», precios ni «primera conversación gratis». Las IA no
se nombran. Los plazos de respuesta son los ya publicados.

---

## 1. Portada

### Metadatos

| Elemento | Texto final |
|---|---|
| `<title>` | Hugo Galiana · Desarrollador full-stack en Valencia (sin cambios) |
| meta description | Hugo Galiana, desarrollador full-stack en Valencia. Hago webs y aplicaciones completas, de principio a fin. Mira lo que he construido y escríbeme: te contesto yo. |
| `og:title` | Igual que el `<title>` |
| `og:description` | Igual que la meta description |
| `og:image:alt` | Hugo Galiana, desarrollador full-stack en Valencia. Webs y aplicaciones completas. |

### Franja superior y menú

- Franja del hero: Hugo Galiana · Full-stack · Valencia (sin cambios).
- Menú: Proyectos / Quién soy / Cómo trabajo / Contacto (sin cambios).

### Hero

```
SOY HUGO.
HAGO WEBS
Y APPS DE
PRINCIPIO A FIN.
```
- Subtítulo: Desarrollador en Valencia. Me ocupo de todo: entender qué
  necesitas, construirlo y dejarlo publicado. Hablas conmigo directamente,
  sin intermediarios.
- Botón: Escríbeme

### Franja de herramientas

- Etiqueta nueva delante: «Con lo que trabajo».
- Lista: Angular · Ionic · React · NestJS · Socket.io · Stripe · MongoDB ·
  PostgreSQL (sin cambios).

### Las tres capas

| Capa | Título grande | Titular | Texto | Línea pequeña |
|---|---|---|---|---|
| 01 | Lo que ves | Lo que ves y utilizas. | Pantallas claras y cómodas, para ordenador y para móvil. | Angular, Ionic y React. |
| 02 | Lo que funciona | Lo que hace que todo funcione. | Los avisos al instante, los cobros online seguros y todo lo que ocurre detrás de la pantalla. | NestJS, Socket.io y Stripe. |
| 03 | Lo que se guarda | Donde vive la información. | Tus datos, ordenados y bajo control, para que nada se pierda. | MongoDB y PostgreSQL. |

Cierre (cambiado para no repetir «de principio a fin» del hero):
- Titular: Todo conectado, de los datos a la pantalla.
- Texto: De la idea a la web o la aplicación publicada y funcionando.
- Botones: Ver proyectos / Escríbeme.

### Proyectos (cabecera)

- Titular: Construido, publicado, funcionando. (sin cambios)
- Texto: Proyectos reales, en línea y abiertos para que los pruebes. En la
  página de cada uno cuento qué problema resuelve y cómo lo hice, y al
  final, para quien quiera verlo, qué hay por dentro.

### Tarjetas de proyecto

**Brasa y Ascuas**
- Etiqueta: Mi trabajo de fin de grado · Proyecto principal
- Texto: Un sistema para que un restaurante de buffet tome pedidos sin papel
  ni idas y venidas. El cliente escanea el QR de su mesa, pide y paga desde
  el móvil, y el pedido aparece al instante en la cocina. Lo construí de
  cero.
- Chips: Pedidos por QR / Pago con tarjeta y móvil (Stripe) / Cocina avisada
  al instante / Panel para el dueño
- Enlaces: Ver el proyecto → / Probar la demo ↗ / Ver el código en GitHub ↗

**PiezaxPieza**
- Etiqueta: Proyecto personal
- Texto: Una web que ayuda a elegir componentes de PC. Cada pieza tiene su
  ficha, con las fuentes de sus datos, y un comparador las enfrenta cara a
  cara. Está pensada para ganar comisiones como afiliado de Amazon.es. Toda
  la web se genera desde un único catálogo, así que añadir un producto no
  obliga a rehacer páginas a mano.
- Chips: Comparador cara a cara / Datos con fuente / Web que se genera sola
  desde los datos / Comprobaciones automáticas

**Aperture Technologies**
- Etiqueta: En producción · Cliente real
- Texto: La web de una empresa de software para la gestión de residuos. Es
  un cliente real: la diseñé, la construí y la publiqué durante mis
  prácticas, y hoy es su cara en internet.

**Top Note**
- Etiqueta: Con inteligencia artificial
- Texto: Un buscador de perfumes que entiende lo que le pides con tus
  palabras y te recomienda con razones. La misma idea sirve para cualquier
  catálogo de productos. (sin cambios)

### Quién soy

- Titular: Hugo Galiana Real.
- Soy desarrollador en Valencia. Hago aplicaciones y webs completas: lo que
  ves en pantalla y todo lo que hay detrás.
- Estudié el Grado Superior en Desarrollo de Aplicaciones Multiplataforma y
  lo he practicado con proyectos completos. Trabajo con Angular, Ionic,
  NestJS, TypeScript y Spring Boot, y con bases de datos SQL y NoSQL.
- He construido un sistema de pedidos y pagos para un restaurante, la web de
  Aperture Technologies, una empresa real y hoy en producción, y un buscador
  de perfumes con inteligencia artificial.
- Me ocupo de todo el camino: entender qué necesitas, decidir cómo hacerlo,
  construirlo y publicarlo. Si algo no lo entiendes, te lo explico con otras
  palabras.

### Cómo trabajo

- Titular: Así trabajo, y puedes comprobarlo.
- Entradilla: Esta web está hecha con este método y su código es público:
  cualquiera puede ver cada paso.
1. **Primero, se escribe qué hay que hacer.** Antes de programar, dejo por
   escrito qué debe hacer cada cosa y cómo se comprobará que funciona (en el
   sector, una «spec»). Hasta que está aprobado, no se construye nada.
2. **Asistentes de IA, con papeles separados.** Trabajo con asistentes de
   inteligencia artificial: uno hace la tarea y otro distinto la revisa,
   como un segundo par de ojos.
3. **La última palabra, de una persona.** La IA ejecuta tareas concretas,
   nunca decide por su cuenta. Qué se construye, cómo se explica y cuándo se
   publica lo decido yo.
4. **Cada paso queda registrado.** Cada tarea se guarda por separado
   («commit») y se marca como hecha en el plan. Así el historial cuenta qué
   se hizo y por qué.
5. **Se ve antes de publicarse.** Cada cambio se publica primero en una copia
   de prueba (en Vercel) y se revisa ahí. Nada llega a la web real sin
   haberse visto antes.
- Enlaces: Ver el código de esta web ↗ / Leer los planes (specs) ↗

### Contacto

- Titular: Hablemos.
- Entradilla: ¿Tienes una idea, un problema o una oferta de trabajo?
  Cuéntamelo con tus palabras, sin tecnicismos. Te contesto yo, en persona.
- Campos y placeholder: sin cambios.
- Casilla: He leído y acepto la política de privacidad. Tus datos se usan
  solo para responderte a este mensaje y, si decides seguir adelante, para
  preparar y comentar contigo un presupuesto.
- Botón: Enviar mensaje (sin cambios).
- Confirmación: sin cambios («Recibido. Tu mensaje ya está en mi correo. Te
  escribo en menos de 24 h.»).
- Nota bajo el formulario: sin cambios («Llega directo a mi correo. Te
  respondo en menos de 24 h.»).
- Avisos de error: cambio de texto que hará el implementador en
  `index.html`. Corregir la errata «El envio…» (línea 1462) por «El envío…»
  y añadir al final de los avisos que abren el correo la frase «para que lo
  mandes desde ahí». Ejemplo: «El envío se ha quedado a medias. Te abro tu
  correo con el mensaje ya escrito para que lo mandes desde ahí.» Se aplica
  igual a los demás avisos del bloque (líneas 1451, 1492, 1494, 1499 y 1500).
  Excepción (decisión de Hugo, 16/12/2026): el aviso de la línea 1492
  (demasiados mensajes) queda «Se han enviado demasiados mensajes seguidos
  desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar.»,
  para no repetir «para que».

### Pie

Sin cambios.

---

## 2. Páginas de proyecto

Cambios comunes a las cuatro:
- Bloque «Por dentro» → «Por dentro (para quien quiera el detalle técnico)».
- Bloque «Decisiones que tomé» → «Decisiones que tomé, y por qué».
- Tabla «Qué es / Mi papel / Tecnología / Estado» y enlace «Siguiente
  proyecto»: sin cambios.

### Brasa y Ascuas
- Meta description: Sistema de pedidos para un restaurante de buffet: el
  cliente pide y paga desde el móvil con el QR de su mesa y la cocina recibe
  el pedido al instante. Hecho de cero por Hugo Galiana.
- og:description: Pedir y pagar desde el móvil con un QR; la cocina lo recibe
  al instante. Construido de cero por Hugo Galiana.
- Entradilla: Un sistema de pedidos completo para un restaurante de buffet
  libre. El cliente escanea el QR de su mesa, pide y paga desde el móvil, y
  el pedido llega al instante a la pantalla de cocina. Lo construí de cero,
  con todas sus partes.
- Mi papel: Todo: diseño, pantallas, funcionamiento interno y publicación.
- El resto, sin cambios.

### PiezaxPieza
- Meta description: Una web para elegir componentes de PC: 63 componentes con
  las fuentes de cada dato y un comparador cara a cara. Un proyecto de Hugo
  Galiana.
- Entradilla: Una web que ayuda a elegir componentes de PC. Cada uno tiene su
  ficha, con sus características y de dónde salen los datos; unas notas que
  sí se pueden comparar entre modelos; y un comparador que los enfrenta cara
  a cara. Está pensada para ganar comisiones como afiliado de Amazon.es.
- «En números»: «470 pruebas automáticas» pasa a «470 comprobaciones
  automáticas». Resto de cifras, tal cual.
- og:description y el resto, sin cambios.

### Aperture Technologies
- Meta description y og:description: sin cambios.
- Entradilla: La web de una empresa de software para la gestión de residuos.
  Es un cliente real: la diseñé, la construí y la publiqué durante mis
  prácticas del grado, y hoy es su cara en internet.
- «El resultado»: añadir al principio «Es un cliente real y la web sigue en
  uso.» y mantener el resto del texto actual. Sin testimonio.
- El resto, sin cambios.

### Top Note
- Meta description: Top Note: describes el perfume que buscas con tus
  palabras y una inteligencia artificial te recomienda con razones. Catálogo
  de más de 30.000 fragancias.
- Etiqueta: Con inteligencia artificial.
- Mi papel: Datos, búsqueda, inteligencia artificial, pantallas y
  publicación.
- og:description y el resto, sin cambios.

---

## 3. Página 404

- Titular: Esta página no existe.
- Texto: Puede que el enlace esté roto o que la página haya cambiado de
  sitio. No es culpa tuya. Desde el inicio llegas a todo en dos clics.
- Botones, rótulo «Quizá buscabas», `<title>` y description: sin cambios.
- Dejar solo uno de los dos «404» (grande y pequeño); lo decide el diseño.

## 4. Política de privacidad

No se reescribe. Observaciones:
- La línea de Google Fonts ya está prevista en la spec 004 (RF-61).
- «El plazo de retención que aplique mi proveedor de alojamiento, del orden
  de días o pocas semanas» es vaga; que la mire quien revise lo legal.
- Sin erratas ortográficas.

---

## 5. Reglas de voz

1. **Habla de lo que consigue la persona, no de lo que usas.** Primero el
   beneficio; la herramienta, después y en pequeño.
2. **Segunda persona y frases cortas.** «Tú», no «el usuario» ni «el
   cliente». Una idea por frase.
3. **Palabras de calle, con la jerga entre paréntesis.** «Copia de prueba
   (Vercel)», «cobro con tarjeta (Stripe)». Si el término no da
   credibilidad, se quita.
4. **Profesional, no vendedor.** Sin superlativos ni promesas que no se
   puedan comprobar. Lo que se afirma está en un proyecto, un repositorio o
   una cifra.
5. **Cercano sin ser informal.** Primera persona («lo construí», «te
   contesto yo»), sin coletillas ni exclamaciones.

---

## 6. Pendiente para el futuro

- **Cliente real próximo.** Hugo añadirá pronto uno. No se menciona en la web
  hasta que exista.
- **Testimonios.** No hay ninguno publicable; no se escribe ninguno.
- **Línea de disponibilidad y encargos.** Falta saber si trabaja como
  autónomo, qué tipos de encargo acepta y si es solo en Valencia o en remoto.
  Hasta entonces no hay «autónomo», «a medida» ni «disponible».
- **Precio y primera conversación.** Sin datos: no se dice nada de precios ni
  de que la primera conversación sea gratis.

---

## Apéndice. Propuesta original y motivos

**Hero.** Se descartaron la opción A («TU IDEA / FUNCIONANDO / EN LA WEB / Y
EN EL MÓVIL», centrada en el resultado) y la C («¿TIENES UNA / IDEA Y NO
SABES / POR DÓNDE / EMPEZAR?», centrada en el problema). Se eligió la B por
cercanía; «principio a fin» sustituye a «punta a punta» por decisión de Hugo.
El cierre de la portada cambió para no repetir esa expresión.

**Metadatos.** La propuesta inicial quitaba «full-stack» y añadía «a medida»;
se revierte porque la jerga se mantiene en título, meta y franja pequeña, y
«a medida» no está verificado.

**Franja y capas.** La etiqueta «Con lo que trabajo» evita que el no técnico
se pierda ante una lista de siglas. En las capas se pone primero el
beneficio y la herramienta pasa a una línea pequeña. Los títulos grandes
usan palabras de calle porque son lo más grande de la página.

**Tarjetas y páginas de proyecto.** «Comanda», «TFG», «programa de
afiliados», «pruebas» y «frontend/backend» se traducen. En Aperture se
recalca «cliente real» porque tiene valor para quien contrata, sin
testimonio. «Por dentro» se avisa como opcional para que el no técnico sepa
que puede saltarlo.

**Quién soy.** Se recorta la frase de CV y se separan formación y
herramientas, sin quitar ninguna. Se elimina la línea sobre autónomo y
encargos por falta de dato.

**Cómo trabajo.** Se mantiene como prueba de seriedad. Los pasos 1, 3 y 5 se
redactan para que sean ciertos con o sin cliente de por medio. «Agentes» pasa
a «asistentes» y no se nombran herramientas.

**Contacto.** «Hablemos» es más cálido y cabe en cartel. La casilla se iguala
con la política (que ya habla de presupuesto). La errata «envio» y la frase
extra de los avisos ayudan a quien no sabe qué pasará al abrirse el correo.
La promesa de «menos de 24 h» se deja como está, por estar ya publicada.

**404.** «Puede que…» suaviza el «o… o…».
