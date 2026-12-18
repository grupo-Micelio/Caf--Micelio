// Captura cada propuesta a 1920 (x1) y 390 (x2). Uso: node capturar.js a [b c]
const { chromium } = require('playwright');
const props = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  for (const p of props) {
    for (const [w, h, dsf, tag, movil] of [[1920, 1080, 1, 'web', false], [390, 844, 2, 'cel', true]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, isMobile: movil, hasTouch: movil });
      const pg = await ctx.newPage();
      const errores = [];
      pg.on('pageerror', e => errores.push(e.message));
      pg.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
      await pg.goto(`http://127.0.0.1:8123/${p}.html#captura`, { waitUntil: 'load' });
      await pg.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
        await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
        await document.fonts.ready;
      });
      await pg.waitForTimeout(2200);
      await pg.evaluate(() => window.__mcRedLlenar && window.__mcRedLlenar(900));
      await pg.waitForTimeout(300);
      const alto = await pg.evaluate(() => document.documentElement.scrollHeight);
      const ancho = await pg.evaluate(() => document.documentElement.scrollWidth);
      await pg.screenshot({ path: `/home/user/work/out/${p}-${tag}.png`, fullPage: true, animations: 'disabled' });
      console.log(p, tag, 'alto', alto, 'anchoDoc', ancho, errores.length ? 'ERRORES: ' + errores.join(' | ') : 'sin errores');
      await ctx.close();
    }
  }
  await browser.close();
})();
