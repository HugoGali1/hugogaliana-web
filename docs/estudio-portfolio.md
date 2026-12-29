# Estudio para renovar el portfolio

Para Hugo. Fecha: 16/12/2026. Base de hechos: el informe de mercado del
Explorador, el inventario del Detective y los textos actuales de la web
(`specs/004-rediseno-y-astro/textos.md` y `src/content/proyectos/*.yaml`).
Donde falta un dato, aparece `[CONFIRMAR: …]` y lo decides tú.

## 1. Resumen

1. Los textos actuales tienen un patrón: titulares tipo eslogan («Construido,
   publicado, funcionando»), explicaciones abstractas («Lo que hace que todo
   funcione») y frases que nadie diría hablando («le doy salida»). Eso, más
   que la IA, es lo que suena a texto generado.
2. El método de trabajo dedica dos de sus cinco pasos a la IA, y la ficha de
   PiezaxPieza dice que tu papel es «con agentes de IA». Eso enseña la IA
   más que tus proyectos.
3. Proponemos mencionar la IA una vez, como herramienta, con una frase tuya.
   En Top Note se queda, porque ahí la IA es el producto.
4. La portada pasa de ocho bloques a seis. Las «tres capas» y la cinta de
   tecnologías se fusionan en un bloque de habilidades por áreas, cada una
   ligada a un proyecto y sin niveles. El cierre («Todo conectado…») se
   elimina.
5. Se añaden un CV descargable, una línea de qué buscas y, si te interesa
   trabajar por tu cuenta, un bloque corto de cómo trabajo con un cliente.
6. Los proyectos pasan de 500 a 1.000 palabras a unas 400 a 600, con un
   apartado nuevo: «Qué cambiaría».
7. Hay tecnologías nombradas sin respaldo local (Spring Boot, Java, SQL) y
   cifras que no coinciden con el repositorio (63 frente a 58 componentes,
   «+30.000 fragancias» frente a 5.000 en la demo). Mientras no las
   confirmes, no se publican.
8. Todo lo que propongo se puede montar con el diseño actual: son los mismos
   componentes con menos texto y una sección menos.
9. Necesitamos de ti: qué buscas (empleo, encargos o ambos), tu disponibilidad,
   tu CV y qué parte de PiezaxPieza escribiste tú. Las preguntas completas
   están en el apartado 8.
10. Hasta que respondas, las reescrituras con `[CONFIRMAR]` son borradores.

## 2. Lo que dice el mercado

Etiquetas: **[D]** dato de una fuente; **[O]** opinión o guía de
practicantes; **[I]** inferencia del Explorador. Las fuentes son las del
informe del Explorador (16/12/2026); no he añadido ninguna.

**Empleo junior**
- [D] El 4,4 % de las ofertas tech en España son junior (frontend, 2,9 %).
  Las que aceptan menos de dos años de experiencia pasaron del 7,8 % en 2022
  al 0,5 % en 2026. Manfred Tech Career Report 2026.
- [D] Tecnoempleo (16/12/2026): de 1.614 ofertas, 27 piden «sin
  experiencia», 14 menos de un año y 114 un año. Java encabeza.
- [D] Las ofertas junior de programación cayeron un 33 % en un año (DigitalES,
  junio 2026, vía DPL News; fuente secundaria).
- [I] Con tan pocas ofertas, el portfolio tiene que demostrar que terminas
  proyectos.

**Qué hace la gente en sus portfolios** (12 portfolios y 3 webs freelance
leídos por el Explorador)
- [O] Presentación de una o dos frases en primera persona, tres a seis
  proyectos con demo y código, habilidades ligadas a proyectos y sin barras,
  una sola llamada a la acción.
- [O] Los de tono marketing, con niveles autoinformados («10Y»), son los que
  más afirman sin demostrar. Los mejores tienen voz propia y datos propios.
- [O] Ilerna (22/8/2025) pide, por proyecto: objetivo, tecnologías, captura
  o demo, repositorio, producción, tu rol y aprendizajes. Coderhouse
  (18/2/2026) pide: problema, proceso, solución y resultado. Según las
  guías, se descartan enlaces rotos, proyectos solo en local y repos vacíos.
- El Explorador no encontró ningún portfolio junior español bien valorado y
  verificable, ni estudios sobre cuánto tiempo mira alguien un portfolio.

**Habilidades**
- [D] Manfred 2026: TypeScript, JavaScript, Node, React y CSS tienen más
  profesionales que ofertas. AWS, Azure y Kubernetes, al revés. Hay una
  incoherencia del informe con SQL y Java; la explico en el apartado 7
  (última fila).
- [D] Tecnoempleo, julio 2025: Java 808 ofertas, SQL 468, Spring 314,
  Angular 227, React 193.
- [D] Experis Tech Cities 2026 (fuente secundaria): Full Stack, +28 %
  (2023-2025); la C. Valenciana tiene el 7 % de la oferta tech. La fuente no
  precisa si el aumento es de perfiles o de ofertas.
- Sin datos fiables de junior en Valencia.

**IA**
- [D] Schilke y Reimann (2025): declarar el uso de IA reduce algo la
  confianza, más si lo descubre un tercero.
- [D] NN/g (25/9/2026): no hay una regla única; si el uso podría
  descubrirse, declararlo antes es lo más seguro.
- [D] Greenhouse 2025: el 65 % de los gerentes ha visto un uso engañoso de
  IA (muestra de EE. UU., Reino Unido, Irlanda y Alemania). CoderPad 2026 (fuente parcial): se valora depurar lo
  que genera la IA y explicar decisiones.
- [I] Mencionarla una vez, como herramienta, y enseñar lo que revisas tú.

**Cómo se nota un texto generado**
- [O] «No es X, es Y»: Wikipedia, Fast Company México (15/1/2026) y The
  Economist (30/7/2026). Tríadas, inflación de importancia, anáfora y
  preguntas de transición, conclusiones que repiten, calcos corporativos y
  metáforas grandilocuentes: Escribe Pro (24/5/2026). Ningún rasgo prueba
  autoría.
- [O] Lo que ayuda: afirmar sin negar antes, variar la longitud de las
  frases, verbos sencillos, hechos en lugar de adjetivos y algo que solo tú
  sabrías, como una decisión descartada o un fallo. NN/g (1997): un texto
  objetivo, conciso y escaneable mejoró la usabilidad un 124 %.

## 3. Diagnóstico de los textos actuales

