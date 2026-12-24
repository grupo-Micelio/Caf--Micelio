# Carro emergente: incentivo para llegar al despacho gratis (maquetas del 23-dic y versión publicada el 24-dic-2026)

Estado: la opción A ("hilo que crece con ideas") está PUBLICADA desde el 24-dic-2026 a la 01:00 (hora de Chile).
El dueño la eligió y aprobó publicarla en las tarjetas del hilo. Qué cambió, respaldos, pruebas y cómo deshacer: `REGISTRO.md`.
Las opciones B y C quedaron solo como maqueta.

Pedido del dueño (23-dic 23:42): una forma entretenida y distinta a la barra típica de incentivar el despacho gratis
(desde $49.000, solo Blue Express) dentro del carrito, recomendando otro grano o un accesorio, y que la línea
"Despacho se calcula al pagar." diga lo que falta.

## Las tres opciones

- A, hilo que crece con ideas: un hilo de micelio avanza hasta el sello del despacho; debajo, tres ideas para sumar con un toque
  (otro café con la molienda que ya eligió la persona, subir de formato un café del carro, el accesorio disponible más barato que completa).
  Al llegar a $49.000 el hilo se completa, el sello se marca y dice "Despacho gratis con Blue Express".
- B, un café recomendado: una tarjeta con un café a la vez, sus notas ya publicadas y flechas para ver otro.
- C, aviso para subir de formato: una franja bajo la línea del café ("Llévalo en 500 g por $13.500 más y el despacho va gratis").

En las tres, la línea "Despacho se calcula al pagar." pasa a decir "Te faltan $X para el despacho gratis".

## Archivos

En este repositorio solo está el código: `final/` (lo mismo que `publicado/` en la carpeta del proyecto) y `maqueta/`.
Las láminas, los respaldos, el registro (`REGISTRO.md`) y la réplica local están en la carpeta del proyecto,
`web/carro-despacho-gratis-2026-12-23/`. La lista que sigue describe esa carpeta.

- `opcion-A-hilo-con-ideas.png`, `opcion-B-un-cafe-recomendado.png`, `opcion-C-subir-de-formato.png`: capturas de la tienda real
  (www.miceliocafe.cl) con la maqueta montada sin guardar, sobre el carro del dueño ($42.980), en computador y en celular (390 px).
  La vista "al completar" de la A es una simulación: al carro no se le agregó nada.
- `opcion-A-animacion.gif`: la opción A en movimiento, grabada en una copia local del carro que usa los estilos y scripts reales del tema.
- `opcion-A-pagina-completa-computador.jpg`: la página completa con la opción A.
- `publicado/`: el código que quedó en la tienda (bloque de estilos, bloque de script, la línea cambiada en `pintar()` y el guion de pruebas,
  que se corre dentro de la réplica local: ver más abajo).
- `respaldo/`: `micelio-ux.css` y `micelio-ux.js` tal como estaban antes de publicar.
- `en-vivo-computador-y-celular.png`: capturas de la tienda publicada.
- `maqueta/mc-envio.css` y `maqueta/mc-envio.js`: el código de las tres opciones.
  Mismo código en el repositorio: `propuestas/carro-despacho-gratis-2026-12-23/maqueta/` (rama `claude/project-thread-pyeflw`,
  commit `d1882799126d4b5d65770f460d531bae37d9c4af`).

## Réplica local del carro (para probar toques sin tocar el carro real)

`replica-carro.tar.gz` trae una página de prueba que carga los estilos y scripts reales del tema (copia del 24-dic) con una tienda
de utilería en memoria. Medida contra la tienda antes de publicar el hilo: el carro calzaba al píxel (400 x 461 en computador,
366 x 453 a 390 px); con el hilo publicado mide 400 x 593 y 366 x 585. Necesita Node con Playwright y Chromium.
Actualizada el 24-dic a la 01:10 con la versión publicada y sus pruebas.

- `node pruebas.js` corre las 63 comprobaciones de la versión publicada (sale con código 1 si algo falla y deja capturas en
  `capturas-pruebas/`). Usa `final/micelio-ux.css` y `final/micelio-ux.js`, que son los archivos que quedaron en la tienda.
  Corrida desde el paquete recién descomprimido el 24-dic: 63 de 63.
- `node arnes.js --ancho=390 --alto=844 --dpr=2 --movil=1 --variante=A --carro=dueno --salida=x.png --panel=1`
  (carros: dueno, uno, tres, kilo, logrado, vacio; `--maqueta=0` muestra el carro como estaba antes del hilo; `--final=1` usa los
  archivos publicados de `final/`; `--cart=1` arma la página del carro; `--eval="js"` para tocar algo antes de la captura).
- La tienda de utilería (`stub.js`) anota cada llamada en `window.__arnesLlamadas` y puede fallar a propósito:
  `window.__ARNES_FALLA='422'` rechaza el agregado y `'mudo'` no responde nunca.
- `node film.js` filma la opción A de la maqueta en cámara lenta y deja los cuadros en `film/`; el GIF se arma con ffmpeg.
- `tema/` es la copia de antes de publicar el hilo, para las maquetas: `micelio-ux.orig.js` es el script tal como estaba y
  `micelio-ux.js` es esa copia con la línea de `pintar()` para montar la maqueta.
- Si el tema cambió, volver a bajar `micelio-ux.css` y `micelio-ux.js` con la versión que trae el `<head>` de la tienda
  (sin el parámetro de versión, el servidor puede entregar una copia vieja) y dejarlos en `final/`.

## Cómo se usa la maqueta

- Se elige con `window.MC_ENVIO_VARIANTE = 'A' | 'B' | 'C'` y se pinta con `window.mcEnvio(carro, raiz, api)`.
- Con `window.MC_ENVIO_SOLO_VER = true` los botones no agregan nada (para mostrarla sobre el carro real).

## Cómo se publicó la opción elegida (hecho el 24-dic, ver `REGISTRO.md`)

1. Dejar en el script solo la opción elegida.
2. Sumar el estilo al final de `assets/micelio-ux.css` y el script al final de `assets/micelio-ux.js` (con respaldo previo).
3. Una línea en `pintar()` del carrito emergente (bloque "CARRITO EMERGENTE 16 dic") que llame a `window.mcEnvio(c, raiz, {recargar: cargar})`.
4. Revisar en vivo en computador y a 390 px, y dejar el registro con el modo de deshacer.

## Límites conocidos

- El mínimo ($49.000) está escrito en el script: si cambia en Jumpseller, hay que cambiarlo también ahí.
  El carro no entrega ese dato (el aviso nativo del tema solo se llena después de cotizar un envío).
- Filtros V60 de 50 unidades ($6.200) está agotado: el accesorio más barato que completa es el de 100 unidades ($13.200).
- Pruebas de la versión publicada: ver `REGISTRO.md`. Sigue sin probarse en un teléfono real, con cupones y con un pedido pagado.
