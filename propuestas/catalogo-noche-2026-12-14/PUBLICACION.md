# Catálogo noche: PUBLICADO 14-dic ~19:50 Chile
Pedido del dueño (19:30): mapa en "Retiro gratis en Puerto Varas"; segunda imagen al pasar el mouse (también en celular) en Productos, Inicio y "También te puede gustar"; quitar el "PTS SCA" en todos los catálogos, Geisha incluida; en "¿Qué café va contigo?" solo la tabla, sin otra imagen.

## Qué hace
1. Segunda foto = imagen 2 de la galería de cada café (reverso de la bolsa, cdnx 85545726 Geisha, 85540325 Manzanares, 85542655 Huila, 85543720 Micorriza, 85544163 Gaseke, 85545013 Decaf). Computador: aparece al pasar el mouse. Celular (sin mouse): alterna frente y reverso cada ~3,5 s mientras la tarjeta se ve; con "reducir movimiento" no se alterna. En celular el reverso va a escala 1,2 para calzar con el frente.
2. Ocultos .mc-sello-mini, .mc-sello-h1 y .mc-ficha-sello (todas las fichas y tarjetas). En celular la etiqueta de Geisha (que solo era el círculo) se oculta. Textos "Edición Reserva · 89 SCA" quedan "Edición Reserva".
3. Guía: la tabla de sabor ya no se cambia por la bolsa al pasar el mouse. La guía no lleva segunda foto.
4. "Retiro gratis en Puerto Varas" (Inicio) abre Google Maps en otra pestaña, con la misma dirección de Contacto.

## Dónde está (layout.liquid 346.256 → 351.847 car.)
- CSS "CATÁLOGO NOCHE 14 dic" tras "FIN RED MICELIO 14 dic" en micelio-ux.
- Script micelio-noche-js tras el script de RED MICELIO, antes de </body>.
- Código: repo propuestas/catalogo-noche-2026-12-14/ (commit 79a364c).
- Café nuevo: sumar su id de imagen 2 en la lista F del script.

## Deshacer
Borrar los dos bloques "CATÁLOGO NOCHE 14 dic" o restaurar el activo respaldo-layout-2026-12-14-catalogo-noche.txt (346.256 car.).

## Verificado en vivo
/all: 6 reversos, sin sello, kicker "Edición Reserva". Inicio 390: reversos, enlace a mapa, sin sello. /huila-natural 390: 4 reversos en Recomendados, sin sello en el título. Ningún precio en "•••".