Abreviaturas de rasgos: **eslogan**, **tríada**, **no X sino Y**,
**cascada** (frases rotundas seguidas), **abstracción**, **adjetivo vacío**,
**nadie lo diría** (frase que no se dice hablando), **IA** (exceso de IA),
**sin verificar**, **repite** (repite otra parte de la web).

### 3.1 Metadatos de la portada

> «Hugo Galiana, desarrollador full-stack en Valencia. Hago webs y
> aplicaciones completas, de principio a fin. Mira lo que he construido y
> escríbeme: te contesto yo.»

Falla: **eslogan** («de principio a fin» está en el hero, la meta y el
cierre) y no dice qué has hecho. Lo demás, bien.

Propuesta: «Hugo Galiana, desarrollador full-stack en Valencia. Cuatro
proyectos publicados, entre ellos un sistema de pedidos por QR para un
restaurante y un buscador de perfumes. Pruébalos y escríbeme.»

`<title>` y `og:image:alt`: se quedan. El `<title>` ya dice lo que hace y
dónde.

### 3.2 Barra y menú

«Hugo Galiana», «Menú», «Proyectos / Quién soy / Cómo trabajo / Contacto».
Bien. Si se aplica la estructura del apartado 4, el menú pasa a «Proyectos /
Habilidades / Quién soy / Contacto» más un enlace «CV».

### 3.3 Hero

> H1: «Soy Hugo. Hago webs y apps de principio a fin.»
> Subtítulo: «Desarrollador en Valencia. Me ocupo de todo: entender qué
> necesitas, construirlo y dejarlo publicado. Hablas conmigo directamente,
> sin intermediarios.»
> Botón: «Escríbeme»

Falla:
- El H1 es un **eslogan**. «De principio a fin» no dice cuánto abarca.
- «Me ocupo de todo: entender, construirlo y dejarlo publicado» es una
  **tríada**.
- «Sin intermediarios» es un **adjetivo vacío**, o una promesa de freelance
  que hoy no sabemos si aplica (el propio `textos.md` dice que no se
  afirma disponibilidad ni «autónomo»).
- La franja de arriba ya dice «Full-stack · Valencia», así que el
  subtítulo repite «Desarrollador en Valencia».
- Mejor: dar una prueba (proyectos publicados) y decir qué buscas.

Propuesta (el cartel admite cuatro líneas cortas):

```
SOY HUGO.
PROGRAMO
WEBS
Y APPS.
```

Subtítulo: «Estudié DAM y tengo cuatro proyectos publicados, todos con demo y
dos de ellos con el código en GitHub. Busco [CONFIRMAR: primer empleo como
desarrollador / encargos de webs y apps / ambos].»

Botones: «Ver proyectos» y «Escríbeme». Si hay CV, enlace pequeño «Descargar
CV (PDF)». El Explorador recomienda botones «Ver proyectos» y «Contactar»,
con CV y contacto siempre visibles.

### 3.4 Cinta «Con lo que trabajo»

Angular, Ionic, React, NestJS, Socket.io, Stripe, MongoDB, PostgreSQL.

Falla: es una lista sin vínculo con los proyectos y PostgreSQL no está
asignado a ninguno en la web (hay uso en `astag`, que no se muestra; ver
apartado 5). Ocho nombres sin agrupar ni ligar a un proyecto es lo que las guías piden
evitar: recomiendan agrupar por áreas y atar cada habilidad a un proyecto.

Propuesta: sustituirla por el bloque de habilidades del apartado 5. Si se
quiere conservar la cinta como adorno visual, que lleve solo las
tecnologías con proyecto: Angular, Ionic, React, NestJS, Socket.io, Stripe,
MongoDB.

### 3.5 Las tres capas

| Capa | Texto actual |
|---|---|
| 01 | «Lo que ves» / «Lo que ves y utilizas.» / «Pantallas claras y cómodas, para ordenador y para móvil.» / Angular, Ionic y React. |
| 02 | «Lo que funciona» / «Lo que hace que todo funcione.» / «Los avisos al instante, los cobros online seguros y todo lo que ocurre detrás de la pantalla.» / NestJS, Socket.io y Stripe. |
| 03 | «Lo que se guarda» / «Donde vive la información.» / «Tus datos, ordenados y bajo control, para que nada se pierda.» / MongoDB y PostgreSQL. |

Falla:
- **Abstracción** y **adjetivo vacío** en todo: «claras y cómodas», «seguros»,
  «ordenados y bajo control», «para que nada se pierda».
- El título grande y el titular dicen lo mismo («Lo que funciona» / «Lo que
  hace que todo funcione»): **repite**.
- «Todo lo que ocurre detrás de la pantalla» no dice qué ocurre.
- Está escrito para un cliente que no sabe qué es un backend; eso puede
  servir, pero ninguna frase es comprobable.
- El diseño de tres bloques grandes con número es bueno. Lo que falla es el
  contenido.

Propuesta: quitar las tres capas como bloque propio y llevar su contenido a
«Habilidades» (apartado 5), con las mismas áreas que allí. La rejilla de
bloques numerados del diseño actual sirve para mostrarlas, y cada bloque dice
qué hiciste y en qué proyecto.

| Área | Texto |
|---|---|
| Interfaz | Angular e Ionic en Brasa y Ascuas, React en Top Note y en Aperture. Funcionan en el navegador del móvil y del ordenador. |
| Servidor e integraciones | La API de Brasa y Ascuas, en NestJS, con avisos en tiempo real por Socket.io y pagos con Stripe. [CONFIRMAR la pila, pregunta 7] |
| Datos | MongoDB en Brasa y Ascuas. [CONFIRMAR: dónde has usado PostgreSQL y SQL, y si se puede enseñar] |
| Calidad y entrega | pytest y Playwright en PiezaxPieza. Despliegue en Vercel. |

La línea pequeña con tecnologías desaparece porque el texto ya las nombra.

### 3.6 Cierre

> «Todo conectado, de los datos a la pantalla.» / «De la idea a la web o la
> aplicación publicada y funcionando.»

Falla: **eslogan** y **repite** el hero («de principio a fin») y el titular
de proyectos («publicado, funcionando»). No añade nada.

Propuesta: quitar el bloque. Los dos botones pasan a cerrar la sección de
proyectos o a la de contacto.

### 3.7 Cabecera de proyectos

