# Kaizen a producción: Mayoristas y Productos (13-dic-2026)

Pedido del dueño (13-dic, 12:38 Chile): pasar desde el borrador Kaizen al tema en vivo **Beer** (id 996583) el catálogo de Mayoristas y el catálogo de Productos. Nada más.

Publicado entre 12:45 y 13:10 (hora de Chile). Verificado en vivo.

## De dónde salió

- Se usó **Kaizen v0.3.4** de la carpeta `Micelio Website\Versionamiento`, no el borrador Kaizen de la tienda (id 1052060), que sigue en v0.3.3.
- Motivo: la v0.3.4 trae las correcciones del dueño. Quita "despachamos", arregla el botón a `#cafes`, cambia "Escríbenos por WhatsApp" por "Escríbenos →" (no hay WhatsApp publicado) y cambia "Tu pedido cada mes" por "Vuelve a tu café favorito" (suscripciones en pausa).
- Código exacto publicado: carpeta del repo `propuestas/kaizen-integracion-2026-12-13/` (rama `claude/project-thread-099rcv`).

## Qué cambió en Beer

### 1. Archivos del tema (Editor de código > Assets)
- Respaldos: `respaldo-layout-2026-12-13.txt` (layout.liquid anterior, 2.625 líneas) y `respaldo-custom-code-22627-2026-12-13.txt` (Mayoristas anterior).
- 9 fotos nuevas: `mc-p-geisha.jpg`, `mc-p-manzanares.jpg`, `mc-p-huila.jpg`, `mc-p-gaseke.jpg`, `mc-p-decaf.jpg`, `mc-p-kit-v60.jpg`, `mc-p-aeropress-clear.jpg`, `mc-p-filtros-chemex.jpg`, `mc-p-filtros-aeropress.jpg`.

### 2. layout.liquid
- Bloque CSS `KAIZEN 13 dic: Mayoristas y Productos` dentro de `<style id="micelio-ux">`, justo después de `FIN contacto 12 dic`. Termina en `FIN KAIZEN 13 dic`. Copia: `kaizen-13dic.css`.
  - Trae de Kaizen: foto de oficio en Mayoristas, tres pasos en horizontal, molienda obligatoria y barra de compra de la ficha rápida, estilo de la ficha rápida.
  - No trae: barra superior, Inicio, carro lateral, Nosotros ni Contacto de Kaizen.
  - Ajustes propios de Beer al final del bloque:
    - Contraste de la ficha rápida (Beer la muestra en esquema oscuro; los textos quedaban gris sobre verde, 1,5:1). Ahora 6,5:1 a 10:1. Copia: `contraste-13dic.css`.
    - Geisha llena su recuadro en escritorio (con `contain` quedaba una franja de otro gris arriba y abajo).
    - Botones nativos de vista rápida ocultos en todo el sitio: la ficha rápida solo se abre desde "Ver ficha" del catálogo.
- Script `<script id="micelio-ficha-js">` antes de `<script id="micelio-nosotros-js">`. Copia: `micelio-ficha-js.html`. Actúa solo dentro de la ficha rápida: molienda obligatoria, cantidad −/+ y barra de compra en celular. La ficha de producto y el carro quedan como estaban.

### 3. Mayoristas (`/mayoristas`)
- Componente `custom-code-22627` reemplazado por la versión v0.3.4 (copia: `custom-code-22627.html`). Los sellos SA100 apuntan a los archivos de Beer.

### 4. Configuración del tema
- Bloque de producto: "Habilitar vista rápida" ACTIVADO (antes apagado).
- Vista rápida de producto: texto del botón "Ver ficha" (antes "Vista rápida"). Colores: Dark, igual que en Kaizen.

### 5. Plantilla Categoría > Default (la comparten `/all` y `/cafes`)
Orden nuevo:
1. category-heading-1 (h1 "Productos", oculto a la vista, sigue para SEO)
2. **custom-code-66931**: portada "Del bosque a tu ritual." (copia `custom-code-22502.html`)
3. template-image-1 (banner viejo, se oculta solo en estas páginas)
4. product-feed (lista nativa, se oculta; el catálogo lee de aquí los precios)
5. **custom-code-18819**: "Elige tu café" + "Para preparar en casa" (copia `custom-code-cafes.html`)
6. **custom-code-55376**: "Tu café de siempre, sin que se acabe" (copia `custom-code-76482.html`)

