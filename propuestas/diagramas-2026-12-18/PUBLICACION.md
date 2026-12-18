# Diagramas nuevos con fondo blanco (18-dic-2026)

> **REVERTIDO el 18-dic a las 19:40 (hora de Chile)**, a pedido del dueño: "revierte todo esto no me gusto como quedo en micorriza".
> - Galería de Micorriza: se quitó el diagrama nuevo (imagen 86265012) y se volvió a subir la C1 antigua (`fotos-web\Micorriza Blend\c1.webp` del PC del dueño, la misma de antes). Quedó tercera como imagen 86265912. Orden: 85543722, 85543720, 86265912.
> - layout.liquid: se pegó el respaldo `respaldo-layout-2026-12-18-diagramas.txt` (502.290 car., sha `2ebc5426…`). Antes de pegarlo se comprobó que nadie había guardado el layout después del 19:10 (sha `2629d8c0…`, el mismo de este cambio) y que la única diferencia eran los cambios a–e de abajo.
> - Verificado en vivo: el mapa, el menú y la guía volvieron a `mc-sabor-micorriza.webp` y `mc-mini2-micorriza.webp` (hash idéntico al respaldo), ya no aparece `mc-diagrama-` ni el bloque "DIAGRAMAS 18 dic" en `/`, `/cafes`, `/micorriza` y `/geisha-montana-azul`, y no hay errores de consola en Inicio.
> - Quedaron en el tema, sin usarse, los activos `mc-diagrama-micorriza.webp` y `mc-diagrama-mini-micorriza.webp` (no se borraron).
> - Geisha no se tocó y queda con su diagrama de antes.
>
> Lo que sigue es el registro del cambio que se revirtió.

Pedido del dueño (18-dic): cambiar los diagramas C1 de Micorriza y Geisha Montaña Azul por los nuevos, con fondo blanco, en la galería, en la ficha técnica y en las miniaturas. "Dame las pruebas y te voy a indicar si es que está correcto el trabajo."

- **Micorriza: publicado** el 18-dic entre ~18:50 y 19:10 (hora de Chile).
- **Geisha Montaña Azul: pendiente.** Falta el diagrama nuevo en tamaño completo (solo llegó un pantallazo de ~600 px).
- Los otros 4 cafés siguen con sus diagramas de antes.

## Qué cambió

### 1. Producto Micorriza (id 36257002), galería
- Se borró la foto 3 antigua (C1 sobre crema, imagen 85586955).
- Se agregó el diagrama nuevo como imagen 86265012: el original Micorriza.png del dueño (1752×2336) pasado a webp q95, sin recortes. Se subió por URL desde el repo (`propuestas/diagramas-2026-12-18/micorriza/micorriza-diagrama.webp`).
- Orden actual: 85543722, 85543720, 86265012.

### 2. Activos nuevos en el tema Beer (996583)
| Activo | Medida | Uso |
|---|---|---|
| `mc-diagrama-micorriza.webp` | 800×1067, 138.340 B | Ventana "Ficha técnica" y tarjeta de la guía de Inicio |
| `mc-diagrama-mini-micorriza.webp` | 192×192, 7.328 B | Miniatura redonda (catálogo, guía y menú del celular) |

- La miniatura es el centro del original, con los 4 textos tapados en blanco. Es un recorte del original, no un redibujo.
- Se usaron nombres nuevos porque los activos se guardan en caché por un año. Si se sobrescribía `mc-sabor-micorriza.webp`, el menú y la guía habrían seguido mostrando la imagen vieja.
- Los activos viejos (`mc-sabor-micorriza.webp` y `mc-mini2-micorriza.webp`) siguen en el tema, sin usarse. No se borraron.

### 3. layout.liquid
- Antes: 502.290 caracteres, sha-256 `2ebc542615f50e29…`
- Después: 502.767 caracteres, sha-256 `2629d8c02c17f1dd…`

| # | Dónde | Antes | Después |
|---|---|---|---|
| a | mapa `window.mcSabor` (script `micelio-catalogo-img`) | `"micorriza":["{{ 'mc-sabor-micorriza.webp' \| asset }}","{{ 'mc-mini2-micorriza.webp' \| asset }}"]` | `"micorriza":["{{ 'mc-diagrama-micorriza.webp' \| asset }}","{{ 'mc-diagrama-mini-micorriza.webp' \| asset }}"]` |
| b | guía `micelio-guia2-js`, precarga | `i.src=U+s+'.webp'` | `i.src=(window.mcSabor&&mcSabor[s]?mcSabor[s][0]:U+s+'.webp')` |
| c | guía, rueda | `url('+U+s+'.webp)` | `url('+(window.mcSabor&&mcSabor[s]?mcSabor[s][0]:U+s+'.webp')+')` |
| d | menú del celular, bola de cada café | `url('+u+x[0]+'.webp)` | `url('+(window.mcSabor&&mcSabor[x[0]]?mcSabor[x[0]][1]:u+x[0]+'.webp')+')` |
| e | al final de `micelio-ux`, antes de `</style>` | (no existía) | bloque "DIAGRAMAS 18 dic" (abajo) |

