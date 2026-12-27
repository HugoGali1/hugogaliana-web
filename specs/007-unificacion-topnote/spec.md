# Spec 007 — Unificación de Top Note en su repositorio

**Estado: aprobada por Hugo el 27/12/2026.**

## Contexto y objetivo
Top Note vive en dos sitios que han divergido. El repo `topnote` tiene las
cuentas con sesión segura y el catálogo completo, pero no el rediseño de la
spec 006. El repo `hugogaliana-web` tiene el rediseño, pero una versión
antigua y apagada de las cuentas. Cada cambio habría que hacerlo dos veces.

El objetivo es que `HugoGali1/topnote` sea la única fuente y que
`hugogaliana.com/topnote` se sirva desde él. Quien visite la web no debe notar
el cambio. Es el primero de dos pasos: activar los usuarios en la web pública
es la futura spec 008.

**Modos.** Una sola aplicación con dos modos: *público* (sin cuentas, lo que
hoy es la demo) y *completo* (con cuentas; en esta spec, solo en local).

### Decisiones de Hugo

| Id | Fecha | Decisión |
|---|---|---|
| D1 | 22/12 | `HugoGali1/topnote` (público) es la única fuente de Top Note |
| D2 | 22/12 | Se despliega como proyecto propio de Vercel y `hugogaliana.com/topnote` lo sirve con un rewrite |
| D3 | 22/12 | `hugogaliana-web` deja de tener la fuente, la copia publicada y la función de recomendaciones de Top Note |
| D4 | 22/12 | El código muerto de `topnote` se retira aquí: `App.jsx`, `Top Note.html`, `demo.html` y el que haya en `index.html` |
| D5 | 22/12 | `data/parfumo_data.csv` se queda en el historial de Git |
| D6 | 27/12 | `hugogaliana.com/topnote` acabará teniendo usuarios. Sustituye la idea de una demo sin cuentas para siempre |
| D7 | 27/12 | Dos pasos: la 007 publica la web igual que hoy, con las cuentas funcionando y probadas en local; la 008 despliega backend, base de datos y correo, actualiza la privacidad y activa los usuarios |
| D8 | 27/12 | Los cuatro fallos de cuentas detectados al leer el código (RF-57 a RF-60) se corrigen en la 007 |
| D9 | 27/12 | Al iniciar sesión en una cuenta que ya existe, los favoritos y el historial de invitado se descartan, como hoy; solo se copian al registrarse |
| D10 | 27/12 | Se corrigen en la 007 dos fallos de las pantallas de cuentas que ya traía el repo: ventanas cortadas y estilos sin definir (RF-73 y RF-74). Es una excepción a S5 |

### Supuestos por confirmar
**No son decisiones de Hugo.** Son valores por defecto; al aprobar la spec se
dan por buenos los que no corrija.

| Id | Supuesto |
|---|---|
| S1 | La web pública mantiene los 5.000 perfumes; el modo completo usa los 44.652 en local |
| S2 | La dirección canónica sigue siendo `hugogaliana.com/topnote`; la dirección propia del proyecto de Vercel no debe indexarse |
| S3 | Se conservan los favoritos y el historial de quien ya usó la demo |
| S4 | La copia de `hugogaliana-web` se borra solo después de comprobar producción, y hay vuelta atrás |
| S5 | No hay cambios de diseño ni mejoras de paso |
| S6 | Se prueba en local con datos inventados, nunca con la base real de Supabase |
| S7 | Una ruta inexistente bajo `/topnote/` seguirá dando 404, aunque la página de error deje de ser la de la web |

## Usuarios / actores
- Visitante de la demo pública, nuevo o que vuelve.
- Persona con cuenta: en esta spec, solo cuentas inventadas en local.
- Hugo, que mantiene los dos repos, configura Vercel y aprueba.
- Quien lea o clone el repo público `topnote`.

## Historias de usuario
- H1: Como visitante quiero que la demo siga igual y conserve mis favoritos.
- H2: Como Hugo quiero cambiar Top Note en un solo sitio.
- H3: Como Hugo quiero comprobar las cuentas en local antes de abrirlas.
- H4: Como Hugo quiero volver a la versión anterior si algo falla.
- H5: Como lector del repo quiero que sus instrucciones funcionen.

