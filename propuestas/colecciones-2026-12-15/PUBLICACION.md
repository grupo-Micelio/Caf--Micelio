# "Nuestras colecciones" (Inicio) · PUBLICADO 14-dic-2026 ~23:30 (Chile)

OK del dueño: "GO publica".

## Qué cambió
- Sin etiquetas "01 · Tostaduría / 02 · En casa / 03 · Negocios" ni textos descriptivos: cada tarjeta tiene foto, título y botón.
- Título "Café en grano y molido" pasó a "Nuestros cafés" (los tres títulos en una línea).
- Fotos (activos del tema): cafés `mc-f-tostado-b.webp`, métodos `mc-f-v60.webp`, mayorista `mc-panel-tueste.webp`.
- "Solicitar cotización" va a `/mayoristas#mxb-contacto` (sección "Hablemos", con el formulario).
- Diseño: tarjetas iguales 4:5, sombra, raya terracota bajo el título, botón terracota en cafés, entrada escalonada y realce al pasar el mouse. Celular mantiene el carrusel. Respeta prefers-reduced-motion.

## Dónde está
- HTML: Editor visual > Inicio > `custom-code-39493`, sección `.mc-colec`.
- CSS: `layout.liquid`, en micelio-ux, bloque `COLECCIONES 15 dic` … `FIN COLECCIONES 15 dic` (después de `FIN GRILLA OCULTA 15 dic`).
- JS: `layout.liquid`, `<script id="micelio-colecciones-js">` en `{% if template == 'home' %}` antes de `</body>`.
- layout.liquid: 365.418 caracteres.

## Respaldos (activos del tema)
- `respaldo-custom-code-39493-2026-12-15.txt`: HTML original (con etiquetas, textos y fotos anteriores).
- `respaldo-layout-2026-12-15-colecciones.txt`: layout antes de este cambio.

## Cómo deshacer
1. Pegar `respaldo-custom-code-39493-2026-12-15.txt` en custom-code-39493 y guardar.
2. En layout.liquid, borrar el bloque CSS `COLECCIONES 15 dic` y el script `micelio-colecciones-js`.

## Verificado en vivo
1920 y 390 px, sin scroll horizontal; los tres enlaces responden 200.
