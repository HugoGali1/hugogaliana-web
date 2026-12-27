# Producción antes del cambio (T7)

Respuestas de `https://hugogaliana.com` el 27/12/2026, con la demo de `82dba17`.
Sirven para comparar tras el cambio (RF-21, RF-23, RF-24, RF-29). `age`, `etag`
y `x-vercel-cache` cambian solos y no cuentan.

Despliegue al que volver (vigente ese día):
`https://hugogaliana-pfcc2nd2q-hugo-gali1-s-projects.vercel.app`. Si se publica
algo antes del cambio, hay que actualizarlo.

```
## GET /api/recommendations/rank
HTTP/2 405 
age: 0
allow: POST
cache-control: no-store
content-type: application/json; charset=utf-8
etag: W/"22-bfe7GsaMSbcTFUXZWW5IlM1mQSA"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: MISS
content-length: 34
## GET /assets/shot-topnote.jpg
HTTP/2 200 
age: 0
cache-control: public, max-age=3600, stale-while-revalidate=604800
content-disposition: inline; filename="shot-topnote.jpg"
content-type: image/jpeg
etag: "4c43063573a365cb7be32dab8ab03a7d"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: MISS
content-length: 82789
## GET /topnote
HTTP/2 200 
age: 276918
cache-control: public, max-age=0, must-revalidate
content-disposition: inline; filename="topnote"
content-type: text/html; charset=utf-8
etag: "6347eec10f8c341d708577d4bab1e301"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 7859
## GET /topnote/
HTTP/2 308 
cache-control: public, max-age=0, must-revalidate
content-type: text/plain
location: /topnote
## GET /topnote/?verify_token=prueba
HTTP/2 308 
cache-control: public, max-age=0, must-revalidate
content-type: text/plain
location: /topnote?verify_token=prueba
## GET /topnote/app.js?v=011
HTTP/2 200 
age: 12086
cache-control: public, max-age=3600, stale-while-revalidate=604800
content-disposition: inline; filename="app.js"
content-type: application/javascript; charset=utf-8
etag: "433d1d29cd3aafd1a67a9c31549449bd"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 148544
## GET /topnote/assets/logo.png
HTTP/2 200 
age: 12085
cache-control: public, max-age=3600, stale-while-revalidate=604800
content-disposition: inline; filename="logo.png"
content-type: image/png
etag: "0c7e52b80e8a6938ad11e943c14b51a6"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 38560
## GET /topnote/data/catalog.json
HTTP/2 200 
age: 12085
cache-control: public, max-age=86400, stale-while-revalidate=604800
content-disposition: inline; filename="catalog.json"
content-type: application/json; charset=utf-8
etag: "6f6c31c30f04028e2fecd328ffa0e6a2"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 3386892
## GET /topnote/index.html
HTTP/2 308 
cache-control: public, max-age=0, must-revalidate
content-type: text/plain
location: /topnote
## GET /topnote/no-existe
HTTP/2 404 
age: 12085
cache-control: public, max-age=0, must-revalidate
content-disposition: inline; filename="404"
content-type: text/html; charset=utf-8
etag: "4530e945aa562b740984bcb0dad9102e"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 5566
## GET /topnote?x=1
HTTP/2 200 
age: 276918
cache-control: public, max-age=0, must-revalidate
content-disposition: inline; filename="topnote"
content-type: text/html; charset=utf-8
etag: "6347eec10f8c341d708577d4bab1e301"
permissions-policy: camera=(), microphone=(), geolocation=()
referrer-policy: strict-origin-when-cross-origin
x-vercel-cache: HIT
content-length: 7859
## POST sin origen /api/recommendations/rank
403
```
