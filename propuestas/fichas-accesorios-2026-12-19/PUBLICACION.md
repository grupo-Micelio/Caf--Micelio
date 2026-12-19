# Fichas de equipos y filtros · propuesta A con datos dinámicos · PUBLICADA 19-dic-2026 ~00:30 Chile

OK del dueño: eligió "A · Como los cafés" en la tarjeta (00:13), pidió sobre la imagen "que sean dinamicos" (00:14) y escribió "go produccion" (00:25).

## Qué se ve
- /accesorios: cada tarjeta con marca, nombre corto, un dato, precio grande (26 px filtros, 32 px equipos) y botón "Agregar" que suma 1 al carro con la función del tema (window.addToCart). "Agotado" sale deshabilitado.
- Página de los 6 accesorios: marca, título 52 px, precio 40 px (34 en celular), tarjetas de datos que entran de a una, se destacan solas en verde cada 3,2 s y muestran su frase al tocarlas o pasar el mouse; descripción 18 px en #39433A; "Va bien con" (cafés, con foto y precio leídos de la página del café); franja de retiro en Los Tilos 669 y envíos.
- Con "reducir movimiento" no hay animación ni cambio automático.
- Los datos salen de la descripción de cada producto. Si cambia una descripción, actualizar la tabla D del script.

## Dónde está
- assets/micelio-ux.css: bloque final `/* ===== FICHAS ACCESORIOS 19 dic ===== */ … /* ===== FIN FICHAS ACCESORIOS 19 dic ===== */` (332.846 → 343.796 car.).
- assets/micelio-ux.js: bloque final `/* <script id="micelio-fichas-accesorios-js"> FICHAS ACCESORIOS 19 dic */ … /* FIN FICHAS ACCESORIOS 19 dic */` (163.488 → 172.369 car.).
- Copia del código: fichas-accesorios.css y fichas-accesorios.js en esta carpeta (y en el repo, propuestas/fichas-accesorios-2026-12-19/final/).

## Respaldos (activos del tema, verificados idénticos a lo que había)
- respaldo-micelio-ux-css-2026-12-19-fichas-accesorios.txt
- respaldo-micelio-ux-js-2026-12-19-fichas-accesorios.txt
(se leen desde https://assets.jumpseller.com/store/micelio-cafe/themes/996583/<nombre>; el editor no los abre por API)

## Deshacer
Borrar los dos bloques (de su comentario de inicio a su comentario de fin) y guardar. No usar el respaldo entero si otro hilo escribió después en esos archivos.

## Verificado en vivo
- /accesorios y los 6 productos a 2560, 1920 y 390: clases puestas, 6 tarjetas, 3 o 4 datos por producto, un solo h1, sin scroll horizontal, sin errores.
- Sin cambios en /manzanares, /cafes e Inicio.
- Compra de prueba desde la tarjeta (Filtros Chemex): entró al carro y se quitó. El carro del dueño quedó en 4 Geisha 200 g + 1 Gaseke A1 250 g.
- No probado: teléfono real, reducir movimiento.

## Pendiente del dueño
- Fotos de Filtros V60 100 u (muestra la caja de Chemex) y 50 u (sin foto).
