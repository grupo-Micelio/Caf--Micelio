# Página "Editar carrito" (/cart): opción B publicada

**Fecha:** 17-dic-2026, cerca de las 21:30 (hora de Chile).
**Pedido del dueño (21:13):** la página que abre "Editar carrito" desde el pago "está feísima"; quería algo más atractivo para editar artículos.
**Elección:** el dueño tocó "B · Carrito emergente" en la tarjeta (21:28).

## Qué cambia para el cliente

- Al entrar a `/cart` (el enlace "Editar carrito" del pago lleva ahí) ya no se ve la tabla nativa del tema Beer.
- Se abre el mismo carrito emergente del resto de la tienda, centrado bajo el logo MICELIO, con fondo `#EEF0EC`.
- Ahí se cambia cantidad, formato y molienda ("Cambiar"), o se elimina el artículo. "Ir a pagar" vuelve al pago.
- Al cerrarlo (X, "Seguir comprando" o Escape) la página lleva a `/cafes`.
- Si el carrito emergente no carga en unos 9 segundos, se muestra la página nativa de siempre, para que nadie quede sin poder pagar.
- En el resto de las páginas el carrito emergente sigue igual (a la derecha, bajo el ícono del carrito).

El enlace "Editar carrito" del pago no se puede cambiar: es de Jumpseller. Por eso el cambio vive en la página `/cart`, que sí carga `layout.liquid`.

## Dónde está

Tema **Beer (996583)**, archivo `layout.liquid`. Pasó de **457.669** a **460.273** caracteres (+2.604).

1. CSS `/* ===== CARRITO PÁGINA 17 dic ===== */` … `/* ===== FIN CARRITO PÁGINA 17 dic ===== */`, justo después de `/* ===== FIN LÁMINA 3 TUESTE 17 dic ===== */`. Copia exacta: `publicado-b.css`.
2. Script `<!-- CARRITO PÁGINA 17 dic -->` con `<script id="micelio-carrito-pagina-js">` … `<!-- FIN CARRITO PÁGINA 17 dic -->`, justo después de `<!-- FIN LÁMINA 3 TUESTE 17 dic -->`. Copia exacta: `publicado-b.js`.

El script solo actúa si la página tiene `main.cart-page`; en cualquier otra página no hace nada. Usa `window.mcCarritoAbrir()` del carrito emergente publicado el 16-dic (`micelio-carrito-js`).

## Respaldo

Activo del tema `respaldo-layout-2026-12-17-carrito-pagina.txt` (457.669 caracteres, layout justo antes de este cambio). Comprobado idéntico al leerlo desde `assets.jumpseller.com/store/micelio-cafe/themes/996583/`.

## Cómo deshacer

- **Opción rápida:** en el editor de código de Beer, borrar los dos bloques "CARRITO PÁGINA 17 dic" (CSS y script) y guardar. La página `/cart` vuelve a la tabla nativa.
- **Opción completa:** pegar el contenido de `respaldo-layout-2026-12-17-carrito-pagina.txt` en `layout.liquid` y guardar.

## Revisado en vivo (17-dic, después de guardar)

- `/cart` en computador (3840 y 1440 px): carrito centrado (560 px de ancho, a 112 px del borde superior), logo arriba, contenido nativo oculto, 5 líneas del carro, "Ir a pagar" apunta al pago del carro.
- `/cart` en celular (390 px): carrito a lo ancho con 8 a 12 px de margen, logo arriba, sin scroll horizontal.
- `/cafes`: el carrito emergente se abre en su lugar de siempre (a la derecha, 400 px) y no recibe la clase de `/cart`. Escape lo cierra sin cambiar de página.
- Cierre en `/cart` → `/cafes`: probado en copia de prueba (antes de publicar), reemplazando la navegación por una marca.
- Sin errores en la consola en `/cart` ni en `/cafes`.
- El carro real del dueño no se tocó (no se agregó, cambió ni eliminó nada).

Captura: `en-vivo-carrito-web-y-celular.jpg` (en los archivos del proyecto, carpeta `web/carrito-pagina-2026-12-17/`).

## No probado

- Teléfono real y Safari de iPhone.
- Carro vacío en `/cart` (debería mostrar el carrito emergente vacío).
- Un pago real.
