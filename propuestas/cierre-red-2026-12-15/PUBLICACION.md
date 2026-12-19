# Cierre de portada "Únete a la red de Micelio" · PUBLICADO 14-dic-2026 ~23:10 (Chile)

OK del dueño: "go vamo a subirlo". Ajuste final pedido: brillo del mouse bien tenue.

## Qué cambió en la portada (Inicio)
- Salieron las 3 fichas "Origen & trazabilidad", "Tueste con intención" y "De Puerto Varas a Chile".
- El cierre anterior (slider con "Únete a la red de Micelio / El buen café te espera") quedó oculto, no borrado.
- Nuevo cierre `.mc-cierre`: foto de granos oscurecida, red de hifas que crece desde los cuatro lados y rodea la frase, pulsos de luz, título "Únete a la red de Micelio", "El buen café te espera.", botón "Ver los cafés" hacia `/all?sorting=position-asc` y la línea "De Puerto Varas a todo Chile".
- Respeta `prefers-reduced-motion` (sin animación, todo visible).

## Dónde está cada parte
| Parte | Lugar en Jumpseller |
|---|---|
| HTML (`cierre.html`) | Editor visual > Inicio > Código personalizado `custom-code-74219` (reemplazó el HTML de las 3 fichas) |
| CSS (`cierre.css`) | `layout.liquid`, dentro de `<style id="micelio-ux">`, bloque `CIERRE RED 15 dic` … `FIN CIERRE RED 15 dic`, después de `FIN CATÁLOGO NOCHE 14 dic` |
| JS (`cierre.js`) | `layout.liquid`, `<script id="micelio-cierre-js">` dentro de `{% if template == 'home' %}`, justo antes de `</body>` |
| Foto | La misma del cierre anterior: opción de tema 30819610 (slide-39679). Si se borra ese slide o su imagen, el fondo queda verde oscuro liso. |

layout.liquid pasó de 351.847 a 361.850 caracteres.

## Respaldos (Editor de código > assets)
- `respaldo-layout-2026-12-15-cierre.txt`: layout.liquid completo antes del cambio.
- `respaldo-custom-code-74219-2026-12-15.txt`: HTML original de las 3 fichas.

## Cómo deshacer
1. En `custom-code-74219`, pegar el contenido de `respaldo-custom-code-74219-2026-12-15.txt` y guardar.
2. En `layout.liquid`, borrar el bloque CSS `CIERRE RED 15 dic` … `FIN CIERRE RED 15 dic` y el script `micelio-cierre-js` (hasta `<!-- FIN CIERRE RED 15 dic -->`), y guardar. Con eso vuelve también el slider anterior.
   O bien pegar completo `respaldo-layout-2026-12-15-cierre.txt`, solo si nadie editó el layout después.

## Verificado en vivo
2560, 1920, 1366 y 390 px: sin scroll horizontal, un solo h1 en la página, el botón responde 200 en Productos.

## 14-dic ~23:15: bloque "Del grano verde a tu taza" oculto (pedido del dueño: "saca este cuadrado, no sirvió")
- Regla CSS `GRILLA OCULTA 15 dic` en micelio-ux, justo después de `FIN CIERRE RED 15 dic`: `#component-custom-code-60885 .mc-grilla{display:none!important}`.
- El HTML de la grilla sigue en custom-code-60885 (junto a "Visítanos"), sin tocar. Para que vuelva, borrar esa regla.
- layout.liquid: 362.092 caracteres.