> «Construido, publicado, funcionando.» / «Proyectos reales, en línea y
> abiertos para que los pruebes. En la página de cada uno cuento qué
> problema resuelve y cómo lo hice, y al final, para quien quiera verlo, qué
> hay por dentro.»

Falla: el titular es una **tríada** y un **eslogan**. «Proyectos reales»
sobra: PiezaxPieza es una demo y Top Note una demo con 5.000 perfumes. La
segunda frase es larga y explica la estructura de las páginas, algo que el
lector ve al entrar.

Propuesta: «Proyectos» como titular, y como texto: «Cuatro proyectos
publicados. En la página de cada uno cuento el problema y las decisiones
que tomé.»

### 3.8 Tarjetas de proyecto

**Brasa y Ascuas**

> «Un sistema para que un restaurante de buffet tome pedidos sin papel ni
> idas y venidas. El cliente escanea el QR de su mesa, pide y paga desde el
> móvil, y el pedido aparece al instante en la cocina. Lo construí de cero.»

Falla: muy bien en la segunda frase, que es concreta. «Sin papel ni idas y
venidas» es una **nadie lo diría**. «Lo construí de cero» es relleno: ya
se sabe y la ficha lo repite en la página y en «Mi papel». El resumen de la
tarjeta y la entradilla de la página son casi idénticas: **repite**.

Propuesta: «Mi trabajo de fin de grado. Un sistema de pedidos para un
restaurante de buffet. El cliente escanea el QR de su mesa, pide y paga
desde el móvil, y el pedido sale en la pantalla de cocina.»

Etiqueta («Mi trabajo de fin de grado · Proyecto principal») y chips: bien.

**PiezaxPieza**

> «Una web que ayuda a elegir componentes de PC. Cada pieza tiene su ficha,
> con las fuentes de sus datos, y un comparador las enfrenta cara a cara.
> Está pensada para ganar comisiones como afiliado de Amazon.es. Toda la web
> se genera desde un único catálogo, así que añadir un producto no obliga a
> rehacer páginas a mano.»

Falla: cuatro frases, la tarjeta más larga. «Las enfrenta cara a cara» es
una metáfora innecesaria. «Web que se genera sola» (chip) exagera: la
genera un script que ejecutas tú. Lo de las comisiones es honesto y se
puede conservar, aunque puede ir en la página del proyecto.

Propuesta: «Web de comparativas de componentes de PC, con una ficha y las
fuentes de los datos por pieza. Un script en Python genera todas las páginas
desde un catálogo en JSON, y un comparador pone de dos a cuatro piezas
lado a lado.»

Chip: «Web que se genera sola desde los datos» pasa a «Generada desde un
catálogo». «Comprobaciones automáticas»: bien si se mantiene la cifra
verificada [CONFIRMAR: nº actual de pruebas].

**Aperture Technologies**

> «La web de una empresa de software para la gestión de residuos. Es un
> cliente real: la diseñé, la construí y la publiqué durante mis prácticas,
> y hoy es su cara en internet.»

Falla: «su cara en internet» es una metáfora. «Es un cliente real» y la
etiqueta «Cliente real» dicen lo mismo. Además, si fue en prácticas, la
empresa fue tu empleador temporal. Llamarla «cliente» puede cuadrar, pero
conviene que lo confirmes.

Propuesta: «La web de Aperture Technologies, una empresa de software para la
gestión de residuos. La diseñé, la programé y la publiqué durante mis
prácticas del grado, y sigue en línea.» [CONFIRMAR: que la web se hizo
durante las prácticas, cuánto duraron y si puedes llamar «cliente» a la
empresa.]

**Top Note**

> «Un buscador de perfumes que entiende lo que le pides con tus palabras y
> te recomienda con razones. La misma idea sirve para cualquier catálogo de
> productos.»

Falla: «entiende lo que le pides» es una promesa vaga. «La misma idea sirve
para cualquier catálogo de productos» es una afirmación grande sin prueba
(**sin verificar**) y una **cascada** si se suma al resto.

Propuesta: «Buscador de perfumes en el que escribes lo que quieres con tus
palabras. El navegador filtra el catálogo y una IA (Google Gemini) elige
entre 80 candidatos y explica su elección. La demo trae 5.000 perfumes.»

Es la única donde la IA puede nombrarse con naturalidad.

### 3.9 Quién soy

> «Hugo Galiana Real.»
> «Soy desarrollador en Valencia. Hago aplicaciones y webs completas: lo que
> ves en pantalla y todo lo que hay detrás.»
> «Estudié el Grado Superior en Desarrollo de Aplicaciones Multiplataforma y
> lo he practicado con proyectos completos. Trabajo con Angular, Ionic,
> NestJS, TypeScript y Spring Boot, y con bases de datos SQL y NoSQL.»
> «He construido un sistema de pedidos y pagos para un restaurante, la web
> de Aperture Technologies, una empresa real y hoy en producción, y un
> buscador de perfumes con inteligencia artificial.»
> «Me ocupo de todo el camino: entender qué necesitas, decidir cómo hacerlo,
> construirlo y publicarlo. Si algo no lo entiendes, te lo explico con otras
> palabras.»

Falla:
- Repite el hero («aplicaciones y webs completas», «todo el camino»).
- Spring Boot y SQL no tienen respaldo (**sin verificar**).
- El tercer párrafo es una enumeración de tres proyectos con «y» (**tríada**)
  y añade «hoy en producción», que ya está en la tarjeta.
- «Me ocupo de todo el camino…» es otra **tríada** (entender, decidir,
  construir, publicar) y una **abstracción**.
- «Si algo no lo entiendes, te lo explico con otras palabras» puede sonar a
  condescendencia.
- No hay nada personal, que es lo que las guías piden a este bloque.

Propuesta: un solo párrafo, o dos cortos.

«Soy Hugo Galiana, de Valencia. Estudié el Grado Superior en Desarrollo de
Aplicaciones Multiplataforma [CONFIRMAR: año en que terminaste]. Mi trabajo
de fin de grado es Brasa y Ascuas, un sistema de pedidos para restaurante.
[CONFIRMAR: las prácticas, empresa y duración; la web actual dice que la de
Aperture Technologies se hizo en ellas.] [CONFIRMAR: si PiezaxPieza y Top
Note los hiciste por tu cuenta y cuándo.] [CONFIRMAR: tecnologías que
quieres nombrar, según las preguntas 5 a 7.] [CONFIRMAR: un detalle personal
corto, por ejemplo qué te gusta de programar o qué te interesa aprender.]»

