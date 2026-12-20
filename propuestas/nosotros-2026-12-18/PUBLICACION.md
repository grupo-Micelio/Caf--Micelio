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
| Ajuste de contraste, letra mínima de 12 px y cuatro espacios (19-dic 00:36) | **Revertido el 19-dic 01:01** a pedido del dueño: "PUBLICA LA A NO LO CAMBIES ESO FUE LA INSTRUCCIÓN" (00:55). El bloque volvió a ser idéntico al del 18-dic (24.892 car., `7fc2a718fde488a6…`); revisado en vivo a 3181 y 375 px. Detalle en la sección "Ajuste del 19-dic 00:36" |
| Otra propuesta para "Lo que hemos aprendido" (pedida 19-dic 00:56 sobre la captura: "ESTO CAMBIALO ENTREGA OTRA PROPUESTA CON LO MISMO ESCRITO") | En preparación, sin publicar: mismos textos, otro diseño, en computador y celular |
| 16 fotos de personas (las sube el dueño, de `fotos-personas-A.zip`) | **Pendiente** (19-dic 00:40: 0 de 16 en el tema) |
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
- `respaldo-nosotros-css-2026-12-19.txt`: el bloque CSS de Nosotros tal como estuvo en vivo hasta el 19-dic 00:36 (24.892 car., el del commit `8241448`). Subido 19-dic ~00:30; aparece en la lista de archivos del tema, pero la API no deja releer los `.txt`, así que su contenido no se pudo comparar después de subirlo. La copia segura es `publicar/a-publicar.css` en el commit `8241448`.

## Dónde vive el código de A (desde el 19-dic 00:03, en archivos del tema)

Se guardó primero en `layout.liquid` (18-dic 23:15 y 23:43). El 19-dic a las 00:03 el hilo "Revisar y corregir código de la tienda" llevó todo el CSS y el JS de Micelio a dos archivos del tema, a pedido del dueño; su registro está en `project-files/web/archivos-tema-2026-12-19/PUBLICACION.md`. Lo de Nosotros quedó así:

1. **CSS** en `assets/micelio-ux.css`: desde `/* ===== NOSOTROS 18 dic · propuesta A "Los tres" …` hasta `/* ===== FIN NOSOTROS 18 dic ===== */` (24.892 car., idéntico a `publicar/a-publicar.css` del commit `8241448`; entre el 19-dic 00:36 y las 01:01 tuvo el ajuste de 25.111 car. del commit `64b1be6`, revertido a pedido del dueño). Después del bloque vienen los de otros hilos ("AUDITORIA 18 dic", "FICHAS ACCESORIOS 19 dic"): ya no es lo último del archivo. Todo con prefijo `.mc-nos` / `.mc-a-`. Incluye un `@font-face` "Lato Nosotros" 900 que el navegador solo descarga en Nosotros.
2. **Script** en `assets/micelio-ux.js`: entre `/* NOSOTROS 18 dic */` y `/* FIN NOSOTROS 18 dic */`, con la marca `/* <script id="micelio-nosotros-a-js"> */` y dentro de un `try{ … }catch`, justo después de `micelio-nosotros-js` (el del 12-dic). El código de adentro es idéntico al de `publicar/a-publicar.js.html` (5.488 car. sin la etiqueta `<script>`). Ese script viejo y el CSS `.mc-ab-*` se quedan porque Inicio los usa. El nuevo no hace nada si la página no tiene `.mc-nos--a`.
3. **Red animada** (`micelio-red-js`, en el mismo archivo): `portadas` suma `, .mc-nos-hero`.

Para cambiar algo: leer el archivo con `GET /admin/cl/themes/code/996583/schema?type=content&paths[]=assets%2Fmicelio-ux.css` (o `micelio-ux.js`), reemplazar dentro del bloque y guardar con `PUT /admin/cl/themes/code/996583/schema` y `{paths:['assets/micelio-ux.css'], contents:[texto]}`. Releer justo antes de guardar: otros hilos escriben en los mismos archivos (el 19-dic entre las 00:36 y las 00:40 alguien más guardó el CSS, sin tocar este bloque). Reemplazar solo el bloque entre las marcas y comprobar después que lo de antes y lo de después quedó idéntico. En los archivos no corre Liquid: las imágenes van con su URL completa, como ya van las de Nosotros.

