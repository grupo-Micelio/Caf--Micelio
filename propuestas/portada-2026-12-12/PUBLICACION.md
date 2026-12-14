# Publicación portada · 12 dic 2026 ~02:15 Chile (OK del dueño: "Apliquemos estos cambios")

1. Activos subidos al tema 996583 (assets): mc-logo-sello.webp, mc-logo-palabra.webp, mc-sa100-2025.webp, mc-sa100-2026.webp.
2. layout.liquid: bloque `PORTADA 12 dic 2026` (= layout-bloque.css.liquid) al final de `<style id="micelio-ux">`, y `<script id="micelio-ux-js">` (= comportamiento.js) antes de `</body>`.
3. partials/header_logo.liquid: `mc_logo` (sello en escritorio ≥992 px, palabra MICELIO en celular, clase mc-logo-sello).
4. custom-code-97334: 4.º ítem de la franja = reconocimiento-publicar.html.
5. custom-code-39493: = custom-code-39493-publicar.html (guía A + colecciones), V60 en resize/1600/900.

Verificado en vivo a 1024, 1920 y 390 px: sin scroll lateral, 9/9 fotos de guía y colecciones cargan, pestañas funcionan, logo correcto por tamaño.

## Deshacer
- layout: borrar desde "PORTADA 12 dic 2026" hasta "FIN portada 12 dic" y el script micelio-ux-js (o usar el historial del editor de código).
- header_logo: borrar el bloque mc_logo, el `{% if mc_logo %}` de las fuentes y la clase.
- 97334: volver al ítem "Top 100 Best Coffee Shops" (web/pantallas-grandes/custom-code-97334-publicado.html).
- 39493: volver a web/mc-home-bottom.html (con enlaces /cafes y /all?sorting=position-asc).

## Paleta 1 · Bosque + crema + terracota (publicada 12 dic ~02:25 Chile, pedido de los socios)
- layout.liquid: bloque "PALETA 1 · Bosque + crema + terracota" pegado justo después de "FIN portada 12 dic", dentro de `<style id="micelio-ux">` (108760 → 112694 caracteres). Copia exacta: paleta-bosque.css (commit 74e7a35).
- Qué cambia: portada en crema #F4EFE6; vitrina de cafés sobre bosque #39433A con tarjetas #FBF8F3; precios en terracota #A84A35, 20 px en la vitrina; "Nuevo" y botones "Elegir tu café", "Ver los cafés" y "Ver café" en terracota; hojas y flor en blanco al 10 % sobre el verde.
- Alcance: el fondo crema solo en portada (body:has(#component-showcase-42961)); el precio terracota y "Nuevo" en todas las tarjetas de producto.
- Deshacer: borrar desde "/* ===== PALETA 1" hasta "/* ===== FIN paleta bosque ===== */" y Guardar.
- Verificado en vivo a 1920 y 390, sin scroll horizontal. Captura: paleta-bosque-publicada-1920.jpg.

## Terracota en todo el sitio (publicado 12 dic ~02:40 Chile, pedido del dueño)
- Mismo bloque "PALETA 1", reemplazado entero por la versión del commit fc08e66 (112694 → 115215 caracteres en layout.liquid).
- Nuevo: carrito de la barra en círculo terracota (44 px, ícono blanco 22 px, contador crema); "Agregar al Carro" de la ficha, "Proceder al pago" del carro lateral y de /cart, "Enviar" de /contact y botones de la página Mayoristas actual en terracota; precio de la ficha en terracota 26 px negrita.
- Las opciones seleccionadas (molienda, tamaño) siguen en verde: el terracota queda solo para comprar.
- Verificado en vivo: portada, ficha /huila-natural, /cart, /contact, /mayoristas y /all; ficha a 390 px sin scroll horizontal.
- Deshacer: igual que arriba (borrar el bloque PALETA 1) o volver a la versión 74e7a35 del archivo.
