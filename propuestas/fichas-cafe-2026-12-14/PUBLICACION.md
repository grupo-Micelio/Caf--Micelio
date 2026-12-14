# Fichas de café · PUBLICADO 14-dic ~01:10 Chile
Pedido del dueño: "me gusta aplica los cambios." (propuesta B v2, con sus comentarios: "saca los sku", "que destaque, presenta la misma tipografia primium", "saca el texto").

## Qué cambió (layout.liquid de Beer 996583)
- CSS: bloque "FICHAS CAFÉ 14 dic" … "FIN FICHAS CAFÉ 14 dic" al final de micelio-ux, justo después de "FIN FRANJA ICONOS 14 dic". Copia: fichas-publicado.css.
- Script: `{% if template == 'product' %}<script id="micelio-fichas-js">…</script>{% endif %}<!-- FIN FICHAS CAFÉ 14 dic -->` después de "<!-- FIN CATÁLOGO BOTONES 13 dic -->", antes de </body>. Copia: fichas-publicado.js.
- Las descripciones de los productos en el admin NO se tocaron: el script solo oculta o reordena en pantalla.

## Efecto
- Todas las fichas de producto: sin migas (franja blanca) ni SKU; galería fija al bajar en escritorio; selectores como tarjetas.
- Solo cafés (opción Molienda o .mc-ficha): molienda con dibujos animados y método sugerido; bolsita por tamaño; texto de descripción oculto (queda en el HTML); notas + 4 tarjetas (Origen, Altitud, Proceso, Ideal para) + "Ficha técnica completa y recetas" plegable; sello SCA grande junto al nombre.
- Micorriza (sin ficha): chips de "Ideal para" + "La historia de este café" plegable.
- Accesorios: sin cambios de contenido.
- Verificado en vivo 14-dic: 6 cafés + AeroPress Clear + Kit V60 a 1920 y 390, sin scroll horizontal. Capturas 6-publicado-1920.jpg y 7-publicado-390.jpg.

## Deshacer
- Borrar el bloque CSS FICHAS CAFÉ y el script micelio-fichas-js, o restaurar el layout completo desde el activo respaldo-layout-2026-12-14-fichas.txt (layout justo antes del cambio, 261.805 caracteres).
