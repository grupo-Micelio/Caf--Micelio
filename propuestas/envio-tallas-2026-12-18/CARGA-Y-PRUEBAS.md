# Envíos con las tallas de Bluexpress: carga y pruebas (18-dic-2026)

Pedido del dueño (18-dic 11:30 y 12:31): trabajar con los tamaños estándar de Bluexpress en el cálculo del despacho. Cafés de 250 g y Geisha 200 g como XS; 500 g y 1 kg como S; sobre 3 kg talla M; sobre el máximo de M, talla L; filtros, AeroPress y Kit V60 definidos como S. Eligió "Cargar ahora" en la tarjeta de las 12:45.

## Tallas oficiales (blue.cl, "Conoce nuestras tallas", revisada el 18-dic-2026)

| Talla | Hasta (cm) | Hasta (kg) |
| --- | --- | --- |
| XS | 20 x 15 x 6 | 0,5 |
| S | 30 x 20 x 20 | 3 |
| M | 30 x 30 x 25 | 6 |
| L | 70 x 70 x 70 (dimensiones máximas) | 20 |

Bluexpress cobra el mayor entre el peso real y el peso por volumen (largo x ancho x alto / 4.000). Jumpseller no tiene un campo de talla: el método Bluexpress (id 877760) cotiza con el peso de cada variante y las medidas de cada producto.

## Qué se cargó (admin de Jumpseller, 18-dic ~13:00 Chile)

| Producto (id) | Peso por variante (kg) | Medidas ancho x alto x largo (cm) |
| --- | --- | --- |
| Huila Natural (36248230), Manzanares (36249927), Micorriza (36257002), Gaseke A1 (36257316), La Secreta Decaf (36322154) | 250 gr: 0,3 · 500 gr: 0,55 · 1 kilo: 1,05 (12 variantes cada uno) | 15 x 20 x 6 |
| Geisha Montaña Azul (1235503349) | 200 grs: 0,25 · 400 grs: 0,55 (8 variantes) | 15 x 20 x 6 |
| AeroPress Clear (1235504879) | 0,6 (sin cambio) | 20 x 20 x 10 |
| Kit V60 Hario (1235504888) | 1,2 (sin cambio) | 20 x 20 x 10 |
| Filtros AeroPress (1235504881), Chemex (1235504882), V60 100 u (1235504884), V60 50 u (1235504885) | 0,1 · 0,4 · 0,2 · 0,1 (sin cambio) | 20 x 20 x 10 |

El peso de envío del café es el contenido más unos 50 g de bolsa y empaque: es un estándar, no un peso medido bolsa por bolsa. La medida de los cafés es el máximo de la talla XS. La caja de los accesorios (20 x 20 x 10 cm = 1 kg por volumen) es un estándar para que cada uno caiga en S.

Verificado después de guardar, leyendo la API del admin: las 68 variantes tienen su peso nuevo y los 12 productos sus medidas nuevas. En cada guardado se comparó el producto antes y después: solo cambiaron peso y medidas (precios, stock, SKU, descripción y opciones quedaron iguales).

## Cómo se cargó

- Accesorios y medidas de los cafés: ficha del producto (`/admin/cl/products/v2/edit/<id>`), sección Envío, campos `shipping.width`, `shipping.height`, `shipping.length`, y Guardar.
- Pesos de variantes: página "Mostrar resultados completos" (`/admin/cl/products/v2/edit/<id>/variants`), campo `variant-<id>-weight` de cada variante, y Guardar. La ficha principal solo muestra 10 variantes.
- El campo de peso del producto (`shipping.weight`) de los cafés quedó con el peso de la primera variante (0,3 o 0,25): lo actualiza Jumpseller solo.

## Respaldo y deshacer

- Valores anteriores: `respaldo-pesos-medidas-2026-12-18.json` (en esta carpeta y en `/mnt/project-files/web/envio-tallas-2026-12-18/`). Trae, por producto, el bloque `envio` (peso y medidas) y el peso de cada variante con su id.
- Antes: las 68 variantes de café pesaban 1 kg; Huila, Micorriza, Gaseke y La Secreta medían 20 x 30 x 30 cm; Manzanares y Geisha 20 x 20 x 30 cm; los accesorios no tenían medidas (0).
- Deshacer: volver a cargar esos valores en las mismas pantallas.

## Pruebas de cotización (18-dic ~13:10 Chile)