Sin Spring Boot ni SQL hasta que los confirmes (apartado 7). Tampoco doy por
hecho nada de las prácticas ni de cómo nacieron PiezaxPieza y Top Note.

### 3.10 Cómo trabajo

> «Así trabajo, y puedes comprobarlo.»
> «Esta web está hecha con este método y su código es público: cualquiera
> puede ver cada paso.»
> 1. «Primero, se escribe qué hay que hacer. Antes de programar, dejo por
> escrito qué debe hacer cada cosa y cómo se comprobará que funciona (en el
> sector, una «spec»). Hasta que está aprobado, no se construye nada.»
> 2. «Asistentes de IA, con papeles separados. Trabajo con asistentes de
> inteligencia artificial: uno hace la tarea y otro distinto la revisa, como
> un segundo par de ojos.»
> 3. «La última palabra, de una persona. La IA ejecuta tareas concretas,
> nunca decide por su cuenta. Qué se construye, cómo se explica y cuándo se
> publica lo decido yo.»
> 4. «Cada paso queda registrado. Cada tarea se guarda por separado
> («commit») y se marca como hecha en el plan. Así el historial cuenta qué
> se hizo y por qué.»
> 5. «Se ve antes de publicarse. Cada cambio se publica primero en una copia
> de prueba (en Vercel) y se revisa ahí. Nada llega a la web real sin
> haberse visto antes.»

Falla:
- Dos de cinco pasos (2 y 3) son sobre IA: es el **exceso de IA** que
  señalas. Contradice además la propia nota de `textos.md` («Las IA no se
  nombran»).
- «Puedes comprobarlo» y «cualquiera puede ver cada paso» prometen una
  transparencia total que no ofrece ni el repo.
- Los pasos están en voz pasiva o impersonal («se escribe», «se ve», «se
  construye») en una sección que dice hablar de ti: **nadie lo diría**.
- Las negritas son frases-eslogan en serie («La última palabra, de una
  persona»): **tríada** de pasos con el mismo molde.
- Explicar qué es una «spec» y un «commit» a quien no lo sabe es buena
  idea, pero a un reclutador técnico le sobra el glosario.

Propuesta (cuatro pasos, en primera persona, con una sola mención de IA):

«Cómo trabajo
1. Antes de programar, escribo qué tiene que hacer cada cosa y cómo voy a
comprobar que lo hace.
2. Cada tarea va en su propio commit, así que el historial de GitHub cuenta
qué cambió y cuándo.
3. Subo cada cambio a una copia de prueba en Vercel y lo reviso allí antes de
publicarlo.
4. Uso asistentes de IA como herramienta. El código lo reviso, lo pruebo y lo
decido yo.»

Entradilla: «Esta web sigue ese proceso y su código está en GitHub.»
Los dos enlaces actuales se quedan. [CONFIRMAR: que el repositorio sea
público y que quieras enseñar la carpeta de specs.]

### 3.11 Contacto

> «Hablemos.» / «¿Tienes una idea, un problema o una oferta de trabajo?
> Cuéntamelo con tus palabras, sin tecnicismos. Te contesto yo, en
> persona.»

Falla: la pregunta retórica y la **tríada** («idea, problema u oferta»).
«En persona» no encaja con un formulario que llega a un correo. «Sin
tecnicismos» presupone que quien escribe no sabe. Si te escribe un
reclutador técnico, resulta raro.

Propuesta: «Escríbeme si tienes una oferta de trabajo o un proyecto en
mente. El mensaje llega a mi correo y te respondo en menos de 24 h.»
El plazo ya está publicado en la confirmación y en la nota del formulario.

Casilla de privacidad: la parte «para preparar y comentar contigo un
presupuesto» promete algo que `textos.md` dice que no se afirma (sin
precios). Habrá que alinearla con lo que decidas (pregunta 2).

**Mensajes de error.** Están en `src/components/Contacto.astro`. Los dos
cambios de `textos.md` (frase final «para que lo mandes desde ahí» y la
excepción de «demasiados mensajes») ya están aplicados. Revisión de todos:

| Aviso actual | Falla | Propuesta |
|---|---|---|
| «Dime tu nombre y le doy salida.» | **Nadie lo diría**: ¿«le doy salida» a qué? | «Escribe tu nombre para poder responderte.» |
| «Revisa el correo: sin él no puedo responderte.» | Bien. | Se queda. |
| «Cuéntame un poco más de tu proyecto, aunque sea en dos líneas.» | Bien, aunque «proyecto» no encaja si escribe una empresa con una oferta. | «Cuéntame un poco más, aunque sea en dos líneas.» |
| «Marca la casilla de la política de privacidad para poder enviarlo.» | Bien. | Se queda. |
| «El envío automático no está configurado todavía. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí.» | Lenguaje de desarrollador y delata un fallo de configuración al visitante. | «Ahora mismo no puedo enviarlo desde aquí. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí.» |
| «El envío se ha quedado a medias. Te abro tu correo… desde ahí.» | Bien. | Se queda. |
| «Se han enviado demasiados mensajes seguidos desde aquí. Te abro tu correo para que lo mandes desde ahí, sin esperar.» | Bien. | Se queda. |
| «No he podido confirmar la entrega (*motivo técnico*). Te abro tu correo… desde ahí.» | Muestra al visitante el mensaje de error de Web3Forms o «respuesta 500». | «No he podido confirmar que el mensaje haya llegado. Te abro tu correo con el mensaje ya escrito para que lo mandes desde ahí.» El motivo sigue en la consola. |
| «El servidor de correo tarda demasiado en contestar. Te abro tu correo… desde ahí.» | Bien. | Se queda. |
| «No hay conexión con el servidor de correo. Te abro tu correo… desde ahí.» | Bien. | Se queda. |

Casilla de privacidad (en el mismo archivo): «…y, si decides seguir adelante,
para preparar y comentar contigo un presupuesto». Ver la nota de arriba.

Confirmación («Recibido. Tu mensaje ya está en mi correo. Te escribo en
menos de 24 h.») y nota bajo el formulario («Llega directo a mi correo. Te
respondo en menos de 24 h.»): bien. Se quedan.

### 3.12 Pie

«© 2026 Hugo Galiana Real · Valencia», GitHub, LinkedIn, proyectos,
Privacidad. Bien. Se queda.

### 3.13 Página 404