## Requisitos funcionales (criterios de aceptación en EARS)
Entre paréntesis, cómo se verifica: **prueba** = automática; **navegador** =
la hace el Inspector; **HTTP** = petición a la dirección indicada;
**revisión** = lectura de lo entregado. La **referencia** es la demo de
`hugogaliana-web` en `82dba17`, idéntica a producción el 27/12/2026.

### Una sola fuente
- RF-1: EL SISTEMA generará los dos modos desde una única fuente en el repo
  `topnote` (revisión: ninguna pantalla está duplicada por modo).
- RF-2: EL SISTEMA conservará en los dos modos el comportamiento vigente de
  la spec 006, incluidos sus cambios aprobados y el posterior de `82dba17`
  (prueba: las pruebas de la 006, trasladadas a `topnote`; navegador).
- RF-3: EL SISTEMA usará en el modo completo solo la sesión por cookies del
  repo `topnote`, sin el esquema antiguo que guardaba el token en el
  navegador (prueba; navegador: ningún token de acceso en el almacenamiento
  local).
- RF-4: EL SISTEMA no contendrá en el árbol de `topnote` los archivos
  retirados en D4 (prueba).
- RF-5: EL SISTEMA no contendrá en su aplicación funciones ni componentes sin
  uso (revisión: lista de lo retirado y búsqueda de referencias).
- RF-6: SI lo publicado no corresponde a su fuente, ENTONCES EL SISTEMA hará
  fallar las pruebas de `topnote` (prueba, con un desajuste provocado).

### Catálogo
- RF-7: EL SISTEMA ofrecerá en el modo público los mismos 5.000 perfumes que
  la referencia, con los mismos datos y en el mismo orden (prueba).
- RF-8: EL SISTEMA obtendrá esa selección del catálogo completo con un proceso
  repetible: más votos primero y, en caso de empate, mejor valoración (prueba:
  dos ejecuciones dan el mismo resultado, y coincide con RF-7).
- RF-9: EL SISTEMA ofrecerá en el modo completo los 44.652 perfumes
  (navegador: cifra del catálogo).
- RF-10: EL SISTEMA no publicará el catálogo completo en el modo público
  (HTTP: 404 en la dirección propia del proyecto).

### Web pública igual que hoy
- RF-11: EL SISTEMA servirá la demo en `hugogaliana.com/topnote` sin cambiar
  la dirección visible (HTTP: 200 sin redirección; navegador).
- RF-12: EL SISTEMA mostrará las mismas pantallas, textos y animaciones que la
  referencia (navegador: inicio, búsqueda, ficha, catálogo, colección y pie, a
  390 px y en escritorio, con movimiento normal y reducido).
- RF-13: EL SISTEMA no mostrará en el modo público ningún control ni aviso de
  cuentas (navegador).
- RF-14: EL SISTEMA no hará en el modo público peticiones de cuentas,
  favoritos ni historial a ningún servidor (navegador: registro de red en un
  recorrido completo).
- RF-15: CUANDO vuelva alguien con favoritos o historial guardados en
  `hugogaliana.com`, EL SISTEMA los mostrará sin pérdidas (navegador: datos
  creados con la versión anterior en el mismo origen).
- RF-16: CUANDO se haga una búsqueda válida, EL SISTEMA devolverá
  recomendaciones del catálogo con su razón (navegador: una búsqueda real en
  el preview y otra en producción).
- RF-17: SI un visitante hace más de cinco búsquedas en diez minutos, ENTONCES
  EL SISTEMA rechazará las siguientes con el mensaje actual (HTTP, en una
  misma instancia: el límite sigue siendo aproximado, como hoy).
- RF-18: EL SISTEMA contará ese límite por la IP de cada visitante, también a
  través de `hugogaliana.com` (HTTP: agotado el límite desde una red, otra red
  distinta puede buscar).
- RF-19: SI la búsqueda llega desde un origen no permitido, ENTONCES EL
  SISTEMA la rechazará con 403 (HTTP).
