# Carro emergente: incentivo para llegar al despacho gratis (maqueta, 23-dic-2026)

Estado: MAQUETA. Nada de esto está publicado en la tienda.

Tres propuestas sobre el carro emergente (`.mc-cart`), en `maqueta/mc-envio.css` y `maqueta/mc-envio.js`:

- A: un hilo de micelio que crece hasta el sello del despacho, con ideas de un toque (otro café, subir de formato, un accesorio).
- B: una recomendación de otro café a la vez, con sus notas.
- C: una franja en la línea del café para subir de formato.

Se elige con `window.MC_ENVIO_VARIANTE = 'A' | 'B' | 'C'` y se pinta con `window.mcEnvio(carro, raiz, api)`.
Con `window.MC_ENVIO_SOLO_VER = true` los botones no agregan nada (para mostrar la maqueta sobre el carro real).

Para publicar la elegida hace falta una línea en `pintar()` del carrito emergente (`micelio-carrito-js`) que llame a `window.mcEnvio`.
El mínimo del despacho gratis ($49.000) está escrito en el script: si cambia en Jumpseller, cambiarlo también ahí.
