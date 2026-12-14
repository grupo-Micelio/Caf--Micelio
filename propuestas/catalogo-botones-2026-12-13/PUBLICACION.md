# Botones del catálogo: publicado 13-dic-2026 ~19:50 Chile

Pedido del dueño (19:37): "perfecto vamos con los cambios y subelos a producción". Base: propuesta E aprobada (capturas en web/productos-2026-12-13-botones/).

## Qué cambió en Beer (tema 996583)
1. **Activos del tema (12 nuevos):** mc-sabor-<slug>.webp (tabla de sabor, 800 px) y mc-mini-<slug>.webp (miniatura redonda) para huila-natural, manzanares, micorriza, gaseke-a1, la-secreta-decaf, geisha-montana-azul.
2. **layout.liquid**
   - CSS: bloque `CATÁLOGO BOTONES 13 dic` ... `FIN CATÁLOGO BOTONES 13 dic`, al final de `<style id="micelio-ux">` (después de "FIN KAIZEN 13 dic"). = mc-catalogo.css.
   - Antes de `</body>`: comentario `CATÁLOGO BOTONES 13 dic`, `<script id="micelio-catalogo-img">` (mapa window.mcSabor con `| asset`) y `<script id="micelio-catalogo-js">` (= mc-catalogo.js), cierre `FIN CATÁLOGO BOTONES 13 dic`.
   - El script solo actúa si la página tiene `.mc-cat .mc-card[data-slug]` (/all y /cafes).
3. Respaldo del layout ANTES del cambio: activo `respaldo-layout-2026-12-13-catalogo.txt` (202.462 caracteres).

## Comportamiento
- "Agregar" abre formato + molienda (precios reales de las variantes). En escritorio el panel cubre la tarjeta desde el borde de la foto; en celular es una hoja que sube.
- "Agregar al carro" usa `Jumpseller.addProductToCart(producto, 1, {opción: valor})` y luego el aviso nativo del tema (`normalAddToCartCallback`): contador y toast. Si falla, el botón muestra el error y no simula éxito.
- "Ficha técnica" (miniatura o nombre) abre ventana con tabla de sabor, círculo 80+ SCA, notas, recetas con íconos (V60 / AeroPress / Prensa francesa, leídas de .mc-ficha-recetas), perfil y tabla. Micorriza: "Ficha técnica pendiente".

## Verificado en vivo
- /all y /cafes a 1920 y 390: 6 cafés con precio y miniatura, sin scroll horizontal. Portada sin el script activo.
- Carro real: Huila 500 g Molido fino ($36.990) entró correcto, contador 1→2 y aviso nativo. Ítem de prueba quitado; el carro quedó como estaba (solo los filtros V60 de prueba del dueño).

## Cómo deshacer
- En layout.liquid borrar el bloque CSS `CATÁLOGO BOTONES 13 dic` ... `FIN` y el bloque HTML entre los comentarios `CATÁLOGO BOTONES 13 dic` / `FIN CATÁLOGO BOTONES 13 dic`. El catálogo vuelve a "Ver ficha" (vista rápida) de Kaizen.
- O pegar el contenido de `respaldo-layout-2026-12-13-catalogo.txt` en layout.liquid.
- Los activos mc-sabor-*/mc-mini-* pueden quedarse (no se cargan si no hay script).

## Ajuste 13-dic ~21:15: tarjeta Geisha "descuadrada" (pedido del dueño)
- Causa: el sello "89 SCA · Edición Reserva" ocupaba una fila extra y el nombre iba a 28 px en dos líneas, así que nombre, notas y miniatura quedaban más abajo que en Manzanares y Huila.
- Arreglo (= ajuste-geisha.css), dentro del bloque CSS, justo antes de "FIN CATÁLOGO BOTONES 13 dic": el sello pasa sobre la foto (en celular, solo el círculo 89 SCA), el nombre va al mismo tamaño que el resto y en celular todos los nombres reservan dos líneas. Solo para /all y /cafes (`.mc-cat:not(.mc-cat--home)`); la portada tiene su propio ajuste, que hizo el otro hilo.
- Verificado en /all y /cafes a 1920, 820 y 390: nombre, notas y precio de Geisha a la misma altura que las otras tarjetas, sin scroll horizontal.
- Deshacer: borrar ese sub-bloque "Ajuste 13 dic noche: tarjeta Geisha".

## Ajuste 13-dic ~22:00 (celular, comentarios del dueño)
- Sello 89 SCA más chico (círculo de 34 px sobre fondo redondo de 40 px), alineado con el borde del texto. "CLP · 250 g" en la misma línea del precio y más chico (precio 17 px bajo 400 px de ancho).
- = ajuste-celular-precio-sello.css, sub-bloque "Ajuste 13 dic 22:00" antes de "FIN CATÁLOGO BOTONES 13 dic". Verificado en /all y /cafes a 390, 360 y 1920 (escritorio sin cambios). Deshacer: borrar ese sub-bloque.

## Ajuste 13-dic ~22:10: miniaturas de sabor centradas (pedido del dueño: "que la estrella esté cuadrada ... aplicarlo a todos")
- Nuevas miniaturas v2 (carpeta mini2/): se recorta solo la figura de cada tabla de sabor (sin las palabras de las notas), centrada en un cuadrado con 5 % de aire, 192 px. Subidas como activos mc-mini2-<slug>.webp (las mc-mini-* viejas quedan sin uso).
- layout.liquid: el mapa window.mcSabor apunta a 'mc-mini2-…'; CSS ".mc-e-mini__img{background-size:100%}" (antes 118 %) en el sub-bloque "Ajuste 13 dic 22:10". Vale para /all, /cafes y la vitrina de portada.
- Verificado: las 6 miniaturas cargan (192 px) en /all, /cafes e Inicio.
- Deshacer: volver 'mc-mini2-' a 'mc-mini-' en el mapa y borrar el sub-bloque.