- RF-20: SI el servicio de recomendaciones falla o no tiene clave, ENTONCES EL
  SISTEMA mostrará el mismo error y opción de reintento que la referencia
  (navegador, con el fallo simulado).
- RF-21: EL SISTEMA mantendrá en `/topnote`, sus recursos y su función de
  recomendaciones las cabeceras de caché y seguridad de hoy (HTTP: comparación
  con las de producción anotadas antes del cambio).
- RF-22: CUANDO se publique una versión nueva, EL SISTEMA hará que una recarga
  normal cargue esa versión y no la guardada (navegador: visita previa con la
  versión anterior).
- RF-23: EL SISTEMA mantendrá las redirecciones de `/topnote/` y
  `/topnote/index.html` a `/topnote` (HTTP: 308).
- RF-24: SI se pide una ruta inexistente bajo `/topnote/`, ENTONCES EL SISTEMA
  responderá 404 (HTTP).
- RF-25: EL SISTEMA seguirá registrando las visitas y el rendimiento de
  `/topnote` en las estadísticas actuales de la web (navegador: peticiones
  correctas; Hugo: la visita aparece en su panel).

### Buscadores y enlaces
- RF-26: EL SISTEMA declarará `https://hugogaliana.com/topnote` como dirección
  canónica en todas las direcciones donde se sirva (HTTP).
- RF-27: EL SISTEMA indicará a los buscadores que no indexen la dirección
  propia del proyecto (HTTP).
- RF-28: EL SISTEMA no enviará esa indicación en `hugogaliana.com/topnote`
  (HTTP: ni en cabeceras ni en la página).
- RF-29: EL SISTEMA mantendrá la imagen y los textos que se ven al compartir
  `/topnote` (HTTP: mismas metas; la imagen responde 200).
- RF-30: EL SISTEMA mantendrá operativos los enlaces a `/topnote` de la
  portada, la 404, la página del proyecto y el mapa del sitio (prueba y HTTP).

### Cuentas en local (modo completo)
- RF-31: CUANDO se sigan las instrucciones del repo desde un clon limpio, EL
  SISTEMA arrancará en local con una base de datos vacía (Inspector, siguiendo
  solo el README; incluye corregir el puerto de ejemplo, que no coincide).
- RF-32: CUANDO alguien se registre con datos válidos, EL SISTEMA creará la
  cuenta con la sesión iniciada y el email sin confirmar (prueba; navegador).
- RF-33: SI el email ya tiene cuenta, ENTONCES EL SISTEMA rechazará el registro
  con un aviso (prueba).
- RF-34: CUANDO se abra un enlace de verificación vigente, EL SISTEMA marcará
  el email como confirmado (navegador, con el enlace del registro local).
- RF-35: CUANDO se pida reenviar la verificación, EL SISTEMA generará un enlace
  nuevo que invalida el anterior (prueba).
- RF-36: CUANDO se inicie sesión con credenciales correctas, EL SISTEMA
  mostrará los favoritos y el historial de esa cuenta (navegador).
- RF-37: SI las credenciales no son válidas, ENTONCES EL SISTEMA dará el mismo
  mensaje exista o no el email (prueba).
- RF-38: SI se falla cinco veces la contraseña de un email, ENTONCES EL SISTEMA
  bloqueará temporalmente sus inicios de sesión (prueba).
- RF-39: CUANDO caduque el acceso y la sesión siga vigente, EL SISTEMA la
  renovará sin pedir la contraseña (prueba, con caducidad corta).
- RF-40: SI se reutiliza una credencial de renovación ya usada, ENTONCES EL
  SISTEMA revocará esa sesión (prueba).
- RF-41: SI una petición con sesión que cambia datos no lleva la protección
  CSRF, ENTONCES EL SISTEMA la rechazará (prueba).
- RF-42: CUANDO se cierre sesión, EL SISTEMA revocará la sesión de ese
  navegador (prueba).
- RF-43: CUANDO se cierren todas las sesiones, EL SISTEMA dejará sin acceso a
  todos los navegadores de esa cuenta (navegador: dos sesiones; prueba).
- RF-44: CUANDO se pida restablecer la contraseña, EL SISTEMA responderá igual
  exista o no el email (prueba).
