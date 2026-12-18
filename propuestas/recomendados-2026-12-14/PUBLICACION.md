# "También te puede gustar" en las fichas: propuesta A PUBLICADA 14-dic-2026 ~12:40 Chile

El dueño eligió "A · Como el catálogo" en la tarjeta ("¿Cuál propuesta ... aplico en las fichas?").

## Qué hace
- En cada ficha de producto, la sección nativa #theme-section-recommended-products-1 queda oculta (hidden) y en su lugar se muestran:
  - "Sigue explorando / También te puede gustar" con 4 cafés en las mismas tarjetas de Productos (Ficha técnica y Agregar con ficha rápida). Primero van los cafés que recomienda Jumpseller y se completa con los demás, sin el café de la página. Hay un botón "Ver todo el catálogo".
  - "Para prepararlo / Accesorios": los accesorios que recomienda Jumpseller y tienen foto. Si son menos de 3, se completan con los de /all al acercarse a la sección (una sola carga de /all).
- Celular: los cafés van de 2 en 2 y los accesorios en una fila deslizable.

## Dónde está (layout.liquid, Beer 996583)
- CSS "RECOMENDADOS 14 dic", tras FIN PIE CELULAR 14 dic (recomendados.css).
- Script `<!-- RECOMENDADOS 14 dic -->{% if template == 'product' %}<script id="micelio-rec-js">…</script>{% endif %}<!-- FIN RECOMENDADOS 14 dic -->`, justo antes de `<!-- CATÁLOGO BOTONES 13 dic -->`. DEBE ir antes de micelio-catalogo-js y micelio-ficha-rapida-js: ambos solo se activan si al cargar ya hay tarjetas .mc-cat.
- Café nuevo: sumarlo a la lista C de recomendados.js (slug, nombre, origen, foto, alt).
- Layout: 334.262 caracteres. Respaldo: activo respaldo-layout-2026-12-14-recomendados.txt (326.998 car.).

## Deshacer
Borrar el bloque CSS y el script "RECOMENDADOS 14 dic". La sección nativa vuelve a verse sola.

## Verificado en vivo
/huila-natural a 1920 y /geisha-montana-azul a 390: 4 cafés con precio real, 3 accesorios y sin scroll horizontal. Agregar abre la ficha rápida y Ficha técnica abre su ficha.

Dato pendiente del admin: Filtros V60 100 u. tiene la foto de la caja Chemex y Filtros V60 50 u. no tiene foto (por eso queda fuera de la fila).
