// Captura de la portada de A en celular con las flechas, una por cada foto: node captura_flechas.js
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///home/user/work/build/a.html');
  await p.waitForTimeout(1800);
  const idx = () => p.evaluate(() => [...document.querySelectorAll('.mc-a-trio__p')].findIndex(x => x.classList.contains('is-on')));
  const medidas = await p.evaluate(() => {
    const r = e => { const q = e.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)]; };
    return { cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, dpr: devicePixelRatio,
      hero: r(document.querySelector('.mc-a-hero')), fl: [...document.querySelectorAll('.mc-a-trio__fl')].map(f => ({ d: getComputedStyle(f).display, r: r(f) })) };
  });
  console.log(JSON.stringify(medidas));
  for (let i = 0; i < 3; i++) {
    let g = 0;
    while ((await idx()) !== i && g++ < 4) { await p.tap('.mc-a-trio__fl--s'); }
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `/home/user/work/pruebas/flechas/celular-${i + 1}.png` });
    console.log('foto', i + 1, 'activa', await idx());
  }
  console.log('errores', errs.length);
  await b.close();
})();
