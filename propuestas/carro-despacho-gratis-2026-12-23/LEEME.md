# Carro emergente: incentivo para llegar al despacho gratis (maqueta, 23 y 24-dic-2026)

Estado: MAQUETA. Nada de esto está publicado en la tienda. Falta que el dueño elija una opción.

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

- `opcion-A-hilo-con-ideas.png`, `opcion-B-un-cafe-recomendado.png`, `opcion-C-subir-de-formato.png`: capturas de la tienda real
  (www.miceliocafe.cl) con la maqueta montada sin guardar, sobre el carro del dueño ($42.980), en computador y en celular (390 px).
  La vista "al completar" de la A es una simulación: al carro no se le agregó nada.
- `opcion-A-animacion.gif`: la opción A en movimiento, grabada en una copia local del carro que usa los estilos y scripts reales del tema.
- `opcion-A-pagina-completa-computador.jpg`: la página completa con la opción A.
- `maqueta/mc-envio.css` y `maqueta/mc-envio.js`: el código de las tres opciones.
  Mismo código en el repositorio: `propuestas/carro-despacho-gratis-2026-12-23/maqueta/` (rama `claude/project-thread-pyeflw`,
  commit `d1882799126d4b5d65770f460d531bae37d9c4af`).

## Réplica local del carro (para probar toques sin tocar el carro real)

`replica-carro.tar.gz` trae una página de prueba que carga los estilos y scripts reales del tema (copia del 24-dic) con una tienda
de utilería en memoria. Medida contra la tienda: el carro calza al píxel (400 x 461 en computador, 366 x 453 a 390 px).
Necesita Node con Playwright y Chromium.

- `node arnes.js --ancho=390 --alto=844 --dpr=2 --movil=1 --variante=A --carro=dueno --salida=x.png --panel=1`
  (carros: dueno, uno, tres, kilo, logrado, vacio; `--maqueta=0` muestra el carro como está hoy; `--eval="js"` para tocar algo antes de la captura).
- `node film.js` filma la opción A en cámara lenta y deja los cuadros en `film/`; el GIF se arma con ffmpeg.
- `tema/micelio-ux.js` es la copia local con la línea nueva en `pintar()`; `tema/micelio-ux.orig.js` es el script tal como está publicado.
- Si el tema cambió, volver a bajar `micelio-ux.css` y `micelio-ux.js` con la versión que trae el `<head>` de la tienda
  (sin el parámetro de versión, el servidor puede entregar una copia vieja).

## Cómo se usa la maqueta

- Se elige con `window.MC_ENVIO_VARIANTE = 'A' | 'B' | 'C'` y se pinta con `window.mcEnvio(carro, raiz, api)`.
- Con `window.MC_ENVIO_SOLO_VER = true` los botones no agregan nada (para mostrarla sobre el carro real).

## Para publicar la opción elegida (pendiente del OK del dueño)

1. Dejar en el script solo la opción elegida.
2. Sumar el estilo al final de `assets/micelio-ux.css` y el script al final de `assets/micelio-ux.js` (con respaldo previo).
3. Una línea en `pintar()` del carrito emergente (bloque "CARRITO EMERGENTE 16 dic") que llame a `window.mcEnvio(c, raiz, {recargar: cargar})`.
4. Revisar en vivo en computador y a 390 px, y dejar el registro con el modo de deshacer.

## Límites conocidos

- El mínimo ($49.000) está escrito en el script: si cambia en Jumpseller, hay que cambiarlo también ahí.
  El carro no entrega ese dato (el aviso nativo del tema solo se llena después de cotizar un envío).
- Filtros V60 de 50 unidades ($6.200) está agotado: el accesorio más barato que completa es el de 100 unidades ($13.200).
- Probado en la copia local (carros de $14.490, $42.980, $43.470, $43.990 y $60.970) y montado sobre la tienda real sin guardar.
  No probado: teléfono real, cupones, el carro centrado de /cart, un accesorio ya puesto en el carro, ni un agregado real desde la tienda.
