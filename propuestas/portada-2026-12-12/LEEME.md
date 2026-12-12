# Propuesta portada 12 dic 2026 (NO PUBLICADA)

Probada sobre la portada real, sin guardar nada en Jumpseller. Capturas:
- `A-portada-completa-1920.jpg` y `A-portada-completa-390.jpg`: portada completa con todo junto y la guía opción A.
- `B-guia-mapa-de-sabor-1920.png` y `-390.png`: la guía opción B.

## Qué cambia
1. **Hojas más grandes**: mismas ilustraciones ya cargadas (01 cerezas, 02 flores, 03 hojas densas, 04 tres hojas), opacidad 0,11 → 0,15 y tamaños ~2×. En celular aparece una hoja junto a "Cafés recién tostados" (antes no había ninguna). Siempre detrás del contenido.
2. **Reconocimiento**: sellos oficiales 2025 y 2026, versión blanca para fondo oscuro (manual SA100, p. 3), sin recolorear, deformar ni quitar el círculo; nombre completo "South America's 100 Best Coffee Shops", "Puesto #33 en 2025 · #37 en 2026". Sellos recortados del PDF del manual: idealmente pedir a la organización el archivo oficial (PNG/SVG), y la versión personalizable con nombre y ranking (p. 10), que solo la entregan ellos.
3. **Logo**: sello "Café de especialidad / MICELIO / Puerto Varas, Chile" en blanco. Escritorio: barra de 72 → 84 px y logo de 70 px (a menos de eso el arco y "Puerto Varas, Chile" no se leen). Celular: solo la palabra MICELIO (22 px), del mismo archivo.
4. **Carrito**: en alto ya estaba centrado (medido: centro a 36 px, igual que enlaces y logo). Lo desalineado era el lado: estaba pegado al borde derecho del eje de 1280 px, lejos del grupo. Ahora va a la derecha de CONTACTO, con el mismo ritmo.
5. **Guía de elección**: A = pestañas por método (espresso y leche / filtrados / sin cafeína) sobre panel verde con red de micelio que "crece" al cambiar; tarjetas con foto, notas y precio. B = mapa de sabor: los 6 cafés como nodos de un hilo de micelio, de dulce a frutal; al tocar uno se muestra su ficha. El orden de B sale de las notas publicadas: validar con tostaduría.
6. **Colecciones**: 3 tarjetas con foto (granos en tostadora, kit V60, latte), botón blanco, rama ilustrada que aparece al pasar el mouse. En celular, carrusel deslizable.
Textos, notas y precios: los publicados hoy en la tienda (nada inventado). Sin librerías; todo respeta prefers-reduced-motion.

## Dónde iría cada cosa al publicar (con OK del dueño)
- `codigo/propuesta.css` → al final de `<style id="micelio-ux">` en layout.liquid.
- `codigo/comportamiento.js` → `<script>` antes de `</body>` en layout.liquid.
- `codigo/reconocimiento.html` → reemplaza el 4.º ítem de custom-code-97334.
- `codigo/guia-a.html` (o `guia-b.html`) + `codigo/colecciones.html` → reemplazan las dos secciones de custom-code-39493 (cambiar `data-mc-bag`/`data-mc-foto` por las URL reales de las fotos).
- Logo: subir `micelio-sello-blanco.png` como logo del tema y `micelio-palabra-blanco` como activo para celular (<picture> en el header).
- Activos (sellos y logos): `codigo/assets/`.

## Deshacer
Borrar el bloque "PROPUESTA 12 dic" de MICELIO-UX y el script; volver a pegar el HTML anterior de 97334 y 39493 (copias en web/mc-home-bottom.html y pantallas-grandes/custom-code-97334-publicado.html); volver a poner el logo anterior.

Código también en GitHub, rama claude/project-thread-099rcv, carpeta propuestas/portada-2026-12-12.

## Ajustes v2 (comentarios del dueño, 12 dic 01:55)
- Logo: clickeable completo (la grilla del menú tapaba la franja central; ahora deja pasar el clic). Verificado: 169 puntos del logo en 1920 y 70 en 390 llevan al inicio; los 4 enlaces y el carrito siguen funcionando.
- Ícono: carrito de compras (Phosphor e420, mismo set del tema) en la barra y en el panel del carro.
- Flor (02) agregada en el margen derecho de la grilla de cafés, sin tocar tarjetas.
- "Un rincón del que todos somos parte": fondo crema #FAF6EF igualado a #EEF0EC.
Captura: A-portada-completa-1920-v2.jpg.
