# Publicación 12 dic 2026 (mañana): cronología horizontal, portada Visítanos + grilla, Mayoristas nueva

Pedido del dueño: "sigue con todos los cambios y aplícalos" (12 dic, 09:25 Chile).

## 1. Cronología de Nosotros en celular (≤767 px)
- CSS `crono-celular.css` al final del bloque NOSOTROS (antes de "FIN nosotros 12 dic") y JS `crono-celular.js` dentro de `<script id="micelio-nosotros-js">` (ver propuestas/nosotros-2026-12-12/).
- Carrusel horizontal con deslizamiento, puntos y contador "3 / 7"; avanza solo cada 4,5 s mientras se ve, hasta que la persona lo toca. Con movimiento reducido no avanza solo. En escritorio queda la línea vertical alternada.

## 2. Portada
- custom-code-60885: "Un rincón del que todos somos parte" reemplazado por "Ven a tomarte un café con nosotros" (fotos que rotan, "Abierto ahora" con hora de Chile, dirección, horario, retiro gratis, Cómo llegar, enlace a /nosotros) + grilla "Del grano verde a tu taza".
- grid-layout-1 (grilla anterior con fotos del bosque) oculto por CSS (`#component-grid-layout-1{display:none!important}`), no borrado.
- 5 activos nuevos: mc-f-v60-cama, mc-f-tamper, mc-f-verde-b, mc-f-tostado-b, mc-f-latte-mano.

## 3. Mayoristas (custom-code-22627)
- Página nueva .mxb-*: portada con red de micelio, para quién, qué ofrecemos, cómo funciona en 3 pasos verticales, contacto.
- Formulario corto (tipo de negocio, nombre, negocio, correo, teléfono opcional) que envía por /contact/send con ALTCHA, igual que antes. Llega al correo de la tienda como "SOLICITUD MAYORISTA (formulario corto)".
- Sin agenda ni WhatsApp todavía: la tarjeta de la izquierda invita a la barra (Los Tilos 669, Cómo llegar). Cuando estén el enlace de Google Calendar y el número, se agregan ahí.
- Ajuste: títulos que el tema pintaba oscuros sobre verde y franja crema de 17 px bajo la barra (también en Nosotros).

## layout.liquid
135440 → 140132 (cronología) → 160308 (bloques PORTADA VISITA y MAYORISTAS + JS abierto/pasos) → 160729 (ajuste títulos/franja).

## Cómo deshacer
- Portada: Editor visual > custom-code-60885 > pegar el contenido del activo `respaldo-custom-code-60885-2026-12-12.txt` (Editor de código > assets) > Guardar. En layout.liquid borrar desde `/* ===== PORTADA VISITA 12 dic 2026` hasta `/* ===== FIN portada visita 12 dic ===== */` (eso también vuelve a mostrar grid-layout-1).
- Mayoristas: custom-code-22627 > pegar `respaldo-custom-code-22627-2026-12-12.txt` > Guardar. En layout.liquid borrar desde `/* ===== MAYORISTAS 12 dic 2026` hasta `/* ===== FIN mayoristas 12 dic ===== */`.
- Cronología celular: borrar el bloque "Cronología en celular" del CSS y el IIFE "Cronología en celular" del script micelio-nosotros-js.
