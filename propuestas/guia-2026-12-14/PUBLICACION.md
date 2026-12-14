# Guía "¿Qué café va contigo?" (Inicio): PUBLICADA 14-dic-2026 ~02:50 Chile

Pedido del dueño: "vamos subelo a producción." (propuesta B v4).

## Qué cambia
- Las tarjetas de la guía (custom-code-39493) se muestran como las del catálogo: rueda de sabor al frente y la bolsa al pasar el mouse, sello 89 SCA redondo en Geisha, Ficha técnica (píldora) y Agregar (ficha rápida).
- Pestañas con número de cafés e indicador que se desliza; en celular, pestañas apiladas en vertical y precio centrado. Sin chips de notas.
- El HTML del componente no se tocó: el script clona las tarjetas de la vitrina de Inicio y oculta los enlaces originales.
- El script espera a que el catálogo llene los precios (si no, sincroniza cada 250 ms) y precarga las 6 ruedas.

## Dónde está (layout.liquid, tema Beer 996583)
- CSS: bloque `/* ===== GUÍA RUEDA 14 dic ... */` … `/* ===== FIN GUÍA RUEDA 14 dic ===== */`, tras FIN FICHA TÉCNICA PÍLDORA 14 dic.
- Script: `<!-- GUÍA RUEDA 14 dic -->{% if template == 'home' %}<script id="micelio-guia2-js">…</script>{% endif %}<!-- FIN GUÍA RUEDA 14 dic -->`, tras `<!-- FIN MENÚ CELULAR 14 dic -->`.
- Código: guia-publicado.css y guia-publicado.js (commit 37f96b7). Layout final: 317.620 caracteres.

## Cómo deshacer
- Borrar los dos bloques "GUÍA RUEDA 14 dic" (CSS y script). La guía vuelve a la versión anterior, porque su HTML no cambió.
- O restaurar el activo respaldo-layout-2026-12-14-guia-rueda.txt (308.038 car., layout antes de este cambio). Ojo: deshace también lo que otros hilos hayan guardado después.

## Verificado en vivo
- 3840, 1920 y 390: 6 tarjetas con precios reales, sin scroll horizontal. Agregar abre la ficha rápida y Ficha técnica abre su ficha. Las 6 ruedas se descargan al cargar la página.
