# Lentitud de la tienda y botón "Agregar al Carro" · 17 dic 2026

Tema publicado Beer (996583), archivo `layout.liquid`. Tres guardados, cada uno con su respaldo.

## Pedido del dueño
- 18:54: "No está cargando, los botones están funcionando lento."
- 19:30: "si encuentra el problema aplica la solución."
- 19:31: lo vio en la página de un café; al presionar "Agregar al Carro" tarda y "la imagen no fluye".

## Qué pasaba
1. Cada página con tarjetas de café descargaba de fondo la página completa de cada café, dos veces (una el catálogo y otra la ficha rápida), y el carrito lo hacía una tercera vez. Inicio, Cafés y Productos: 12 descargas, 1.350 KB comprimidos (6,5 MB sin comprimir). Página de un café: 8 descargas, 901 KB. La tienda responde esas descargas una tras otra, así que todo lo demás esperaba detrás: precios en "…" hasta 2,5 a 3,3 s, ficha rápida en "Cargando formatos…" 1,1 s, carrito 1,3 s en vez de 0,3 s. Las páginas pesan 27% más que el 14-dic porque todo el código va dentro del layout.
2. En la página de un café, tras tocar "Agregar al Carro" pasaban 1,2 a 1,4 s sin ninguna señal: el tema espera la respuesta de la tienda (0,9 a 1,5 s, es tiempo del servidor de Jumpseller) y después vuelve a leer el carrito (0,3 s) antes de avisar. Además el círculo que vuela usaba la foto grande de la galería (1600 x 2133) para 68 px.

No era una caída: Jumpseller sin incidentes y nadie tocó el tema el 17-dic antes de estos cambios.

## Qué se publicó
| Hora | Cambio | Layout | Respaldo (activo del tema) |
|---|---|---|---|
| 19:41 | Fichas compartidas: nuevo script `micelio-fichas-js` (bloque "FICHAS COMPARTIDAS 17 dic", antes de `micelio-catalogo-js`). Cada café se lee una sola vez y solo su sección (`/<café>?sections=product-template`, unos 7 KB). Ajustes en `micelio-catalogo-js`, `micelio-ficha-rapida-js` y `micelio-carrito-js`. El precio "desde" se toma de la propia página, sin esperar descargas. Con ahorro de datos o 2G no se precarga. | 442.768 a 444.658 | `respaldo-layout-2026-12-17-rendimiento.txt` |
| 19:57 | Botón de la ficha: `micelio-agregado-js` nuevo (11.005 car.) y 6 líneas al final del CSS "AGREGADO AL CARRITO 16 dic". El botón dice "Agregando…" al instante, la foto sale apenas la tienda confirma (ya no espera la relectura del carrito), termina en "Agregado al carro ✓" y el círculo usa la miniatura 200 x 267. | 444.658 a 448.415 | `respaldo-layout-2026-12-17-agregar.txt` |
| 20:00 | Sello "89 pts SCA" de la ficha rápida de Geisha: se sumó `.mc-fr__sello` a la regla que ya ocultaba los sellos (pedido del 14-dic que había quedado sin cubrir ahí). | 448.415 a 448.429 | `respaldo-layout-2026-12-17-sello.txt` |

Los tres respaldos se compararon con el layout anterior a cada guardado y son idénticos.

## Verificado en vivo
- 19:42 a 19:46, a 1440 y 390 px: Inicio 12 precios, Cafés y Productos 6, página de un café 4. Precios en el mismo instante en que aparecen las tarjetas, 6 descargas de 43,5 KB (4 y 29,3 KB en la página de un café), ninguna página completa, sin errores y sin scroll horizontal. Mayoristas no descarga nada al cargar.
- 19:58, compra real de prueba en /huila-natural (devuelta, el carro quedó igual): "Agregando…" a los 3 ms; la tienda tardó 1,51 s esa vez; la foto salió 14 ms después de la confirmación y 0,5 s antes de que el tema terminara de releer el carrito; miniatura 200 x 267 lista; 216 cuadros en 3,6 s y ninguno lento; sin errores en consola.
- Los 9 tipos de página (Inicio, Cafés, Productos, Huila, Geisha, Mayoristas, Nosotros, Carro, Contacto) traen los cinco scripts publicados (comparados por huella).
- 20:01: ficha rápida de Geisha a 1440 y 390 sin sello ni texto "SCA" visible.

## Probado antes de publicar (sin tocar la tienda)
- Descargas: misma página con y sin el cambio. 41 comprobaciones idénticas en Inicio, Cafés y Productos y 29 en la página de un café (precios, ficha rápida, formatos, botón, ficha técnica, tarjetas de la guía, carrito y "Cambiar"). Casos: ahorro de datos y falla de la sección (cae a la página completa).
- Botón: respuesta simulada de 0,9 s. Éxito, error (vuelve a "Agregar al Carro" y el tema muestra su aviso), carro vacío (se abre el carrito, sin vuelo, como antes), sin respuesta (se libera a los 12 s), movimiento reducido (píldora) y 390 px. Tarjeta de "También te puede gustar" con su ficha rápida: igual que antes.

## Cómo deshacer
En Temas > Beer > Editar código > `layout.liquid`: reemplazar todo el contenido por el del respaldo que corresponda y guardar.
- Solo el sello: quitar `,.mc-fr__sello` de la regla (o usar `respaldo-layout-2026-12-17-sello.txt`).
- Botón y sello: `respaldo-layout-2026-12-17-agregar.txt`.
- Todo lo de hoy: `respaldo-layout-2026-12-17-rendimiento.txt`.

## No probado
Teléfono real, conexión lenta real, Safari de iPhone y un pago real. En Safari la precarga corre normal (no informa ahorro de datos) y la prioridad baja se ignora sin efecto.

## Queda igual
- La tienda tarda cerca de 1 s en confirmar cada "Agregar"; eso es del servidor y no se corrige desde el tema. Ahora el botón lo muestra.
- Cada página sigue pesando unos 112 KB comprimidos por el código dentro del layout. Llevar CSS y JS a archivos del tema (como ya hace el borrador Kaizen2) es la siguiente mejora de velocidad.

## Código
Repo, rama `claude/project-thread-vumaon`: `propuestas/rendimiento-fichas-2026-12-17/` (`fichas.js` y `aplicar.js` con las sustituciones exactas) y las copias al día de `ficha-rapida.js`, `carrito.js`, `agregado.js`, `agregado.css` y `noche.css`. La copia del catálogo en el repo es una versión anterior a la publicada.
