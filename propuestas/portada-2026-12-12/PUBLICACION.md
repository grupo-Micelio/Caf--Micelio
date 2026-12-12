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
