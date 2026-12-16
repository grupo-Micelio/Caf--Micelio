# Rediseño de Mayoristas (propuesta 3): PUBLICADO 15-dic-2026 ~22:10 Chile (OK del dueño "Subámoslo. Go. Producción.")

## Qué quedó en vivo (/mayoristas, bajo la portada y las cifras)
1. "Súmate a la red de Micelio": 4 fotos redondas unidas por una hifa (Tueste propio, Cinco orígenes, Tu formato, Factura en cada pedido). Entran de a una con un pulso y la hifa se dibuja; al pasar el mouse la foto crece. En celular van 2x2 sin línea.
2. Franja con foto: "Tú te ocupas de tus clientes. Nosotros, de tu café." con dos botones: "Escríbenos" (lleva al formulario; pasará a "Escríbenos al WhatsApp" cuando el dueño entregue el número) y "Agenda tu reunión" (página de reservas de Google Calendar "30 min with Micelio": lunes a viernes 9:00 a 17:00, 30 min, Google Meet).
3. "Tres toques y conversamos": texto "Elige tu tipo de negocio, deja tu nombre y cómo contactarte. O pasa por nuestra cafetería." (enlace a Google Maps), flores (3 en web, 4 en celular) y formulario por pasos con barra de avance. Mismos campos y mismo envío que antes (/contact/send con ALTCHA): giro, nombre, empresa, email, telefono.
- Se quitaron: tarjetas "Qué te ofrecemos" antiguas, "Tres pasos y estás sirviendo Micelio", "Elige cómo prefieres conversar" y la tarjeta "Pruébalos en nuestra barra".

## Dónde está
- HTML: custom-code-22627 (14.981 a 14.274 car.). Se reemplazaron las 3 section.mxb-sec por secciones.html. El script de envío al final del componente no se tocó.
- layout.liquid (391.509 a 403.910 car.): CSS "MAYORISTAS SECCIONES 15 dic" … "FIN" tras FIN MAYORISTAS PORTADA 15 dic (micelio-ux); script micelio-mayoristas-secciones-js tras <!-- FIN MAYORISTAS PORTADA 15 dic -->, cierra con <!-- FIN MAYORISTAS SECCIONES 15 dic -->.
- Activos: mc-may-tueste, mc-may-origenes, mc-may-formato, mc-may-factura (480x480), mc-may-servir (2880x1300), mc-may-servir-m (1080x1300), mc-may-flores (.webp).
- La franja de foto lleva la clase mc-red-ok y z-index 2 para que la red de micelio no pase por encima.

## Respaldos (activos del tema)
- respaldo-custom-code-22627-2026-12-15-secciones.txt (HTML anterior, 14.981 car.)
- respaldo-layout-2026-12-15-mayoristas-secciones.txt (layout anterior, 391.509 car.)

## Deshacer
1. Pegar respaldo-custom-code-22627-2026-12-15-secciones.txt en custom-code-22627 y guardar.
2. Opcional: borrar del layout el bloque CSS y el script "MAYORISTAS SECCIONES 15 dic".

## Verificado
- En vivo a 1440 y 390 (iframes): 5 secciones, sin scroll horizontal, fotos cargan, formulario pasa de paso solo con datos válidos, reglas fuera de @media hover, llaves de micelio-ux en 0.
- Pendiente del dueño: probar un envío real del formulario (ALTCHA solo la resuelve un visitante), pantallazo en teléfono, número de WhatsApp, y decidir si se renombra la agenda a español.

## 15-dic ~22:25: botón "Agenda tu reunión" también en la portada
- A pedido del dueño, en la portada (section.mxb-h2) el botón "Escríbenos" quedó dentro de div.mxb-r3cta junto a "Agenda tu reunión" (clases mxb-r3btn; mismo enlace de reservas). custom-code-22627: 14.535 car. Para deshacer: volver a dejar solo <a class="mxb-h2__btn" href="#mxb-contacto">Escríbenos</a>.

## 15-dic ~22:35: la red pasa por detrás de las fotos redondas
Pedido: "los bordes están cuadrados, alinéalos con las fotos redondeadas y centradas". Causa: el script de la red deja un hueco rectangular alrededor de cada imagen. Arreglo: una regla al final del bloque MAYORISTAS SECCIONES en layout.liquid (`html body .mxb .mxb-r3n__i img{position:sticky;top:auto;z-index:2}`), que hace que el script no marque esas fotos y la red llegue hasta el borde redondo. Layout: 404.102 caracteres (antes 403.910). Deshacer: borrar esa regla y su comentario.

## 15-dic ~22:45: franja clara bajo el pie de página
Pedido: "está cortada la página". Causa: la red de fondo (micelio-red-js) medía el alto con document.body.scrollHeight, que incluye a la propia red; si la página se acortaba (por ejemplo al avanzar de paso en el formulario) quedaba una franja vacía bajo el pie. Arreglo: las 2 apariciones pasan a document.body.offsetHeight. Vale para todo el sitio. Layout sigue en 404.102 caracteres. Respaldo previo: respaldo-layout-2026-12-15-red-alto.txt. Deshacer: volver a scrollHeight en esas 2 líneas.

## 15-dic ~22:50: logo del pie sin recorte cuadrado
Pedido: "el pie de página debe ser redondeado". La red se cortaba en cuadrado alrededor del logo redondo del pie. Arreglo en layout.liquid, bloque "PIE LOGO REDONDO 15 dic" tras FIN MAYORISTAS SECCIONES: `html body footer .footer__picture{position:sticky!important;top:auto;z-index:2}`. Vale para todo el sitio. Layout: 404.370 caracteres. Deshacer: borrar ese bloque.

## 16-dic ~17:25: los botones "Escríbenos" abren WhatsApp
Pedido del dueño: integrar el WhatsApp del negocio, +56 9 8671 2768 ("haz lo primero, tal como lo habíamos hablado"). En custom-code-22627 los dos botones "Escríbenos" (portada y franja "Tú te ocupas de tus clientes") pasaron de `#mxb-contacto` a `https://wa.me/56986712768` con el texto prellenado "Hola Micelio, les escribo desde la web (Mayoristas). Quiero cotizar café para mi negocio.", ahora dicen "Escríbenos al WhatsApp" y abren en otra pestaña. El formulario "Tres toques y conversamos" sigue igual. custom-code-22627: 14.901 caracteres (antes 14.535). Respaldo previo: activo `respaldo-custom-code-22627-2026-12-16-whatsapp.txt`. Revisado en vivo a 2560 y 390 px: los cuatro botones en una línea, sin scroll horizontal. Deshacer: volver el `href` a `#mxb-contacto` y el texto a "Escríbenos", o pegar el respaldo. Falta que el dueño toque el botón desde su teléfono para confirmar que abre el chat correcto.
