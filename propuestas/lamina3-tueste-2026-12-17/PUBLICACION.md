# Tercera lámina del slider de Inicio: video del tostador (publicada 17-dic-2026, ~21:05 Chile)

Pedido del dueño (17-dic 20:35, 20:44 y 20:53): rehacer la tercera lámina con su video del tostador, "zoom al grano", a pantalla completa como las otras láminas, textos abajo a la izquierda y una frase original guiada por los insights del análisis (no repetir tostaduría, orígenes, recién tostado ni Colombia). En la tarjeta eligió la frase "Dando vueltas" (20:58).

## Qué cambió

1. **Activos nuevos del tema Beer (996583)**, verificados idénticos byte a byte:
   - `mc-tueste-h.mp4` 1440x720 (recorte 576x288 del video estabilizado, al grano), 1.680.604 bytes
   - `mc-tueste-v.mp4` 432x720 (celular), 1.491.680 bytes
   - `mc-tueste-h-poster.webp` 109.324 bytes y `mc-tueste-v-poster.webp` 58.474 bytes
2. **layout.liquid**: 452.505 → 457.669 caracteres.
   - CSS `/* ===== LÁMINA 3 TUESTE 17 dic ===== */` justo después de `/* ===== FIN SLIDER INICIO 17 dic ===== */` (copia en `lamina3.css`).
   - Script `<!-- LÁMINA 3 TUESTE 17 dic --> <script id="micelio-lamina3-js">…</script> <!-- FIN LÁMINA 3 TUESTE 17 dic -->` justo después de `<!-- FIN SLIDER INICIO 17 dic -->` (copia en `lamina3.js`).
3. **Editor visual, componente slide-24231** (Slider / Slide):

| Campo | Antes | Ahora |
|---|---|---|
| Subtítulo | (vacío) | Para quien ya nos probó |
| Título | ORÍGENES DE COLOMBIA Y RUANDA, CON NOMBRE Y FINCA | ¿Te quedó dando vueltas, ese café del sur? |
| Descripción | (vacía) | Pídelo de nuevo y te lo llevamos a cualquier rincón de Chile. |
| Texto del enlace | Ver los cafés | Volver a mi café |
| Enlace | Categoría Cafés (/cafes) | sin cambio |

## Cómo funciona

- El video se crea solo cuando la lámina queda activa y se pausa al salir (MutationObserver sobre `swiper-slide-active`). Celular (menos de 767 px) usa el vertical; computador el horizontal.
- Sin video con `prefers-reduced-motion: reduce`: queda el póster.
- El título se parte en la primera ", " y la segunda parte va en negrita, como las láminas 1 y 2.
- Zoom lento 1 → 1,05 en 18 s, degradado oscuro a la izquierda (web) y abajo (celular) para leer el texto.

## Verificado en vivo (17-dic ~21:05)

- 2844 px: subtítulo, título en dos líneas con negrita, descripción y botón; título alineado a 807 px del borde, igual que las láminas 1 y 2; `mc-tueste-h.mp4` reproduciéndose al llegar a la lámina.
- 390 px (iframe con `/`): `mc-tueste-v.mp4` reproduciéndose, texto a 22 px del borde, sin scroll horizontal.
- Paso automático y flechas siguen funcionando. Sin errores de consola.
- Captura: `/mnt/project-files/web/lamina3-tueste-2026-12-17/en-vivo-lamina3-web-y-celular.jpg`.

## Cómo deshacer

- **Solo el video y el estilo:** en el editor de código, `layout.liquid`, borrar los dos bloques "LÁMINA 3 TUESTE 17 dic" (CSS y script) y guardar. La lámina vuelve a mostrar su foto anterior.
- **Todo el layout tal como estaba antes:** pegar el activo `respaldo-layout-2026-12-17-lamina3.txt` (452.505 caracteres, verificado idéntico) en `layout.liquid` y guardar.
- **Textos:** en el editor visual, Slider / Slide (slide-24231), reponer los valores de la columna "Antes" y guardar.
- Los 4 activos `mc-tueste-*` pueden quedarse; sin el script nadie los carga.

## Pendiente

- El video viene de WhatsApp (576x768) y en pantallas muy anchas se ve blando. El original del teléfono se vería más nítido; si el dueño lo comparte, se reemplazan los mismos 4 archivos.
- No probado: teléfono real y Safari de iPhone.
