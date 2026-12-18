# Red de micelio: PUBLICADA 14-dic ~18:55 Chile
Pedido del dueño: "Vamos con la recomendación A. Sin embargo, no agregues la red dentro de las portadas en ningún dispositivo... que la red comience desde bajo la portada hacia adelante, con las tarjetas limpias en todas las fichas."

## Qué hace
- Fondo animado de hifas (código del dueño, ajustado) en todas las páginas del tema, desde el borde inferior de la portada: .theme-slider (Inicio), .mc-hero (/all, /cafes), .mc-ab-hero (/nosotros), .mxb-hero (/mayoristas), .mc-ct-hero (/contact). Fichas de producto: desde arriba (no tienen portada).
- Tarjetas, fotos y botones quedan por encima y sin líneas: el script sube cada bloque con fondo o imagen (clases mc-red-encima / mc-red-z) y no dibuja dentro de sus rectángulos (también en tarjetas translúcidas).
- Crece a medida que se baja; se pausa con la pestaña oculta; "reducir movimiento" la dibuja de una vez sin animar.
- Celular: 60 hifas, densidad 4; computador: 110 hifas, densidad 5.

## Dónde está (layout.liquid, 334.262 → 346.256 car.)
1. CSS "RED MICELIO 14 dic" ... "FIN RED MICELIO 14 dic" tras "FIN RECOMENDADOS 14 dic" en micelio-ux.
2. `<!-- RED MICELIO 14 dic --><div id="micelio-red">…<!-- FIN RED MICELIO 14 dic -->` justo después de la etiqueta <body>.
3. `<!-- RED MICELIO 14 dic --><script id="micelio-red-js">…</script><!-- FIN RED MICELIO 14 dic -->` antes de </body>.
Código: repo propuestas/red-micelio-2026-12-14/red.css y red.js (commit 5164b37).

## Deshacer
Borrar los tres bloques marcados "RED MICELIO 14 dic", o restaurar el activo respaldo-layout-2026-12-14-red-micelio.txt (334.262 car.).

## Verificado en vivo
/all a 1280 y / a 390: portada sin líneas (clip desde 679 y 792 px), tarjetas limpias, sin scroll horizontal, "Agregar" abre la ficha rápida.
Probado antes de publicar: Inicio, /all, /huila-natural, /nosotros, /mayoristas en 1280 y 390.

## Para el futuro
- Página nueva con portada: sumar su clase a AJUSTES.portadas en micelio-red-js.
- Si un bloque queda con líneas encima, agrégale la clase "micelio-encima".
