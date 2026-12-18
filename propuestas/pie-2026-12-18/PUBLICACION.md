# Pie de página opción B: PUBLICADO 18-dic-2026 ~13:05 Chile

Pedido del dueño (18-dic 12:50): "publica completo en la columna B... que publiques la propuesta B" (antes había elegido A en la tarjeta y luego dijo "todavía no").

## Qué quedó en vivo (todas las páginas)
- Franja verde #39433A: logo + "Los Tilos 669, Puerto Varas" (enlace a Google Maps, cómo llegar) + "Lunes a domingo, 08:00 a 21:00" + íconos Instagram y WhatsApp.
- Columnas Tienda (Cafés, Accesorios, Mayoristas), Micelio (Nosotros, Contacto) y Legal (Términos y condiciones, Política de reembolso, Política de privacidad).
- Copyright con "Desarrollado por Jumpseller". Celular: marca centrada, Tienda y Micelio en dos columnas, Legal debajo.
- El pie nativo de Beer (.footer__container) quedó oculto por CSS, no borrado.

## Dónde está
| Pieza | Lugar |
|---|---|
| HTML | components/footer.liquid, bloque `PIE 18 dic` justo antes de `</footer>` = `publicar-b.liquid` (5.915 → 8.773 car.) |
| CSS | layout.liquid, dentro de micelio-ux, bloque `PIE 18 dic opción B` tras `FIN ACCESORIOS 18 dic` = `publicar-b.css` (499.739 → 502.290 car.) |

## Respaldos (activos del tema 996583, verificados idénticos)
- `respaldo-layout-2026-12-18-pie.txt` (499.739)
- `respaldo-footer-2026-12-18-pie.txt` (5.915)

## Cómo deshacer
Borrar en footer.liquid desde `{% comment %} PIE 18 dic` hasta `FIN PIE 18 dic {% endcomment %}` y en layout.liquid desde `/* ===== PIE 18 dic opción B ===== */` hasta `/* ===== FIN PIE 18 dic ===== */`. Vuelve el pie anterior.

## Verificado en vivo
- 1920 y 390 px: pie nuevo visible, pie viejo oculto, sin scroll horizontal; las 8 rutas internas responden 200.
- No probado: teléfono real, 2560 px.