## Ajuste del 19-dic 00:36: contraste, letra mínima de 12 px y cuatro espacios (REVERTIDO 01:01)

**Revertido.** A las 00:55 el dueño escribió "PUBLICA LA A NO LO CAMBIES ESO FUE LA INSTRUCCIÓN". A las 01:01 se releyó `assets/micelio-ux.css` (344.243 car.; otro hilo había guardado después), se reemplazó solo este bloque por el del commit `8241448` y se guardó: 344.024 car., bloque `7fc2a718fde488a6…` una sola vez, lo de antes y lo de después idéntico byte a byte, draft null. En vivo (hoja `?1797652908`): a 3181 y 375 px vuelven los 21 textos en `#667667`, los tres rótulos en 11 px y los cuatro márgenes en 0, como en la A aprobada; un h1, ninguna imagen rota, sin scroll horizontal, flechas 0 > 1 > 2 > 1, sin errores de consola. Se avisó al hilo de la auditoría que Nosotros queda fuera de su regla por decisión del dueño. Lo que sigue queda como historia.

**Por qué.** El hilo "Auditar diseño y textos de la tienda" avisó (19-dic 00:17) que el dueño aprobó en su tarjeta (18-dic 23:43, opción "Arreglos y maqueta de textos") subir el contraste y dejar la letra mínima en 12 px en todo el sitio, y que sus reglas no alcanzan a la página nueva de Nosotros: midió 21 textos en `#667667` y los rótulos "Cofundadora", "Cofundador" y "Socio" en 11 px. Pidió hacerlo dentro de este bloque para no tocar lo mismo desde dos lados. Al revisarlo aparecieron además cuatro espacios del diseño de A que nunca se aplicaban.

**Qué cambió** (solo el bloque de Nosotros en `assets/micelio-ux.css`; 11 reemplazos, +219 car.):

1. Siete reglas de texto pasan de `var(--s)` (`#667667`) a `var(--b2)` (`#515E52`): `.mc-nos-eyebrow`, `.mc-nos-baj`, `.mc-a-premio__cifra span`, `.mc-a-premio p`, `.mc-a-hito p`, `.mc-a-personas h3 span`, `.mc-a-personas p`. Son los 21 textos de la página. Contraste sobre el fondo claro: de 4,2:1 a 6:1.
2. `.mc-a-personas h3 span` (los tres rótulos) de 11 a 12 px. `.mc-nos-premio__t small` de 10,5 a 12 px en celular (clase que A no usa).
3. Cuatro espacios recuperados con cinco reglas nuevas: 10 px bajo "NOSOTROS · PUERTO VARAS" (`.mc-nos .mc-nos-hero__e`), 26 px entre el texto de la portada y los botones, 20 px en celular (`.mc-nos .mc-nos-hero__p`), 12 px sobre la bajada de "¿Por qué Micelio?" (`.mc-nos .mc-nos-baj`) y 26 px sobre la línea que cierra la tarjeta del equipo (`.mc-nos .mc-a-equipo__mas`).

**La causa de los espacios perdidos (trampa para no repetir).** El reinicio `.mc-nos h1,.mc-nos h2,.mc-nos h3,.mc-nos p{margin:0}` pesa más (una clase y una etiqueta) que una regla de una sola clase, así que cualquier `margin` puesto con `.clase{…}` sobre un título o un párrafo queda en cero. Dentro de `.mc-nos` los márgenes de títulos y párrafos se escriben como `.mc-nos .clase{margin…}`.

