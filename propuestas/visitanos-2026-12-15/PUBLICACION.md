# "Ven a tomarte un café con nosotros" 3x2: publicado 15-dic-2026 ~00:45 (Chile)

Aprobación del dueño: "go subelo".

## Qué cambió en vivo
- **Sección de Inicio (custom-code-60885):** se reemplazó el bloque `section.mc-rincon.mc-visita` por `section.mc-vis`: grilla 3x2 de fotos (2x3 en celular) que rotan solas y cambian al tocar, sello redondo nuevo al centro (mezcla las fotos), gatito con corazones en la esquina, tres botones redondos (Puerto Varas / Los Tilos 669 a Google Maps, horario Lunes a domingo 08:00 a 21:00, Retiro gratis a /all?sorting=position-asc) y enlace "Conoce nuestra historia" a /nosotros. La sección `mc-grilla` (oculta) quedó intacta.
- **layout.liquid:** CSS entre `/* ===== VISÍTANOS 3x2 15 dic ===== */` y `/* ===== FIN VISÍTANOS 3x2 15 dic ===== */`, justo después de `FIN COLECCIONES 15 dic`; script `micelio-visita-js` (solo plantilla home) antes de `</body>`, cerrado con `<!-- FIN VISÍTANOS 3x2 15 dic -->`. Largo: 376.584 caracteres (antes 365.418).
- **Activos del tema nuevos:** mc-logo-redondo.webp (280x280) y 15 fotos mc-v-*.webp: casa-azul, letrero, ventana, molino, tostador, latte, vaso, aeropress, canele, tartaletas, vitrina, filtrado, manos, pajarito, liquen. Las dos con caras del equipo (molino, filtrado) se subieron directo a la tienda en 500x625 y no están en el repositorio.

## Respaldos (activos del tema)
- respaldo-custom-code-60885-2026-12-15.txt (HTML original de la sección, 6.420 caracteres)
- respaldo-layout-2026-12-15-visitanos.txt (layout anterior, 365.418 caracteres)

## Cómo deshacer
1. Editor visual, Inicio, Código Personalizado 60885: pegar el contenido de respaldo-custom-code-60885-2026-12-15.txt y guardar.
2. Editor de código, layout.liquid: borrar el bloque CSS entre los dos comentarios "VISÍTANOS 3x2 15 dic" y el script `micelio-visita-js` con su `{% if %}` hasta `<!-- FIN VISÍTANOS 3x2 15 dic -->` (o pegar el respaldo del layout completo, solo si nadie más lo editó después).
3. Las fotos y el logo pueden quedar como activos; no afectan nada.

## Verificación en vivo
- 3840, 1920, 1366 y 390 px: sin scroll horizontal; 3 columnas en escritorio, 2 en celular; fotos rotando; la red de fondo no rompe los mosaicos.
- Enlaces: Google Maps (pestaña nueva), /all?sorting=position-asc, /nosotros.
- Corrección posterior a la subida: el enlace "Conoce nuestra historia" salía azul por un selector mal escrito; corregido en el layout y en el repo.

## Logo redondo nuevo
- Puesto en el sello central de esta sección.
- Sin tocar (pendiente de decisión del dueño): logo de la barra superior (mc-logo-sello.webp) y el sello de la portada de Mayoristas (.mxb-hero__sello).

Código fuente: repo rama claude/project-thread-9puxx7, propuestas/visitanos-2026-12-15/.

## Corrección 15-dic ~01:50: estilos que no llegaban a los teléfonos
- Causa: en el bloque VISÍTANOS 3x2 faltaba cerrar la llave de `@media (hover:hover){`. En computador (con mouse) todo lo que venía después igual se aplicaba; en teléfonos (sin mouse) se ignoraba el resto de Visítanos y todos los bloques posteriores: títulos y logo, portada sin caída, sin etiquetas, lámina 2 con video y barra del celular.
- Arreglo: se agregó la llave `}` después de las dos reglas de hover (layout 383.479 → 383.481 car.). Respaldo previo: `respaldo-layout-2026-12-15-llave-hover.txt`.
- Comprobado en vivo leyendo la hoja de estilos: las reglas del sello, de la lámina 2 y de la portada ya están fuera de la condición de mouse, y las llaves del bloque quedan balanceadas.