> «Esta página no existe.» / «Puede que el enlace esté roto o que la página
> haya cambiado de sitio. No es culpa tuya. Desde el inicio llegas a todo
> en dos clics.»

Es de lo mejor de la web: en dos frases dice qué pasó y qué hacer. Dos cambios pequeños:
«No es culpa tuya» se puede quitar (es relleno), y hay que comprobar que lo
de «dos clics» siga siendo verdad tras la nueva estructura. Propuesta: «Esta
página no existe. Puede que el enlace esté roto o que la página haya
cambiado de sitio. Desde el inicio llegas a todo en dos clics.»

### 3.14 Páginas de proyecto: patrones repetidos

**Rótulos fijos**

| Rótulo actual | Falla | Propuesta |
|---|---|---|
| «Por dentro (para quien quiera el detalle técnico)» (en las cuatro) | Apologético y largo; la mitad de la frase explica el rótulo. | «Tecnología» |
| «Decisiones que tomé, y por qué» (en las cuatro) | «Y por qué» es redundante: cada decisión ya explica el motivo. | «Decisiones» |
| «Lo que construí» (Brasa, Aperture) | Correcto, pero repite «Mi papel» de la tabla. | Se queda o «Qué hace». |
| «El problema», «El encargo», «La idea» | Distintos entre sí, sin criterio. | «El problema» en las cuatro, o «El encargo» solo en Aperture. |
| «Pruébalo tú» (Brasa) | Bien. | Se queda. |

**Entradillas**

- Brasa: «Un sistema de pedidos completo… Lo construí de cero, con todas sus
  partes.» Repite casi palabra por palabra el resumen de la tarjeta. Fallo
  de **repite**. Propuesta: «Sistema de pedidos para un restaurante de
  buffet libre. El cliente escanea el QR de su mesa, pide y paga desde el
  móvil. En cocina, el pedido sale en una pantalla y el dueño ve las ventas
  del día en un panel.»
- PiezaxPieza: «Una web que ayuda a elegir componentes de PC. Cada uno tiene
  su ficha… unas notas que sí se pueden comparar entre modelos…» El «que
  sí» insinúa una crítica a otras webs que no se sostiene. Propuesta: «Web
  de comparativas de componentes de PC. Cada uno tiene su ficha, con las
  características y la fuente de cada dato, y un comparador de dos a cuatro
  piezas. La nota de cada componente se calcula con la misma fórmula para
  toda su categoría.»
- Aperture: bien en estructura, repite la tarjeta. Propuesta: «La web de
  una empresa de software para la gestión de residuos. La diseñé y la
  programé yo. Sigue en línea.» [CONFIRMAR: añadir «durante mis prácticas
  del grado» si se confirma.]
- Top Note: «Escribes “algo amaderado y cálido para el invierno, parecido a
  Baccarat Rouge” y te devuelve una selección razonada…» Es el mejor lead de
  las cuatro: da un ejemplo concreto. Se queda.

**Frases-puente y eslóganes dentro de las páginas**

- Brasa: «Lo interesante de un proyecto así no es la lista de tecnologías,
  sino lo que eliges cuando dos cosas razonables chocan.» Es un **no X sino
  Y** y una **abstracción**. Propuesta: quitarla, o «Estas son las
  decisiones en las que tuve que elegir entre dos opciones razonables.»
- Brasa: «Una sola aplicación con tres caras, una para cada persona que la
  usa.» Metáfora. Además, la tabla técnica del propio proyecto lista cuatro
  roles (cliente, cocina, camarero y administrador). Propuesta: «Una sola
  aplicación con una vista para cada papel.»
- Aperture: «el cliente no busca fuegos artificiales: busca estabilidad,
  datos trazables y a alguien que entienda la normativa». **No X sino Y**,
  frase hecha y **sin verificar**. Propuesta: «Aperture hace software para
  empresas de gestión de residuos. [CONFIRMAR: qué te contó el equipo que
  necesitaba su web.]»
- Aperture: «Una marca dibujada con código: El símbolo de Aperture no es una
  imagen: es un cuadrado con degradado… Pesa cero». **No X sino Y** y
  «pesa cero» es una exageración. Propuesta: «Dibujé el logo
  de Aperture en CSS, con un cuadrado de degradado y un marco por dentro.
  Para cambiarle el color se toca una línea.»
- Aperture: «Tono sobrio para un sector serio… nada de palabras de moda.»
  Es un autoelogio de estilo. Propuesta: quitarlo o convertirlo en un
  ejemplo real de un texto que escribiste.
- PiezaxPieza: «La idea central: un producto es un registro, no una
  página.» **No X sino Y**. Propuesta: «Cada producto es un registro del
  catálogo y el generador escribe sus páginas.»
- Top Note: «Pero nadie piensa así en un perfume.» Generalización que no
  aguanta. Propuesta: «Pero cuando buscas un perfume piensas en cosas como
  “algo fresco para la oficina que no sea el típico”.»
- Top Note: «una clave expuesta es una factura sin techo». Frase con gracia
  y con verdad, pero es la única; está bien dejarla.
- Aperture, «El resultado»: «Es un cliente real y la web sigue en uso. La
  web está publicada en… y es la que la empresa enseña hoy a sus clientes.»
  Dos frases dicen casi lo mismo y la última **sin verificar**. Propuesta:
  «La web está publicada en aperturetechnologies.es. [CONFIRMAR: si la
  empresa sigue usándola y si puedes decirlo.]»

**Lo que está bien y no se toca**

- Las «decisiones» con su «A cambio»: son lo que las guías piden y lo que
  solo tú sabrías. Son específicas (un QR por mesa y no por comida; el
  servidor calcula la cuenta; Gemini detrás de una función con límite; «0 de
  8 antes, 8 de 8 después»; no mostrar precios por la API de Amazon).
- «Ningún precio en la web» (PiezaxPieza) explica una decisión con su motivo
  y lo que cuesta.
- La tabla «Qué es / Mi papel / Tecnología / Estado».
- La nota de Top Note sobre no escribir datos personales en la búsqueda.

**IA dentro de las páginas** (ver apartado 6)

- PiezaxPieza, «Mi papel»: «Producto, specs y revisión, con agentes de IA».
- PiezaxPieza, «Cómo lo construí»: «un agente de IA implementa la tarea y
  otro distinto la valida… En total, 20 specs.»

**CTA finales**

