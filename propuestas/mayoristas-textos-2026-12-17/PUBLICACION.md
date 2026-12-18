# Mayoristas: sin "Hablemos" ni "Panadería" (publicado 17-dic-2026, ~21:20 Chile)

Pedido del dueño (17-dic 21:00, con pantallazo del formulario): "En mayorista tenemos que sacar la palabra hablemos y tenemos que sacar panadería. Debe ser otra frase de negocio. Panadería suena muy raro."

## Qué cambió

1. **Componente custom-code-22627** (Código Personalizado de /mayoristas), 14.901 → 14.852 caracteres:
   - Se quitó la línea `<p class="mxb-r3__e">Hablemos</p>` sobre "Tres toques y conversamos".
   - La opción del paso 1 `value="Panadería o pastelería"><span>Panadería</span>` pasó a `value="Empresa u oficina"><span>Empresa</span>`. El valor viaja en el mensaje del formulario como "Tipo de negocio: Empresa u oficina".
   - Elección mía de la palabra: "Empresa", porque el 15-dic el dueño describió el canal como "B2B fuerte (cafeterías, empresas)". Fácil de cambiar por otra (por ejemplo "Tienda" u "Oficina").
2. **Descripción para Google y vista previa al compartir** (Páginas > Mayoristas > Optimización de Motores de Búsqueda > Meta Description):
   - Antes: "Café de especialidad para cafeterías, restaurantes, hoteles y panaderías. Tostado en Puerto Varas, con precio y factura mayorista. Pide tu cotización."
   - Ahora: "Café de especialidad para cafeterías, restaurantes, hoteles y empresas. Tostado en Puerto Varas, con precio y factura mayorista. Pide tu cotización."
   - El contenido viejo del cuerpo de esa página (que el sitio no muestra, porque la plantilla Mayoristas usa componentes) no se tocó.

## Respaldo

- Activo del tema Beer: `respaldo-custom-code-22627-2026-12-17-hablemos.txt` (14.901 car., verificado idéntico al HTML anterior).

## Verificado en vivo

- 2844 px y 390 px (iframe): "Hablemos" ya no aparece en la página, ni "Panadería" en ninguna parte del HTML (tampoco en la descripción ni en og:description). Opciones: Restaurante, Hotel, Cafetería, Empresa, Otro. "Empresa" cabe en una línea en celular (botón de 137 px). Sin scroll horizontal ni errores de consola.
- Elegir "Empresa" y tocar "Siguiente" pasa al paso 2 ("¿Cómo te llamas?"). No se envió el formulario.
- Captura: `en-vivo-formulario-web-y-celular.jpg` en esta carpeta.

## Cómo deshacer

- Formulario: en el editor visual abrir el componente Código Personalizado custom-code-22627 de Mayoristas y pegar el respaldo, o volver a poner la línea `<p class="mxb-r3__e">Hablemos</p>` antes de `<h2>Tres toques <b>y conversamos</b></h2>` y la opción "Panadería o pastelería"/"Panadería". Guardar.
- Descripción: Páginas > Mayoristas > Meta Description, pegar el texto "Antes" y Guardar.
