# Portada: botones del catálogo — PUBLICADO 13-dic-2026 ~21:00–21:15 Chile (14-dic 00:00–00:15 UTC)
OK del dueño: "perfecto vamos con el cambio." (solo botones; el fondo del panel principal sigue sin elegir).

## Qué cambió en Beer (996583)
1. layout.liquid, dentro de `<style id="micelio-ux">`, antes de `</style>`: bloque
   `/* ===== PORTADA BOTONES 14 dic ... */` → `/* ===== FIN PORTADA BOTONES 14 dic ===== */`
   (= portada-botones.css + copia de los estilos de custom-code-18819, sin la regla del logo del pie).
2. layout.liquid, script micelio-catalogo-js: selector
   `'#theme-section-product-feed .product-block'` → `'#theme-section-product-feed .product-block, #component-showcase-42961 .product-block'`
   (lee el Perfil desde la vitrina nativa de portada).
3. custom-code-97334 (Inicio): al final, sección `.mc-cat.mc-cat--home` con la grilla de 6 cafés copiada de 18819
   ("Agregar" con formato + molienda y "Ficha técnica"). La vitrina nativa showcase-42961 queda oculta por CSS (fuente de datos).
4. Ajustes tras publicar: sin línea bajo "Cafés recién tostados"; Geisha con sello sobre la foto para que su fila quede pareja.

## Verificado en vivo
1366 / 1024 / 390 sin scroll horizontal, 6 botones Agregar, precios reales. Carro probado a 390 (hoja fija arriba) y devuelto a su estado.

## Respaldos (activos del tema)
- respaldo-layout-2026-12-14-portada.txt (layout completo antes del cambio)
- respaldo-custom-code-97334-2026-12-14.txt (HTML de 97334 antes del cambio)

## Deshacer
1. layout.liquid: borrar desde "PORTADA BOTONES 14 dic" hasta "FIN PORTADA BOTONES 14 dic" y volver el selector del punto 2 a su forma original (o pegar el respaldo completo, perdiendo cambios posteriores de otros hilos).
2. custom-code-97334: pegar el contenido de respaldo-custom-code-97334-2026-12-14.txt y Guardar.
La vitrina nativa vuelve a verse sola al quitar el CSS.

Nota: la vitrina de portada es una copia escrita a mano de 18819. Un café nuevo hay que sumarlo en ambos.

## 13-dic ~21:45 Chile (00:45 UTC): franja de confianza solo con títulos (pedido del dueño en comentarios sobre la lámina 390)
layout.liquid, justo antes de "FIN PORTADA BOTONES 14 dic":
`html body .mc-home-trust .mc-home-trust-sub{display:none!important}`
Oculta los subtextos (Bluexpress, Los Tilos 669, Webpay, "Puesto #33 en 2025 · #37 en 2026") en todos los tamaños. El HTML sigue en custom-code-97334. Deshacer: borrar esa línea.

## 13-dic ~21:50 Chile (00:50 UTC): guía sin antetítulo ni subtextos + "Ficha técnica" alineada en celular (comentarios del dueño)
Antes de "FIN PORTADA BOTONES 14 dic":
- `html body .mc-guia .mc-home-eyebrow, .mc-guia .mc-home-desc, .mc-guia .mc-guia__intro p {display:none!important}` (todas las versiones; también oculta "Perfil de taza").
- `@media (max-width:767.98px){ .mc-cat--home .mc-card__n{min-height:40.8px} }` (nombres de 2 líneas como Geisha no bajan su "Ficha técnica").
Deshacer: borrar esas reglas. Textos siguen en custom-code-39493.

