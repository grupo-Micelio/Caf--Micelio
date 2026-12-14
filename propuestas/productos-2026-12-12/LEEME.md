# Página de productos (/all): 3 propuestas, 12-dic-2026

Nada publicado. Las maquetas se montaron sobre la página real /all (fotos y CSS del tema Beer reales) dentro de un iframe en el navegador, sin guardar nada en Jumpseller. Capturas a 1920 y 390 px en `project-files/web/productos-2026-12-12/`.

## Diagnóstico de /all en vivo

- Título: "Café de especialidad y accesorios | Micelio Café" (bien).
- Metadescripción: repite la de la tienda, igual que la portada.
- h1 "Productos", oculto a la vista. Los 12 nombres de producto son h2.
- Solo hay JSON-LD de migas (BreadcrumbList). Canonical ya es /all.
- Banner: PNG de 728 px de alto con "COFFEE ROASTER" impreso en las bolsas (componente Imagen de la plantilla Categoría, compartido con /cafes).
- 12 productos: 6 cafés + 6 accesorios, todos en la misma grilla de 4 columnas.
- 7 productos con "Nuevo": los 6 accesorios y Geisha. Pierde sentido si casi todo es nuevo.
- Datos a corregir en el admin: "Filtros de papel V60 (100 unidades)" muestra una caja de CHEMEX; "Filtros de papel V60 (50 unidades)" no tiene foto.
- El pie aún dice "MICELIO COFFEE ROASTER".

## Las 3 propuestas

| | A · Catálogo en dos tiempos | B · Elige por sabor (recomendada) | C · Tienda con filtros |
|---|---|---|---|
| Cabecera | Verde con red de micelio, h1, bajada, atajos "Cafés 6 / Para preparar 6", 3 pasos | Crema, h1, bajada y caja "¿Qué sabor buscas?" con chips | Crema delgada, h1, una línea y "Ordenar" (usa ?sorting nativo) |
| Cafés | 3 columnas, nombre h3, perfil, precio "250 g · $X" | Tarjetas horizontales de 2 por fila: foto, distintivo, origen · proceso, notas, tabla con todos los formatos y precios, botón "Elegir molienda →" | Grilla de 3 con barra lateral de filtros (tipo, origen, proceso, marca) |
| Accesorios | Fila de 6 tarjetas chicas | Agrupados por método: AeroPress, Chemex, Hario V60 | Mezclados en la grilla, filtrables |
| Celular | 2 columnas | 1 columna, chips con desplazamiento | Filtros como chips con desplazamiento, 2 columnas |
| A favor | Menor riesgo, más cercano a lo actual | Precio de cada formato visible, guía para elegir, más texto útil para SEO | Escala cuando haya muchos más productos |
| En contra | Precio solo del formato menor | Página más larga | Con 12 productos los filtros sobran |

Las tres cierran con una tarjeta verde: "¿Tienes una cafetería, restaurante u hotel? Cotiza en Mayoristas →" (/mayoristas) y la línea de confianza: Webpay · envío a todo Chile con Bluexpress · retiro en Los Tilos 669, Puerto Varas · lunes a domingo, 08:00 a 21:00.

**Grupos de sabor de B (deducidos de las notas publicadas, confirmar con los socios):** Frutales = Huila, Gaseke A1. Dulces y achocolatados = Manzanares, Micorriza. Florales = Geisha Montaña Azul. Sin cafeína = La Secreta Decaf.

## Ajustes 12-dic noche (comentarios del dueño sobre las capturas)

- **A · "agrega un carrito"**: cada café lleva un botón terracota "Agregar" con ícono de carrito (en celular, solo el ícono). Al tocarlo se abre un selector rápido dentro de la tarjeta: formato (250 g / 500 g / 1 kg, o 200 g / 400 g en Geisha) y molienda (grano entero, fino, medio, grueso), con "Agregar al carro · $X" que cambia el precio según el formato. En celular el selector sube como hoja desde abajo. Los accesorios llevan un botón redondo de carrito. Opciones elegidas en verde, acción en terracota (igual que la ficha). Capturas: propuesta-A-1920-carrito.jpg y propuesta-A-390-carrito.jpg.
  - En la maqueta el botón no toca el carro real. En vivo usaría `Jumpseller.addProductToCart` con la variante elegida y actualizaría el contador de la barra.