«El código, a la vista.», «La demo, abierta.», «La web, en producción.» Son
tres **eslóganes** con el mismo molde (artículo + sustantivo + participio).
Propuesta: títulos llanos con el nombre de la acción. «Ver el código en
GitHub», «Probar la demo», «Visitar la web». Y la frase de debajo, solo si
da un dato: «La app de cliente, la de personal y la API están en GitHub con
su documentación.» [CONFIRMAR: que la documentación exista en el repo del
TFG.]

## 4. Estructura propuesta

Contexto: el diseño actual (estilo cartel, paleta Tinta y papel) ya tiene
bloques de hero, cinta, tres capas, tarjetas de proyecto, carril de método y
formulario. Nada de lo que sigue necesita un componente nuevo, salvo la
rejilla de habilidades, que reutiliza la de las tres capas.

### Opción A (recomendada): portada de una página + páginas de caso

Es la que propone el Explorador, y encaja con lo que hacen los portfolios
mejor valorados (cabecera corta, proyectos con demo, una sola CTA).

| Orden | Bloque | Qué pasa con él |
|---|---|---|
| 1 | Cabecera (hero) | Se queda, con H1 y subtítulo nuevos, línea de qué buscas, botones «Ver proyectos», «Escríbeme» y enlace al CV. |
| 2 | Proyectos | Se queda, y sube a segundo puesto. Cuatro tarjetas con una frase, tecnología y demo en las cuatro; código en Brasa y Top Note, los únicos con enlace al código en su ficha [CONFIRMAR: si algún otro repo se puede hacer público]. |
| 3 | Habilidades | **Nuevo**, a partir de la cinta y de las tres capas fusionadas. Por áreas, cada una ligada a un proyecto. |
| 4 | Cómo trabajo | Se queda, de cinco pasos a cuatro, con una sola mención de IA. |
| 5 | Quién soy | Se queda, más corto y con un detalle personal. |
| 6 | Contacto | Se queda, con CV y enlaces a LinkedIn y GitHub junto al formulario. |

Se **quita**: el cierre («Todo conectado…») y las tres capas como bloque
independiente (su contenido pasa a «Habilidades»).
Se **fusiona**: cinta + tres capas, en «Habilidades».
Se **añade**: CV descargable; línea de qué buscas y, cuando la tengas,
disponibilidad.
Se **añade solo si confirmas que aceptas encargos**: un bloque corto «Si
tienes un proyecto» con tres pasos, plazo orientativo y propiedad del
código. Sin precios, mientras no los fijes (la nota de `textos.md` los
excluye). El Explorador observa que las webs freelance publican «desde»,
plazos y FAQ, pero los precios que cita no están verificados; no los
copiamos.
Se queda tal cual: 404, pie y privacidad.

Menú: Proyectos / Habilidades / Quién soy / Contacto. «Cómo trabajo» se
accede desde la propia portada sin entrada de menú, o dentro de «Quién soy».

Orden de las tarjetas, a debatir: Brasa y Ascuas (trabajo de fin de grado,
con código), Aperture (web de una empresa real, en línea; si fue cliente o
empresa de prácticas, pregunta 10), Top Note, PiezaxPieza. Mi razonamiento:
primero los dos proyectos que alguien de fuera evaluó o usa, y después los
personales. Es una opinión mía, no un dato del mercado.

Prioridad del Explorador: empleo como primera lectura (cabecera y CV);
servicios, como segunda.

### Páginas de caso

Estructura propuesta (adaptada de lo que recomiendan Ilerna y Coderhouse):

1. Cabecera con tabla «Qué es / Mi papel / Tecnología / Estado» y botones de
   demo y, en Brasa y Top Note, código.
2. El problema (dos o tres frases).
3. Qué hace (las columnas actuales, con menos puntos).
4. Tecnología (sustituye a «Por dentro»).
5. Decisiones (tres como máximo por proyecto, cada una con «A cambio»).
6. Qué cambiaría (**nuevo**, tres o cuatro líneas: lo que mejorarías o harías
   distinto).
7. Enlaces.

Longitud: el Explorador recomienda 300 a 500 palabras (es opinión suya,
sin fuente concreta). Hoy, Brasa tiene unas 1.000, Top Note 760,
PiezaxPieza 820 y Aperture 500. Propongo 400 a 600, y algo más para Brasa
por ser el principal. Opinión mía.

### Alternativa: Opción A con un apartado «Para empresas» y otro «Para clientes» dentro de la misma portada

Es lo que el Explorador llama Opción B si va en una página larga, con dos
bloques de CTA distintos: empleo (CV, GitHub) y cliente (proceso, plazo).
Ventaja: cubre los dos públicos. Inconveniente: más texto y más decisiones
de las que hoy puedes defender (disponibilidad, precios, alta de autónomo).
Descarto la Opción C (`/empresas` y `/clientes`): duplica el trabajo y
tampoco hay hoy datos para dos webs distintas.

## 5. Habilidades

### Cómo mostrarlas

- Por áreas: Interfaz, Servidor e integraciones, Datos, Calidad y entrega.
- Cada habilidad con el proyecto donde se usó (por ejemplo, «Socket.io, en
  Brasa y Ascuas: salas por mesa»). Es lo que hacen los portfolios mejor
  valorados y lo que piden las guías.
- Sin barras ni porcentajes ni niveles. La guía de Hostinger (diciembre
  2026) insiste en listar solo lo que dominas y el único portfolio con
  niveles que leímos (cesargomez.dev, senior) es también el que el
  Explorador describe como el que más afirma sin demostrar.
- Habilidades blandas: no listarlas como adjetivos. Las muestran las
  decisiones de los casos.

### (a) Con evidencia en el código

Del Detective, comprobado en disco:

| Área | Tecnología | Dónde |
|---|---|---|
| Interfaz | React | Top Note |
| Interfaz | TypeScript | Esta web y Gajo Match |
| Interfaz | Astro | Esta web |
| Interfaz | Three.js | Top Note |
| Interfaz | JavaScript sin frameworks | PiezaxPieza |
| Servidor e integraciones | Función serverless en Vercel (con Gemini) | Top Note (función de recomendaciones, en el repo `topnote`) |
| Servidor e integraciones | Python (solo biblioteca estándar) | PiezaxPieza (generador) |
| Calidad y entrega | pytest, Playwright | PiezaxPieza |
| Calidad y entrega | Vercel | Esta web, PiezaxPieza, Top Note |
| Servidor e integraciones | Web3Forms | Esta web |