Con b, c y d, el menú y la guía leen el mismo mapa que el catálogo. Para cambiar el diagrama de un café basta cambiar su línea del mapa.

```css
/* ===== DIAGRAMAS 18 dic: diagramas nuevos con fondo blanco (Micorriza y Geisha). Mapa window.mcSabor, menú y guía leen el mapa ===== */
.mc-e-ficha__img:has(img[src*="mc-diagrama-"]){background:#fff}
.mc-g2-rueda[style*="mc-diagrama-"]{background-color:#fff;background-size:contain}
/* ===== FIN DIAGRAMAS 18 dic ===== */
```

El CSS solo toca imágenes cuyo nombre empieza con `mc-diagrama-`, así que los otros cafés no cambian. `background-size:contain` hace que en la guía de Inicio el diagrama se vea completo; con el 86% de antes se cortaba "70% LAVADO / 30% NATURAL".

## Respaldos
- Activo del tema `respaldo-layout-2026-12-18-diagramas.txt`: layout.liquid antes de todo (502.290 car., sha `2ebc5426…`, verificado idéntico).
- Repo `grupo-Micelio/Caf--Micelio`, rama `claude/project-thread-3wi4ss`, carpeta `propuestas/diagramas-2026-12-18/respaldo/`: los activos de sabor y miniatura de Micorriza y Geisha tal como estaban (hash idéntico al publicado).
- La C1 antigua de Micorriza está en el PC del dueño: `Micelio Website\fotos-web\Micorriza Blend\c1.webp`.

## Cómo deshacer
1. **Solo las imágenes del tema:** en el mapa `window.mcSabor`, volver la línea "micorriza" a `mc-sabor-micorriza.webp` y `mc-mini2-micorriza.webp`. El catálogo, la ficha técnica, el menú y la guía vuelven a la imagen anterior. Lo demás puede quedar: sin imágenes `mc-diagrama-*`, el CSS no hace nada.
2. **Todo el layout:** pegar `respaldo-layout-2026-12-18-diagramas.txt` solo si nadie guardó layout.liquid después del 18-dic 19:10. Si alguien guardó, deshacer a mano los cambios a–e de la tabla.
3. **Galería:** en el editor del producto Micorriza, borrar la imagen 86265012, subir la c1 antigua y dejarla tercera. Después, Guardar.

## Verificado en vivo (18-dic, ~19:15)
- `/micorriza`: la galería tiene 85543722, 85543720 y 86265012. La foto 3 y su miniatura muestran el diagrama nuevo.
- En `/`, `/cafes`, `/micorriza` y `/geisha-montana-azul`, el mapa apunta a los activos nuevos. Los archivos servidos tienen el mismo hash que los del repo.
- Ventana "Ficha técnica" con fondo blanco. El diagrama llena la caja de 430×574 a 1440 px.
- La guía de Inicio muestra el diagrama completo, también a 390 px.
- El menú del celular muestra la miniatura nueva de Micorriza; los otros 5 cafés quedan igual.
- Sin errores de consola en Inicio.
- Capturas: `pruebas-micorriza-web.jpg`, `pruebas-micorriza-celular.jpg` y la carpeta `capturas/`.
- **No probado:** teléfono real (solo un marco de 390 px en Chrome) ni Safari de iPhone.

## Geisha Montaña Azul (cuando llegue el archivo)
1. Del original: crear `mc-diagrama-geisha-montana-azul.webp` (800×1067, todo el original sin recortar) y `mc-diagrama-mini-geisha-montana-azul.webp` (192×192: solo la estrella, sin letras, fondo blanco y 5% de margen). Sin redibujar.
2. Subirlos al tema con "Subir archivo" y comprobar que respondan 200 con el mismo hash.
3. Recargar el editor y respaldar layout.liquid. Luego cambiar solo la línea "geisha-montana-azul" del mapa `window.mcSabor`.
4. Producto Geisha (id 1235503349): agregar el diagrama nuevo por URL, borrar la imagen 85588012 (estrella granate con "MORIS"), dejar la nueva tercera y Guardar.
5. El CSS "DIAGRAMAS 18 dic" ya cubre cualquier imagen `mc-diagrama-*`.
