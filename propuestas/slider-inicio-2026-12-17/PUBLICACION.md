# Slider de Inicio: paso automático y flechas (publicado 17-dic-2026, 20:20 y 20:27 Chile)

Pedido del dueño: que las láminas de Inicio pasen solas con el tiempo ideal y que los 3 puntos se cambien por flechas transparentes, en web y celular. Eligió "Publicar con 6 segundos".

## Qué quedó en vivo
- Las láminas pasan solas: 6 segundos las fotos y 8 segundos la del video de lluvia. De la última vuelve a la primera.
- Dos flechas redondas transparentes a los lados (52 px en computador, 40 px en celular) reemplazan los puntos.
- Se detiene con el cursor encima, con foco de teclado, con la pestaña oculta o cuando el slider sale de pantalla. Al tocar o usar una flecha el tiempo parte de nuevo. No avanza sola si el equipo pide "reducir movimiento" (las flechas siguen).

## Dónde está (tema Beer 996583, layout.liquid)
- CSS: bloque "SLIDER INICIO 17 dic" después de "FIN AGREGADO AL CARRITO 16 dic" (slider.css).
- Script: `<script id="micelio-slider-js">` entre los comentarios "SLIDER INICIO 17 dic" y "FIN SLIDER INICIO 17 dic", después de micelio-agregado-js (slider.js).
- Layout: 448.429 caracteres antes, 451.990 en el primer guardado y 452.039 en el segundo.

## Segundo guardado (20:27)
En la primera versión, a veces las flechas no aparecían: el tema crea el carrusel antes de sumarle las láminas y el script se rendía al verlo vacío. Ahora espera hasta que tenga láminas (reintenta 30 segundos).

## Verificado en vivo
- 1440 px: cambios a los 5,8 s, 8,0 s, 6,0 s y 6,0 s; flechas de 52 px; puntos ocultos.
- 390 px: armado a los 2 s, cambios a los 6,0 s y 8,0 s; flechas de 40 px; puntos ocultos; sin scroll horizontal.
- Flechas: adelante, atrás y vuelta de la primera a la última. Pausa con el cursor encima y reanuda 6 s después de salir. Sin errores de consola.
- /contact, /nosotros: el script no hace nada (no hay slider).
- No probado: teléfono real, "reducir movimiento" en vivo.

## Deshacer
- Solo el paso automático: en slider.js poner T y TV muy altos o borrar la línea `plan();` final.
- Todo: borrar los dos bloques "SLIDER INICIO 17 dic" del layout, o pegar el respaldo `respaldo-layout-2026-12-17-slider.txt` (activo del tema, layout de 448.429 caracteres, anterior al slider).

## Nota de pruebas
La herramienta del navegador deja de responder en una pestaña cuando un iframe de Inicio se carga con parámetros en la URL (por ejemplo `/?v0`). La página sigue funcionando (comprobado con un registro en localStorage leído desde otra pestaña). Para pruebas en iframe usar `/` sin parámetros.

## Tercer guardado (17-dic, 20:33): flechas en los bordes
El dueño vio las flechas "raras" en monitores anchos (quedaban sobre las fotos, a 900 px del centro) y pidió llevarlas a los bordes, solo en web. Ahora van siempre a `clamp(14px,2vw,40px)` del borde. El celular no cambió.
- Layout: 452.039 a 451.993 caracteres. Respaldo previo: activo `respaldo-layout-2026-12-17-flechas.txt`.
- Verificado en vivo: a 2844 px quedan a 40 px de cada borde; a 1440 px a 28 px; a 390 px igual que antes (10 px, flechas de 40 px). Sin scroll horizontal.

## Cuarto guardado (17-dic, 20:45): la vuelta a la primera avanza hacia la derecha
El dueño: al llegar a la última imagen "retorna desde la izquierda", raro. Ahora `centrar()` deja siempre una lámina a cada lado de la activa (mueve la primera al final o la última al inicio y salta sin animación antes de avanzar), también al tocar en celular. Las láminas cambian de orden en el código de la página; el script del video de la lámina 2 se guía por la clase activa y no le afecta.
- Layout 451.993 a 452.505 caracteres. Respaldo previo: activo `respaldo-layout-2026-12-17-vuelta.txt`.
- Verificado en vivo: a ancho de monitor 02772, 07208 (6 s), 24231 (8 s), 02772 (6 s, vuelta hacia la derecha), 07208; todas las transiciones hacia la derecha. A 390 px con las flechas: 4 veces adelante y 3 atrás, siempre en el sentido correcto. Sin errores.
- Nota: la prueba con document.write en iframe no sirve para el slider (el tema deja el carrusel con 0 láminas); probar en la página real.
