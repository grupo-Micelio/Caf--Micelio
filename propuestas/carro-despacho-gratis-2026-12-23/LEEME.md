# Carro emergente: incentivo para llegar al despacho gratis (maquetas del 23-dic y versión publicada el 24-dic-2026)

Estado: la opción A ("hilo que crece con ideas") está PUBLICADA desde el 24-dic-2026 a la 01:00 (hora de Chile).
El dueño la eligió y aprobó publicarla en las tarjetas del hilo. Qué cambió, respaldos, pruebas y cómo deshacer: `REGISTRO.md`.
Las opciones B y C quedaron solo como maqueta.

Desde el 30-dic-2026 hay un ajuste EN MAQUETA, SIN PUBLICAR (el recorrido se vuelve a llenar al abrir el carro y el camión en
movimiento, con 3 ejemplos a la espera de que el dueño elija): ver la sección del 30-dic más abajo.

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

## 30-dic-2026: el recorrido se vuelve a llenar al abrir el carro y el camión en movimiento (3 ejemplos, SIN PUBLICAR)

Pedido del dueño (30-dic 23:09): al volver a abrir el carro ya cargado, las ramitas del hilo parpadeaban. Quiere que el recorrido
se vuelva a llenar cada vez que se abre el carro, y que el camión se vea andando. Pidió 3 ejemplos antes de publicar.

- Causa del parpadeo: en cada pintada del carro el módulo se armaba de nuevo (`replaceWith`), y las ramas nuevas pasaban de
  transparentes a visibles en 0,28 s cuando respondía la tienda (unos 300 ms después de abrir). Se vio igual en la réplica y en la tienda.
- Ajuste común a los tres ejemplos: el módulo se conserva entre pintadas; cada vez que el carro se abre (clase `is-on` en `.mc-cart`)
  el hilo vuelve al inicio y se llena hasta donde va el pedido; al cambiar el carro sigue desde donde estaba; con el pedido completo,
  el sello se marca al llegar; las ideas solo se recalculan si cambió el carro. Con "reducir movimiento" todo queda quieto.
- Ejemplos del camión (en la maqueta se eligen con `window.MC_ENVIO_CAMION = 1 | 2 | 3`):
  1. siempre en marcha en su círculo (un camino corre bajo el camión mientras falte para el despacho gratis);
  2. recorre el hilo (reemplaza al punto de la punta; el círculo del final queda con un visto tenue y el camión entra al completar);
  3. llega a su círculo mientras el hilo se llena y se detiene.
- En este repositorio, `ejemplos-camion-2026-12-30/` trae solo el código: los bloques nuevos en `v2src/` y los guiones para copiar
  dentro de la réplica. Las animaciones (`comparacion-3-ejemplos.gif`, `ejemplo-N-de-cerca.gif`, `ejemplo-N-computador-y-celular.gif`,
  grabadas en la réplica reabriendo un carro como el del dueño ese día, $38.980) están en la carpeta del proyecto, donde este mismo
  código queda en `ejemplos-camion-2026-12-30/maqueta/`. `python3 -I armar.py` arma `v2/` a partir de `final/` (que debe tener los archivos en vivo);
  `node pruebas-reabrir.js --final=2 --camion=N` son las comprobaciones nuevas (contra lo publicado, `--final=1`, fallan a propósito);
  `node pruebas.js --final=2 --camion=N` es la batería completa; `film2.js` y `armar_gif.py` graban y arman las animaciones.
- Resultado en la réplica (30-dic): reapertura 32 de 32 (36 en el ejemplo 2) y batería completa 64 de 64, en los tres ejemplos.
- Versión final de cada ejemplo (31-dic), con solo lo que ese ejemplo usa: `finales/N/hilo-despacho.{js,css}`. Las saca `finales.py`
  de `v2src/` y arma `vfN/` en la réplica. Pasan lo mismo que la maqueta: `node pruebas-reabrir.js --final=2N --camion=N` 32 de 32
  (36 el ejemplo 2) y `node pruebas.js --final=2N --camion=N` 64 de 64. Sus capturas calzan con las de la maqueta (`iguales.js`).
- Ensayo sobre la tienda real, sin guardar (31-dic, ejemplo 2, en un iframe con el script y el estilo cambiados en línea, a 1905 y
  390 px): al reabrir el carro el hilo parte de 0 con las ramas apagadas y se llena hasta donde va el pedido, el módulo y las ideas
  se conservan, sin errores ni desborde. El carro del dueño quedó igual ($38.980). La ventana de Chrome estaba minimizada, así que
  el ritmo de la animación no se pudo medir ahí (eso lo cubre la réplica).
- Ensayo de la publicación, sin escribir (31-dic): los archivos del tema leídos desde el panel son idénticos a los de `final/`
  (JS 213.560 caracteres, CSS 386.105) y, al reemplazar el bloque con cada versión final, el resultado es idéntico a `vfN/`
  (largo y huella SHA-256, primeros 16 dígitos):
  - ejemplo 1: `micelio-ux.js` 216.219 car., `a8e4611a6b2b9cc1`; `micelio-ux.css` 386.703 car., `2d5ca211067a48ee`;
  - ejemplo 2: `micelio-ux.js` 216.616 car., `33c8541b17b11c34`; `micelio-ux.css` 387.172 car., `710279f178cf2510`;
  - ejemplo 3: `micelio-ux.js` 216.618 car., `a8c22221b0947325`; `micelio-ux.css` 387.190 car., `44551cb0de8cb8ad`.
  Valen mientras nadie más edite esos archivos; si cambian, se rehace el reemplazo sobre lo releído en ese momento.
- Falta: que el dueño elija. Después: respaldar, publicar el ejemplo elegido, verificarlo en vivo y anotarlo en `REGISTRO.md`.
- Dato nuevo: `micelio-cafe.jumpseller.com` ahora redirige a `www.miceliocafe.cl`, así que ya no hay un carro de prueba aparte:
  el carro que se ve en el Chrome del dueño es el suyo (solo mirar).
