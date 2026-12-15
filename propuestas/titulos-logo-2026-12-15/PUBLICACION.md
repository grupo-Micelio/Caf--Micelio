# Títulos parejos y logo redondo en barra y pie: publicado 15-dic-2026 ~01:05 (Chile)

Pedido del dueño: "alinemos los textos que todos tengan el mismo tamaño en web y móvil" y "cambia al nuevo logo... al pie de la página también".

## Qué cambió en vivo (solo layout.liquid)
Bloque CSS entre `/* ===== TITULOS PAREJOS Y LOGO REDONDO 15 dic ===== */` y su `FIN`, justo después de `FIN VISÍTANOS 3x2 15 dic`. Largo del layout: 377.637 caracteres (antes 376.584).
- Título "Ven a tomarte un café con nosotros": ahora 28 px / negrita 700 en web y celular, igual que "Cafés recién tostados", "¿Qué café va contigo?" y "Nuestras colecciones" (antes 46 px en web y 30 px en celular). Su línea superior usa el mismo espaciado que las otras.
- Barra superior: el sello anterior y la palabra "MICELIO" del celular se reemplazan por el logo redondo nuevo (72 px en web, 54 px en celular). La barra mantiene su alto (84 / 72 px).
- Pie de página: "MICELIO COFFEE ROASTER" se reemplaza por el logo redondo (112 px en web, 84 px en celular).
- El cambio de imagen se hace por CSS (content:url); los archivos originales siguen en el tema.

## Sin tocar
- Frase de cierre "Únete a la red de Micelio" (es el remate de la portada, va más grande a propósito).
- Sello de la portada de Mayoristas (.mxb-hero__sello) y logo del menú del celular.

## Respaldo y cómo deshacer
- Activo del tema: respaldo-layout-2026-12-15-titulos-logo.txt (layout anterior, 376.584 caracteres).
- Para deshacer: borrar en layout.liquid el bloque CSS entre los dos comentarios "TITULOS PAREJOS Y LOGO REDONDO 15 dic".

## Verificación en vivo
Inicio a 390 y 1920, /mayoristas a 1920, /micorriza a 390 y /nosotros a 1366: logo y pie correctos, sin scroll horizontal; los cuatro títulos de Inicio miden 28 px / 700.

Código: repo rama claude/project-thread-9puxx7, propuestas/titulos-logo-2026-12-15/.

---
# Textos con lo que valoran los clientes (Instagram): publicado 15-dic-2026 ~01:10 (Chile)

Aprobación del dueño: "me gustan los cambios, vamos con ellos". Tres cambios de texto, sin tocar estilos:

| Dónde | Antes | Ahora |
|---|---|---|
| custom-code-97334, bajo "Cafés recién tostados" | Tostados en pequeños lotes en Puerto Varas. | Tostados en pequeños lotes en Puerto Varas y enviados a todo Chile. |
| custom-code-60885, sobre "Ven a tomarte un café con nosotros" | Nuestra cafetería · Puerto Varas | Café, cosas ricas y buena compañía · Puerto Varas |
| custom-code-39493, sobre "Nuestras colecciones" | Explora Micelio | Para tu casa o tu negocio |

Para deshacer: en el editor visual, abrir cada Código Personalizado y volver a escribir el texto de la columna "Antes".
Verificado en vivo en web y celular, sin scroll horizontal. En celular la línea de Visítanos ocupa dos renglones.
