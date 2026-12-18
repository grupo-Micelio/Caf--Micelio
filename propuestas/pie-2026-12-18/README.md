# Pie de página: 3 propuestas, 18-dic-2026 (SIN PUBLICAR)

Pedido del dueño (17-dic 23:19 Chile, nota sobre la captura de /cafes): "proponme un nuevo estilo de donde estén los términos y condiciones".

Es el pie común del tema Beer (footer.mc-pie). Hoy: logo a la izquierda, 4 enlaces chicos apilados (13 px, gris) y copyright.

## Opciones
- **A · Una línea, como la barra de arriba:** logo, los 3 enlaces legales en mayúsculas espaciadas (raya terracota al pasar el mouse) e íconos de Instagram y WhatsApp. Celular: enlaces apilados con líneas finas.
- **B · Completo, en columnas:** logo + dirección (enlace a Google Maps) + horario + redes; columnas Tienda (Cafés, Accesorios, Mayoristas), Micelio (Nosotros, Contacto) y Legal.
- **C · Claro, con botones y la red:** fondo crema, línea de hifas arriba, logo oscuro, 3 botones redondeados con ícono (terracota al pasar el mouse), redes.

En A y C sale "Contacto" de la lista legal (ya está en el menú y hoy se oculta en celular). Todas respetan prefers-reduced-motion y tienen foco visible.

## Archivos
- `pie.css` (bloque "PIE 18 dic") y `pie.js` (arma el HTML para la maqueta; `mcPie2(document,'a'|'b'|'c', urlMaps)`).
- Capturas en project-files/web/pie-2026-12-18/ (tomadas sobre Inicio real, sin guardar nada).

## Para publicar (falta elección)
- Respaldar layout.liquid (medir largo antes: otro hilo lo edita seguido) y el componente del pie.
- CSS al final de micelio-ux. El HTML debe ir en el Liquid del pie (components/footer o equivalente), no por JS.
- C necesita el logo en versión oscura (en la maqueta es el blanco con filtro) y revisar que la red de fondo no cruce el pie claro.
- WhatsApp: wa.me/56986712768. Instagram: grupo.miceliocafe. Dirección y horario solo en B.

## Elección (18-dic 08:42 Chile): opción A
- `publicar-a.liquid`: va en components/footer.liquid (5.915 car. hoy), justo antes de `</footer>`. Toma el logo del componente footer-about.
- `publicar-a.css`: al final de micelio-ux en layout.liquid (oculta .footer__container, no lo borra).
- Deshacer: borrar ambos bloques "PIE 18 dic". Falta el OK del dueño para publicar.
