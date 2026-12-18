# Fichas de café: propuestas (14-dic, SIN publicar)
Pedido del dueño (14-dic ~00:40 Chile): todas las páginas de los granos con más estilo, sin la franja blanca de migas, molienda con dibujos dinámicos, descripción menos plana y página más corta y armónica.

## Común a A, B y C
- Migas ocultas solo en fichas: `body:has(.product-page) #theme-section-breadcrumbs`.
- SKU oculto en la ficha (pedido del dueño 14-dic "saca los sku").
- Bajada de la descripción oculta en pantalla (pedido "saca el texto"); sigue en el HTML. Sello SCA más grande junto al nombre (pedido "que destaque").
- Galería fija al bajar (≥768 px), menos aire arriba y entre bloques.
- Molienda: tarjetas con dibujo por tipo (montón fino, medio, trozos gruesos, grano entero) que "caen" al elegir y tiemblan al pasar el mouse; línea con el método sugerido (Fino: espresso y moka; Medio: V60, Chemex y AeroPress; Grueso: prensa francesa; Grano entero: moler en casa). Tamaño: bolsita que crece con el formato.
- Descripción: se oculta el título "Descripción"; queda la bajada; las líneas repetidas con la ficha técnica (Ideal para, Notas, Origen, Finca, Altitud, Varietal, "Tostado en Puerto Varas…") se ocultan (siguen en el HTML). Otras líneas van a "Sobre este café" plegable. Sello SCA junto al nombre.
- Micorriza (sin ficha): bajada + chips de "Ideal para" + "La historia de este café" plegable.
- prefers-reduced-motion respetado; pestañas con teclado (flechas).

## Variantes de la descripción
- A Pestañas: notas + pestañas Sabor / Origen / Preparación.
- B De un vistazo: notas + 4 tarjetas con ícono (Origen, Altitud, Proceso, Ideal para) + "Ficha técnica completa y recetas" plegable. La más corta.
- C Recorrido del grano: notas + línea Origen → Finca → Altitud → Proceso → Tueste en Puerto Varas + perfil + recetas en botones.

## Archivos
- propuesta.js (maqueta: se inyecta en la página publicada; window.MC_PROP = 'A'|'B'|'C').
- Láminas: project-files/web/fichas-cafe-2026-12-14/1-3 propuesta-*.jpg, 4-micorriza.jpg.
## Al publicar
CSS al final de micelio-ux (bloque "FICHAS CAFÉ") + script solo en template == 'product'. No se tocan las descripciones en el admin. Respaldo del layout antes de guardar.