**Cómo se guardó.** Respaldo del bloque anterior como activo del tema. Relectura del archivo justo antes (343.796 car., SHA-256 `8987f715f641bd21…`; bloque anterior una sola vez, en la posición 305.924, SHA-256 `7fc2a718fde488a6…`), reemplazo solo del bloque y `PUT` a las 00:36:03. Relectura inmediata: 344.015 car. (`d2e1dab203cee337…`), idéntico al texto enviado; lo de antes y lo de después del bloque quedó igual byte a byte; bloque nuevo `9f79642cead59cbd…`; draft null. A las 00:40 el archivo medía 344.225 car. porque otro hilo guardó después: el bloque nuevo sigue una sola vez en la misma posición y el anterior no está. El script de Nosotros en `assets/micelio-ux.js` sigue idéntico (5.488 car., `50f018032f540840…`). La página (`custom-code-70521`) no se tocó.

**Revisión en vivo (00:37 a 00:40), con la hoja de estilos nueva (`?1797651369`, antes `?1797650811`).**

| Ancho | Resultado |
|---|---|
| 3181 px (Chrome del dueño con zoom 80 %) | Un h1, sin scroll horizontal, 108 textos visibles: ninguno en `#667667`, ninguno bajo 12 px. Auditoría de contraste: 45 estilos de texto, ninguno falla. Espacios 10 / 26 / 12 / 26 px. Rótulos en 12 px y `#515E52`. Portada de 720 px. Flechas ocultas. Lato 900 cargada. Sin errores de consola |
| 1905 px (iframe nuevo de 1924) | Lo mismo. Las 35 imágenes de la página cargan (4 de la línea de tiempo recién al deslizarla, porque son diferidas), ninguna rota |
| 375 px (iframe nuevo de 394) | Un h1, 41 imágenes cargadas, ninguna rota, sin scroll horizontal, 103 textos: ninguno en `#667667` ni bajo 12 px; 42 estilos, ninguno falla. Espacios 10 / 20 / 12 / 26 px. Flechas visibles en (10, 340) y (325, 340), 40 × 40, alcanzables, pasan 1 > 2 > 0 > 2 (dan la vuelta), a 128 px del texto |

El único texto con poco contraste es la fila decorativa repetida de la cinta de "Lo que hemos aprendido", que va con `aria-hidden` y es tenue a propósito. Sin mención del alcalde ni de otra dirección; "Los Tilos 669" presente.

Antes de guardar se probó con el bloque nuevo inyectado sobre la página real (sin guardar) a 1905 y 375 px: cambiaban exactamente esos 21 colores, 3 tamaños y 4 espacios, y nada más.

Captura de antes y después enviada al dueño (portada en computador y celular, y tarjeta del equipo): `ajuste-antes-despues.jpg`, en esta carpeta de project-files. Es la maqueta con las fotos finales; no va al repositorio porque muestra personas.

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
- **El ajuste del 19-dic 00:36 ya está deshecho** (01:01). Su versión queda en `publicar/a-publicar.css` del commit `64b1be6`: no volver a ponerla sin OK expreso del dueño.
- **Activos `mc-n-*`:** pueden quedarse; no se cargan si la página no los usa.

## Código

Repositorio `grupo-Micelio/Caf--Micelio`, rama `claude/project-thread-pfugkb`, carpeta `propuestas/nosotros-2026-12-18/`: `publicar/` (`a-publicar.css`, `a-publicar.js.html`, `a-publicar-provisional.html` = lo que está en vivo; `a-publicar.html` = versión final), `activos/` (fotos sin personas y la fuente), `scripts/publicar_a.py` (arma `publicar/` desde la maqueta), `scripts/probar_flechas.js`, `pruebas/` (estilos calculados de la maqueta). Lo publicado corresponde al commit `8241448` (el CSS del ajuste, commit `64b1be6`, se devolvió el 19-dic 01:01). `scripts/contraste.js` mide el contraste y el tamaño mínimo de cada estilo de texto de la maqueta.

## No probado

Teléfono real (solo ancho de 390 px en el computador) y "reducir movimiento" en vivo.

