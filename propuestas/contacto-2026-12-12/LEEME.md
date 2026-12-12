# Propuesta Contacto · 12 dic 2026 (NO publicada) · versión 2
Pedido del dueño: rediseñar /contact, más interactiva, botón directo "¿Dónde estamos?", contactos ordenados, más información.
Comentarios del dueño sobre la v1 (aplicados en la v2): sin mapa ("se ve feo, poco armónico"), sin preguntas frecuentes, canales como íconos fáciles con poco texto, formulario más dinámico.

- contacto-cuerpo.html → reemplaza el contenido de custom-code-47097 (las 3 tarjetas actuales) y se mueve arriba del formulario en el editor visual. Trae: portada "Hablemos de café" (estado abierto/cerrado, Cómo llegar, Escríbenos, copiar dirección), 6 íconos (Cómo llegar, Escríbenos, WhatsApp, Correo, Instagram, Mayoristas), tarjeta "¿Dónde estamos?" con Google Maps, Waze, copiar dirección y horario con "Hoy".
- contacto.css → bloque "CONTACTO 12 dic" al final de micelio-ux. Oculta migas, "Contáctanos" nativo y el mapa nativo. Reestiliza el formulario nativo (ALTCHA intacto): tarjeta verde a la izquierda, etiquetas flotantes, check verde por campo, foco verde.
- contacto.js → va en micelio-nosotros-js: copiar dirección, "Hoy" en el horario (hora de Chile), y el formulario dinámico: botones "¿Sobre qué nos escribes?" (agregan "Tema: …" al mensaje; "Café para mi negocio" sugiere /mayoristas), barra "X de 3 campos listos", botón "Enviar mensaje →".
- WhatsApp y correo: íconos marcados como pendientes; sin datos confirmados se publican ocultos.
- Deshacer: borrar el bloque CSS, quitar el JS y devolver el HTML respaldado de custom-code-47097.
Maquetas: contacto-1920.jpg y contacto-390.jpg en esta carpeta.
