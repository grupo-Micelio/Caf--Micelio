# Contacto (/contact): opción C publicada, 17-dic-2026 ~22:40 Chile

Pedido del dueño (22:19): "me gusta la propuesta C, pero cárgala con esta nueva imagen. No, elimina los subtextos."

## Qué quedó en vivo
- Foto nueva de la casa azul de borde a borde (sin texto encima), con la tarjeta "Estamos cerca." montada sobre su borde inferior.
- Línea bajo el título: "Escríbenos, agenda una reunión o pasa por un café."
- 4 botones redondos sin subtextos: Instagram, WhatsApp, Agenda tu reunión, Cómo llegar. Al pasar el mouse se pintan terracota.
- Cierre "Únete a la red de Micelio" igual al de Inicio, con la red de hifas animada, botón "Síguenos en Instagram".
- Celular: foto 4:5 (recorte vertical con el letrero), botones de 62 px.

## Dónde está
| Pieza | Lugar |
|---|---|
| HTML | Editor visual > Contacto > Código personalizado (custom-code-47097) = `publicado-c.html` |
| CSS | `layout.liquid`, dentro de micelio-ux, bloque `CONTACTO 17 dic` justo después de `FIN CARRITO PÁGINA 17 dic` = `publicado-c.css` |
| JS | `layout.liquid`, `<script id="micelio-contacto-js">` justo después de `<!-- FIN CARRITO PÁGINA 17 dic -->` = `publicado-c.js` (incluye su propia copia del dibujo de la red del cierre, porque el de Inicio solo corre en la plantilla home) |
| Fotos | Activos del tema: `mc-ct-casa-c-h.webp` (2336x1314, web) y `mc-ct-casa-c.webp` (1080x1350, celular) |

layout.liquid pasó de 460.273 a 469.145 caracteres. El Código personalizado pasó de 8.996 ("CONTACTO v2 · 17 dic" del dueño) a 3.887.

## Respaldos (activos del tema 996583, verificados idénticos)
- `respaldo-layout-2026-12-17-contacto.txt` (460.273, layout antes de este cambio)
- `respaldo-custom-code-47097-2026-12-17-contacto.txt` (8.996, la versión "CONTACTO v2" del dueño)

## Cómo deshacer
1. Editor visual > Contacto > Código personalizado: pegar el contenido de `respaldo-custom-code-47097-2026-12-17-contacto.txt` y Guardar. Vuelve "CONTACTO v2" (trae su propio CSS en línea).
2. Opcional: en `layout.liquid` borrar el bloque `/* ===== CONTACTO 17 dic ===== */ … /* ===== FIN CONTACTO 17 dic ===== */` y el bloque `<!-- CONTACTO 17 dic --> … <!-- FIN CONTACTO 17 dic -->`. Sin la sección no hacen nada, así que el paso 1 basta.

## Verificado en el sitio publicado
- 1440, 2560 y 390 px: clase `mc-cx2 mc-cx2--c mc-js is-in`, sin scroll horizontal, datos y mapa nativos ocultos, foto correcta en cada tamaño, red del cierre dibujada, 5 enlaces abren en pestaña nueva (Instagram x2, WhatsApp, agenda, Google Maps), un solo h1, sin errores en consola.
- Inicio: su cierre sigue dibujando la red (el script nuevo no corre fuera de Contacto).
- Arreglo hecho en la prueba: la red de fondo le pone `z-index:2` a la foto (`.mc-red-z`) y tapaba el título de la tarjeta; `.mc-cx2 .mc-cx2__txt{z-index:3}`.

## No probado
- Teléfono real y "reducir movimiento" en vivo.
