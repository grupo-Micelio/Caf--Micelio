# Nosotros 12 dic 2026: publicación

Publicado el 12 dic 2026, ~03:00 Chile, a pedido del dueño ("saca lo mejor y públicalo").

## Qué se cambió
1. **Activos del tema 996583** (19 archivos nuevos): mc-f-aeropress-pv, mc-f-barra, mc-f-cortado, mc-f-espresso, mc-f-interior, mc-f-latte-arte, mc-f-latte-tarta, mc-f-maquina, mc-f-tostado, mc-f-tostadora, mc-f-tueste-caida, mc-f-v60, mc-f-verde, mc-f-vertido-pv, mc-f-vitrina, mc-f-hongos (la foto de hongos de la grilla de portada), mc-sa100-2025-blanco, mc-sa100-2025-verde, mc-sa100-2026-blanco (todos .webp).
2. **layout.liquid** (115215 → 135440 caracteres):
   - bloque `NOSOTROS 12 dic 2026` (= nosotros-bloque.css) al final de `<style id="micelio-ux">`, después de "FIN paleta bosque".
   - `<script id="micelio-nosotros-js">` (= nosotros.js) justo antes de `</body>`.
3. **custom-code-70521** (página /nosotros): reemplazado por custom-code-70521-publicar.html. Lo anterior está en custom-code-70521-antes.html (3008 caracteres).

## Contenido nuevo tomado del reel del alcalde (Instagram, 11 ago 2026)
- Cita: "Un verdadero punto de encuentro para la comunidad." Tomás Gárate, alcalde de Puerto Varas, con enlace a la visita.
- 2025: la lista se anunció en Cafés de Colombia Expo, Bogotá.
- Cronología sin años inventados: El comienzo, En la calle, En el tueste, 2025, Nueva casa (traslado a Los Tilos 669), 2026, Hoy.
- Stefan como socio, junto al equipo.

## Pendiente
- Fotos de los fundadores: falta subir **mc-f-persona-a.webp** y **mc-f-persona-b.webp** (están en el PC del dueño, web-assets/fotos-web-2026-12-12) a los activos del tema. Mientras no estén, la página muestra la inicial V y L sobre verde (no hay imagen rota). Al subirlas aparecen solas, sin tocar código.
- Confirmar con el dueño la fecha del traslado a Los Tilos 669 (está entre 2025 y 2026 por deducción).

## Cómo deshacer
- Página: Editor visual > Nosotros > custom-code-70521 > pegar custom-code-70521-antes.html > Guardar.
- layout.liquid: borrar desde `/* ===== NOSOTROS 12 dic 2026` hasta `/* ===== FIN nosotros 12 dic ===== */` y el bloque `<script id="micelio-nosotros-js">…</script>`, y Guardar.
- Los activos pueden quedarse; no afectan otras páginas.
