# Todos los productos (B "Dos mundos") y menú PRODUCTO · publicado 18-dic-2026 ~09:58 Chile

Pedido del dueño (18-dic 09:32): la vista "ver todos los productos" no estaba alineada con las otras páginas (grilla antigua, foto de bolsas extraña); pidió 3 propuestas, título en la línea de lo trabajado, diferencia entre cafés y accesorios, y una "bajada" en la pestaña PRODUCTO con "ver todos los productos". Eligió **B · Dos mundos** en la tarjeta (09:51).

## Qué quedó en vivo
- **/all?sorting=position-asc&vista=todos**: franja verde con "Tienda Micelio / Todos los **productos.**"; dos fotos grandes lado a lado (mano con granos → #cafes; V60 de cobre → #accesorios) con contador, título y botón; la que tiene el mouse se agranda. Debajo, el catálogo actual (tarjetas de café de 18819) y los accesorios en grilla de 3 (2 en celular) sobre verde oscuro; cierre oscuro con WhatsApp igual que /all. Sin la foto de bolsas ni la grilla nativa.
- **Menú PRODUCTO** (Temas > Navegación > Menú principal): subítems Cafés (/cafes), Accesorios (/accesorios) y Ver todos los productos (/all?sorting=position-asc&vista=todos). Web: tarjeta crema al pasar el mouse, "Ver todos los productos" separado con flecha. Celular: acordeón de la tarjeta ≡ con PRODUCTO desplegable. El "Ver todo" automático de Beer queda oculto por CSS.

## Dónde está
- custom-code-66931 (editor visual, /all): portada "Del bosque a tu ritual" + cabecera B + script que marca html.mc-hero-on (/all, /cafes), mc-todos-on y mc-td-b (vista=todos) o mc-accs-on (/accesorios) y borra la sección que no corresponde. Archivo: publicado-hero.html (3.139 car.).
- layout.liquid: CSS "TODOS LOS PRODUCTOS 18 dic" + "MENÚ PRODUCTO 18 dic" justo después de `/* ===== FIN CAFÉS PÁGINA 17 dic ===== */`; script `micelio-todos-js` después de `<!-- FIN CAFÉS PÁGINA 17 dic -->`. Layout 481.015 → 492.253 car.
- Fotos (activos del tema): mc-td-mano.webp (DSC03438) y mc-td-v60.webp (DSC03503), 1600x1200.

## Respaldos (activos del tema, verificados idénticos)
- respaldo-layout-2026-12-18-todos.txt (481.015 car.)
- respaldo-custom-code-66931-2026-12-18-todos.txt (1.602 car. = publicado-hero.html del 17-dic)

## Deshacer
1. Vista todos: pegar respaldo-custom-code-66931-2026-12-18-todos.txt en el Código personalizado de /all (editor visual) y Guardar. Vuelve la grilla nativa.
2. CSS/JS: en layout.liquid borrar desde `/* ===== TODOS LOS PRODUCTOS 18 dic ===== */` hasta `/* ===== FIN MENÚ PRODUCTO 18 dic ===== */` y el bloque `<script id="micelio-todos-js">…<!-- FIN TODOS LOS PRODUCTOS 18 dic -->`; o pegar el respaldo de layout completo.
3. Menú: Temas > Navegación > Menú principal, borrar los 3 subítems de PRODUCTO y Guardar.

## Verificado en vivo
- 1920, 2560 y 390: sin scroll horizontal; título, textos de las fotos y catálogo alineados al mismo borde (337 px a 1920; 20 px en celular). Contadores 6 cafés / 6 accesorios.
- /all y /cafes siguen con la portada "Del bosque a tu ritual"; /accesorios con su grilla; /drips sin cambios.
- Desplegable web al pasar el mouse y acordeón del celular.
- No probado: teléfono real, reducir movimiento.

## Ajuste 18-dic ~10:05 (pedido del dueño: "saca ese texto superior", "este igual")
- Ocultos por CSS el sobretítulo "Tienda Micelio" y los contadores "6 cafés / 6 accesorios" de las fotos (`.mc-td--b .mc-td__eb,.mc-td--b .mc-td__n{display:none!important}`, en el bloque TODOS LOS PRODUCTOS). Layout 492.253 → 492.430 car. Deshacer: borrar esa línea.

## Pendiente del dueño
- Fotos de los dos Filtros V60 (siguen "Foto pendiente").