- **B · "en móvil debe ser un menú horizontal"**: en celular los cafés pasan a un carrusel horizontal (deslizar, con la siguiente ficha asomando y puntos abajo que marcan cuál se ve y permiten saltar). Los chips de sabor siguen filtrando y el carrusel vuelve al inicio. En escritorio no cambia. La página en celular baja de ~4.600 a ~2.800 px de alto. Captura: propuesta-B-390-carrusel.jpg.
- **Rama de cafeto (ilustración enviada por el dueño, "guárdalo y utilízalo")**: el PDF de Illustrator trae 4 ramas en línea fina, el mismo estilo de las bolsas. Se guardó el original y las 4 ramas como SVG livianos (33 a 104 KB, ~13 KB comprimidos) en `project-files/web/ilustraciones/rama-cafeto/`. En las propuestas va de fondo sutil en los bordes, sin tapar fotos, precios ni botones: A en la cabecera verde (blanca, 16 %) y en "Para preparar en casa" (verde, 10 %); B en la cabecera crema (verde, 13 %); C en la cabecera (verde, 12 %). En celular más chica y más tenue. Capturas: propuesta-A-1920-rama.jpg, propuesta-B-1920-rama.jpg, propuesta-C-1920-rama-cabecera.jpg y rama-390-A-B-C.jpg.
  - En la maqueta el SVG se trae del repo y se recolorea al vuelo. En vivo se subiría como activo del tema ya coloreado (blanco y verde) y se pondría con `<img alt="" aria-hidden="true">`.
- **A · flores en los márgenes (pedido 12-dic noche)**: la misma flor de la portada (planta 02, rotada 18°) a la derecha de la primera fila de cafés, y el ramillete (planta 05) a la izquierda de los accesorios. Son las ilustraciones ya cargadas en el tema (`--mc-planta-02` y `--mc-planta-05`), con la misma opacidad de la portada, fuera del eje de 1280 px y solo desde 1200 px de ancho (en celular no hay margen). Captura: propuesta-A-1920-flores.jpg.

## Propuesta D · Combinada (pedido del dueño 12-dic noche, "haz una combinación de estas")

Archivos: `d.js` (parte de a.js) y `d.css` (= a.css + b.css + d-propio.css). Capturas: propuesta-D-1920.jpg, propuesta-D-390.jpg, propuesta-D-efecto-carrito.jpg y las de la ficha (abajo).

