/* ¿La versión final de cada ejemplo (vfN/) se ve igual que ese ejemplo en la maqueta (v2/ con MC_ENVIO_CAMION=N)?
   Compara capturas del carro, en celular y computador, con el pedido a medio camino y completo. Uso: node iguales.js */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch(); let malas = 0, hechas = 0;
  const foto = async (final, cam, vista, carro, quieto) => {
    const ctx = await browser.newContext(Object.assign(vista === 'cel' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, { reducedMotion: quieto ? 'reduce' : 'no-preference' }));
    const page = await ctx.newPage();
    await page.addInitScript((n) => { window.MC_ENVIO_CAMION = n; }, cam);
    await require('./rutas.js')(page, { final, carro });
    await page.goto('https://www.miceliocafe.cl/arnes', { waitUntil: 'load' });
    await page.waitForFunction(() => typeof window.mcCarritoAbrir === 'function');
    await page.evaluate(() => window.mcCarritoAbrir()); await page.waitForSelector('.mc-env'); await page.waitForTimeout(quieto ? 1500 : 3200);
    const b = await (await page.$('.mc-cart__p')).boundingBox();
    const buf = await page.screenshot({ clip: { x: b.x - 4, y: b.y - 4, width: b.width + 8, height: b.height + 8 } });
    await ctx.close(); return buf;
  };
  for (const cam of [1, 2, 3]) for (const vista of ['cel', 'esc']) for (const carro of ['hoy', 'logrado', 'uno']) for (const quieto of [true, false]) {
    if (!quieto && cam === 1 && carro !== 'logrado') continue;   /* el ejemplo 1 no se queda quieto mientras falta: no se puede comparar por captura */
    const a = await foto('2', cam, vista, carro, quieto), b = await foto('2' + cam, cam, vista, carro, quieto); hechas++;
    if (!a.equals(b)) { malas++; console.log('  distinto byte a byte: ejemplo', cam, vista, carro, quieto ? 'quieto' : 'en reposo'); require('fs').writeFileSync('/tmp/dif-' + cam + vista + carro + (quieto ? 'q' : 'r') + '-a.png', a); require('fs').writeFileSync('/tmp/dif-' + cam + vista + carro + (quieto ? 'q' : 'r') + '-b.png', b); }
  }
  /* OJO: dos capturas de la MISMA versión tampoco salen siempre idénticas (ruido del dibujo del texto: hasta unas decenas de píxeles).
     Las que salen distintas quedan en /tmp/dif-*.png para medirlas; el 30-dic la mayor diferencia fue de 48 píxeles en una captura de 408 x 600. */
  console.log((hechas - malas) + ' de ' + hechas + ' capturas idénticas byte a byte entre la maqueta y la versión final.');
  await browser.close(); process.exit(malas ? 1 : 0);
})().catch((e) => { console.error('FALLO', e); process.exit(1); });
