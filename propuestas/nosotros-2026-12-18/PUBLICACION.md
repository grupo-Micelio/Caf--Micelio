# Publicación de Nosotros · propuesta A "Los tres"

El dueño eligió **"A · Los tres"** en la tarjeta "Elige qué propuesta de Nosotros publicamos" (18-dic-2026, 22:54 Chile).

## Estado

| Paso | Estado |
|---|---|
| Respaldos de la página y del layout (activos del tema) | Hecho 18-dic ~23:00 Chile, verificados idénticos |
| 19 activos sin personas: 17 fotos `mc-n-*.webp`, `mc-rama-cafeto-2.svg`, `mc-n-lato-900.woff2` | Subidos, todos cargan desde assets.jumpseller.com |
| `layout.liquid` con el estilo y el movimiento de A | Guardado 18-dic 23:15 Chile: 504.290 → 533.219 car. Relectura idéntica, draft null |
| 16 fotos de personas (las sube el dueño, de `fotos-personas-A.zip`) | **Pendiente** |
| Código personalizado de la página (`custom-code-70521`) = `a-publicar.html` | Pendiente: se cambia cuando estén las 16 fotos, para no dejar imágenes rotas |
| Revisión en vivo a 2560, 1920 y 390 | Pendiente |

Fotos de personas que faltan (Editor de código > Subir archivo, sin cambiar el nombre):
`mc-n-a-vale`, `mc-n-a-leo`, `mc-n-a-stefan`, `mc-n-premio-2025`, `mc-n-premio-2026`, `mc-n-equipo`, `mc-n-h-2022`, `mc-n-h-2024`, `mc-n-h-2025`, `mc-n-h-casa`, `mc-n-h-tostaduria`, `mc-n-h-apertura`, `mc-n-p-vale`, `mc-n-p-leo`, `mc-n-p-stefan`, `mc-n-g-barra` (todas `.webp`).

## Respaldos (activos del tema 996583)

- `respaldo-layout-2026-12-19-nosotros.txt`: layout antes de este cambio, 504.290 car.
- `respaldo-custom-code-70521-2026-12-19-nosotros.txt`: HTML de la página Nosotros del 12-dic, 17.351 car.

## Qué cambió en `layout.liquid`

1. **CSS** al final de `<style id="micelio-ux">`, después de "FIN REVISIÓN CÓDIGO 18 dic": desde `/* ===== NOSOTROS 18 dic · propuesta A "Los tres" …` hasta `/* ===== FIN NOSOTROS 18 dic ===== */` (24.056 car.). Todo va con prefijo `.mc-nos` / `.mc-a-`. Incluye un `@font-face` "Lato Nosotros" 900 que el navegador solo descarga en Nosotros.
2. **Script** `<script id="micelio-nosotros-a-js">` entre `<!-- NOSOTROS 18 dic -->` y `<!-- FIN NOSOTROS 18 dic -->`, justo después de `micelio-nosotros-js` (el del 12-dic). Ese script viejo y el CSS `.mc-ab-*` se quedan porque Inicio los usa. El nuevo no hace nada si la página no tiene `.mc-nos--a`.
3. **Red animada** (`micelio-red-js`): `portadas` suma `, .mc-nos-hero`, para que la red no se dibuje sobre la portada.

## Ajustes al tema Beer encontrados al probar sin guardar

Se compararon los estilos calculados de la página real con los de la maqueta (282 elementos) a 2545, 1905 y 375 px de ancho útil:

- Beer pinta `h1 *, h2 *, h3 *` con su verde y `line-height:1`: "para encontrarnos." quedaba verde oscuro sobre la foto. Regla nueva: `.mc-nos :where(h1,…,h6) *{color:inherit;line-height:inherit;font-family:inherit}`.
- La tienda carga Lato 300, 400 y 700, no la 900 de la maqueta: se trae solo para esta página como "Lato Nosotros".
- Beer corta palabras largas (`overflow-wrap:break-word`): `.mc-nos{overflow-wrap:normal}`, como en la maqueta.

Resultado: a 1920, cero diferencias de estilo con la maqueta. A 390 solo cambia el ancho: la página real usa 15 px más que la maqueta y algunos textos ocupan una línea menos. Sin scroll horizontal a 2545, 1905 ni 375.

## Deshacer

- **Página:** Editor visual > Nosotros > Código personalizado: pegar el contenido de `respaldo-custom-code-70521-2026-12-19-nosotros.txt` y Guardar.
- **Layout:** borrar el bloque CSS entre las marcas `NOSOTROS 18 dic`, borrar el script entre `<!-- NOSOTROS 18 dic -->` y `<!-- FIN NOSOTROS 18 dic -->`, y quitar `, .mc-nos-hero` de `portadas`. Pegar `respaldo-layout-2026-12-19-nosotros.txt` entero también sirve, pero borra lo que otros hilos hayan guardado después.
- **Activos `mc-n-*`:** pueden quedarse; no se cargan si la página no los usa.

## Código

Repositorio `grupo-Micelio/Caf--Micelio`, rama `claude/project-thread-pfugkb`, carpeta `propuestas/nosotros-2026-12-18/`: `publicar/` (HTML, CSS y JS tal como se publican), `activos/` (fotos sin personas y la fuente), `scripts/publicar_a.py` (arma `publicar/` desde la maqueta), `pruebas/` (estilos calculados de la maqueta). El CSS publicado es el del commit `fa7c7b7`.