Framer Motion es «anecdótico» según el Detective, no la pondría.

**Evidencia en repos que la web no muestra** (astag y Gajo Match): Next.js,
PostgreSQL (con `pg`), Vercel Blob, Tailwind, Playwright. Si decides
mostrar alguno (pregunta 11), PostgreSQL y Next.js pasan a esta lista.

### (b) Nombradas en la web y sin evidencia local: tienes que confirmarlas

| Tecnología | Dónde se nombra | Qué comprobar |
|---|---|---|
| Angular, Ionic, NestJS, Socket.io, Stripe, MongoDB, Jest, JWT, Passport | Brasa y Ascuas (repo `github.com/HugoGali1/TFG`, no clonado aquí) | Que el repo es tuyo y coincide con lo escrito. |
| React, Vite, EmailJS | Aperture (sin repo) | Pila real. |
| Spring Boot, Java | «Quién soy» y JSON-LD | ¿Proyecto o solo estudios? |
| SQL | «Quién soy» y JSON-LD | ¿Dónde se usó? |
| PostgreSQL | Cinta y capa 03, sin proyecto | Hay uso en astag; ¿se puede mostrar? |
| HTML y CSS | Implícito en las webs | Se pueden listar: están en los repos que vimos [CONFIRMAR: nivel de detalle que quieres mostrar]. |

Mientras no estén confirmadas, no se publican.

### (c) Con demanda en el mercado

Datos de Manfred 2026 (porcentaje de ofertas, porcentaje de profesionales
que la tienen). He calculado la «tensión» como ofertas dividido por
profesionales, de las dos columnas del Explorador, para comparar de un
vistazo; por encima de 1 hay más oferta que gente.

| Tecnología | Ofertas | Profesionales | Tensión |
|---|---:|---:|---:|
| Kubernetes | 17,4 % | 8,8 % | 2,0 |
| Azure | 17,6 % | 10,5 % | 1,7 |
| AWS | 21,6 % | 18,1 % | 1,2 |
| SQL | 28,3 % | 32,5 % | 0,9 |
| Python | 28,7 % | 38,5 % | 0,7 |
| Java | 25,2 % | 37,9 % | 0,7 |
| React | 15,3 % | 26,7 % | 0,6 |
| TypeScript | 13,2 % | 21,6 % | 0,6 |
| Node | 9,5 % | 22,7 % | 0,4 |
| JavaScript | 16,4 % | 45,1 % | 0,4 |
| CSS | 7,5 % | 31,0 % | 0,2 |

Tecnoempleo (julio 2025): Java 808 ofertas, SQL 468, Spring 314, Angular
227, React 193. Java supera las 2.000 en diciembre de 2025.

Qué sugiere (inferencia mía, con la reserva de que no hay datos de junior en
Valencia):
- **SQL** merece un lugar visible: de las 11 tecnologías de la tabla leída,
  es la segunda con más porcentaje de ofertas (28,3 %, detrás de Python), y
  su tensión (0,9) es más alta que la de TypeScript o React. Tienes PostgreSQL en astag.
- **Java y Spring** dominan las ofertas en Tecnoempleo. Si lo que buscas es
  empleo, es la decisión de fondo (Explorador, recomendación 7). Si ya
  has trabajado con Spring Boot, enséñalo con un proyecto. Si no, es una
  decisión tuya de aprendizaje, no un cambio de texto.
- **AWS, Azure y Kubernetes** tienen más oferta que gente, pero no hay dato
  de qué piden a un junior. No las pondría sin una práctica real.
- **Testing**: no salió en las fuentes de demanda. Lo tienes con pytest,
  Playwright y Jest; muéstralo solo como parte de un proyecto.
- **Docker y Git**: el Explorador las cita como relieve posible «solo si se
  dominan». Sin evidencia local de Docker; Git se ve en el historial.
- Angular, NestJS, PostgreSQL, MongoDB y Kotlin no salen en los datos
  leídos: no sé decirte si tienen demanda.

### Qué tiene valor y qué es relleno

- Valor: una habilidad con un proyecto detrás y, cuando existe, el enlace a
  su código. Es lo que piden las guías y lo que hacen los portfolios que el
  Explorador cita como bien valorados.
- Relleno: barras, porcentajes, años de experiencia por tecnología, logos
  sin proyecto, y listas largas. El Explorador describe como «repetición de
  palabras clave que suena a relleno» una de las webs freelance.
- Los datos de demanda ayudan a ordenar la lista, no a decidir qué poner. La
  regla de las guías es no poner nada que no puedas defender en una
  entrevista.

## 6. La IA en la web

**Quitar**
- Cómo trabajo, pasos 2 y 3 («Asistentes de IA, con papeles separados» y
  «La última palabra, de una persona»).
- PiezaxPieza, «Mi papel»: «Producto, specs y revisión, con agentes de IA».
- PiezaxPieza, «Cómo lo construí»: la parte de «un agente de IA implementa
  la tarea y otro distinto la valida» y el «En total, 20 specs».
- Aperture, «Lo que construí»: no se toca, porque habla de lo que ofrece la
  empresa («datos e IA» como servicio suyo).
- Tarjeta de Aperture y Quién soy: no hay IA; correcto.

**Dejar**
- Top Note: es un buscador con IA y la web lo dice así. La etiqueta «Con
  inteligencia artificial» y la nota sobre Gemini son coherentes y útiles.
  Los datos del Explorador sobre la divulgación hablan de uso del candidato,
  no de que el producto lleve IA.
- La nota de Top Note de no escribir datos personales en la búsqueda.

**Redacción de la única mención** (en «Cómo trabajo», paso 4):

> «Uso asistentes de IA como herramienta. El código lo reviso, lo pruebo y lo
> decido yo.»

Por qué una sola mención y así:
- [D] Declarar IA reduce algo la confianza (Schilke y Reimann 2025), pero
  es peor que lo descubra otro; y NN/g (25/9/2026) recomienda declararla
  antes si podría descubrirse.
- [D] Los reclutadores valoran que depures y expliques lo que genera la IA
  (CoderPad 2026, fuente parcial).
- [I] Tu repo público y las specs ya lo cuentan (si mantienes el enlace
  «Leer los planes (specs)»). Es mejor decirlo tú una vez que dejar que se
  descubra.
- El Explorador no encontró ninguna web freelance que promocione la IA.

