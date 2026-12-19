# Ficha técnica de Micorriza: PUBLICADA 19-dic-2026, 00:38 (hora de Chile)

## Qué se pidió
- 18-dic 23:46: el dueño mandó la ficha técnica "Micorriza Blend" y pidió integrarla ("Lo teníamos pendiente y quiero que la trabajemos y la puedas integrar").
- Se le mostró una maqueta sin publicar, en web y celular (`maqueta-ficha-micorriza-web.jpg` y `maqueta-ficha-micorriza-celular.jpg`), con dos preguntas: la acidez (suave o moderada) y el sello "80+ SCA".
- Respondió "go" sin contestar las preguntas. Se publicó tal como la maqueta: **acidez "Suave"** (como dice su diagrama) y **sin sello**.

## Qué cambió en la tienda
- Solo la **descripción del producto Micorriza** (id 36257002), en Admin > Productos > Micorriza > Descripción.
- Los 6 párrafos de antes quedaron iguales. Al final se agregó el bloque `.mc-ficha` de `ficha-micorriza.html`:
  - Notas: Caramelo, Chocolate, Mango maduro, Miel, Vainilla, Manjar blanco.
  - Cuerpo Cremoso · Acidez Suave · Ideal para espresso, cappuccino y flat white.
  - Tabla: Origen Caldas, Colombia · Finca Regional · Varietal Castillo, Caturra Amarillo · Altitud 1.700–1.900 m s.n.m. · Proceso Lavado 70% · Natural 30%.
  - Recetas V60, AeroPress y Prensa francesa, y el bloque "Recién tostado en Puerto Varas": idénticos a los de los otros 5 cafés.
- No se tocó ningún archivo del tema, ni el CSS, ni los scripts, ni otro producto.
- El editor (Redactor) guarda el HTML con saltos de línea y sangría propios. Por eso el texto guardado no es idéntico byte a byte a "antes + ficha". Se comprobó antes de guardar que tiene los mismos elementos, atributos y textos.

## Efecto en el sitio
- Página `/micorriza`: aparecen las notas, las 4 tarjetas (Origen, Altitud, Proceso, Ideal para), "Ficha técnica completa y recetas" y "Sobre este café +", igual que en los otros cafés.
- Ventana "Ficha técnica" del catálogo (`/cafes`, Inicio): ya no dice "Ficha técnica pendiente". Muestra notas, recetas, cuerpo, acidez, ideal para y la tabla.
- Ficha rápida ("Agregar"): ahora también muestra notas, cuerpo, acidez e ideal para.

## Verificación en vivo (00:38–00:43)
- `/micorriza?sections=product-template` trae la `.mc-ficha` con todos los datos.
- Capturas a 1920 y 390 px: `en-vivo-ficha-micorriza-web.jpg`, `en-vivo-ficha-micorriza-celular.jpg` y `capturas-en-vivo/`.
- Sin desborde horizontal a 390 px. Sin errores en la consola en `/micorriza` ni en `/cafes`.
- Los otros 5 cafés siguen con su ficha sin cambios. El carro del dueño no se tocó (5 productos).

## Respaldo
- `descripcion-antes.html`: la descripción exacta de antes (1.049 caracteres, sha256 `d89ed5980f4f288f…`). Se tomó del editor justo antes de guardar, y el editor recién recargado tenía el mismo texto.
- Copia en el repositorio: `propuestas/ficha-micorriza-2026-12-19/` (rama `claude/project-thread-3wi4ss`).

## Cómo deshacer
1. Admin > Productos > Micorriza > Descripción > botón **HTML** (`</>`).
2. Elegir una de dos:
   - Quitar solo la ficha: borrar desde `<div class="mc-ficha">` hasta el final (todo lo que sigue al párrafo "Tostado en Puerto Varas. Elige grano entero o molido para tu método.").
   - Volver exacto a como estaba: reemplazar todo el contenido por el de `descripcion-antes.html`.
3. Volver al editor visual con el mismo botón y apretar **Guardar** (arriba a la derecha).
- Al deshacer, la ventana del catálogo vuelve a decir "Ficha técnica pendiente" y la página del café pierde notas y tarjetas.

## Para cambiar un dato después
- Misma ruta (botón HTML). Ejemplos:
  - Acidez: cambiar `<dd>Suave</dd>` por `<dd>Moderada</dd>`.
  - Sello: copiar el elemento `.mc-ficha-sello` de la ficha de otro café (por ejemplo Manzanares) dentro de `.mc-ficha-head`. Ojo: según el registro del catálogo noche (14-dic), el CSS oculta `.mc-ficha-sello` y `.mc-sello-h1` en fichas y tarjetas, así que hoy el sello casi no se vería.
- Si cambia el tipo de grano o la composición, revisar también los párrafos de arriba: mencionan "70% de cafés lavado" y "30% de procesos natural".