- **Base de A**: cabecera verde con los 3 pasos, rama de cafeto y flores en los márgenes, tarjetas de café con precio terracota.
- **Carrito**: botón "Agregar" con selector rápido de formato y molienda (precio cambia con el formato). Al agregar, la foto del producto vuela hasta el carrito de la barra, el carrito salta y el contador suma 1. Con movimiento reducido solo cambia el contador. En la maqueta no toca el carro real.
- **Tarjeta de café según el ejemplo del dueño** (12-dic ~21:00): distintivo en etiqueta oscura sobre la foto (y "Nuevo" en terracota), nombre, bajada corta (origen · proceso; en Micorriza "Blend espresso · 70 % lavado · 30 % natural"), hasta 3 chips de notas en vez del texto largo, línea, precio terracota con "CLP · 250 g" y botón "Agregar". Notas y bajada salen del campo Perfil que ya imprime la tarjeta.
- **Ficha técnica** (pedido del dueño): se abre desde el **nombre del café** y desde el **botón "Ficha técnica"** a la derecha del nombre: la miniatura redonda de la tabla de sabor con su rótulo debajo (pedido 12-dic 21:28; ya no va sobre la foto, que queda limpia). La foto sigue llevando a la página del café, y el nombre conserva su enlace para buscadores (clic con Ctrl o rueda abre la página).
  - Ventana (`<dialog>` nativo, sin librerías): a la izquierda la tabla de sabor del dueño; a la derecha puntaje SCA, notas, perfil (cuerpo, acidez...), tabla (origen, finca, varietal, altitud, proceso), métodos de receta, "Ver ficha completa y recetas →" (`/<café>#ficha-tecnica`) y "Agregar al carro" (cierra la ficha y abre el selector de formato y molienda). Escape o clic fuera la cierran y el foco vuelve al botón. En celular es una hoja que sube desde abajo, con "Agregar al carro" fijo al pie.
  - Los datos se leen de la ficha publicada en la página de cada café (`.mc-ficha`) al abrirla; no hay datos escritos a mano salvo la acidez y la composición del blend, que vienen de las imágenes del dueño.
  - Miniaturas: recorte del centro de cada tabla de sabor, 160 × 160 webp de 3 a 7 KB (`sabor/mini-*.webp`). Tablas completas: `fotos-web/<café>/c1.webp` (Gaseke `c2.webp`), 800 × 1067 webp en `sabor/`, se bajan solo al abrir la ficha.
  - **Micorriza no tiene ficha técnica** en su página: la ventana muestra la tabla de sabor, composición y acidez, y el aviso "Ficha técnica pendiente"; su enlace dice "Ver página del café".
  - **Datos que no calzan**: Huila dice "Acidez Cítrica" en su ficha publicada y "Acidez Media" en la imagen del dueño. La tarjeta de Huila dice "cacao blanco" (campo Perfil) y la ficha "chocolate blanco". Geisha no indica acidez en su imagen.
  - Al publicar: `id="ficha-tecnica"` en el bloque `.mc-ficha` de cada descripción; tablas y miniaturas como activos del tema.
  - Capturas: propuesta-D-1920.jpg, propuesta-D-390.jpg, propuesta-D-1920-ficha-huila.jpg, propuesta-D-1920-ficha-micorriza.jpg, propuesta-D-390-ficha.jpg.
- **Granos de café en el margen izquierdo** (pedido 12-dic noche): ilustración de cerezas (planta 01, la misma de la portada) a la altura de la 2.ª fila de cafés, solo desde 1200 px.
- **Accesorios por método (de B)**: AeroPress, Chemex y Hario V60 en tarjetas, cada fila con foto, nombre, precio y botón de carrito redondo (con el mismo efecto).
- **Menú horizontal en celular (de B)**: cafés y métodos se deslizan de lado, con puntos abajo.

## SEO común a las 3

1. h1 visible: "Café de especialidad y accesorios".
2. Metadescripción propia de /all (147 caracteres): "Café de especialidad tostado en Puerto Varas: Colombia, Ruanda y Perú, en grano o molido. Accesorios AeroPress, Chemex y Hario. Envío a todo Chile."
3. h2 por sección (Cafés de especialidad, Para preparar en casa) y productos como h3.
4. Bajada corta con origen, "pequeños lotes", envío y retiro.
5. Sin banner con texto impreso en /all.
6. alt descriptivo en cada foto (nombre + origen).
7. Opcional: JSON-LD ItemList con los productos.

## Cómo se implementaría (tras elegir)

- **Liquid** en la plantilla Categoría, solo para /all (condición por permalink), leyendo precios y formatos desde las variantes de Jumpseller. En las maquetas los precios están escritos a mano solo para la captura; en vivo nunca.
- **CSS** en un bloque nuevo al final de MICELIO-UX (`.mc-tienda-*`), con respaldo versionado.
- **JS mínimo**, solo para los chips de sabor (B) o los filtros (C). Sin librerías.
- /cafes queda igual salvo que se pida.
- Metadescripción: en el admin de la categoría o por Liquid en layout.liquid (igual que el título de /all).

## Cómo volver atrás

Borrar el bloque CSS nuevo de MICELIO-UX y el Liquid condicionado a /all; el feed nativo de Beer vuelve a mostrarse solo. El banner se oculta por CSS, no se borra.

## Archivos

- `comun.js` / `comun.css`: lectura del feed real, helpers, cabecera, cierre y reglas comunes.
- `a.*`, `b.*`, `c.*`: cada propuesta.
- Para verlas: cargar `comun.css`, `X.css`, `comun.js`, `X.js` en /all (inyección desde raw.githubusercontent en el navegador).
