# Página de cafés (/all y /cafes): opción B publicada

Publicada el 17-dic-2026, alrededor de las 23:10 hora de Chile, en el tema Beer (id 996583).
El dueño eligió la opción **B · Como láminas de Inicio** en la tarjeta (22:59) y después pidió sacar dos subtextos, en web y en celular:
- el párrafo bajo "Del bosque a tu ritual" en la portada;
- el párrafo bajo "Elige tu café" ("Seis cafés tostados en pequeños lotes…").

## Qué quedó en vivo
- **Portada** (custom-code-66931 = `publicado-hero.html`): foto de borde a borde, sobretítulo "Café de especialidad en Puerto Varas", título "Del bosque / a tu ritual." y un solo botón terracota "Elige mi café" (lleva a #cafes). Sin "Ver catálogo completo" y sin subtexto.
- **Catálogo** (custom-code-18819): sin el subtexto de "Elige tu café"; "Más formas de comprar" queda oculto por CSS (no se borró); en Accesorios se agregó el enlace "Ver todos los accesorios →" a /accesorios.
- **Cierre** (custom-code-55376 = `publicado-cierre.html`): franja oscura con la red, "Tu café de siempre, sin que se acabe", "Compra por kilo o pide tu café de siempre.", botón "Escríbenos al WhatsApp" y enlace "¿Cafetería u oficina? Canal mayorista →" a /mayoristas. Reemplaza la tarjeta Geisha y las 3 tarjetas anteriores.
- **CSS** (`publicado.css`): bloque "CAFÉS PÁGINA 17 dic" dentro de micelio-ux, después de `/* ===== FIN CONTACTO 17 dic ===== */`. Termina en `/* ===== FIN CAFÉS PÁGINA 17 dic ===== */`.
- **JS** (`publicado.js`): `<script id="micelio-cafes-js">` entre `<!-- CAFÉS PÁGINA 17 dic -->` y `<!-- FIN CAFÉS PÁGINA 17 dic -->`, después de `<!-- FIN CONTACTO 17 dic -->`. Dibuja la red del cierre; solo corre si existe `.mc-cf-cierre .mc-cierre`.
- layout.liquid: 469.145 → 479.745 caracteres.
- **Página nueva /accesorios**: categoría "Accesorios" (id 2953209), oculta en todos los menús, con los 6 accesorios (AeroPress Clear, Filtros AeroPress, Filtros Chemex, Filtros V60 100 u, Filtros V60 50 u, Kit V60 Hario). Usa la misma plantilla Categoría: la portada se quita sola y el script marca `html.mc-accs-on`, que oculta el catálogo de cafés y el cierre. Queda la grilla nativa con precios.

## Respaldos (activos del tema, verificados idénticos a lo que había antes)
- `respaldo-layout-2026-12-17-cafes.txt` (469.145 car., layout antes de este cambio)
- `respaldo-custom-code-66931-2026-12-17-cafes.txt` (5.020 car., portada anterior "Encabezado A")
- `respaldo-custom-code-18819-2026-12-17-cafes.txt` (16.166 car., catálogo anterior)
- `respaldo-custom-code-55376-2026-12-17-cafes.txt` (6.450 car., "Tu café de siempre" anterior)

URL de cada uno: `https://assets.jumpseller.com/store/micelio-cafe/themes/996583/<nombre>`.

## Cómo deshacer
1. Editor visual > Categoría > cada Código personalizado (66931, 18819, 55376): pegar el respaldo correspondiente y Guardar.
2. Editor de código > layout.liquid: borrar desde `/* ===== CAFÉS PÁGINA 17 dic` hasta `/* ===== FIN CAFÉS PÁGINA 17 dic ===== */`, y desde `<!-- CAFÉS PÁGINA 17 dic -->` hasta `<!-- FIN CAFÉS PÁGINA 17 dic -->`. Guardar. (O pegar el respaldo del layout entero, si no hubo otros cambios después.)
3. La categoría Accesorios puede quedarse (no aparece en menús); para quitarla, desactivarla en Productos > Categorías.

## Verificado en el sitio publicado
- /all y /cafes a 2560, 1920 y 390 px: sin scroll horizontal, un solo botón (terracota #A84A35), sin subtexto en portada ni en "Elige tu café", título del catálogo Lato 700 28 px, "Más formas" oculto, enlace a /accesorios, red del cierre dibujada, WhatsApp en pestaña nueva y /mayoristas. Sin errores en consola.
- /accesorios a 1920 y 390: grilla con los 6 accesorios, sin portada, catálogo ni cierre.
- Inicio y Contacto sin cambios (red y slider funcionando).
- Capturas: `/mnt/project-files/web/cafes-pagina-2026-12-17/en-vivo-cafes-B-web-y-celular.jpg` y `en-vivo-accesorios-web-y-celular.jpg`.

## No probado / pendiente
- Teléfono real y "reducir movimiento" en vivo.
- /accesorios no muestra título visible (igual que las demás categorías: el título queda oculto a la vista y presente para SEO).
- El producto "Filtros de papel V60 (100 unidades)" muestra una foto de Chemex en la grilla nativa; en el catálogo de /all ambos filtros V60 dicen "Foto pendiente".
- "Compra por kilo" va al WhatsApp; la bolsa de 1 kg ya existe como formato en 5 cafés (no en Geisha).

## 17-dic ~23:30 · botón "Ver todos los productos" (comentarios del dueño sobre la captura B)
Pedidos: "agrega un botón interactivo que te derive al link de ver todos los productos, mantén la estética de la página" (junto a "Elige mi café") y "cambia accesorio por producto" (en el enlace de Accesorios).
- Portada (66931 = `publicado-hero.html`, commit 77c6dae): segundo botón "Ver todos los productos →", borde crema sobre la foto; al pasar el mouse se llena de crema, el texto pasa a verde y la flecha se corre. En celular queda bajo "Elige mi café".
- Catálogo (18819): el enlace de Accesorios dice "Ver todos los productos →".
- Los dos llevan a `/all?sorting=position-asc&vista=todos`: el script de la portada, con `vista=todos`, no pone la portada ni los bloques de cafés (marca `mc-accs-on` y `mc-todos-on`) y deja la grilla nativa con los 12 productos, cafés primero, bajo la foto de las bolsas de la categoría.
- /accesorios sigue existiendo, pero ya no tiene enlaces.
- CSS: reglas nuevas al final del bloque "CAFÉS PÁGINA 17 dic" (antes de su FIN). Layout 479.745 → 481.015 car.
- Respaldo: `respaldo-layout-2026-12-17-cafes-boton.txt` (479.745, verificado idéntico). Portada anterior = `publicado-hero.html` del commit 2c60afc. Catálogo anterior: mismo enlace con texto "Ver todos los accesorios" y href "/accesorios".
- Deshacer: pegar la portada de 2c60afc en 66931; en 18819 volver el enlace; borrar del layout desde `/* 17 dic 23:20` hasta antes del FIN del bloque.
- Verificado en vivo a 1920 y 390: sin scroll horizontal, los dos botones visibles, la vista de todos los productos sin portada ni bloques de cafés. Captura: `en-vivo-boton-todos-los-productos.jpg`.
