// Prueba local de las flechas de la portada de A (maqueta): node probar_flechas.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[390, 844], [1920, 1080]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file:///home/user/work/build/a.html');
    await p.waitForTimeout(1200);
    const info = await p.evaluate(() => {
      const fl = [...document.querySelectorAll('.mc-a-trio__fl')];
      const hero = document.querySelector('.mc-a-hero').getBoundingClientRect();
      return { hero: [Math.round(hero.top), Math.round(hero.height)], fl: fl.map(f => { const r = f.getBoundingClientRect(), cs = getComputedStyle(f); return { d: cs.display, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), bw: cs.borderTopWidth, bg: cs.backgroundColor }; }),
        on: [...document.querySelectorAll('.mc-a-trio__p')].findIndex(x => x.classList.contains('is-on')), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    console.log(w, JSON.stringify(info));
    if (w === 390) {
      const idx = () => p.evaluate(() => [...document.querySelectorAll('.mc-a-trio__p')].findIndex(x => x.classList.contains('is-on')));
      const top = await p.evaluate(() => { const f = document.querySelector('.mc-a-trio__fl--s'), r = f.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e && (e.closest('.mc-a-trio__fl') ? 'flecha' : e.className); });
      const seq = [await idx()];
      await p.click('.mc-a-trio__fl--s'); seq.push(await idx());
      await p.click('.mc-a-trio__fl--s'); seq.push(await idx());
      await p.click('.mc-a-trio__fl--s'); seq.push(await idx());
      await p.click('.mc-a-trio__fl--a'); seq.push(await idx());
      await p.waitForTimeout(1500);
      await p.screenshot({ path: '/home/user/work/pruebas/flechas-390.png', clip: { x: 0, y: 0, width: 390, height: 844 } });
      await p.waitForTimeout(4000); seq.push('auto:' + await idx());
      console.log('elemento bajo la flecha:', top, '| secuencia', seq.join(' > '), '| errores', errs.length);
    }
    await ctx.close();
  }
  await b.close();
})();
