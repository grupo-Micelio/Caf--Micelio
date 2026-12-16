# Portada nueva de Mayoristas: PUBLICADA 15-dic-2026 ~21:40 Chile (OK del dueño "go subelo")

## Qué quedó en vivo (/mayoristas)
- Portada tipo lámina de Inicio (720 px, texto abajo a la izquierda): "Canal mayorista · Puerto Varas" / "El café que tus clientes van a recordar" / bajada / botón "Escríbenos" a #mxb-contacto.
- Foto nueva de espresso (mc-may-espresso.webp en web, mc-may-espresso-m.webp en celular).
- Sellos South America's 100 Best Coffee Shops 2025 y 2026 como enlace a https://www.thebestcoffeeshopschile.cl/the-best/micelio-cafe/ (otra pestaña).
- Cifras: ~100 negocios nos eligen · 5 orígenes de café · 3 formatos para tu barra, con conteo animado.
- Fuera: "Pide una degustación", "89 pts SCA", el texto "Puesto #33… 4.200 cafeterías", la foto de la tostadora, el sello antiguo y la red SVG dentro de la portada.
- Más abajo en la página: se quitó "Degustación si la quieres"; "Cómo funciona" dice "Nos escribes, conversamos y haces tu primer pedido."; paso 2 "Lista de precios mayorista / Te enviamos la lista de precios mayorista y resolvemos tus dudas."

## Dónde está
- HTML: custom-code-22627 (16.851 a 14.981 car.). Se reemplazó section.mxb-hero + section.mxb-cifras por hero.html.
- layout.liquid (384.749 a 391.509 car.):
  - CSS "MAYORISTAS PORTADA 15 dic" … "FIN" (hero.css) tras FIN CUADRO ALINEADO 15 dic, dentro de micelio-ux.
  - Script micelio-mayoristas-js (cifras.js) tras <!-- FIN LÁMINA 2 VIDEO 15 dic -->, cierra con <!-- FIN MAYORISTAS PORTADA 15 dic -->.
  - Red de micelio (micelio-red-js): `tope(b)` ahora reparte el cupo según la parte visible de cada franja (antes `return maxDens;`), y se vuelve a medir el fin de la portada en window load. Evita la banda tupida bajo la portada.

## Respaldos (activos del tema)
- respaldo-custom-code-22627-2026-12-15-portada.txt (HTML anterior completo)
- respaldo-layout-2026-12-15-mayoristas.txt (layout anterior, 384.749 car.)

## Deshacer
1. Pegar respaldo-custom-code-22627-2026-12-15-portada.txt en custom-code-22627 y guardar.
2. Opcional: en layout.liquid borrar el bloque CSS y el script marcados "MAYORISTAS PORTADA 15 dic"; para la red, volver a `function tope(b){ return maxDens; }` y quitar la línea addEventListener('load', …medirInicio…). O pegar el respaldo del layout si nadie más lo editó después.

## Verificado en vivo
- Web (ventana 2880) y celular 390 por iframe: portada 720 px, fotos cargan, sin scroll horizontal, sin "degustación" ni "SCA" en el texto, reglas fuera de @media hover, llaves de micelio-ux en 0. Inicio: la red sigue dibujando sin errores.
- Pendiente: pantallazo en teléfono real del dueño.
