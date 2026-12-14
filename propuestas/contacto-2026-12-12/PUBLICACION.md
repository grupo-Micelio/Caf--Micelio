# Contacto publicado · 12 dic 2026, ~11:15 (hora de Chile)
OK del dueño: "vamos con el cambio." (opción: publicar sin WhatsApp ni correo).

## Qué cambió
1. **custom-code-47097** (editor visual, plantilla Contacto): su HTML se reemplazó por `contacto-cuerpo-publicar.html` y el componente se movió al primer lugar de la página (antes de Información de contacto y del Formulario). Jumpseller reescribe el HTML al guardar (`hidden` → `hidden=""`, `<path/>` → `<path></path>`): es normal.
2. **layout.liquid** (micelio-ux): bloque `CONTACTO 12 dic 2026 (.mc-ct-*)` justo después de `FIN arreglos portada 12 dic tarde`, más el sub-bloque `Ajuste en vivo 12 dic: Beer…` antes de `FIN contacto 12 dic` (Beer le ganaba al formulario: 3 columnas, fondo gris, botón centrado, texto centrado en la tarjeta de dirección).
3. **micelio-nosotros-js**: al final, el script de `contacto-publicar.js` (copiar dirección, "Hoy" en el horario, formulario dinámico). El estado "Abierto ahora" lo pone el script de portada que ya existía.
4. layout.liquid pasó de 164.772 a 187.761 caracteres.

## Qué quedó
- 4 íconos: Cómo llegar, Escríbenos, Instagram, Mayoristas. WhatsApp y Correo NO se publicaron (faltan datos). Para sumarlos: agregar las dos tarjetas en custom-code-47097 (están en ../codigo/contacto-cuerpo.html) y volver `.mc-ct-grid` a `repeat(6,1fr)`.
- Mapa nativo y preguntas frecuentes: ocultos por CSS (el mapa sigue existiendo en la plantilla).
- Formulario nativo de Jumpseller con ALTCHA intacto; el envío real lo prueba una persona.
- Verificado en vivo: 1 h1 ("Hablemos de café"), sin scroll horizontal a 1920 y 390, sin imágenes rotas, temas rellenan "Tema: …" en el mensaje, "Café para mi negocio" muestra el aviso de Mayoristas, "Sábado · Hoy" correcto.

## Cómo deshacer
1. Editor de código > layout.liquid: borrar desde `/* ===== CONTACTO 12 dic 2026` hasta `/* ===== FIN contacto 12 dic ===== */` (incluido), y en micelio-nosotros-js borrar desde `/* Contacto 12 dic 2026: copiar dirección` hasta el final de ese script (antes de `</script>`). Guardar.
2. Editor visual > Contacto > Código Personalizado: pegar el respaldo `assets/respaldo-custom-code-47097-2026-12-12.txt` (las 3 tarjetas antiguas). Si se quiere, devolver el componente debajo del formulario (foco en el ítem + espacio, flechas, espacio). Guardar.