Si en algún proyecto la IA escribió una parte grande del código, que la
ficha diga qué escribiste tú (pregunta 4). Es una inferencia mía, a partir
de que CoderPad valora explicar decisiones: en una entrevista te preguntarán
por eso.

## 7. Datos que no cuadran

| Dato en la web | Qué dice el repo | Qué hacer |
|---|---|---|
| PiezaxPieza: «63 componentes», «76 páginas», «20 specs» (meta, ogDescription, «En números», cta, «Cómo lo construí») | Catálogo actual: 58 componentes, 72 HTML, 18 specs. El `CONTEXTO.md` dice que se cotejaron el 29/09 y el repo puede haber cambiado. | Contar de nuevo y actualizar los 5 sitios. Si la cifra va a cambiar, usar «más de 50 componentes» solo si es cierto. |
| PiezaxPieza: dominio `piezaxpieza.hugogaliana.com` | El catálogo usa `piezaxpieza.es`. | Confirmar cuál es el real y que el enlace de la demo funciona. |
| PiezaxPieza: «470 comprobaciones» | No comprobado por el Detective. | Pasar las pruebas y poner la cifra actual. |
| Top Note: «+30.000 fragancias, unidas desde dos fuentes» (meta, ogDescription, JSON-LD, «En números») | En disco solo el catálogo de demo de 5.000; el script de ingesta no está. | Si el catálogo completo existe, enseñar de dónde. Si no, escribir 5.000. |
| Top Note: «136 KB» | 141 KB en disco. | Medir y corregir. |
| Top Note: «−2,8 MB» | No comprobado. | Medir o quitar la cifra. |
| Top Note: tecnología «Python» | No verificado. Evidencia en disco: React, Three.js, Gemini. | Confirmar que la ingesta usa Python. |
| Quién soy y JSON-LD: Spring Boot, Java, SQL | Sin evidencia local. | Retirar hasta confirmar (preguntas 5 y 6). |
| PostgreSQL en la cinta | Sin proyecto asignado; uso en astag. | Asignar un proyecto o retirar. |
| Brasa y Aperture: pila y datos | Sin repo local. | Confirmar que lo escrito coincide con el repo del TFG y con Aperture. |
| «Mi papel» de PiezaxPieza («con agentes de IA») | Es lo que dice la web. | Confirmar con tus palabras qué escribiste tú (pregunta 4). |
| `textos.md` («Las IA no se nombran») frente a «Cómo trabajo» (que las nombra) | Contradicción interna de los textos. | Resuelta con el apartado 6. |
| Brasa: «tres caras» frente a cuatro roles (cliente, cocina, camarero, administrador) | Incoherencia en la propia página. | Ajustar el texto (apartado 3.14). |
| Informe del Explorador: «Java, SQL… al revés» (más oferta que gente) | Sus propios porcentajes dan 0,7 y 0,9, es decir, menos oferta que gente en las dos. | Usar solo las cifras del apartado 5(c), no el resumen. |

## 8. Preguntas para Hugo

Bloquean la reescritura final.

1. ¿Qué buscas con la web: primer empleo, encargos por tu cuenta o ambos?
   Decide la CTA, el hero y si existe el bloque de servicios.
2. ¿Aceptas encargos? Si es así, ¿como autónomo, en Valencia o en remoto, y
   quieres indicar un plazo orientativo o un precio «desde»? Hoy `textos.md`
   no los afirma. La casilla de privacidad habla de un presupuesto.
3. ¿Qué disponibilidad quieres que diga la web (por ejemplo «Disponible
   desde enero»)?
4. En PiezaxPieza, ¿qué escribiste tú y qué generó un asistente? ¿Cómo
   quieres que lo diga la ficha?
5. ¿Has usado Spring Boot y Java en algún proyecto real? Si no, se quitan de
   «Quién soy».
6. ¿Dónde has usado SQL y PostgreSQL? ¿Se puede mostrar astag u otro repo?
7. ¿Son correctas la pila de Brasa y Ascuas (Angular, Ionic, NestJS,
   Socket.io, Stripe, MongoDB, Jest) y la de Aperture (React, Vite,
   EmailJS)? ¿El repo del TFG es público y coincide?
8. Top Note: ¿existe el catálogo de más de 30.000 y la segunda fuente? ¿De
   dónde sale Python?
9. PiezaxPieza: ¿cuáles son hoy las cifras (componentes, páginas, pruebas,
   specs) y cuál es el dominio real?
10. Aperture: ¿la web se hizo durante unas prácticas y cuánto duraron?
    ¿Puedes llamarlo «cliente» o fue tu empresa de prácticas? ¿Sigue usándose
    la web? ¿Puedes pedirles una frase de testimonio? (`textos.md` dice que hoy no hay ninguno.)
11. ¿Quieres mostrar astag o Gajo Match como proyectos? Habría más de cuatro,
    y las guías recomiendan tres a cinco.
12. ¿Tienes un CV actualizado en PDF para descargar y qué enlaces de
    contacto quieres mostrar (correo, LinkedIn, GitHub)?
13. ¿Cuándo terminaste el grado, y qué detalle personal quieres en «Quién
    soy»?
14. ¿Quieres seguir con el cartel de cuatro líneas en el hero o prefieres
    una frase más larga y corriente? Mi propuesta se ajusta al cartel.
15. ¿Aprenderás Java y Spring, o prefieres reforzar lo que ya muestras? Es
    tu decisión y cambia el apartado 5.
16. ¿El repositorio de esta web es público y quieres enseñar la carpeta de
    specs?
17. ¿Qué necesitaba Aperture de su web? Hoy el texto lo afirma sin dato.
18. ¿El repositorio del TFG tiene documentación (la CTA de Brasa la
    menciona)?
19. ¿Qué nivel de detalle quieres mostrar en HTML y CSS?

## 9. Respuestas de Hugo (16/12/2026)

1. Qué busca: ambos, empleo y encargos.
2. Tecnologías: sobre todo C#, en Metalls del Camp.
3. Aperture: es una empresa dentro de Metalls del Camp; la web sigue en uso.
4. CV: no quiere poner CV en la web.
5. Cifras: valen las de ahora del repositorio (no las de la web).
6. Metalls del Camp: es donde hizo las prácticas, durante 3 meses.
7. Trabajo con C# allí: mantenimiento y cambios en la aplicación propia de
   la empresa.
8. Java, Spring Boot y SQL: los ha usado de verdad; se mantienen.
9. Disponibilidad: la web no dice nada sobre ella.
