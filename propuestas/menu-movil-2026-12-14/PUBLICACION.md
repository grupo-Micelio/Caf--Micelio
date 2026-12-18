# Menú del celular: PUBLICADO 14-dic-2026 ~01:45 Chile

OK del dueño: eligió "C · Tarjeta flotante" en la tarjeta de decisión, y pidió los cafés "en grupos de 2 en 2".

## Qué cambió (layout.liquid del tema Beer 996583)
- CSS "MENÚ CELULAR 14 dic" ... "FIN MENÚ CELULAR 14 dic", al final de micelio-ux, tras "FIN FICHA RÁPIDA 14 dic". Todo va dentro de @media (max-width:991.98px), así que el escritorio no cambia.
- Script `<!-- MENÚ CELULAR 14 dic --><script id="micelio-menu-js">…</script><!-- FIN MENÚ CELULAR 14 dic -->`, tras "<!-- FIN FICHA RÁPIDA 14 dic -->".
- El menú queda como una tarjeta bajo la barra (que sigue visible) y no ocupa toda la pantalla. Lleva íconos, flechas y entrada escalonada, y en la tarjeta se oculta el logo.
- Los 6 cafés van en una grilla de 2 columnas, cada uno con su rueda de sabor (activos mc-mini2-<slug>.webp) y enlace a su ficha.
- Enlaces del menú sin cambios. Cerrar: botón ⊗ o tocar fuera.
- Layout: 300.208 → 305.141 caracteres.

## Respaldo y deshacer
- Activo del tema: respaldo-layout-2026-12-14-menu-movil.txt (300.208 car., el layout previo completo).
- Para deshacer, borrar los dos bloques "MENÚ CELULAR 14 dic", o pegar el respaldo completo.

## Verificado en vivo
- /all y /manzanares a 390 px: script presente, 6 cafés, abre y cierra bien.
- Portada a 1366 px: sin cambios y sin scroll horizontal.

## Ajuste 14-dic ~01:50: los cafés aparecían desfasados
- Qué veía el dueño: al abrir el menú, los cafés se veían, desaparecían a los ~280 ms y volvían recién a los ~550–750 ms. La causa fue la animación escalonada, que partía con la clase .show y no con .showing.
- Arreglo: quité las animaciones escalonadas (mcMmIn) y dejé solo la entrada de la tarjeta, con fundido y desplazamiento de 0,3 s. Ahora todo aparece junto en ~250 ms.
- El layout quedó con 304.626 caracteres. Verificado en vivo en /huila-natural a 390 px.
