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

---
# Carga de la página y enlace: publicado 15-dic-2026 ~01:25 (Chile)

Pedido del dueño: "revisa el cargado de la página, está extraño" y sacar "Ver todos los cafés".

1. **custom-code-97334:** se quitó el enlace `<a class="mc-cafes-link" href="/cafes">Ver todos los cafés</a>`; queda "Tostados en pequeños lotes en Puerto Varas y enviados a todo Chile."
2. **Texto de la portada que caía al cargar (causa principal):** el tema Beer anima el texto del slider de `top:-50%` a `top:0` en 0,5 s; como el texto va anclado abajo, bajaba unos 340 px a la vista (27 saltos medidos). Regla nueva en layout.liquid, bloque "PORTADA SIN CAIDA 15 dic" tras "FIN TITULOS PAREJOS…": `html body .theme-slider__content{top:0!important;transition:opacity .5s ease-in-out!important}`. Queda solo el fundido. Medido después: 0 saltos en web; en celular queda uno de 8 px del propio tema.
3. **Logo de la barra:** ya no se cambia por CSS (el navegador bajaba primero el logo viejo y lo mostraba deformado un instante). Ahora `partials/header_logo.liquid` usa `mc-logo-redondo.webp` directo en web y celular (antes `mc-logo-sello.webp` y `mc-logo-palabra.webp`, width 257 / height 200; ahora 280 / 280). En layout se quitó el `content:url(...)` de la regla de la barra; los tamaños siguen ahí. El pie sigue por CSS (está fuera de la primera pantalla).

Layout: 377.799 caracteres.
Deshacer: (1) volver a pegar el enlace; (2) borrar el bloque "PORTADA SIN CAIDA 15 dic"; (3) en header_logo.liquid volver a los dos nombres de archivo y a width="257" height="200".

---
# Portada sin etiquetas: publicado 15-dic-2026 ~01:20 (Chile)
Pedido del dueño: "esos textos sácalos" (las etiquetas "01 · Bosque", "02 · Tueste", "03 · Taza" de la foto principal).
Bloque "PORTADA SIN ETIQUETAS 15 dic" en layout.liquid, tras "FIN PORTADA SIN CAIDA 15 dic": oculta los tres ::before/::after del slide-02772. Las reglas originales (bloque PANEL CASA AZUL 14 dic) siguen intactas. Layout: 378.210 caracteres.
Deshacer: borrar el bloque "PORTADA SIN ETIQUETAS 15 dic".

## Barra del celular pareja (15-dic ~01:40)
- Pedido: el ícono del menú y el logo se veían chicos en celular; alinearlos con el carrito.
- `layout.liquid` (382.875 → 383.479 car.): bloque `BARRA CELULAR PAREJA 15 dic` … `FIN`, después de FIN LÁMINA 2 VIDEO. Solo hasta 991 px: logo 64 px (antes 54), ícono del menú 32 px (antes 24), ícono del carrito 24 px (antes 22). Los tres quedan centrados en la misma línea; la barra sigue de 72 px.
- Deshacer: borrar ese bloque, o pegar `respaldo-layout-2026-12-15-barra-celular.txt`.
- Verificado en vivo a 390 px (Inicio y /micorriza) y 820 px (/mayoristas), sin scroll horizontal; escritorio sigue en 72 px.
