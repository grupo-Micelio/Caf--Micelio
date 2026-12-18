# Página de cafés (/all y /cafes): 3 propuestas, 17-dic-2026 (SIN PUBLICAR)

Pedido del dueño (22:42 Chile): alinear la tipografía con las otras páginas, dejar solo "Elige mi café" con el color del sitio,
cambiar el subtexto de "Elige tu café", sacar "Más formas de comprar", sumar "Ver todos los accesorios" y repensar
"Tu café de siempre" con WhatsApp (por kilo, vuelve a tu café) y Mayoristas (cafeterías y oficinas). Pidió al menos 3 propuestas.

## Común a las tres (comun.css)
- Tipografía de Inicio y Contacto: sobretítulo 12 px 700 en mayúsculas espaciadas, títulos Lato 700 a 28 px (24 en celular), bajadas 16 px #667667.
- Portada: un solo botón "Elige mi café" en terracota #A84A35 (como "Agregar" y el cierre de Inicio); sale "Ver catálogo completo".
- "Más formas de comprar" oculto (Compra por kilo sin definir; Cafeterías va en el cierre).
- Accesorios: enlace "Ver todos los accesorios →" a la derecha del título (debajo en celular).
- Sale la tarjeta Geisha del cierre (repite el catálogo).
- WhatsApp con texto prellenado "(Cafés)"; Cafeterías y oficinas a /mayoristas.

## Diferencias
| | Portada | Subtexto "Elige tu café" | Cierre |
|---|---|---|---|
| A | foto a la derecha que se funde con el verde (como hoy, ordenada) | Frutal, dulce o floral: abre la ficha técnica y compara antes de elegir. | una línea + 2 botones: "Compra por kilo" (WhatsApp) y "Cafeterías y oficinas" |
| B | foto de borde a borde, textos abajo a la izquierda (como las láminas de Inicio) | ¿Lo probaste en la cafetería? Llévatelo a casa, en grano o molido. | franja oscura con la red animada (como "Únete a la red"), botón "Escríbenos al WhatsApp" + enlace "¿Cafetería u oficina? Canal mayorista" |
| C | franja verde corta con la foto enmarcada y redondeada; los cafés aparecen antes | Para tu casa o para regalar: elige origen, formato y molienda. | 3 botones redondos como en Contacto: Compra por kilo, Vuelve a tu café (WhatsApp), Cafeterías y oficinas |

## Para publicar (falta elección)
- custom-code-66931 = hero-<x>.html; custom-code-55376 = cierre-<x>.html; en 18819 cambiar el texto del subtítulo y sumar
  `<a class="mc-accs__todos" href="/accesorios">Ver todos los accesorios →</a>` dentro de `.mc-cat__head--fila`.
- layout.liquid: comun.css + <x>.css como bloque "CAFÉS PÁGINA 17 dic" en micelio-ux. B además necesita cierre.js (red del cierre).
- Hoy NO existe una página de accesorios (/accesorios da 404; /all es esta misma página). Crear la categoría "Accesorios" en Jumpseller
  con los 6 accesorios, y ocultar ahí los bloques de cafés (18819 y 55376) que comparten la plantilla Categoría.
- La red de fondo reconoce .mc-hero como portada (la sección conserva esa clase).
