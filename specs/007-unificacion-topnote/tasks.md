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
- [ ] T3 · Función de recomendaciones (RF-16, RF-17, RF-19; RF-18 se cierra en
      la T7). Pruebas con el modelo simulado, sin gastar cuota.
- [ ] T4 · Backend en local y sus pruebas (RF-31 a RF-56), contra una base
      Postgres local desechable y con datos inventados.
      Verificación: recorrido de cuentas en navegador con dos sesiones.
- [ ] T5 · Correcciones de cuentas (RF-57 a RF-60) y RF-72.
      Verificación: cada fallo se reproduce antes y no aparece después.
- [ ] T6 · Código muerto, README y guías (RF-4, RF-5, RF-66, RF-67, RF-71).
      Verificación: arranque desde un clon limpio siguiendo solo el README.

### Hallazgos anteriores a la spec (modo completo), sin tarea asignada

Vistos al validar la T2; ya estaban en el repo original. Decide Hugo.

- Los modales de registro y de editar perfil se cortan en ventanas bajas (a
  1280x646, el registro mide 857 px) y no se pueden desplazar: el botón de
  cerrar queda fuera de la vista.
- `--ease` y `--muted` se usan en el CSS de cuentas sin estar definidas.

## Publicación

- [ ] T7 · Proyecto de Vercel, rewrite y preview (RF-10, RF-11, RF-15, RF-18,
      RF-21 a RF-30, RF-61 a RF-63, RF-65). Necesita a Hugo: OK para subir
      `topnote`, proyecto de Vercel y clave de Gemini.
      Verificación: cabeceras de producción anotadas antes; límite por IP desde
      dos redes; indexación permitida solo en `hugogaliana.com`; pasos de
      vuelta atrás escritos.
- [ ] T8 · Producción y retirada de la copia (RF-64, RF-68 a RF-70), con el OK
      de Hugo tras ver el preview.
      Verificación: criterios de vuelta atrás uno a uno, una búsqueda real y
      producción comprobada otra vez tras la retirada.

## Cierre

- [ ] Todos los RF comprobados y las pruebas de los dos repos en verde.
- [ ] Recorrido completo de cuentas en local.
- [ ] Preview y producción aprobados por Hugo.
- [ ] `CONTEXTO.md` al día.
