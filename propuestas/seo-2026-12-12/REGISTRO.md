# SEO publicado · 12 dic 2026 (pedido del dueño: "sigue con todos los cambios y aplicalos")

Todo verificado en vivo (título, meta descripción, un solo h1) después de guardar.

## 1. Fichas de café (Productos > editar > "Vista Previa de Resultados de Búsqueda" > Habilitar Edición)

| Producto (id) | Título antes | Título ahora | Descripción ahora |
|---|---|---|---|
| Geisha Montaña Azul (1235503349) | **Chiroso** (error) | Geisha Montaña Azul, Perú 89 pts \| Micelio Café | Edición reserva de Cajamarca, Perú, 89 puntos SCA: jazmín, frambuesa y cereza, suave y sedoso. Ideal para V60 y Chemex. Tostado en Puerto Varas. |
| Micorriza (36257002) | Micorriza | Micorriza, blend para espresso \| Micelio Café | Nuestro blend de la casa para espresso, cappuccino y flat white: equilibrado y profundo. Tostado en pequeños lotes en Puerto Varas, envío a todo Chile. |
| Manzanares (36249927) | Manzanares | Café Manzanares, Colombia \| Micelio Café | Café de especialidad de Caldas, Colombia: caramelo, chocolate dulce y manjar, de cuerpo cremoso. Tostado en Puerto Varas, en grano o molido. |
| Gaseke A1 (36257316) | Gaseke A1 | Café Gaseke A1, Ruanda \| Micelio Café | Café de especialidad de Ruanda: durazno, flor de Jamaica y naranja, jugoso y brillante. Ideal para V60 y Chemex. Tostado en Puerto Varas. |
| Huila Natural (36248230) | Huila Natural | Café Huila Natural, Colombia \| Micelio Café | Café de especialidad de Huila, Colombia, de proceso natural: frutos rojos, chocolate blanco y vainilla. Tostado en Puerto Varas, en grano o molido. |
| La Secreta Decaf (36322154) | La Secreta Decaf | La Secreta Decaf, café sin cafeína \| Micelio Café | Café de especialidad descafeinado con caña de azúcar: dulce y con cuerpo, para espresso o filtrado. Tostado en Puerto Varas, envío a todo Chile. |

Descripción antes: los primeros 350 caracteres del texto de cada ficha (lo que Jumpseller pone por defecto). En la Geisha era el texto del **Chiroso** (Damasco, Frutilla… Piendamó, Cauca, Colombia): no restaurar.
Respaldo de los valores anteriores: localStorage del admin, claves `mc-seo-antes-<id>`.

## 2. Categoría y páginas

- Categoría Cafés (/cafes, id 2933701): título "Cafés" → "Cafés de especialidad en grano y molido | Micelio Café"; descripción vacía → "Cafés de especialidad de Colombia, Ruanda y Perú, más nuestro blend de la casa. Tostados en pequeños lotes en Puerto Varas, con envío a todo Chile." URL sin cambio.
- Página Nosotros (2925950): título "Nosotros" → "Nosotros: la historia de Micelio Café en Puerto Varas"; descripción (329 car., texto viejo de la página) → "Tostaduría y cafetería de especialidad en Los Tilos 669, Puerto Varas. Dos años entre las 100 mejores cafeterías de Sudamérica (#33 en 2025, #37 en 2026)." Cuerpo de la página sin cambio (respaldo en localStorage `mc-respaldo-pagina-2925950-cuerpo`).
- Página Mayoristas (2925393): título "Mayoristas" → "Café de especialidad para negocios | Micelio Mayoristas". Descripción sin cambio (ya era buena).
- Página demo "Entrada del Blog" (/entrada-del-blog, texto de ejemplo de Jumpseller, estaba Pública y en el sitemap): pasada a **Borrador**. Ahora da 404 y salió del sitemap. Deshacer: Páginas > Entrada del Blog > Estado: Público.

## 3. Tienda (Configuración > General > Metadescripción)

- Antes (163 car.): "Tostaduría de café de especialidad en Puerto Varas, Chile. Compra café en grano o molido con envío a todo Chile, o visítanos en nuestra cafetería en Los Tilos 669."
- Ahora (132): "Tostaduría y cafetería de especialidad en Puerto Varas. Café en grano o molido con envío a todo Chile, o visítanos en Los Tilos 669."
- El nombre de la tienda NO se cambió (sale en correos y boletas).

## 4. layout.liquid (Editor de código)

- `<title>{{ page_title }}</title>` reemplazado por `titulo.liquid`: portada = "Micelio Café · Café de especialidad en Puerto Varas"; /all = "Café de especialidad y accesorios | Micelio Café"; el resto igual que antes.
- Después de `{% render 'schema' %}` se agregó `negocio-jsonld.liquid`: datos del negocio para Google (CafeOrCoffeeShop) solo en portada: nombre, dirección Los Tilos 669, Puerto Varas, Los Lagos; horario lunes a domingo 08:00–21:00; reconocimientos SA100 2025 #33 y 2026 #37. Sin teléfono ni rango de precios hasta que el dueño los confirme.
- Largo de layout.liquid: 160729 → 162205.
- Deshacer: borrar los dos bloques que empiezan con `{% comment %} MC-SEO 12 dic 2026` y dejar `<title>{{ page_title }}</title>`.

## Pendiente SEO (no tocado)

- /contact no tiene h1.
- En el sitemap siguen /suscripciones (en pausa), /blog (vacío), /drips, /proceso-lavado y /proceso-natural.
- El texto "MICELIO COFFEE ROASTER" del carro y "Micelio Coffee Roasters" del pie siguen.
- Agregar teléfono/WhatsApp a los datos del negocio cuando el dueño lo confirme.
