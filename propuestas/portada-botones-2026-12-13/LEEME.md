# Portada alineada con los botones del catálogo + fondos del panel principal (13-dic-2026, SIN PUBLICAR)

Pedido del dueño: "alinear la página de inicio con los botones que trabajamos" y "propuestas de imágenes de fondo del panel principal".
Capturas: project-files/web/portada-botones-fondos-2026-12-13/ (1 y 2 = antes/después de botones a 1920 y 390, probados sobre la portada en vivo sin guardar; 3 = fondos A-E).

## Parte 1 · Botones (sistema de 3 niveles, igual que /all)
1. Comprar: terracota relleno #A84A35 (hover #8F3D2B), 46-48 px, Lato 700 15 px. Solo para comprar.
2. Secundario: contorno verde 1 px (o crema sobre foto), 40-44 px, Lato 700 14 px.
3. Enlace: Lato 700, subrayado fino con 5 px de aire, hover terracota.

### Cambios a aplicar (en este orden)
1. layout.liquid, al final de `<style id="micelio-ux">` (después de "FIN CATÁLOGO BOTONES 13 dic"):
   - el bloque `portada-botones.css` completo ("PORTADA BOTONES 14 dic" ... "FIN").
   - las reglas de tarjeta de custom-code-18819 (su `<style>`, 7,5 KB), copiadas tal cual: hoy viven solo dentro del componente de /all y la portada las necesita. En /all quedan repetidas, sin efecto.
2. layout.liquid, script `micelio-catalogo-js`, una línea (para leer las notas del campo Perfil desde la vitrina de portada):
   - antes: `document.querySelectorAll('#theme-section-product-feed .product-block')`
   - después: `document.querySelectorAll('#theme-section-product-feed .product-block, #component-showcase-42961 .product-block')`
3. Editor visual > Inicio: nuevo componente Código personalizado justo DEBAJO de showcase-42961, con solo HTML:
   `<section class="mc-cat mc-cat--home" aria-label="Cafés recién tostados"><div class="mc-cat__wrap">` + el `<div class="mc-cat__grid">…</div>` de custom-code-18819 copiado tal cual + `</div></section>`.
   La vitrina nativa (showcase-42961) NO se borra ni se oculta en el editor: el CSS la saca de la vista cuando existe .mc-cat--home (sigue en el código como fuente de datos).

Qué cambia: vitrina con "Agregar" (formato + molienda, precio real de la variante) y "Ficha técnica" igual que /all; "Elegir tu café" y "Ver los cafés" a 48 px; "Ver café" de la guía pasa a contorno (el terracota queda para comprar) y su precio toma el formato del catálogo; botones de Colecciones crema 44 px; enlaces con el mismo subrayado; bajada del panel en celular de 7,9 a 12 px. "Cómo llegar" ya calzaba: sin cambio.
Costo: la vitrina queda escrita a mano como en /all. Un café nuevo se suma en 18819 y en el componente de portada (los precios sí se actualizan solos).

### Deshacer
- Borrar el componente nuevo de Inicio (la vitrina nativa reaparece sola).
- En layout.liquid borrar desde "PORTADA BOTONES 14 dic" hasta su "FIN" y las reglas de tarjeta copiadas; devolver la línea del script a su versión anterior.
- Respaldo: guardar `respaldo-layout-<fecha>-portada.txt` como activo del tema antes de publicar.

## Parte 2 · Fondo del panel principal (slider-67661, 1.ª diapositiva)
Hoy: cascada desenfocada, sin café (los socios ya la rechazaron antes). Cubierta verde #39433A al 40 %.
Fotos reales de web-fotos (sesión DSC06xxx, 1600×2000 px, verticales):
- A Tostadora (DSC06419), foto completa. B Díptico bolsas (DSC06151): panel verde con texto a la izquierda, foto a la derecha. C Barra (DSC06338). D Díptico granos (DSC06432). E Tríptico DSC06419 + DSC06338 + DSC06151 (celular: bolsas con el texto arriba).
- A, C y E (celular) se hacen cambiando la imagen de la diapositiva en el editor (la sube el dueño) y, si hace falta, un ajuste de encuadre (object-position) en MICELIO-UX.
- B, D y E (escritorio) cambian la composición del panel: CSS nuevo en MICELIO-UX y la foto como activo del tema. Se arma después de que los socios elijan.
- Ojo resolución: las fotos miden 1600 px de ancho; a 1920 se agrandan 1,2× y a 2560, 1,6×. Para pantallas grandes pedir el original de cámara (o un .webp de 3840 px) de la foto elegida. B y D (dípticos) son las que mejor aguantan porque la foto ocupa solo ~56 % del ancho.
- Maquetas: hero fuera de Beer con las mismas medidas (1858×634 escritorio, 390×720 celular), pegadas sobre la captura en vivo.
