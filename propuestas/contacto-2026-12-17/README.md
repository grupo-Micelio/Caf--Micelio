# Contacto (/contact): 3 propuestas, 17-dic-2026 (SIN PUBLICAR)

Pedido del dueño (17-dic, 21:59): la tarjeta nueva de Contacto ("Hablemos de café" + "Estamos cerca." + 4 accesos + banner "Únete a la red de Micelio") se ve extraña. Quiere:
- la foto de la casa azul como imagen principal (sin volver a escribir Los Tilos),
- los 4 botones con la misma línea de botones interactivos del sitio,
- textos con el mismo esquema tipográfico,
- el espacio en blanco bajo los botones trabajado con algo distinto a un formulario (ilustración, elementos gráficos o foto),
- el cierre "Únete a la red de Micelio" dinámico como en Inicio (sigue llevando a Instagram).

## Común a las tres
- Foto de la casa azul sin texto encima (`activos/mc-ct-casa*.webp`, recortes de la foto que mandó el dueño).
- Título "Estamos cerca." (h1, 28 px / 700, como los títulos de Inicio) y una línea: "Escríbenos, agenda una reunión o pasa por un café." Se quitó "Hablemos" (el dueño lo sacó de Mayoristas).
- 4 botones redondos iguales a los de "Ven a tomarte un café" (Inicio): Instagram, WhatsApp (con texto prellenado "desde la web (Contacto)"), Agenda tu reunión (Google Calendar) y Cómo llegar (Google Maps, etiqueta "Puerto Varas").
- Cierre "Únete a la red de Micelio": mismo bloque `.mc-cierre` de Inicio (CSS ya está en micelio-ux), de borde a borde, botón "Síguenos en Instagram" y línea "@grupo.miceliocafe". Necesita `cierre.js` también en Contacto (en Inicio va dentro de `{% if template == 'home' %}`).

## Opciones
- **A · Dibujos y red:** bajo los botones, tres dibujos del dueño (tres hojas, flores, rama con brotes; activos mc-planta-0X del tema) y una red de hifas que baja desde los botones y los rodea sin tocarlos.
- **B · La red une los botones con una taza:** de cada botón baja una hifa hasta una foto redonda del latte (activo mc-v-latte.webp). Pulso de luz que viaja; al pasar el mouse por un botón, su hifa se pinta terracota.
- **C · Casa azul de borde a borde:** foto grande 2:1 arriba y la tarjeta con título y botones montada encima; sin espacio vacío.

Todas respetan prefers-reduced-motion (sin animación) y tienen versión celular (390 px).

## Archivos
- `generar.py` arma `opcion-a.html`, `opcion-b.html`, `opcion-c.html` (va en el Código Personalizado custom-code-47097). `@A@` = carpeta de activos del tema.
- `contacto.css` (bloque "CONTACTO 17 dic"), `contacto.js` (red de la tarjeta), `cierre.js` (copia del script del cierre de Inicio).
- Capturas: project-files/web/contacto-2026-12-17/ (propuestas-contacto-A-B-C.jpg y una por opción).

## Para publicar (con el OK del dueño)
1. Subir al tema mc-ct-casa.webp, mc-ct-casa-m.webp y mc-ct-casa-h.webp (solo C usa -h).
2. Respaldar custom-code-47097 (versión "CONTACTO v2 · 17 dic") y layout.liquid.
3. CSS a micelio-ux; scripts contacto.js y cierre.js para la plantilla de Contacto.
4. Reemplazar el contenido de custom-code-47097 por la opción elegida.
