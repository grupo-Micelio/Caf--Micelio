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
