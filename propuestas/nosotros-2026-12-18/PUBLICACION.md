# Publicación de Nosotros · propuesta A "Los tres"

El dueño eligió **"A · Los tres"** en la tarjeta (18-dic-2026, 22:54 Chile), escribió **"go producción la A"** (23:33) y pidió **flechas en la portada del celular "como la portada"** (23:34, comentario sobre la captura).

## Estado: EN PRODUCCIÓN desde el 18-dic 23:46 Chile, en modo provisional

| Paso | Estado |
|---|---|
| Respaldos de la página y del layout (activos del tema) | Hecho 18-dic ~23:00, verificados idénticos |
| 19 activos sin personas: 17 fotos `mc-n-*.webp`, `mc-rama-cafeto-2.svg`, `mc-n-lato-900.woff2` | Subidos, todos cargan |
| `layout.liquid` con el estilo y el movimiento de A | 1.er guardado 23:15 (504.290 → 533.219 car.); 2.º guardado 23:43 con flechas y respaldo de fotos (534.786 car.). Relectura idéntica, draft null |
| Página (`custom-code-70521`) = `publicar/a-publicar-provisional.html` | Guardada 23:46 en el editor visual. Jumpseller la normaliza al guardar (cierra `<path>`, `<circle>`, `<ellipse>`): queda en 23.254 car. |
| Revisión en vivo | 2545 px: un h1, 35 imágenes, ninguna rota, sin errores de consola, sin scroll horizontal. 1905 px: 288 de 288 elementos con el mismo estilo que la maqueta. 375 px: flechas en los bordes (40 px, a 40 % del alto), pasan las tres fotos, sin scroll horizontal. La red animada no cruza la portada |
| Segunda revisión, 18-dic 23:54 Chile | Layout releído: 534.786 car., los otros hilos aún no lo guardan. El bloque CSS y el script en vivo son idénticos byte a byte a `publicar/a-publicar.css` y `publicar/a-publicar.js.html` (SHA-256 `7fc2a718fde488a6…` y `b1e270ba6e8574da…`). Página en vivo igual: a 2545 px un h1, 35 imágenes, ninguna rota; a 375 px flechas en (10, 340) y (325, 340), 40 × 40, pasan 0 > 1 > 2 > 1. Sin mención del alcalde ni de otra dirección |
| CSS y JS llevados a archivos del tema (19-dic 00:03, hilo "Revisar y corregir código de la tienda") | Verificado 00:12: el bloque CSS está idéntico en `assets/micelio-ux.css` (mismo SHA-256, es lo último del archivo) y el script idéntico en `assets/micelio-ux.js`, dentro de su `try/catch`. `layout.liquid` mide 47.964 car. y ya no tiene nada de Nosotros. /nosotros en vivo igual: sin errores de consola; a 3181 y 1901 px un h1, ninguna imagen rota y sin scroll horizontal; a 371 px las flechas pasan 0 > 1 > 2 > 1 |
| 16 fotos de personas (las sube el dueño, de `fotos-personas-A.zip`) | **Pendiente** (23:54: 0 de 16 en el tema) |
| Cambiar la página a `publicar/a-publicar.html` (versión final, sin respaldo) | Pendiente: cuando estén las 16 fotos |

### Modo provisional (mientras faltan las fotos de personas)

Las fotos de personas no pueden pasar por el repositorio público, así que las sube el dueño. Mientras tanto cada una de las 16 parte con una foto de la casa ya subida (los tres retratos, con la inicial V, L, S) y lleva en `data-mc-foto` su dirección final. El script `micelio-nosotros-a-js` prueba esa dirección al cargar y, si el archivo existe, cambia la foto y su texto alternativo (`data-mc-alt`). Resultado: **al subir cada foto con su nombre exacto, aparece sola al recargar**. Un archivo que falta responde 403 sin caché larga.

Fotos que faltan (Editor de código > Subir archivo, sin cambiar el nombre), todas `.webp`:
`mc-n-a-vale`, `mc-n-a-leo`, `mc-n-a-stefan`, `mc-n-premio-2025`, `mc-n-premio-2026`, `mc-n-equipo`, `mc-n-h-2022`, `mc-n-h-2024`, `mc-n-h-2025`, `mc-n-h-casa`, `mc-n-h-tostaduria`, `mc-n-h-apertura`, `mc-n-p-vale`, `mc-n-p-leo`, `mc-n-p-stefan`, `mc-n-g-barra`.

Reemplazos provisionales: portada = barra, taza, tueste · premios = c-casa, c-cafes · equipo = c-casa · historia = g-lago, g-letrero, g-vitrina, c-casa, g-tostador, g-latte · galería = productores · retratos = iniciales.

Cuando estén las 16: pegar `publicar/a-publicar.html` en el Código personalizado (deja las direcciones finales directas y evita la doble carga) y revisar en vivo.

## Flechas de la portada (celular)

Dos botones de vidrio iguales a los del slider de Inicio (`.mc-sl-fl`: 40 px, borde blanco al 50 %, fondo blanco al 12 % con desenfoque), a 10 px de cada borde y al 40 % del alto de la portada, donde el dueño puso el comentario. Pasan a la foto anterior o siguiente y reinician el turno automático de 4,5 s. Solo existen bajo 768 px: en computador las tres fotos se ven a la vez. Con "reducir movimiento" no hay turno automático, pero las flechas funcionan.