- RF-45: CUANDO se elija una contraseña nueva con un enlace vigente, EL SISTEMA
  cerrará todas las sesiones de la cuenta (prueba; navegador).
- RF-46: SI un enlace de correo está usado, sustituido o caducado, ENTONCES EL
  SISTEMA lo rechazará con un aviso (prueba: 24 h para verificar, 1 h para
  restablecer).
- RF-47: CUANDO se abra un enlace de correo, EL SISTEMA quitará su código de la
  dirección visible (navegador).
- RF-48: CUANDO se cambien nombre, género, email o contraseña desde el perfil,
  EL SISTEMA guardará el cambio (prueba).
- RF-49: SI se cambia el email o la contraseña sin la contraseña actual
  correcta, ENTONCES EL SISTEMA rechazará el cambio (prueba).
- RF-50: CUANDO se borre la cuenta con la contraseña correcta, EL SISTEMA
  eliminará el usuario, sus sesiones, enlaces, favoritos e historial (prueba:
  ninguna fila de ese usuario).
- RF-51: CUANDO se añada o quite un favorito con sesión, EL SISTEMA guardará
  el cambio en la cuenta (navegador: visible desde un segundo navegador).
- RF-52: SI falla el guardado de un favorito, ENTONCES EL SISTEMA devolverá la
  marca a su estado anterior (navegador, con el fallo simulado).
- RF-53: CUANDO se haga una búsqueda con sesión, EL SISTEMA la añadirá al
  historial de la cuenta sin duplicar la misma consulta (prueba; navegador).
- RF-54: CUANDO alguien se registre teniendo favoritos o historial de invitado,
  EL SISTEMA los copiará a la cuenta nueva (navegador).
- RF-55: MIENTRAS no haya un correo configurado, EL SISTEMA escribirá los
  enlaces en el registro local sin enviar nada (prueba).
- RF-56: SI las pruebas apuntan a una base de datos que no sea local, ENTONCES
  EL SISTEMA se negará a ejecutarlas (prueba).

**Correcciones (D8).** Hoy el código no los cumple, según su lectura:
- RF-57: SI falla el cierre de todas las sesiones, ENTONCES EL SISTEMA avisará
  del fallo en vez de decir que se han cerrado (navegador).
- RF-58: SI falla la copia de favoritos o historial al registrarse, ENTONCES EL
  SISTEMA conservará los datos locales (navegador, con el fallo simulado).
- RF-59: CUANDO se cierre sesión, EL SISTEMA dejará de mostrar en ese navegador
  los favoritos y el historial de la cuenta (navegador: una cuenta nueva
  creada después no los hereda).
- RF-60: MIENTRAS haya varias pestañas con la misma sesión, EL SISTEMA la
  mantendrá abierta aunque renueven a la vez (prueba).

**Invitado que entra en una cuenta existente (D9):**
- RF-72: CUANDO se inicie sesión en una cuenta que ya existe, EL SISTEMA
  mostrará solo los favoritos y el historial de la cuenta, sin añadirle los de
  invitado (navegador).

**Pantallas de cuentas (D10):**
- RF-73: SI una ventana de cuentas no cabe en el alto de la pantalla, ENTONCES
  EL SISTEMA permitirá desplazarla hasta ver todo su contenido, incluido el
  botón de cerrar (navegador: registro y editar perfil a 1280x646 y 390x640).
- RF-74: EL SISTEMA no usará en sus estilos variables sin definir (prueba).

### Cambio, retirada y vuelta atrás
- RF-61: EL SISTEMA servirá la versión nueva en un preview de `hugogaliana-web`
  antes de llegar a producción (HTTP y navegador).
- RF-62: MIENTRAS producción no esté comprobada, EL SISTEMA conservará en
  `hugogaliana-web` la fuente, la copia y la función anteriores, aunque ya no
  se sirvan (revisión).
- RF-63: SI se cumple un criterio de vuelta atrás, ENTONCES EL SISTEMA podrá
  volver al despliegue anterior de la web sin cambiar código (revisión: pasos
  escritos y despliegue anterior identificado antes del cambio).
- RF-64: CUANDO producción esté comprobada, EL SISTEMA dejará de contener en
  `hugogaliana-web` lo indicado en D3 (prueba).
