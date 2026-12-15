# Lámina 2 de la portada con video de lluvia: publicado 15-dic-2026

## Qué cambió
1. Texto de la lámina (editor visual, Slider / Slide `slide-07208`):
   - Subtítulo: vacío → "Puerto Varas · Sur de Chile"
   - Título: "VISÍTANOS EN LOS TILOS 669" → "Aquí llueve, y se toma café"
   - Descripción: vacía → "Café de especialidad nacido entre bosque y lluvia, para compartir sin apuro."
   - Texto del enlace: "Cómo llegar" → "Conoce nuestra historia"
   - Enlace: Contacto (/contact) → Página Nosotros (/nosotros)
   - La foto de la tetera sigue cargada en la lámina (solo queda tapada por el video).
2. `layout.liquid` (378.210 → 382.875 caracteres):
   - CSS entre `/* ===== LÁMINA 2 VIDEO 15 dic ===== */` y `/* ===== FIN LÁMINA 2 VIDEO 15 dic ===== */`, después de FIN PORTADA SIN ETIQUETAS.
   - Script `micelio-lamina2-js` (solo en Inicio), después de `<!-- FIN VISÍTANOS 3x2 15 dic -->`, termina en `<!-- FIN LÁMINA 2 VIDEO 15 dic -->`.
3. Activos nuevos del tema: `mc-lluvia-h.mp4` (horizontal, 1,5 MB), `mc-lluvia.mp4` (vertical, 1,9 MB), `mc-lluvia-h-poster.webp`, `mc-lluvia-poster.webp`. Sin audio. El tema no aceptó el horizontal de 2,2 MB, por eso se bajó a 1,5 MB.

## Cómo funciona
- Escritorio: video horizontal cubriendo la lámina, oscurecido a la izquierda. Celular (menos de 768 px): video vertical con degradado abajo.
- El video se descarga recién cuando se llega a la lámina 2 y se pausa al salir. Antes se ve la imagen de espera.
- Con "reducir movimiento" activado no se carga el video, queda la imagen fija.

## Cómo deshacer
- Todo el diseño: en `layout.liquid` borrar el bloque CSS y el script indicados, o pegar el respaldo `respaldo-layout-2026-12-15-lamina2.txt` (activos del tema).
- Texto: en el editor visual volver a escribir los valores anteriores de la lista de arriba.

## Verificado en vivo
1920 px y 390 px: sin scroll horizontal, video reproduciendo en la lámina 2, textos y enlace /nosotros correctos, láminas 1 y 3 sin cambios.
