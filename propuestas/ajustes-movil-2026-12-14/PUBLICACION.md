# Ajustes del celular, 14-dic-2026 ~12:30 Chile

Pedido del dueño (11:57): 6 puntos en la versión de celular.

## Publicado (puntos 1 a 4), bloque "AJUSTES CELULAR 14 dic" en micelio-ux, después de FIN GUÍA RUEDA 14 dic
1. Ficha técnica (pop-up, ≤575 px): ahora se desplaza la ventana completa, y la imagen sube junto con el texto. La ✕ queda fija arriba y "Agregar al carro" queda fijo abajo.
2. "Ver ficha completa": es una píldora redondeada en todas las pantallas (en el celular ocupa todo el ancho).
3. "Compartir este producto": texto y borde verde oscuro en todas las pantallas. El tema lo forzaba a blanco, así que lleva !important.
4. Geisha en Inicio (≤575 px): solo el círculo 89 SCA. El texto "Edición Reserva" sigue en el HTML, pero queda oculto.
- Código: arreglos.css. Layout: 320.763 caracteres.
- Deshacer: borrar el bloque "AJUSTES CELULAR 14 dic", o restaurar el activo respaldo-layout-2026-12-14-ajustes-movil.txt (317.620 caracteres).

## Propuesta sin publicar (puntos 5 y 6)
- propuesta.css: "FORMAS MINIMAL 14 dic" (tarjetas de 2 columnas con ícono en círculo, título y enlace, sin el texto largo, que queda oculto). También "PIE CELULAR 14 dic" (logo arriba, botones Contacto e Instagram, dirección con ícono y legales centrados; se oculta el "Contacto" repetido).
- propuesta.js: agrega los íconos al pie y marca las columnas.
- Captura: project-files/web/ajustes-movil-2026-12-14/2-propuesta-formas-y-pie-390.jpg

## 12:15: barra de la ficha oculta y sello más pequeño
- La ficha técnica del celular sigue desplazándose, pero sin barra visible. El sello 89 SCA mide 34 px y es igual en todas las tarjetas .mc-cat del celular. Layout: 320.888 caracteres.

## PUBLICADO 12:20 (OK del dueño: "perfecto vamos a publicarlo."): puntos 5 y 6
- CSS de propuesta.css (commit 7ce4b94): bloques "FORMAS MINIMAL 14 dic" y "PIE CELULAR 14 dic", tras FIN AJUSTES CELULAR 14 dic.
- Script `<!-- PIE CELULAR 14 dic --><script id="micelio-pie-js">…</script><!-- FIN PIE CELULAR 14 dic -->` tras `<!-- FIN GUÍA RUEDA 14 dic -->`, en todas las páginas. Pone íconos en los enlaces del pie (también en computador) y cambia "Síguenos en Instagram" por "Instagram" (aria-label completo). En el celular oculta el "Contacto" repetido.
- Layout: 326.998 caracteres. Respaldo: activo respaldo-layout-2026-12-14-formas-pie.txt (320.888 car.).
- Deshacer: borrar los dos bloques de CSS y el script.