- RF-65: EL SISTEMA adaptará las pruebas de `hugogaliana-web` para exigir que
  `/topnote` se sirva desde el proyecto nuevo (prueba: fallan si falta el
  rewrite o reaparece la copia).

**Criterios de vuelta atrás**, tras publicar en producción: `/topnote` o alguno
de sus recursos no responde 200; una búsqueda válida falla por el cambio;
desaparecen favoritos guardados; el límite bloquea a visitantes distintos como
si fueran uno; aparece la interfaz de cuentas; o `/topnote` pide no ser
indexada.

### Textos y documentación
- RF-66: EL SISTEMA describirá en el README de `topnote` los dos modos, la
  estructura y la puesta en marcha reales (revisión: hoy dice que la demo no es
  ese repositorio, que no hay paso de construcción y lista archivos que se
  retiran).
- RF-67: EL SISTEMA no afirmará en ningún texto público que la web ya tiene
  cuentas (revisión: README, página del proyecto y metas).
- RF-68: EL SISTEMA mantendrá ciertas las afirmaciones de la página del
  proyecto y de privacidad (revisión: hoy siguen siendo válidas; solo se
  cambia lo que deje de serlo).
- RF-69: EL SISTEMA actualizará los principios 1 y 3 de la constitución para
  retirar las excepciones de Top Note (revisión).
- RF-70: EL SISTEMA retirará de las guías y agentes de `hugogaliana-web` las
  instrucciones para editar o compilar Top Note allí (prueba: sin referencias
  a las rutas retiradas fuera de `specs/` y del historial de `CONTEXTO.md`).
- RF-71: EL SISTEMA incluirá en `topnote` las reglas para trabajar en él que
  hoy solo están en `hugogaliana-web` (revisión: lo generado no se edita a
  mano, comandos y archivos que no se leen enteros).

## Requisitos no funcionales
- **Peso:** la demo pública respeta los límites de la 006: aplicación de
  153.346 B como máximo (38.007 B con gzip) y página de 8.504 B. Sin nuevos
  recursos de terceros. Si añadir las cuentas los supera, se para y se pregunta.
- **Secretos:** ninguna clave en los repos, en lo publicado ni en los
  registros. `topnote` es público: se revisa cada cambio antes de subirlo.
- **Datos:** solo cuentas y correos inventados, en una base local desechable.
- **Privacidad:** la demo no recoge datos nuevos. Si se descubre lo contrario,
  se para: la página de privacidad cambia en el mismo cambio.
- **Pruebas:** cada repo tiene un comando que las pasa todas; las del backend
  son nuevas, porque hoy no hay. No gastan cuota de Gemini.
- **Publicación:** nada llega a producción sin preview y OK de Hugo.

## Casos límite
- Favorito guardado que no está entre los 5.000: no se muestra ni rompe la
  colección, y no se borra (como hoy).
- Almacenamiento local vacío, dañado o con el token antiguo: la demo abre como
  invitado.
- Página abierta durante el cambio: sigue funcionando o se arregla al recargar.
- Catálogo que no carga: mismo error que la referencia.
- Dirección con parámetros (`/topnote?x=1`): abre la demo y los conserva.
- Enlace de verificación o restablecimiento abierto en el modo público: se
  ignora sin error.
- Backend local apagado: el modo completo abre y avisa al intentar usarlo.
- El proyecto nuevo no responde: `/topnote` cae, pero el resto de la web no.

## Fuera de alcance
- Desplegar el backend, la base de datos o el correo; activar usuarios en
  público y cambiar por ello la privacidad. Todo eso es la spec 008.
- Conectarse a la base real de Supabase o migrar sus datos.
- Pantalla para ver las sesiones abiertas: el servidor ya las lista, pero la
  aplicación no las muestra.
- Mejoras pendientes: partir el catálogo, autohospedar librerías, límite de
  búsquedas exacto, orígenes permitidos más estrictos, y los detalles visuales
  que dejó abiertos la 006.
- Ampliar o corregir el catálogo, y reescribir el historial de Git.
- Cambiar la portada o el diseño de cualquier página.

