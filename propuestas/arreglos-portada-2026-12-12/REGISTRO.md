# Arreglos de portada · 12 dic 2026, 10:30 (pedido del dueño con 4 capturas)

| Problema que vio el dueño | Causa medida | Arreglo |
|---|---|---|
| Botón del banner de arriba y del de abajo "roto", blanco y descuadrado | Beer rellena el botón con una capa blanca (::before) al pasar el mouse; con el botón terracota y el texto blanco, el texto desaparecía y quedaba una píldora blanca con un borde terracota | Capa blanca desactivada en botones principales; al pasar el mouse el terracota se oscurece (#8E3D2B) |
| Texto "Tostados en pequeños lotes…" cortado bajo "Cafés recién tostados" | La vitrina tiene una sombra verde de 48 px hacia arriba (código PALETA 1) que tapaba la bajada y cortaba las hojas | Encabezado por encima (z-index 2) y 40 px de aire abajo |
| Fotos de la grilla "Del grano verde a tu taza" lavadas a medias | El fundido apagaba la foto hasta transparente sobre un fondo claro antes de mostrar la siguiente; además un zoom lento movía la foto | Fundido cruzado entre dos capas (la nueva aparece sobre la anterior), fondo verde, sin zoom lento. Vale también para Visítanos y Nosotros |
| (extra) Subtítulo gris de los banners poco legible sobre la foto | Color #9CA195 sobre foto | #EEF0EC con sombra suave |

Dónde: layout.liquid, bloque `ARREGLOS PORTADA 12 dic tarde` al final de micelio-ux (tras FIN mayoristas) y, en `<script id="micelio-nosotros-js">`, el setInterval del juego de fotos (juego-fundido.js).
Largo layout.liquid: 162205 → 164772.
Deshacer: borrar el bloque CSS y volver a poner el setInterval anterior:
`setInterval(function(){k=(k+1)%list.length;var n=new Image();n.src=list[k];n.onload=function(){img.classList.add('is-out');setTimeout(function(){img.src=list[k];img.classList.remove('is-out')},700)}},4200+i*900);`
Verificado en vivo: bajada visible (termina 72 px antes del corte a 5120 px y 24 px antes a 390 px), botón sin capa blanca, 3 mosaicos de Nosotros con el fundido nuevo, 1 h1, sin imágenes rotas ni scroll horizontal.
