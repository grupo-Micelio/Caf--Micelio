# Fichas de accesorios · propuesta A con datos dinámicos · LISTA, SIN PUBLICAR (19-dic-2026)

Elegida por el dueño en la tarjeta (A · Como los cafés) + comentario "que sean dinámicos" sobre las tarjetas de datos.

## Archivos
- fichas-accesorios.css → pegar al FINAL de assets/micelio-ux.css
- fichas-accesorios.js → pegar al FINAL de assets/micelio-ux.js
(mismos archivos en el repo: propuestas/fichas-accesorios-2026-12-19/final/, rama claude/project-thread-xiund3)

## Qué hace
- /accesorios: marca, nombre corto, dato, precio grande y botón Agregar que usa window.addToCart del tema (misma vía que el resto de la tienda; abre el aviso/carrito de siempre). Agotado sale deshabilitado.
- Página de cada accesorio (6): marca, título 52 px, precio 40 px, tarjetas de datos como botones (entrada escalonada, la activa se pinta verde, cambian solas cada 3,2 s hasta que la persona toca o pasa el mouse, frase abajo), descripción 18 px #39433A, "Va bien con" (foto y precio leídos de la página del café, guardados en sessionStorage), franja retiro/envío.
- Con "reducir movimiento" no hay animación ni cambio automático.

## Probado sin guardar (inyectado en la página real)
- /accesorios a 1920 y 390: 6 tarjetas, sin scroll horizontal, sin errores.
- Botón Agregar real: Filtros AeroPress entró al carro (5 → 6) y se quitó (el carro del dueño quedó igual: 4 Geisha 200 g + 1 Gaseke 250 g).
- 6 páginas de accesorio a 390 y AeroPress a 1920: un solo h1, sin scroll horizontal, sin errores.
- No probado: 2560, teléfono real, reducir movimiento, y el aviso del carrito al agregar ya publicado.

## Publicar
1. Releer assets/micelio-ux.css y .js (otros hilos escriben ahí) y guardar copia como activo respaldo-micelio-ux-css-2026-12-19-fichas-accesorios.txt y respaldo-micelio-ux-js-2026-12-19-fichas-accesorios.txt.
2. PUT del CSS con el bloque al final; luego PUT del JS con el bloque al final.
3. Revisar en vivo /accesorios y los 6 productos a 2560, 1920 y 390.

## Deshacer
Borrar en cada archivo desde "FICHAS ACCESORIOS 19 dic" hasta "FIN FICHAS ACCESORIOS 19 dic".
