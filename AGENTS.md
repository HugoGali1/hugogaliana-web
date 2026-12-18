# AGENTS.md — hugogaliana.com

Guía única para cualquier agente (Claude, Codex u otro). `CLAUDE.md` solo la
importa. El reparto de roles y modelos está en `docs/flujo-agentes.md`.
Cada rol tiene allí una reserva de la otra suscripción.

## Proyecto
Web personal y portfolio de Hugo Galiana, desplegada en Vercel. Sitio
estático generado con Astro: Vercel ejecuta `astro build` en cada despliegue y
publica `dist/`. Las páginas viven en `src/` (portada, 404, privacidad y
páginas de proyecto, con sus estilos, componentes y el contenido de los
proyectos en `src/content/proyectos/`); lo que se sirve tal cual vive en
`public/` (`assets/`, `fonts/` y la demo de Top Note en `public/topnote/`).
Hay una sola función serverless, `api/recommendations/rank.js`, que
re-rankea con Gemini; la clave vive en la variable de entorno
`GEMINI_API_KEY` de Vercel.

La demo sigue precompilada: `topnote/src/app.jsx` es la fuente y
`public/topnote/app.js` es producto, generado y commiteado porque Vercel no
ejecuta Babel.

## Comandos
Desde la raíz.

- Desarrollo: `npm run dev`. Construir: `npm run build` (escribe `dist/`).
  Ver lo construido: `npm run preview`.
- Tests: `npm test` construye antes (`astro build`) y pasa `node --test` sobre
  `dist/`.
- Compilar la demo: `npm run build:topnote` (escribe `public/topnote/app.js`).
  Solo si cambió `topnote/src/app.jsx`. No se encadena en `build` para que
  Vercel no necesite Babel.
- Preview: cada rama subida a GitHub genera un despliegue de preview en
  Vercel. Tiene protección de despliegue: desde la terminal, `vercel curl`
  (no `curl`, que devuelve un 302 al SSO).
- Producción: fusionar en `main`. Eso despliega.

En un worktree de Orca, `orca.yaml` instala `node_modules` al abrirlo.

## Qué leer y qué no
Leer entero solo lo que la tarea necesita. Los archivos grandes se consultan
por partes:

| Archivo | Tamaño | Cómo usarlo |
|---|---:|---|
| `docs/constitution.md` | — | Leer siempre antes de tocar código. |
| `specs/NNN-*/spec.md` y `tasks.md` | — | Leer la spec activa (la de número más alto con tareas abiertas). |
| `CONTEXTO.md` | 12 KB | Punto de retomada: estado, pendientes y decisiones abiertas. |
| `DESIGN.md` | — | Tokens, componentes y reglas visuales; leer antes de tocar estilos o interfaz. |
| `src/styles/portada.css` | 19 KB | Por partes, buscando la sección con `grep -n`. |
| `src/scripts/frasco.js` | — | Por partes (frasco WebGL del hero); la cabecera explica el diseño. |
| `topnote/src/app.jsx` | 5.100 líneas | **Nunca entero.** Por partes, localizando con `grep -n`. Leer antes la bandera `CUENTAS` en `CONTEXTO.md`. |
| `public/topnote/app.js` | 141 KB | Producto generado: no se lee ni se edita. |
| `public/topnote/data/catalog.json` | 3,4 MB | **Nunca entero.** Consultar con `node -e` o `grep`. |
| `api/recommendations/rank.js` | — | Entero si la tarea toca la API. |
| `vercel.json` | 1 KB | Cabeceras de caché y seguridad; leer antes de tocar rutas o recursos estáticos. |
| `astro.config.mjs` | 0,3 KB | Configuración de Astro; leer antes de tocar la construcción. |
| `dist/` | — | Salida generada de `astro build`: no se lee ni se edita. |
| `src/pages/privacidad.astro` | 16 KB | Por partes; se actualiza en el mismo cambio que toque datos o analítica. |
| `public/assets/` | — | Binarios: no se leen. |
| `graphify-out/GRAPH_REPORT.md` | — | Para preguntas de arquitectura, antes que abrir archivos a ciegas. |

## Estilo
- Código e identificadores en inglés; contenido, comentarios, mensajes y
  documentación en español.
- Commits al estilo del repo: `tipo(ámbito): descripción` en español
  (`feat(portada): …`, `fix(api): …`, `docs: …`).
- Sin dependencias nuevas en lo que se publica sin actualizar antes la spec.

## Reglas
- No edites `public/topnote/app.js` a mano: se cambia `topnote/src/app.jsx` y
  se recompila.
- Todo lo que no se publica (docs, specs, agentes, tests, scripts) debe
  quedar excluido en `.vercelignore`.
- Ningún secreto en el repositorio: van a variables de entorno de Vercel. La
  clave de Web3Forms del formulario es pública por diseño.
- Dato que no puedas verificar: no se escribe. Se pregunta.
- No modifiques `specs/` salvo petición explícita.
- Las skills están duplicadas: `.agents/skills/` (Codex) y `.claude/skills/`
  (Claude). Se editan las dos a la vez; `npm test` falla si difieren.
- Una sola tarea cada vez; párate al terminarla.

## Al terminar cualquier tarea
- `npm test` en verde, y dilo en la respuesta.
- Si tocaste `topnote/src/app.jsx`: `npm run build:topnote` y revisa que
  `git diff --stat public/topnote/app.js` cambia solo por lo esperado.
- Si el cambio se ve en la web: comprobarlo en el preview de la rama antes de
  fusionar.
