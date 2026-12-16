# Ilustraciones visibles en Inicio: PUBLICADO 16-dic-2026 ~13:45 (Chile)

Pedido del dueño: dibujos (flores, hojas, cerezas, rama) más grandes, visibles y armónicos en Inicio, y que el micelio del fondo no los cruce. OK: "oka vamos súbelo".

## Qué quedó en vivo
- "Cafés recién tostados": 4 dibujos de 130 px (rama con brotes, tres hojas | flores, cerezas), opacidad 0,55, alineados al borde de las fichas. Desde 1344 px de ancho.
- En celular y hasta 1343 px: tres hojas y flores de 60 px a los lados de "Nuestra tostaduría".
- "Nuestras colecciones": hojas densas y rama de 110 px a los lados del título. Desde 1344 px.
- Flores y cerezas grandes del fondo crema: 250 px, opacidad 0,4, solo en los márgenes y solo desde 1700 px (antes 600 px al 15% y quedaban detrás del bloque de la guía).
- La red de micelio rodea cada dibujo: deja un claro elíptico (borde redondo) y no dibuja dentro.

## Dónde está (todo en layout.liquid, 412.008 caracteres; antes 404.370)
1. CSS: bloque `ILUSTRACIONES VISIBLES 16 dic` … `FIN ILUSTRACIONES VISIBLES 16 dic`, dentro de `<style id="micelio-ux">`, justo después de `FIN PIE LOGO REDONDO 15 dic`. Es el archivo `ilustraciones.css` de esta carpeta (se genera con `generar.py`).
2. Script `micelio-red-js`, tres cambios (detalle en `red-claros.md`):
   - al inicio, la lista `window.MC_RED_CLAROS` (qué dibujos rodea la red);
   - `var claros` y la revisión de elipses al comienzo de `enZona`;
   - al final de `limpiar()`, el cálculo de `claros` desde los pseudo-elementos.

## Cómo sumar otro dibujo que la red deba rodear
Agregar a `MC_RED_CLAROS` una entrada `[selector, '::before' o '::after', factor]`. El pseudo-elemento debe ser `position:absolute` con `left`, `top`, `width` y `height` resueltos, sin `transform`, y su elemento debe estar posicionado.

## Revisado en vivo (iframes sobre www.miceliocafe.cl)
- 1920, 1440 y 390 px: sin scroll horizontal.
- Muestreo del lienzo de la red: 0 puntos con tinta dentro de los 8 claros y tinta alrededor de todos.
- Las reglas nuevas solo dependen del ancho (ninguna quedó dentro de un @media de hover).
- /mayoristas y /nosotros: la red sigue dibujando y la página termina en el pie.
- Falta: pantallazo de un teléfono real.

## Deshacer
- Rápido: restaurar el activo `respaldo-layout-2026-12-16-ilustraciones.txt` como contenido de layout.liquid.
- A mano: borrar el bloque CSS entre los dos marcadores y quitar la línea `window.MC_RED_CLAROS=...` del script (sin lista, la red vuelve a pasar por todos lados; el resto del código nuevo queda inerte).