## 19-dic 09:55 Chile · "Lo que hemos aprendido" nueva (una a la vez), PUBLICADA
- Pedido del dueño 00:56 ("ESTO CAMBIALO ENTREGA OTRA PROPUESTA CON LO MISMO ESCRITO"); vio la propuesta (propuesta-aprendido-web-y-celular.jpg) y escribió "go ubelo." (09:50).
- Mismos textos. Foto grande + 3 títulos con línea de micelio; el activo muestra su frase; avanza cada 6 s hasta que la persona toca; celular: flechas sobre la foto. Clases .mc-a-ap2*.
- custom-code-70521 = publicar/a-publicar-provisional.html del commit 6e65ea6 (sección reemplazada; a-publicar.html final también actualizado).
- CSS: dentro del bloque NOSOTROS de assets/micelio-ux.css, antes de "FIN NOSOTROS 18 dic", entre el inicio de aprendido.css y "/* fin aprendido 19 dic */". JS: en assets/micelio-ux.js entre "/* aprendido 19 dic */" y "/* fin aprendido 19 dic */". Fuente: aprendido-2026-12-19/ del repo.
- Fotos nuevas en el tema: mc-n-g-cata.webp, mc-n-l-pequeno.webp y mc-n-l-red.webp (esta última subida 09:58 directo desde el navegador a pedido del dueño, "subelo tu", sin pasar por el repo; verificada en vivo).
- Respaldos (activos): respaldo-micelio-ux-css-2026-12-19-aprendido.txt, respaldo-micelio-ux-js-2026-12-19-aprendido.txt, respaldo-custom-code-70521-2026-12-19-aprendido.txt.
- Deshacer: pegar respaldo-custom-code-70521-2026-12-19-aprendido.txt en el Código personalizado y borrar los dos bloques "aprendido 19 dic".
- Verificado en vivo a 1905 y 375: 1 h1, 0 imágenes rotas, sin scroll horizontal, rota sola, flechas solo en celular.

## 19-dic 10:12 Chile · Fotos reales: Nosotros completa
- El dueño subió las 16 fotos con personas con el subidor (16/16 verificadas por hash). custom-code-70521 = publicar/a-publicar.html (commit 6e65ea6, incluye "Lo que hemos aprendido" nueva). Fin del modo provisional.
- Respaldo de la versión provisional: activo respaldo-custom-code-70521-2026-12-19-fotos-reales.txt.
- Verificado en vivo a 1905 y 375: 1 h1, 0 imágenes rotas, 0 data-mc-foto, sin scroll horizontal.