Captura para el dueño (maqueta en celular con las tres fotos finales y las flechas): `flechas-portada-celular.jpg`, en esta carpeta de project-files; se arma con `scripts/captura_flechas.js`. No va al repositorio porque muestra personas.

## Respaldos (activos del tema 996583)

- `respaldo-layout-2026-12-19-nosotros.txt`: layout antes de A, 504.290 car. (solo referencia: el layout ya no lleva el CSS ni el JS).
- `respaldo-custom-code-70521-2026-12-19-nosotros.txt`: HTML de la página Nosotros del 12-dic, 17.351 car.

## Dónde vive el código de A (desde el 19-dic 00:03, en archivos del tema)

Se guardó primero en `layout.liquid` (18-dic 23:15 y 23:43). El 19-dic a las 00:03 el hilo "Revisar y corregir código de la tienda" llevó todo el CSS y el JS de Micelio a dos archivos del tema, a pedido del dueño; su registro está en `project-files/web/archivos-tema-2026-12-19/PUBLICACION.md`. Lo de Nosotros quedó así:

1. **CSS** en `assets/micelio-ux.css`: desde `/* ===== NOSOTROS 18 dic · propuesta A "Los tres" …` hasta `/* ===== FIN NOSOTROS 18 dic ===== */` (24.892 car., idéntico a `publicar/a-publicar.css`). Todo con prefijo `.mc-nos` / `.mc-a-`. Incluye un `@font-face` "Lato Nosotros" 900 que el navegador solo descarga en Nosotros.
2. **Script** en `assets/micelio-ux.js`: entre `/* NOSOTROS 18 dic */` y `/* FIN NOSOTROS 18 dic */`, con la marca `/* <script id="micelio-nosotros-a-js"> */` y dentro de un `try{ … }catch`, justo después de `micelio-nosotros-js` (el del 12-dic). El código de adentro es idéntico al de `publicar/a-publicar.js.html` (5.488 car. sin la etiqueta `<script>`). Ese script viejo y el CSS `.mc-ab-*` se quedan porque Inicio los usa. El nuevo no hace nada si la página no tiene `.mc-nos--a`.
3. **Red animada** (`micelio-red-js`, en el mismo archivo): `portadas` suma `, .mc-nos-hero`.

Para cambiar algo: leer el archivo con `GET /admin/cl/themes/code/996583/schema?type=content&paths[]=assets%2Fmicelio-ux.css` (o `micelio-ux.js`), reemplazar dentro del bloque y guardar con `PUT /admin/cl/themes/code/996583/schema` y `{paths:['assets/micelio-ux.css'], contents:[texto]}`. Releer justo antes de guardar: el hilo "Auditar diseño y textos de la tienda" va a sumar ahí un bloque "AUDITORIA 18 dic" y el script `micelio-grano-entero-js`. En los archivos no corre Liquid: las imágenes van con su URL completa, como ya van las de Nosotros.

## Ajustes al tema Beer encontrados al probar sin guardar

Se compararon los estilos calculados de la página real con los de la maqueta a 2545, 1905 y 375 px:

- Beer pinta `h1 *, h2 *, h3 *` con su verde y `line-height:1`: regla `.mc-nos :where(h1,…,h6) *{color:inherit;line-height:inherit;font-family:inherit}`.
- La tienda carga Lato 300, 400 y 700, no la 900: se trae solo para esta página como "Lato Nosotros".
- Beer corta palabras largas (`overflow-wrap:break-word`): `.mc-nos{overflow-wrap:normal}`.
- Las flechas usan `.mc-a-hero .mc-a-trio__fl` (dos clases) para ganarle al reinicio de `[type=button]` de Beer.

A 390 la página real usa 15 px más de ancho que la maqueta y algunos textos ocupan una línea menos; nada más cambia.

## Deshacer

- **Página:** Editor visual > Nosotros > Código personalizado: pegar el contenido de `respaldo-custom-code-70521-2026-12-19-nosotros.txt` y Guardar. Con eso vuelve la página del 12-dic (su CSS y su script siguen en el tema).
- **Solo las flechas:** borrar los dos `<button class="mc-a-trio__fl …">` del Código personalizado.
- **Estilo y movimiento:** en `assets/micelio-ux.css` borrar el bloque entre las marcas `NOSOTROS 18 dic`; en `assets/micelio-ux.js` borrar desde `/* NOSOTROS 18 dic */` hasta `/* FIN NOSOTROS 18 dic */` y quitar `, .mc-nos-hero` de `portadas`. No pegar entero `respaldo-layout-2026-12-19-nosotros.txt`: es de antes de A y de antes del paso a archivos, y borraría lo que otros hilos guardaron después.
- **Activos `mc-n-*`:** pueden quedarse; no se cargan si la página no los usa.

## Código

Repositorio `grupo-Micelio/Caf--Micelio`, rama `claude/project-thread-pfugkb`, carpeta `propuestas/nosotros-2026-12-18/`: `publicar/` (`a-publicar.css`, `a-publicar.js.html`, `a-publicar-provisional.html` = lo que está en vivo; `a-publicar.html` = versión final), `activos/` (fotos sin personas y la fuente), `scripts/publicar_a.py` (arma `publicar/` desde la maqueta), `scripts/probar_flechas.js`, `pruebas/` (estilos calculados de la maqueta). Lo publicado corresponde al commit `8241448`.

## No probado

Teléfono real (solo ancho de 390 px en el computador) y "reducir movimiento" en vivo.