Hechas en un carro de prueba en `micelio-cafe.jumpseller.com` (otro dominio, para no tocar el carro del dueño en www.miceliocafe.cl), con el formulario "Calcular los gastos de envío" del carro (`POST /cart/estimate`). No se creó ningún pedido ni se pasó al pago. El carro de prueba quedó vacío. Molienda usada: Grano Entero.

| Pedido | Peso (kg) | Providencia (RM) | Coyhaique | Otro destino |
| --- | --- | --- | --- | --- |
| 1 x 250 g | 0,3 | $5.411 | $8.951 | Puerto Montt $5.411 |
| 1 x Geisha 200 g | 0,25 | $5.411 | $8.951 | |
| 1 x 500 g | 0,55 | $5.411 | $8.951 | |
| 1 x 1 kg | 1,05 | $5.411 | $8.951 | Puerto Montt $5.411 |
| Kit V60 solo | 1,2 | $5.411 | $8.951 | |
| AeroPress Clear solo | 0,6 | $5.411 | | |
| Filtros Chemex solos | 0,4 | $5.411 | | |
| Kit V60 + 1 x 250 g | 1,5 | $5.411 | $8.951 | |
| 5 x 250 g | 1,5 | $5.411 | | |
| 2 x 1 kg | 2,1 | $5.411 | $8.951 | |
| Kit V60 + Filtros V60 100 u + 1 x 1 kg | 2,45 | $5.411 | | |
| 2 x 1 kg + 1 x 500 g | 2,65 | $5.411 | $8.951 | |
| 2 x 1 kg + 1 x 500 g + 1 x 250 g | 2,95 | $5.411 | | |
| AeroPress + Filtros AeroPress + 2 x 250 g | 1,3 | $6.154 | $11.871 | |
| 6 x 250 g | 1,8 | $6.154 | $11.871 | |
| 7 x 250 g | 2,1 | $6.154 | $11.871 | |
| 3 x 1 kg | 3,15 | $6.154 | $11.871 | |
| Carro de prueba del dueño: 3 x 1 kg Manzanares + 1 x 500 g + 3 x 250 g | 4,6 | $6.154 | $11.871 | comuna de Aisén $17.805 |
| 5 x 1 kg | 5,25 | $6.154 | $11.871 | |
| 6 x 1 kg | 6,3 | $7.880 | $14.765 | |
| 7 x 1 kg | 7,35 | $7.880 | | |
| 10 x 1 kg | 10,5 | $9.520 | $23.400 | |
| 15 x 1 kg | 15,75 | $9.520 | | |
| 19 x 1 kg | 19,95 | $11.013 | $27.784 | |
| 20 x 1 kg | 21 | $11.013 | | |

Lectura:

- Los cortes de 3 kg y 6 kg se cumplen: 2,95 kg cotiza el primer tramo y 3,15 kg el segundo; 5,25 kg el segundo y 6,3 kg el tercero.
- XS y S cotizan lo mismo en el pago de la tienda (contrato de Bluexpress de Jumpseller).
- Sobre 6 kg hay más de un tramo: 6,3 y 7,35 kg cotizan igual; 10,5 y 15,75 kg cotizan igual; 19,95 y 21 kg cotizan igual. Los cortes exactos no se probaron.
- 21 kg se cotiza igual, aunque Bluexpress no acepta paquetes de más de 20 kg.
- Varias unidades cuentan por volumen antes de lo esperado: 6 x 250 g (10.800 cm³, 2,7 kg por volumen) ya cotiza el segundo tramo, y también AeroPress + filtros + 2 x 250 g (11.600 cm³, 2,9 kg). 5 x 250 g (9.000 cm³) y Kit + filtros + 1 kg (9.800 cm³) cotizan el primero. Calza con que Jumpseller redondee hacia arriba el lado del cubo equivalente (23 cm = 3,04 kg), pero eso es una inferencia: la ayuda de Jumpseller no menciona redondeo.
- Antes del cambio el dueño cotizó ese carro de 7 bolsas a Aisén en $45.316 (no quedó registrada la comuna).
- Filtros V60 50 u no se pudo agregar al carro: figura con stock 0 en Jumpseller. No se tocó.

## Pendiente

- Medir la bolsa de 250 g llena: si ocupa menos que 20 x 15 x 6 cm, bajar la medida para que 6 a 10 bolsas chicas queden en S.
- Medir la caja real de cada accesorio.
- Definir cómo se atiende un pedido de más de 20 kg.
- Decidir si el costo del empaque se suma al envío ("Agregar una variación de precio" en el método Bluexpress).
- Confirmar con una factura de Bluexpress si el precio del pago es con o sin IVA (la ayuda de Jumpseller dice "sin IVA").
