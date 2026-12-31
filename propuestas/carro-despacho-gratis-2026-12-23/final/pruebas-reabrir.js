/* Pruebas del ajuste del 30-dic-2026 al hilo del despacho gratis: al abrir el carro el recorrido se vuelve a llenar
   (sin parpadeo de las ramas) y el camión se ve en movimiento.
   Uso: node pruebas-reabrir.js [--final=0]
   Sin argumentos usa final/ (lo que está en vivo desde el 31-dic-2026: el camión recorre el hilo).
   --final=0 corre contra anterior/, lo publicado el 24-dic (ahí estas pruebas fallan: es el comportamiento que se cambió). */
const { chromium } = require('playwright');
const rutas = require('./rutas.js');
const A = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.join('=') || '1']; }));
const FINAL = A.final || '1', CAMION = +(A.camion || 2);
const fallas = []; let hechas = 0;
function ok(cond, nombre, extra) { hechas++; if (!cond) { fallas.push(nombre + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')); console.log('  ✗ ' + nombre, extra !== undefined ? JSON.stringify(extra).slice(0, 420) : ''); } else console.log('  ✓ ' + nombre); }

async function abrir(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.ancho || 1440, height: o.alto || 900 }, deviceScaleFactor: 1, isMobile: !!o.movil, hasTouch: !!o.movil, reducedMotion: o.quieto ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(); page.quejas = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) page.quejas.push('[consola] ' + m.text().slice(0, 300)); });
  page.on('pageerror', (e) => page.quejas.push('[error] ' + String(e).slice(0, 300)));
  await page.addInitScript((n) => { window.MC_ENVIO_CAMION = n; }, CAMION);
  await rutas(page, { final: FINAL, carro: o.carro || 'dueno' });
  await page.goto('https://www.miceliocafe.cl/arnes', { waitUntil: 'load' });
  await page.waitForFunction(() => typeof window.mcCarritoAbrir === 'function');
  await page.evaluate((ms) => { window.__ARNES_MS = ms; }, o.ms || 300); /* la tienda real tarda unos 300 ms en responder */
  if (!o.cerrado) { await page.evaluate(() => window.mcCarritoAbrir()); await page.waitForSelector('.mc-env'); await page.waitForTimeout(o.espera || 2600); }
  return page;
}
/* Corre una acción y anota, cuadro a cuadro, cómo va el hilo */
const muestreo = (page, accion, ms) => page.evaluate(({ accion, ms }) => new Promise((res) => {
  const q = (s, r) => (r || document).querySelector(s), qa = (s, r) => [].slice.call((r || document).querySelectorAll(s));
  const mod0 = q('.mc-env'), idea0 = q('.mc-env__idea[data-i="0"]');
  const out = [], t0 = performance.now();
  (0, eval)(accion);
  (function paso() {
    const t = Math.round(performance.now() - t0), mod = q('.mc-env'), via = q('.mc-env__via'), mov = q('.mc-env__movil');
    const viaR = via ? via.getBoundingClientRect() : null, movR = mov ? mov.getBoundingClientRect() : null;
    out.push({ t, p: via && via.style.getPropertyValue('--p') !== '' ? +via.style.getPropertyValue('--p') : null, est: mod ? mod.getAttribute('data-estado') : null,
      op: qa('.mc-env__rama').map((r) => +(+getComputedStyle(r).opacity).toFixed(2)), fin: qa('.mc-env__rama').map((r) => +r.getAttribute('data-fin')),
      mod: !!mod0 && mod === mod0, idea: !!idea0 && q('.mc-env__idea[data-i="0"]') === idea0, sello: mod ? q('.mc-env__sello', mod).className : '',
      animCam: document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.mc-env__sello,.mc-env__movil')).length,
      anim: document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.mc-env')).length,
      movX: movR && viaR && movR.width ? +(movR.left + movR.width / 2 - viaR.left).toFixed(1) : null, viaW: viaR ? +viaR.width.toFixed(1) : null });
    if (t < ms) requestAnimationFrame(paso); else res(out);
  })();
}), { accion, ms });
/* Parpadeo: una rama que el hilo ya pasó hace más de 320 ms y que está a medio aparecer */
function parpadeos(fr) {
  const malos = [], desde = [];
  fr.forEach((f) => { if (f.p == null) return; const punta = f.p / 100 * 320;
    f.fin.forEach((fin, i) => { if (punta >= fin) { if (desde[i] == null) desde[i] = f.t; if (f.op[i] < 0.5 && f.t - desde[i] > 320) malos.push([f.t, i, f.op[i]]); } else desde[i] = null; }); });
  return malos;
}
const ps = (fr) => fr.filter((f) => f.p != null);
function crece(fr) { /* después de su punto más bajo, el avance nunca retrocede */
  const v = ps(fr); let iMin = 0; v.forEach((f, i) => { if (f.p < v[iMin].p) iMin = i; });
  for (let i = iMin + 1; i < v.length; i++) if (v[i].p < v[i - 1].p - 0.01) return [v[i - 1].t, v[i - 1].p, v[i].t, v[i].p];
  return true;
}
const minP = (fr, hasta) => Math.min(...ps(fr).filter((f) => f.t <= (hasta || 1e9)).map((f) => f.p));
const ult = (fr) => fr[fr.length - 1];
const cerrar = async (page, ms) => { await page.evaluate(() => document.querySelector('.mc-cart__x').click()); await page.waitForTimeout(ms == null ? 600 : ms); };
const REABRIR = 'window.mcCarritoAbrir()';

