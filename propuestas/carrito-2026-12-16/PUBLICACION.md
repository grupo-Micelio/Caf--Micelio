# Carrito emergente: PUBLICADO 16-dic ~19:30 Chile
OK del dueño: eligió "Publicar así" en la tarjeta de decisión (19:21).

## Qué hace
- El ícono del carrito (a la derecha de la barra, sin moverlo) abre una tarjeta flotante "Tu carrito" en vez de la barra lateral del tema. Computador: 400 px bajo el ícono. Celular: ancho completo con 12 px de margen.
- Línea: foto, nombre, precio, "250 g · Grano entero", Cambiar, cantidad, Eliminar.
- "Cambiar" abre Formato y Molienda en la misma tarjeta. El subtotal cambia solo al guardar; mientras se edita, "Ir a pagar" queda en gris. La línea conserva su lugar y aparece "Cambio guardado" unos segundos.
- Cierra con X, clic fuera, Esc o "Seguir comprando". Respeta "reducir movimiento".

## Dónde está (layout.liquid 412.008 → 433.416 car.)
- CSS "CARRITO EMERGENTE 16 dic" tras "FIN ILUSTRACIONES VISIBLES 16 dic" en micelio-ux.
- Script micelio-carrito-js justo antes de </body>.
- Código: repo propuestas/carrito-2026-12-16/ (commit db7e080).
- No toca la barra superior, la página /cart ni el pago.

## Deshacer
Borrar los dos bloques "CARRITO EMERGENTE 16 dic" (vuelve la barra lateral del tema) o restaurar el activo respaldo-layout-2026-12-16-carrito.txt (412.008 car.).

## Verificado en vivo
- /all a 1280 y /huila-natural a 390: el ícono abre la tarjeta y la barra lateral del tema no aparece.
- En 390: cambiar molienda (Fino → Grueso → Fino), +1 y −1 en cantidad con el contador de la barra al día. El carro quedó igual que antes (5 unidades, $84.450).
- Primera publicación no se activó: el script corría antes de que cargara Jumpseller (scripts con defer). Corregido con reintento; segunda publicación verificada.
- No probado: pago real, línea de accesorio (sin opciones, no muestra "Cambiar"), carro vacío.
- Al agregar un café desde la ficha rápida el carrito NO se abre solo (así lo eligió el dueño); solo sube el contador.
