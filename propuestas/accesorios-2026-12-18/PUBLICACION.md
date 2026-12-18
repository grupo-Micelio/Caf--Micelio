# Accesorios (/accesorios) · propuesta B "Dos mundos" · PUBLICADA 18-dic-2026 ~10:58 Chile

Elección del dueño: tocó "B · Dos mundos" en la tarjeta (10:28). A "Vitrina con filtros" y C "Por método" quedan sin usar en esta carpeta.

## Qué se ve
- Franja verde #39433A con el título "Para preparar **en casa.**" (sin sobretítulo ni contadores).
- Dos fotos grandes: "Equipos de preparación" (mc-ac-aero.webp, AeroPress en la barra) → #equipos y "Filtros de papel" (mc-ac-v60.webp, vertido en V60) → #filtros. Usan las clases .mc-td__duo/.mc-td__lado ya publicadas en TODOS LOS PRODUCTOS.
- Equipos sobre crema #F4EFE6 (2 columnas, foto 16:10): AeroPress Clear, Kit V60 Hario.
- Filtros sobre verde medio #515E52 (4 columnas; 2 en celular): AeroPress, Chemex, V60 100 u, V60 50 u (Agotado).
- Las tarjetas son las NATIVAS de Jumpseller (precio, stock y "Agotado" al día), movidas por script; el feed nativo queda oculto.

## Dónde está
- layout.liquid: CSS "ACCESORIOS 18 dic" justo después de `/* ===== FIN MENÚ PRODUCTO 18 dic ===== */` (termina en `/* ===== FIN ACCESORIOS 18 dic ===== */`); script `micelio-accesorios-js` justo después de `<!-- FIN TODOS LOS PRODUCTOS 18 dic -->` (termina en `<!-- FIN ACCESORIOS 18 dic -->`). Layout: 492.430 → 499.739 car.
- custom-code-66931 (plantilla Categoría): 3 secciones `section.mc-ac` (cabecera, #equipos, #filtros) antes del script. El script ahora: en /accesorios pone `mc-accs-on mc-ac-on mc-ac-b` (si a los 8 s no hay tarjetas en los grupos, quita las clases y las secciones y vuelve la grilla nativa); en cualquier otra ruta borra las secciones .mc-ac. 3.138 → 5.223 car.
- Activos nuevos del tema: mc-ac-aero.webp (65.294 B), mc-ac-v60.webp (73.952 B).
- Clasificación: nombre con "filtro" → Filtros; el resto → Equipos.

## Respaldos (activos del tema, verificados idénticos a lo que había)
- respaldo-layout-2026-12-18-accesorios.txt (492.430 car.)
- respaldo-custom-code-66931-2026-12-18-accesorios.txt (3.138 car.)

## Deshacer
1. Editor visual > Categoría > Código personalizado (66931): pegar el respaldo de 66931 y Guardar. Con eso /accesorios vuelve a la grilla nativa (el CSS y el script del layout no hacen nada sin las secciones).
2. Opcional, limpieza: en layout.liquid borrar desde `/* ===== ACCESORIOS 18 dic ===== */` hasta `/* ===== FIN ACCESORIOS 18 dic ===== */` y el `<script id="micelio-accesorios-js">` hasta `<!-- FIN ACCESORIOS 18 dic -->`, o pegar el respaldo del layout.

## Verificado en vivo (18-dic)
- /accesorios a 1920, 2560 y 390: clases correctas, 3 secciones, feed nativo oculto, 2 equipos + 4 filtros, sin scroll horizontal; título y texto de la foto izquierda alineados (342 px a 1920, 662 a 2560, 20 a 390).
- Sin cambios: /all (portada de cafés), /cafes, /all?vista=todos (cabecera B de todos), /drips.
- No probado: teléfono real, reducir movimiento.

## Pendiente del dueño
- Fotos de Filtros V60 100 u (hoy muestra la caja de Chemex) y 50 u (sin foto).
