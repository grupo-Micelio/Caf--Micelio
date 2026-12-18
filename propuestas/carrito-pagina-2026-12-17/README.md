# Página del carrito (/cart): 3 propuestas, SIN PUBLICAR (17-dic-2026)

Pedido del dueño (17-dic 21:13): "una propuesta más atractiva al momento de editar los artículos", porque el enlace "Editar carrito" del pago lleva a https://www.miceliocafe.cl/cart, que "está feísimo".

Hallazgo: /cart es la plantilla de carro del tema Beer y carga `layout.liquid`, así que se puede cambiar desde el tema (CSS y un script), sin tocar el pago de Jumpseller. El enlace "Editar carrito" del pago no se puede cambiar, pero la página a la que lleva sí.

Las pruebas se hicieron inyectando estos archivos en iframes de /cart (1440 y 390 px) con el carro real de la sesión del dueño, sin tocar botones: no se cambió el carro ni se guardó nada.

| Opción | Archivos | Qué hace |
|---|---|---|
| A · Como tu carrito | `opcion-a.css` + `comun.js` | Dos columnas: tarjetas blancas por café con chips de molienda y tamaño, cantidad en píldora; a la derecha un "Resumen" fijo con "Ir a pagar" en terracota y el cotizador de envío plegado. En celular, barra fija abajo con total y botón. |
| B · El mismo carrito emergente | `opcion-b.css` + `opcion-b.js` | En /cart se abre el carrito emergente publicado el 16-dic, centrado bajo el logo. Trae "Cambiar" (molienda y formato) en la misma tarjeta. Cerrar lleva a /cafes. Sin cotizador de envío: dice "Despacho se calcula al pagar". |
| C · Una sola columna | `opcion-c.css` + `comun.js` | Una tarjeta tipo boleta, centrada: lista con líneas punteadas, totales abajo y botón ancho. |

`comun.js` cambia solo textos (Tu carrito, Ir a pagar, chips sin "Molienda:" ni "Tamaño:", nota de retiro gratis en Los Tilos 669) y pliega el cotizador.

Captura comparativa: `/mnt/project-files/web/carrito-pagina-2026-12-17/propuestas-carrito-A-B-C.jpg`.

## Al publicar la elegida

- CSS al final del bloque MICELIO-UX de `layout.liquid` (con su comentario de inicio y fin), envuelto para que solo actúe en /cart: agregar `mc-cpA` (o B, C) al `<html>` desde el script cuando exista `main.cart-page`.
- Script como `<script id="micelio-carrito-pagina-js">` después de micelio-carrito-js.
- Respaldo del layout como activo del tema antes de guardar; verificar a 1440, 2560 y 390 px; probar cantidad, eliminar y, en B, "Cambiar".