## 13-dic ~22:10 Chile (01:10 UTC): panel principal opción B (díptico con bolsas) PUBLICADO
OK: el dueño eligió B en la tarjeta y luego "perfecto vamos con el cambio" / "lo ultimo que trabajamos aplicalo".
- Activos del tema: mc-panel-bolsas.webp (1600x2000, 208 KB) y mc-panel-bolsas-800.webp (celular, 65 KB), foto DSC06151. Respaldo: respaldo-layout-2026-12-14-panel.txt.
- layout.liquid: bloque "PANEL BOLSAS 14 dic" ... "FIN PANEL BOLSAS 14 dic" justo después de "FIN PORTADA BOTONES 14 dic" (código en propuestas/panel-bolsas-2026-12-14/panel-bolsas-publicado.css), y antes de </head> dos <link rel="preload"> dentro de {% if template == 'home' %}.
- Editor visual, diapositiva slide-02772: Descripción = "Pequeños lotes, recién tostados en Puerto Varas."
- Solo cambia la 1.ª diapositiva; las otras dos siguen igual. La foto original de la diapositiva (cascada) sigue cargada pero oculta: si el dueño sube la foto de bolsas a la diapositiva, se puede quitar ese peso.
Deshacer: borrar el bloque PANEL BOLSAS y las dos líneas de precarga; borrar la descripción de la diapositiva en el editor visual.

## 13-dic ~23:35 Chile (02:35 UTC): franja de confianza "C con los gestos de B" PUBLICADA (elegida por el dueño en la tarjeta)
- layout.liquid: bloque "FRANJA ICONOS 14 dic" ... "FIN FRANJA ICONOS 14 dic" justo después de "FIN PANEL BOLSAS 14 dic" (código: propuestas/franja-iconos-2026-12-14/franja-publicado.css). Respaldo previo: asset respaldo-layout-2026-12-14-franja.txt.
- Tarjetas con ícono terracota que se elevan al pasar; gestos: camión avanza, pin salta, tarjeta gira, sello se inclina. Solo sello 2025 (el 2026 oculto por CSS). Sello de 44 px como los íconos, títulos con el mismo interlineado y en una línea desde 1200 px. Celular: grilla 2×2. Sin movimiento con prefers-reduced-motion.
- El sello ya enlazaba a /nosotros (sin cambio).
Deshacer: borrar el bloque FRANJA ICONOS.

## Panel principal "Del bosque a tu taza" (opción A, casa azul) — PUBLICADO 14-dic ~00:45 Chile
Pedido del dueño: "Aplica el A" (tras "Cuadra la foto." y "menten el logo no cambies nada de arriba.").
- Activos nuevos del tema: mc-panel-bosque.webp (DSC02768), mc-panel-tueste.webp y mc-panel-tueste-m.webp (DSC03426), mc-panel-taza.webp (DSC03297). Fuente: Micelio Website\Fotos casa azul.
- layout.liquid: el bloque "PANEL BOLSAS 14 dic" se reemplazó por "PANEL CASA AZUL 14 dic" … "FIN PANEL CASA AZUL 14 dic" (código en propuestas/panel-casa-azul-2026-12-14/panel-casa-azul.css, con MC_* = `{{ 'mc-panel-*.webp' | asset }}`). La precarga en </head> (template == 'home') ahora carga tueste y bosque (escritorio) y tueste-m (celular).
- Ajuste tras ver en vivo: a 1920 el antetítulo rozaba la bolsa; la posición 49% de la foto del bosque quedó solo desde 2200 px.
- Editor visual, slide-02772: título "Café de especialidad tostado con intención" (antes en mayúsculas). Antetítulo, bajada y botón sin cambios.
- Barra superior y logo sin cambios.
- Verificado en vivo: 2560, 1920, 1366 y 390 sin scroll horizontal. Captura: 13-panel-casa-azul-A-publicado.jpg.
- Respaldo: activo respaldo-layout-2026-12-14-casa-azul.txt (layout completo antes del cambio).
- Deshacer: restaurar layout desde ese respaldo (vuelve el díptico de bolsas, cuyos activos mc-panel-bolsas*.webp siguen en el tema) y volver el título a "CAFÉ DE ESPECIALIDAD TOSTADO CON INTENCIÓN".
