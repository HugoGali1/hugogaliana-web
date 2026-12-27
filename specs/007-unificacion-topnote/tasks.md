# Tareas — Spec 007

**Aprobada por Hugo el 27/12/2026.** Una cada vez, en este orden, y cada una
en su propio commit, que marca su casilla `[x]`.

- Trabajo en `topnote`: copia local `~/orca/topnote`, rama `unificacion`. No se
  sube nada a GitHub sin el OK de Hugo, porque el repo es público.
- Trabajo en esta web: rama `nueva-base`.
- `topnote` publica solo su carpeta `public/`, con la misma forma que hoy tiene
  aquí (`public/topnote/`). Lo generado se commitea, como hasta ahora: Vercel
  no compila la aplicación ni el catálogo.
- Son **delicadas** T3, T4, T5, T7 y T8 (clave, cuentas o producción). Valida
  un Inspector distinto de quien ejecuta; con Opus en T4, T5, T7 y T8.
- Toda tarea termina con las pruebas del repo que toca en verde.

## En `topnote`

- [x] T1 · Catálogo público de 5.000 perfumes, repetible (RF-7, RF-8; de RF-10,
      que el completo no esté en `public/`). Crea el comando único de pruebas.
      Verificación: idéntico byte a byte a la referencia (`82dba17`); dos
      ejecuciones, mismo resultado; la prueba falla si se altera el producto.
- [x] T2 · Fuente única con los modos público y completo (RF-1 a RF-3, RF-6,
      RF-9, RF-12 a RF-14, RF-20). Traslada las pruebas de la 006 y respeta sus
      límites de peso.
      Verificación: navegador a 390 px y escritorio, movimiento normal y
      reducido, comparado con la referencia; sin peticiones de cuentas en el
      modo público.
- [x] T3 · Función de recomendaciones (RF-16, RF-17, RF-19; RF-18 se cierra en
      la T7). Pruebas con el modelo simulado, sin gastar cuota.
- [x] T4 · Backend en local y sus pruebas (RF-31 a RF-56), contra una base
      Postgres local desechable y con datos inventados.
      Verificación: recorrido de cuentas en navegador con dos sesiones.
- [x] T5 · Correcciones de cuentas (RF-57 a RF-60) y RF-72 a RF-74.
      Incluye lo que incumple un RF con peticiones simultáneas, visto al
      validar la T4: una renovación a la vez que «cerrar todas» sobrevive
      (RF-43, RF-45); la misma credencial usada a la vez no se detecta (RF-40);
      registro, favorito e historial repetidos dan 500 o duplican (RF-33,
      RF-53); el código de un enlace se puede usar varias veces a la vez
      (RF-46); el bloqueo por contraseñas fallidas se esquiva en paralelo
      (RF-38).
      Verificación: cada fallo se reproduce antes y no aparece después.
- [x] T6 · Código muerto, README y guías (RF-4, RF-5, RF-66, RF-67, RF-71).
      Verificación: arranque desde un clon limpio siguiendo solo el README.

### Para la spec 008 (antes de abrir las cuentas)

Vistos al validar la T4 y la T5. No bloquean la 007.

- **Seguridad:** el enlace de restablecer sigue valiendo tras cambiar el email
  o la contraseña de la cuenta, y con el email cambiado lo da por verificado.
- **Dependencias del servidor:** `npm audit` da 20 avisos en producción (2
  críticos y 7 altos).
- El enlace de restablecer se gasta aunque falle el guardado de la contraseña.
- Con correo real, el tiempo de respuesta de «He olvidado mi contraseña» puede
  delatar si la cuenta existe (leído en el código).
- El límite por IP contesta en inglés; `GET /history?limit=abc` da 500; el
  servidor escucha en todas las interfaces, no solo en local.
- Los enlaces de correo pasarán por la redirección de `/topnote/`: hoy conserva
  el código (comprobado el 27/12); repetirlo tras el cambio.
- Nada borra los códigos y sesiones caducados: había una función sin usar que
  lo hacía y se retiró en la T6.
- **Privacidad:** las cuentas usan cookies de sesión y `topnote_claim`, que
  lleva el email mientras dura el registro. La web dice que no usa cookies: hay
  que decidirlo y contarlo en la página de privacidad.
- `topnote_claim` dura un año, vale para todo el sitio y no lleva `Secure`:
  acortarla y limitarla. Si la cuenta que reservó los datos ya no existe, los
  favoritos de un invitado en ese navegador no se guardan.
- Sin almacenamiento local y con dos cuentas en dos pestañas, una carga puede
  mostrar la lista de la otra: enviar `accountId` también al leer.
- Pruebas que faltan: reservar y soltar los datos en el registro, soltarlos al
  borrar la cuenta y un favorito que falla con otra cuenta ya abierta.
- Desde `127.0.0.1:8000` la sesión no se mantiene; con `localhost:8000`, sí.

## Publicación

- [ ] T7 · Proyecto de Vercel, rewrite y preview (RF-10, RF-11, RF-15, RF-18,
      RF-21 a RF-30, RF-61 a RF-63, RF-65). Necesita a Hugo: OK para subir
      `topnote`, proyecto de Vercel y clave de Gemini.
      Verificación: cabeceras de producción anotadas antes; límite por IP desde
      dos redes; indexación permitida solo en `hugogaliana.com`; pasos de
      vuelta atrás escritos. Añadir prueba de qué IP se toma cuando
      `x-forwarded-for` trae varias: hoy no la vigila ninguna.
- [ ] T8 · Producción y retirada de la copia (RF-64, RF-68 a RF-70), con el OK
      de Hugo tras ver el preview.
      Verificación: criterios de vuelta atrás uno a uno, una búsqueda real y
      producción comprobada otra vez tras la retirada.

## Cierre

- [ ] Todos los RF comprobados y las pruebas de los dos repos en verde.
- [ ] Recorrido completo de cuentas en local.
- [ ] Preview y producción aprobados por Hugo.
- [ ] `CONTEXTO.md` al día.
