# Carrito emergente: PROPUESTA 16-dic (SIN publicar)
Pedido del dueño: carrito como pop-up (no barra lateral), minimalista, poco texto, con edición en el mismo panel ("corregir sin perder el pedido"); el ícono del carrito se mantiene a la derecha de la barra.

## Qué hace
- Tarjeta flotante que sale del ícono del carrito (flecha apuntando al ícono), en computador 400 px a la derecha; en celular ocupa el ancho con 12 px de margen. Reemplaza la barra lateral "Resumen del pedido" del tema.
- Cada línea: foto, nombre, precio, "250 g · Grano entero", Cambiar, cantidad y Eliminar.
- "Cambiar" abre en la misma tarjeta Formato y Molienda (opciones reales del producto). El subtotal solo cambia al guardar; mientras se edita, "Ir a pagar" queda en gris. Al guardar la línea conserva su lugar y aparece "Cambio guardado" unos segundos.
- Cerrar: X, clic fuera, Esc o "Seguir comprando". Respeta "reducir movimiento".

## Probado (maqueta inyectada sobre la tienda en vivo, carro real)
- Abrir desde el ícono en 1280 y 390; cambiar molienda (Fino → Medio → Fino); cantidad +1/−1; Eliminar. El carro quedó igual que antes de las pruebas.
- No probado: pago real; accesorios (sin opciones, no muestran "Cambiar").

## Cómo se publicaría
- CSS "CARRITO EMERGENTE 16 dic" al final de micelio-ux y script micelio-carrito-js antes de </body> (layout.liquid). No toca la barra superior ni la página /cart.
- Deshacer: borrar ambos bloques; vuelve la barra lateral del tema.
- Código: repo propuestas/carrito-2026-12-16/ (commit e8a11c4).
