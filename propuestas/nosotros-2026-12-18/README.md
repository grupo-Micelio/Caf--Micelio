# Nosotros 18 dic 2026: 3 propuestas (SIN PUBLICAR)

Rediseño completo de /nosotros pedido por el dueño el 18 dic. Tres propuestas, A "Los tres", B "La barra" y C "La red", en web 1920 y celular 390. **Nada está publicado en la tienda**: se espera que el dueño elija.

- Maqueta interactiva privada (artefacto de claude.ai del dueño): https://claude.ai/artifact/EzjhwcTWab2SMETJernMMu
- Registro completo (pedido, diferencias entre A, B y C, lista de fotos con su origen, pendientes del dueño, pasos para publicar y deshacer): `project-files/web/nosotros-2026-12-18/README.md`
- Fotos listas con su nombre final: `project-files/web/nosotros-2026-12-18/fotos/`. **No están en este repositorio** porque muchas son de personas y el repositorio es público.

## Archivos
| Archivo | Qué es |
|---|---|
| `a-cuerpo.html`, `b-cuerpo.html`, `c-cuerpo.html` | HTML de la página (`main.mc-nos`). Va en el Código personalizado custom-code-70521. |
| `base.css` | Base de la maqueta. Solo se publica desde "PUBLICAR · NOSOTROS 18 dic · común" hasta "FIN común NOSOTROS 18 dic". Lo de arriba replica la barra y el pie del tema para la maqueta. |
| `a.css`, `b.css`, `c.css` | CSS de cada propuesta (prefijos `.mc-a-*`, `.mc-b-*`, `.mc-c-*`; sin choques con clases existentes del repo). Va después del bloque común, al final de `micelio-ux`. |
| `a.js`, `b.js`, `c.js` | Movimiento de cada propuesta (sin librerías; respeta reducir movimiento). Va en `<script id="micelio-nosotros-js">`. |
| `visor/index.html` | Portada del visor A/B/C · Web/Celular del artefacto. |
| `scripts/` | `fotos.py` (recortes webp desde la carpeta Micelio Website), `armar.py` (barra + cuerpo + pie + red), `capturar.js` (capturas 1920 y 390), `componer.py` y `portadas.py` (láminas para el dueño), `visor.py` (carpeta del artefacto), `crop.py`, `trozos.py`, `pair2.py`. |

## Rutas de imágenes
En la maqueta, `fotos/…` y `assets/…`. Al publicar: `https://assets.jumpseller.com/store/micelio-cafe/themes/996583/<archivo>`. Los sellos `mc-sa100-2025.webp`, `mc-sa100-2026.webp` y `mc-sa100-2026-blanco.webp` ya están en el tema; la rama `mc-rama-cafeto-2.svg` está en `project-files/web/ilustraciones/rama-cafeto/`.

## Rehacer la maqueta
1. `build/` = estos archivos + `fotos/` (de project-files) + `assets/` (logos y sellos del tema, `red.js` y `red.css` de `propuestas/red-micelio-2026-12-14/`, Lato en woff2 solo para capturar sin internet).
2. `python3 -I scripts/armar.py a b c` y servir `build/` en 127.0.0.1:8123.
3. `node scripts/capturar.js a b c` (con `#captura` se apagan apariciones y avance automático).
4. Visor: `python3 -I scripts/visor.py build visor/index.html artefacto` y publicar la carpeta `artefacto/` en el mismo artefacto.

## Lecciones técnicas
- Fotos redondas o recortadas con la red de micelio de fondo: `position: sticky` en la imagen (sin desplazamiento actúa como relative) y `z-index` ≥ 2 en un ancestro posicionado; así la red llega al borde y no deja un hueco cuadrado. No poner `transform` ni `.mc-nos-revela` en los ancestros de esas imágenes.
- Imágenes dentro de grid o flex: `min-height: 0; min-width: 0; height: auto`, o la altura propia de la foto deforma el recuadro (`aspect-ratio` no basta).
- Avance automático: pausar al pasar el mouse solo sobre la parte interactiva (no toda la sección) y al enfocar solo con teclado (`:focus-visible`), o parece detenido.
- La portada nueva usa `.mc-nos-hero`: sumarla a `AJUSTES.portadas` en `micelio-red-js` al publicar.