## Restricciones y riesgos conocidos
Condicionan el plan; no añaden comportamiento.

1. **La copia antigua tapa el rewrite.** En Vercel, un archivo publicado tiene
   prioridad sobre un rewrite. Por eso la copia debe dejar de *publicarse* en
   el momento del cambio, aunque siga en el repo hasta comprobar producción
   (RF-62). Lo mismo vale para la función.
2. **IP del visitante.** La documentación de Vercel dice que envía la IP del
   visitante en un rewrite externo, pero también que un proyecto de Vercel
   detrás de un proxy sobrescribe esa cabecera. Encadenando dos proyectos no
   está claro qué llega. Si llega una IP común, cinco búsquedas agotarían el
   límite de todos. Se comprueba antes de producción (RF-18); la solución no
   puede permitir falsificar la IP.
3. **No indexar sin dañar la buena.** La cabecera que impide indexar la
   dirección propia puede atravesar el rewrite y sacar `/topnote` de Google.
   Si RF-27 y RF-28 no caben a la vez, manda RF-28 y se pregunta.
4. **Doble caché.** El rewrite puede guardar respuestas en la web además de en
   el proyecto nuevo: afecta a RF-22 y a la vuelta atrás.
5. **Previews.** El de la web apunta al proyecto nuevo, que tiene que ser
   accesible sin iniciar sesión en Vercel. Orden: primero se publica
   `topnote`, después el preview de la web y por último producción.
6. **Divergencia.** Las dos versiones difieren en más de mil líneas. Se parte
   de una y se trae lo que falta de la otra, en tareas pequeñas.
7. **Catálogo.** Comprobado el 27/12: los 5.000 perfumes son idénticos en los
   dos repos y la regla de RF-8 reproduce la selección y su orden. La cabecera
   del catálogo completo declara 31.172, pero contiene 44.652.

## Acciones de Hugo
1. Aprobar esta spec.
2. Crear o autorizar el proyecto de Vercel conectado a `HugoGali1/topnote`.
3. Poner `GEMINI_API_KEY` en ese proyecto y, para el modo completo, en su
   entorno local. Nunca por chat.
4. Dar el OK para subir cambios a `topnote`, que es público.
5. Probar el preview en su móvil y en escritorio, y aprobar producción.
6. Confirmar en su panel que las visitas de `/topnote` siguen llegando.
7. Quitar la clave de Gemini del proyecto de la web, al final, cuando ya no
   haga falta para volver atrás.

## División propuesta
Orientativa; las tareas se escriben tras la aprobación. Cada una se valida por
separado.

1. Catálogo reducido repetible y sus pruebas (RF-7 a RF-10).
2. Fuente única con los dos modos y pruebas de la 006 (RF-1 a RF-3, RF-6,
   RF-12 a RF-14).
3. Función de recomendaciones en `topnote` (RF-16 a RF-20).
4. Pruebas del backend en local (RF-31 a RF-56).
5. Correcciones de cuentas (RF-57 a RF-60) y RF-72 a RF-74.
6. Retirada del código muerto, README y guías de `topnote` (RF-4, RF-5, RF-66,
   RF-67, RF-71).
7. Proyecto de Vercel, rewrite y preview (RF-11, RF-15, RF-21 a RF-30, RF-61 a
   RF-63, RF-65).
8. Producción, comprobación y retirada en `hugogaliana-web` (RF-64, RF-68 a
   RF-70).

## Criterios de finalización
- Todos los RF comprobados por un Inspector distinto de quien implementó, con
  las pruebas de los dos repos en verde.
- Recorrido completo de cuentas en local: registro, verificación, favorito,
  búsqueda, segundo navegador, cierre de todas las sesiones, restablecimiento
  y borrado.
- Preview aprobado por Hugo; `/topnote` comprobado después en producción,
  incluida una búsqueda real.
- Copia retirada de `hugogaliana-web` y producción comprobada otra vez.

## Dudas abiertas
Ninguna bloquea la aprobación.

1. [NECESITA ACLARACIÓN: ¿cuánto tiempo se conserva la copia antigua después de
   comprobar producción?] Por defecto, se retira en la tarea siguiente, sin
   plazo de espera.
