# Ficha rápida del catálogo · PUBLICADO 14-dic ~01:20 Chile
Pedido del dueño (01:10): al presionar "Agregar" en Productos (web y celular) mostrar la ficha rápida en pop-up, armónica, con el diseño de molienda y el minimalismo de la ficha, enfocada a la venta. OK: "perfecto subamoslo."

## Qué cambió (layout.liquid de Beer 996583)
- CSS "FICHA RÁPIDA 14 dic" … "FIN FICHA RÁPIDA 14 dic" en micelio-ux, justo después de "FIN FICHAS CAFÉ 14 dic". Copia: ficha-rapida.css.
- Script `<!-- FICHA RÁPIDA 14 dic --><script id="micelio-ficha-rapida-js">…</script><!-- FIN FICHA RÁPIDA 14 dic -->` después de "<!-- FIN FICHAS CAFÉ 14 dic -->". Copia: ficha-rapida.js.
- NO modifica micelio-catalogo-js (hilo Kaizen): intercepta en captura el clic en `.mc-cat .mc-e-agregar` y en "Agregar al carro" de la ficha técnica, y abre su propio <dialog class="mc-fr">. La hoja antigua (.mc-e-q) queda sin usarse.

## Comportamiento
- Escritorio: ventana con foto y sello SCA a la izquierda; formato, molienda con dibujos + método sugerido, notas, perfil, "Ficha técnica" plegable, "Ver página del café". Pie fijo con cantidad y "Agregar al carro · $total".
- Celular: hoja desde abajo con miniatura; pie fijo visible.
- Molienda parte en Grano entero. Carro: Jumpseller.addProductToCart(id, cantidad, {opción: valor}) + aviso nativo (normalAddToCartCallback). Compra real NO probada (para no tocar el carro del dueño).
- Verificado en vivo: /all y /cafes a 1440, Inicio a 390; ventana abre con 7 opciones y precio correcto, sin scroll horizontal.

## Deshacer
- Borrar el bloque CSS FICHA RÁPIDA y el script micelio-ficha-rapida-js: vuelve la hoja anterior del catálogo.
- O restaurar el activo respaldo-layout-2026-12-14-ficha-rapida.txt (277.823 caracteres, layout justo antes).

## Ajuste 14-dic ~01:30 Chile: sin "Cargando…"
- Pedido del dueño: la ficha quedaba cargando antes de mostrar la información; debe venir cargada con la página.
- Causa: la ventana pedía la página del café recién al presionar "Agregar" (~0,5 s por página de ~400 KB).
- Arreglo (solo el script micelio-ficha-rapida-js): precarga de los datos de cada café al terminar de cargar la página (de a dos), también al pasar el mouse sobre una tarjeta; si ya están, la ventana se arma al instante. Si una carga falla, se reintenta al abrir.
- Verificado en vivo en /all y en Inicio: abre sin "Cargando…", con todas las opciones y el precio.