(async () => {
  const browser = await chromium.launch();
  let page, fr, r;
  console.log('Versión ' + (FINAL === '0' ? 'publicada el 24-dic' : 'publicada el 31-dic') + ', camión ' + CAMION);

  console.log('1. Al volver a abrir el carro, el recorrido se llena de nuevo ($42.980)');
  page = await abrir(browser); await cerrar(page);
  fr = await muestreo(page, REABRIR, 2800);
  ok(minP(fr, 800) <= 2, 'el recorrido parte desde el inicio', minP(fr, 800));
  ok(Math.abs(ult(fr).p - 87.71) < 0.02, 'y termina donde va el pedido (87,7 %)', ult(fr).p);
  ok(crece(fr) === true, 'avanza sin retroceder', crece(fr));
  const llega = ps(fr).filter((f) => f.p < 87.71 - 0.05).map((f) => f.t).pop();
  ok(llega > 600 && llega < 2300, 'se alcanza a ver: tarda entre 0,6 y 2,3 s', llega);
  r = parpadeos(fr); ok(r.length === 0, 'las ramas no parpadean', r.slice(0, 4));
  ok(fr.every((f) => f.mod), 'el hilo no se vuelve a armar', fr.filter((f) => !f.mod).map((f) => f.t).slice(0, 3));
  ok(fr.every((f) => f.idea), 'las ideas no se vuelven a dibujar', fr.filter((f) => !f.idea).map((f) => f.t).slice(0, 3));
  ok(ult(fr).op.slice(0, 4).every((o) => o === 1) && ult(fr).op[4] === 0, 'al terminar: cuatro ramas encendidas y la quinta aún no', ult(fr).op);
  console.log('   1b. Cada vez que se abre');
  await cerrar(page); fr = await muestreo(page, REABRIR, 2600);
  ok(minP(fr, 800) <= 2 && Math.abs(ult(fr).p - 87.71) < 0.02 && parpadeos(fr).length === 0, 'segunda vez: se llena de nuevo, sin parpadeo', [minP(fr, 800), ult(fr).p, parpadeos(fr).slice(0, 3)]);
  console.log('   1c. Cerrar y abrir muy rápido');
  await cerrar(page, 90); fr = await muestreo(page, REABRIR, 2600);
  ok(minP(fr, 800) <= 2 && Math.abs(ult(fr).p - 87.71) < 0.02 && parpadeos(fr).length === 0, 'también se llena de nuevo', [minP(fr, 800), ult(fr).p, parpadeos(fr).slice(0, 3)]);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('2. La primera vez que se abre en una página');
  page = await abrir(browser, { cerrado: true });
  fr = await muestreo(page, REABRIR, 2900);
  ok(minP(fr) <= 2 && Math.abs(ult(fr).p - 87.71) < 0.02, 'el recorrido parte desde el inicio y llega a su punto', [minP(fr), ult(fr).p]);
  ok(crece(fr) === true && parpadeos(fr).length === 0, 'sin retrocesos ni parpadeo', [crece(fr), parpadeos(fr).slice(0, 3)]);
  await page.context().close();

  console.log('3. Cambiar una cantidad: el hilo sigue desde donde estaba');
  page = await abrir(browser, { carro: 'uno' });
  fr = await muestreo(page, 'document.querySelector(\'.mc-cart__it [data-q="1"]\').click()', 2400);
  ok(Math.abs(fr[0].p - 29.57) < 0.02 && Math.abs(ult(fr).p - 59.14) < 0.02, 'de 29,6 % a 59,1 %', [fr[0].p, ult(fr).p]);
  ok(minP(fr) >= 29.5 && crece(fr) === true, 'sin volver al inicio', [minP(fr), crece(fr)]);
  ok(fr.every((f) => f.op[0] >= 0.99), 'la rama ya recorrida no parpadea', fr.filter((f) => f.op[0] < 0.99).map((f) => [f.t, f.op[0]]).slice(0, 4));
  ok(parpadeos(fr).length === 0, 'ninguna rama parpadea', parpadeos(fr).slice(0, 4));
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('4. Pedido completo ($60.970): al reabrir se llena y el sello se marca al llegar');
  page = await abrir(browser, { carro: 'logrado' }); await cerrar(page);
  fr = await muestreo(page, REABRIR, 3200);
  ok(minP(fr, 800) <= 2 && ult(fr).p === 100, 'el recorrido parte desde el inicio y llega al final', [minP(fr, 800), ult(fr).p]);
  const iMin = ps(fr).findIndex((f) => f.p <= 2);
  const enCamino = ps(fr).slice(Math.max(0, iMin)).filter((f) => f.p < 99.9);
  ok(enCamino.length > 10 && enCamino.every((f) => f.est === 'falta'), 'mientras avanza, el sello aún no está marcado', enCamino.filter((f) => f.est !== 'falta').map((f) => [f.t, f.p, f.est]).slice(0, 3));
  ok(ult(fr).est === 'logrado' && /is-sello/.test(ult(fr).sello), 'al llegar, el sello se marca', [ult(fr).est, ult(fr).sello]);
  ok(parpadeos(fr).length === 0, 'las ramas no parpadean', parpadeos(fr).slice(0, 4));
  r = await page.evaluate(() => document.querySelector('.mc-env__msg').textContent); ok(r === 'Despacho gratis con Blue Express', 'mensaje', r);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('5. Movimiento reducido: al reabrir todo queda puesto de una vez');
  page = await abrir(browser, { quieto: true, espera: 900 }); await cerrar(page, 300);
  fr = await muestreo(page, REABRIR, 1200);
  ok(ps(fr).every((f) => Math.abs(f.p - 87.71) < 0.02), 'el hilo no se mueve', [minP(fr), ult(fr).p]);
  ok(fr.every((f) => f.anim === 0), 'ninguna animación en el módulo', fr.filter((f) => f.anim).map((f) => [f.t, f.anim]).slice(0, 3));
  ok(fr.every((f) => f.op.slice(0, 4).every((o) => o === 1)), 'las ramas quedan a la vista', fr.filter((f) => !f.op.slice(0, 4).every((o) => o === 1)).map((f) => [f.t, f.op]).slice(0, 2));
  await page.context().close();

  console.log('6. El camión se ve en movimiento (ejemplo ' + CAMION + ')');
  page = await abrir(browser); await cerrar(page);
  fr = await muestreo(page, REABRIR, 3600);
  const fin = ps(fr).filter((f) => f.p < 87.71 - 0.05).map((f) => f.t).pop() || 0;   /* cuándo termina de llenarse */
  const durante = fr.filter((f) => f.t > 300 && f.t < fin - 100), despues = fr.filter((f) => f.t > fin + 900);
  if (CAMION === 1) {
    ok(durante.length > 5 && durante.every((f) => f.animCam > 0), 'anda mientras el recorrido se llena', durante.filter((f) => !f.animCam).map((f) => f.t).slice(0, 4));
    ok(despues.length > 5 && despues.every((f) => f.animCam > 0), 'y sigue en marcha con el carro abierto', despues.filter((f) => !f.animCam).map((f) => f.t).slice(0, 4));
  } else if (CAMION === 2) {
    const xs = fr.filter((f) => f.movX != null);
    ok(xs.length > 20, 'el camión va sobre el hilo', xs.length);
    ok(xs.length > 20 && xs.every((f) => f.p == null || Math.abs(f.movX - f.p / 100 * f.viaW) < 2.5), 'siempre en la punta del recorrido', xs.filter((f) => f.p != null && Math.abs(f.movX - f.p / 100 * f.viaW) >= 2.5).map((f) => [f.t, f.movX, +(f.p / 100 * f.viaW).toFixed(1)]).slice(0, 4));
    const x0 = xs.length ? Math.min(...xs.map((f) => f.movX)) : null, x1 = xs.length ? ult(xs).movX : null;
    ok(xs.length > 20 && x1 - x0 > 200, 'recorre el hilo desde el inicio', [x0, x1]);
    ok(durante.length > 5 && durante.every((f) => f.animCam > 0), 'se mueve mientras avanza', durante.filter((f) => !f.animCam).map((f) => f.t).slice(0, 4));
    ok(despues.length > 5 && despues.every((f) => f.animCam === 0), 'y queda quieto al llegar', despues.filter((f) => f.animCam).map((f) => f.t).slice(0, 4));
    r = await page.evaluate(() => !!document.querySelector('.mc-env__sello .mc-env__cam')); ok(r === false, 'el círculo del final ya no lleva el camión', r);
  } else {
    ok(durante.length > 5 && durante.every((f) => f.animCam > 0), 'anda mientras el recorrido se llena', durante.filter((f) => !f.animCam).map((f) => f.t).slice(0, 4));
    ok(despues.length > 5 && despues.every((f) => f.animCam === 0), 'y se detiene cuando el recorrido termina', despues.filter((f) => f.animCam).map((f) => f.t).slice(0, 4));
  }
  await page.context().close();
  console.log('   6b. Con el pedido completo no queda nada moviéndose');
  page = await abrir(browser, { carro: 'logrado', espera: 3400 });
  r = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.mc-env')).length);
  ok(r === 0, 'ninguna animación corriendo', r);
  await page.context().close();
  console.log('   6c. Movimiento reducido: el camión queda quieto');
  page = await abrir(browser, { quieto: true, espera: 900 });
  r = await page.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.mc-env')).length);
  ok(r === 0, 'ninguna animación', r);
  r = await page.evaluate(() => { const c = document.querySelector('.mc-env__cam'); const b = c && c.getBoundingClientRect(); return !!b && b.width > 10; }); ok(r, 'el camión está a la vista', r);
  await page.context().close();

  await browser.close();
  console.log('\n' + (hechas - fallas.length) + ' de ' + hechas + ' comprobaciones pasaron.');
  if (fallas.length) { console.log('FALLAS:\n - ' + fallas.join('\n - ')); process.exit(1); }
})().catch((err) => { console.error('FALLO DEL GUION', err); process.exit(2); });
