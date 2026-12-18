# Catálogo compacto en celular: PUBLICADO 14-dic-2026 ~01:55 Chile

Pedido del dueño: "las fichas están muy alargadas, lo puedes ajustar y comprimir mas, en los cátalos de productos y la pagina de inicio".

## Qué cambió
Se agregó el bloque CSS "CATÁLOGO COMPACTO 14 dic" en layout.liquid, al final de micelio-ux, después de "FIN MENÚ CELULAR 14 dic". Solo se aplica hasta 575 px de ancho; tablet y escritorio quedan igual.

- **Foto:** pasa de 3:4 a cuadrada y la bolsa se sigue viendo entera.
- **Título:** sin la altura reservada para dos líneas.
- **Espacios:** menos márgenes en la tarjeta y en el pie, y el sello de "Ficha técnica" baja a 26 px.
- **Notas:** una sola fila de etiquetas.
- **Botón Agregar:** 38 px de alto.

Resultado: la tarjeta de café a 390 px baja de ~522 a ~370 px (−30%), en /all y en Inicio. A 1366 px no hay cambios ni scroll horizontal.

## Respaldo y deshacer
- Activo del tema: respaldo-layout-2026-12-14-catalogo-compacto.txt (304.626 car.).
- Para deshacer, borrar el bloque. El layout quedó con 305.756 car.

## Botón "Ficha técnica" en píldora: PUBLICADO 14-dic ~02:05 Chile
- Pedido del dueño: "ponlo aquí la ficha técnica" (en el espacio bajo las notas) y redondeado. Eligió la A (píldora suave) y pidió: "Alárgalo para que se alinee con el carrito. Aplica esto mismo en las versiones web productos e inicio".
- Bloque CSS "FICHA TÉCNICA PÍLDORA 14 dic" tras FIN CATÁLOGO COMPACTO, para todas las pantallas. .mc-e-cab pasa a display:contents y la ficha va en order:1 con margin-top:auto, bajo las notas y sobre el precio. Es una píldora del ancho de la tarjeta con la rueda de sabor, "Ficha técnica" y "›"; en Geisha el fondo es blanco al 12 %.
- En celular la píldora mide lo mismo que Agregar (147 px a 390). En computador ocupa todo el ancho de la tarjeta.
- Sigue abriendo la ficha emergente (dialog .mc-e-ficha), verificado en vivo.
- Respaldo: activo respaldo-layout-2026-12-14-ficha-pildora.txt (305.756 car.). El layout quedó con 307.919 car. Para deshacer, borrar el bloque.
- 02:05 ajuste ("no tan largo, acórtalo para web"): desde 576 px la píldora usa el largo de su texto (align-self:flex-start), en el mismo lugar. En celular sigue del ancho de Agregar. El layout quedó con 308.038 car.