## Verificación en vivo
- `/all`, `/cafes` y `/mayoristas` a 1920 y 390 px: sin scroll lateral. A 2048 también.
- Precios leídos de la tienda: Geisha $20.990, Manzanares $14.490, Huila $20.990, Gaseke $16.490, La Secreta $17.990, Kit V60 $46.990, AeroPress $74.990, Chemex $19.990, filtros AeroPress $14.990, V60 100 u $13.200, V60 50 u $6.200.
- Las 10 imágenes cargan. Todos los enlaces llevan a páginas que existen.
- "Ver ficha" en Huila y Manzanares abre la ficha rápida con molienda obligatoria, cantidad y barra "Elegir molienda".
- Un solo h1 en `/all`. Título y descripción SEO sin cambios.
- Dato de Mayoristas "más de 300 jueces, 4.200 locales, #37" confirmado en forbes.cl (22-sep-2026).
- No se probó una compra real desde la ficha rápida: la prueba la hace el dueño.

## Efectos a tener en cuenta
- `/cafes` muestra lo mismo que `/all` (misma plantilla).
- El catálogo está escrito a mano: un producto nuevo **no aparece solo** en `/all`. Hay que sumarlo al componente custom-code-18819. Los precios sí se actualizan solos.
- Micorriza no está en la vitrina (en pausa).
- En `/all`, el enlace "Ver catálogo completo →" del encabezado lleva a la misma página (en `/cafes` sí sirve). Venía así de Kaizen.
- Las fotos de bolsa tienen alt "bolsa Micelio Coffee Roaster Co.", que es lo que dice la bolsa impresa.

## Cómo deshacer (en este orden)
1. **Productos**: en el editor visual, plantilla Categoría > Default, ocultar (menú ⋮ > Ocultar) custom-code-66931, custom-code-18819 y custom-code-55376. Vuelven el banner y la lista nativa.
2. **Mayoristas**: abrir custom-code-22627 y pegar el contenido de `respaldo-custom-code-22627-2026-12-13.txt`. Guardar.
3. **Vista rápida**: Configuración del tema > Bloque de producto > desactivar "Habilitar vista rápida". El texto del botón puede quedar.
4. **layout.liquid**: borrar desde `/* ===== KAIZEN 13 dic` hasta `/* ===== FIN KAIZEN 13 dic ===== */`, y borrar el `<script id="micelio-ficha-js">` completo. O pegar entero `respaldo-layout-2026-12-13.txt`.
5. Las 9 fotos `mc-p-*.jpg` pueden quedar; no pesan en otras páginas.

## Commits
- 0b0113c: paquete Mayoristas y Productos.
- 67296d3: contraste de la ficha rápida.
- 9ab5f00: este registro y el ajuste de la foto de Geisha.

## Actualización 13-dic ~18:50 Chile: catálogo de 6 cafés (pedido del dueño)
Pedido: "se subió una nueva actualización, ve a ese link y actualiza la plantilla de precios" (borrador Kaizen, plantilla Categoría).

- Qué cambió en Kaizen: solo el bloque de cafés (custom-code-cafes). Suma **Micorriza** (foto del producto en la tienda, imagen 85543722; precio desde $17.990), las 6 tarjetas pasan a 3 columnas parejas con foto 3:4 (Geisha ya no ocupa dos filas), texto "Seis cafés…" y "Compra por kilo" incluye Micorriza.
- En Beer: custom-code-18819 reemplazado por ese bloque, con las rutas de fotos de Kaizen cambiadas a Beer. Copia exacta: `custom-code-cafes.html` (la anterior quedó en `custom-code-cafes-v034.html`).
- No se tomó de Kaizen: su portada (custom-code-22502) y "Tu café de siempre" (custom-code-76482) siguen en la versión anterior v0.3.3. En vivo quedan las de v0.3.4, que tienen las correcciones del dueño: botón "Elegir mi café" que baja a los cafés (en Kaizen apunta a la lista oculta), "Escríbenos →" sin WhatsApp y "Vuelve a tu café favorito" en vez de "Tu pedido cada mes".
- Verificado en vivo: /all y /cafes con 6 cafés y precios de la tienda, foto de Micorriza carga, sin scroll lateral a 1920 y 390 px. "Ver ficha" de Micorriza abre la ficha rápida con molienda obligatoria y "Agregar al Carro" activo (stock ilimitado).
- El ajuste de Geisha en layout (cover ≥992 px) queda; con el recuadro 3:4 no cambia nada.
- Deshacer: abrir custom-code-18819 en Beer y pegar `custom-code-cafes-v034.html`.