## 19-dic 10:50 Chile: "Nuestra historia" con línea que crece como micelio (publicado)
Pedido del dueño 10:19-10:30 (línea tocable integrada, flechas solo en celular junto a las fotos, foto del equipo con diplomas en el #37, línea "como el micelio que va avanzando poco a poco"). OK: "go ubelo" (10:37).
- Foto nueva: activo mc-n-h-2026.webp (600x750, 36.862 B, sha256 b4f0126cccd99faf). Es de personas: subida directo al tema por trozos, NO está en el repo.
- Estilo: bloque "/* historia 19 dic */ ... /* fin historia 19 dic */" justo antes de "FIN NOSOTROS 18 dic" en assets/micelio-ux.css (= historia-2026-12-19/historia.css, sha b5be0ef2dc99e706).
- Script: mismo par de marcas antes de "/* FIN NOSOTROS 18 dic */" en assets/micelio-ux.js, en try/catch (= historia.js, sha c74a23f283e2bdbb). El script viejo de flechas/avance sigue, sobre elementos ocultos.
- Página: custom-code-70521 = publicar/a-publicar.html del commit 958ad40 (sha 826e3a431f4fedbd).
- Respaldos (activos): respaldo-micelio-ux-css-2026-12-19-historia.txt, respaldo-micelio-ux-js-2026-12-19-historia.txt, respaldo-custom-code-70521-2026-12-19-historia.txt.
- Deshacer: pegar respaldo-custom-code-70521-2026-12-19-historia.txt en el Código personalizado y borrar los dos bloques "historia 19 dic" (estilo y script). Sin tocar lo demás.
- Revisado en vivo a 1924 y 394 px: 1 h1, 0 imágenes rotas, sin scroll horizontal, línea crece hasta 100 %, ramitas encendidas, foto #37 carga (600x750), flechas ocultas en web y visibles en celular (la deshabilitada se oculta).

## 19-dic 16:55 Chile: arreglo del arrastre con mouse en "Nuestra historia"
- Problema (dueño): al tomar una foto con el mouse y deslizar, la foto quedaba pegada al cursor. Causa: el navegador iniciaba el arrastre nativo de la imagen, eso cancelaba el puntero y el script viejo de arrastre nunca recibía el "soltar"; seguía moviendo la línea con el mouse sin botón.
- Arreglo dentro del bloque "historia 19 dic" de micelio-ux.js (= historia.js del commit d463e92, sha c1d8b59049bb1c07): fotos con draggable=false, dragstart bloqueado y liberación forzada al cancelar el puntero, salir de la ventana o mover sin botón.
- Probado en maqueta con mouse real (Playwright): antes, tras soltar, el mouse seguía moviendo la línea (450 px); después, suelta y la línea se acomoda a la foto siguiente. En vivo: 9 de 9 fotos sin arrastre nativo.
- Respaldo: respaldo-micelio-ux-js-2026-12-19-historia-arrastre.txt. Deshacer: pegar el historia.js del commit 958ad40 en ese bloque.

## 19-dic 16:58 Chile: micelio unido al primer nodo + punto alineado al volver
- Pedido del dueño: que el micelio no se despegue del inicio al arrastrar y que al volver a la primera foto no se descuadre (y que todo vaya también en celular).
- Cambio: la hifa se dibuja desde el nodo de "México" hasta el último nodo y se revela hasta la perilla; el riel recorta solo a los lados. Al volver al inicio, la perilla queda exactamente sobre el primer nodo (antes quedaba un 4 % corrida).
- En vivo: historia.css del commit 57643b2 (sha 5e3dc98297853575) e historia.js del commit 320b389 (sha a803e30039ed40ff), dentro de los bloques "historia 19 dic".
- Verificado en vivo a 1924 y 394: a mitad de recorrido la línea parte en el primer nodo; al volver, nodo, perilla y línea en el mismo píxel (367/41); sin scroll horizontal.
- Respaldos: respaldo-micelio-ux-css/-js-2026-12-19-historia-unida.txt.

## 20-dic 18:30 Chile: punta al medio, puntos que se completan y final que continúa (publicado)
- Pedido del dueño 20-dic 18:18 y OK "go ssubelo" (18:26). Código escrito por Sonnet (regla del proyecto), revisado por Claude.
- La punta del micelio queda al centro de la pantalla; cada nodo alcanzado se rellena (.mc-a-hito.is-cumplido) con una onda (.mc-a-hito__onda); al final el último nodo late (.is-final) y sale una línea que se desvanece (.mc-a-hist__sigue). Con "reducir movimiento": sin onda ni latido.
- En vivo: historia.css (sha 55f6cd941ef5c337) e historia.js (sha 28bbcbbc36e780a8) del commit 1dd5ac1, en los bloques "historia 19 dic" de micelio-ux.css/.js.
- Verificado en vivo: web 1924 -> punta 955 = centro 955 al inicio y a mitad (2 y 5 nodos completos), al final punta = último nodo 1283, 9/9 completos, latido activo; celular 394 -> 190 = centro, al final 92 = último nodo, 9/9. Sin errores ni scroll horizontal.
- Respaldos: respaldo-micelio-ux-css/-js-2026-12-20-historia-medio.txt. Deshacer: volver a historia.css 57643b2 e historia.js 320b389 en esos bloques.

## 20-dic ~18:40 Chile: portada nueva de Nosotros (PUBLICADA, "Dale, go.")
- Fotos en escritorio: Stefan izquierda, Valentina centro, Leonardo derecha (solo CSS de grilla; el HTML y el celular siguen Vale, Leo, Stefan).
- Texto (opción B): h1 "Lo que crece bajo tierra <b>se comparte en la mesa.</b>"; bajada "Como el micelio, unimos a quien cultiva, a quien tuesta y a quien llega a la barra. Te esperamos en Los Tilos 669." Sin "Nosotros · Puerto Varas".
- #37 (tarjeta de reconocimientos y línea de tiempo): "Segundo año seguido en la lista. Lo recibimos en Quito, en The Global Coffee Fair."
- Dónde: bloque "/* portada 20 dic */ ... /* fin portada 20 dic */" dentro del CSS de Nosotros en assets/micelio-ux.css (= propuestas/nosotros-2026-12-18/portada-2026-12-20/portada.css, commit 68c8d3d) + custom-code-70521.
- Verificado en vivo a 1924 y 394: orden Stefan 0 / Vale 637 / Leo 1275, un h1, 2 menciones de la feria, sin texto viejo, sin desborde, texto abajo a la izquierda sin tapar caras. Captura: portada-en-vivo-2026-12-20.jpg.
- Deshacer: pegar el activo respaldo-custom-code-70521-2026-12-20-portada.txt en el Código personalizado y borrar el bloque "portada 20 dic" (respaldo del CSS: respaldo-micelio-ux-css-2026-12-20-portada.txt).

## 20-dic ~19:20 "Tres amigos y una misma red": propuesta B PUBLICADA ("go" del dueño)
- Tres tarjetas con foto de trabajo y breve historia (sin Cofundadora/Cofundador/Socio, sin retratos redondos). Cambios pedidos: Leo parte "De nacionalidad mexicana."; Vale termina "El 12 de agosto del 2024 abrió junto a Leonardo la primera cafetería."
- Fotos nuevas en el tema (subidas directo, no por el repo): assets/mc-n-t-vale.webp, mc-n-t-leo.webp, mc-n-t-stefan.webp (560x700).
- custom-code-70521: la sección `<section class="mc-nos-sec mc-a-equipo ...">` se reemplazó por la de B (clases .mc-a-eqb-*). 22.062 → 23.611 car.
- micelio-ux.css: bloque `/* equipo 20 dic */ ... /* fin equipo 20 dic */` antes de FIN NOSOTROS 18 dic (359.684 → 363.029).
- micelio-ux.js: bloque `/* equipo 20 dic */ ... /* fin equipo 20 dic */` antes de /* FIN NOSOTROS 18 dic */ (186.989 → 187.938).
- Código: repo propuestas/nosotros-2026-12-18/equipo-2026-12-20/publicar/ (commit 7123b49).
- Verificado en vivo a 1924 y 394: 3 tarjetas, fotos cargan, sin retratos, textos nuevos, flechas del celular avanzan, sin desborde. Capturas: web/nosotros-equipo-2026-12-20/en-vivo-*.
- DESHACER: pegar el activo respaldo-custom-code-70521-2026-12-20-equipo.txt en el Código personalizado y borrar los dos bloques "equipo 20 dic" (respaldos completos: respaldo-micelio-ux-css/js-2026-12-20-equipo.txt; no pegarlos enteros si otros hilos guardaron después).

## 20-dic ~19:40 portada alineada como Inicio + línea de historia pausada (PUBLICADO, "go" del dueño)
- Portada: regla `@media (min-width:768px){.mc-a-hero .mc-nos-hero__in{padding-left:max(32px,calc((100% - 1280px)/2 + 32px))}}` agregada justo antes de `/* fin portada 20 dic */` en micelio-ux.css. Texto en x 347 a 1924 (igual que Inicio); celular sin cambio (22 px).
- Línea: en micelio-ux.js, el contenido del bloque "historia 19 dic" (historia.js sha 28bbcbbc…, commit 1dd5ac1) se reemplazó por historia-2026-12-20-pausada/historia.js (commit c7b4331, sha 4eaaa283…): punta reposa en 58 % del riel, se acerca por tiempo (0,9 s, tope 380 px/s) y al volver al inicio se recoge hasta México.
- Verificado en vivo a 1924 y 394: punta 1040/1052 y 215/217 tras aparecer, llega al último nodo, vuelve a 368/367 y 41/41 con 1 nodo encendido; sin desborde.
- Respaldos (activos): respaldo-micelio-ux-css-2026-12-20-alineacion-linea.txt y respaldo-micelio-ux-js-2026-12-20-alineacion-linea.txt.
- DESHACER: borrar la regla "20-dic: texto alineado al eje de 1280 px" y volver a pegar historia.js de 1dd5ac1 en el bloque "historia 19 dic" (no pegar respaldos enteros si otros hilos guardaron después).
