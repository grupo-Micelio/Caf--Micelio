/* Filma un ejemplo del camión en la réplica, en cámara lenta (el reloj de la página corre K veces más lento), y guarda cuadros con su tiempo.
   Guion: el carro ya se abrió una vez; carro cerrado, toque en el ícono, se abre de nuevo y el recorrido se llena, pausa, toque en la primera idea, el hilo llega al sello, pausa, se cierra.
   Uso: node film2.js --camion=1|2|3 --vista=cel|esc [--k=5] [--carro=hoy] [--final=2] */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const A = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.join('=') || '1']; }));
const K = +A.k || 5, CAM = +(A.camion || 1), VISTA = A.vista || 'cel', FINAL = A.final || '2';
(async () => {
  const dir = path.join(__dirname, 'film2', VISTA + '-cam' + CAM + (FINAL === '1' ? '-vivo' : '')); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext(VISTA === 'cel' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(([K, CAM]) => {
    window.MC_ENVIO_CAMION = CAM;
    /* OJO: el tiempo que recibe requestAnimationFrame ya lo frena Animation.setPlaybackRate (más abajo); frenarlo aquí también lo deja K veces más lento de la cuenta */
    const P = performance.now.bind(performance), ST = window.setTimeout.bind(window), SI = window.setInterval.bind(window);
    performance.now = () => P() / K;
    window.setTimeout = (fn, d, ...a) => ST(fn, (d || 0) * K, ...a);
    window.setInterval = (fn, d, ...a) => SI(fn, (d || 0) * K, ...a);
  }, [K, CAM]);
  const page = await ctx.newPage();
  const quejas = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) quejas.push('[consola] ' + m.text().slice(0, 200)); });
  page.on('pageerror', (e) => quejas.push('[error] ' + String(e).slice(0, 200)));
  await require('./rutas.js')(page, { final: FINAL, carro: A.carro || 'hoy' });
  await page.goto('https://www.miceliocafe.cl/arnes', { waitUntil: 'load' });
  await page.waitForFunction(() => typeof window.mcCarritoAbrir === 'function');
  /* Fondo de página plano (el de la réplica es de utilería) y respuesta de la tienda parecida a la real */
  await page.addStyleTag({ content: '.arnes-fondo{background:#EEF0EC!important}' + (VISTA === 'esc' ? '.arnes-header b{visibility:hidden}' : '') });   /* en computador el recorte cortaría la palabra de la barra de utilería */
  await page.evaluate(() => { window.__ARNES_MS = 300; });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / K });
  const clip = VISTA === 'cel' ? { x: 0, y: 0, width: 390, height: 760 } : { x: 757, y: 0, width: 460, height: 792 };   /* el carro completo llega a 735 px (celular) y 767 px (computador) */
  const cuadros = []; let t0 = Date.now(); let saltados = 0;
  const caja = () => page.evaluate(() => { const m = document.querySelector('.mc-cart .mc-env'), r = m && m.getBoundingClientRect(); return r ? [r.left, r.top, r.width, r.height].map((n) => Math.round(n * 10) / 10) : null; });
  const rodar = async (msVirtual) => { const fin = Date.now() + msVirtual * K; while (Date.now() < fin) {
    const a = Date.now(), r1 = await caja(); const n = String(cuadros.length + 1).padStart(4, '0'), f = path.join(dir, 'c' + n + '.png');
    await page.screenshot({ path: f, clip, type: 'png' }); const r2 = await caja();
    /* Si el módulo saltó de lugar mientras se sacaba la foto (cambió la lista), el cuadro no sirve para el acercamiento */
    const salto = !!(r1 && r2 && Math.abs(r1[1] - r2[1]) > 15) || (!r1) !== (!r2); if (salto) saltados++;
    cuadros.push({ t: Math.round(((a + Date.now()) / 2 - t0) / K), m: r2 || r1, salto }); } };
  const toque = (x, y) => page.evaluate(([x, y]) => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;z-index:2147483647;left:' + (x - 23) + 'px;top:' + (y - 23) + 'px;width:46px;height:46px;border-radius:50%;background:rgba(57,67,58,.20);border:2px solid rgba(57,67,58,.55);transform:scale(.4);opacity:0;transition:transform .26s ease,opacity .26s ease;pointer-events:none'; document.body.appendChild(d); requestAnimationFrame(() => requestAnimationFrame(() => { d.style.transform = 'scale(1)'; d.style.opacity = '1'; })); setTimeout(() => { d.style.opacity = '0'; d.style.transform = 'scale(1.45)'; }, 520); setTimeout(() => d.remove(), 860); }, [x, y]);
  const centro = async (sel) => { const b = await (await page.$(sel)).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  /* Antes de filmar: el carro ya se abrió y se cerró una vez, para grabar lo que pidió el dueño (volver a abrirlo con el pedido cargado) */
  if (A.previa !== '0') { await page.evaluate(() => window.mcCarritoAbrir()); await page.waitForTimeout(2300 * K); await page.evaluate(() => document.querySelector('.mc-cart [data-cerrar]').click()); await page.waitForTimeout(600 * K); }
  const marcas = {}; const marca = (n) => { marcas[n] = Math.round((Date.now() - t0) / K); };
  t0 = Date.now(); await rodar(250);
  await toque(...(await centro('.arnes-ic'))); await rodar(300);
  marca('abre'); await page.evaluate(() => { window.mcCarritoAbrir(); });
  await rodar(+A.pausa1 || 3000);
  if (A.sumar !== '0') {
    await toque(...(await centro('.mc-env__idea .mc-env__mas'))); await rodar(320);
    marca('suma'); await page.evaluate(() => { document.querySelector('.mc-env__idea').click(); });
    await rodar(+A.pausa2 || 3000);
  }
  await toque(...(await centro('.mc-cart [data-cerrar]'))); await rodar(300);
  marca('cierra'); await page.evaluate(() => document.querySelector('.mc-cart [data-cerrar]').click());
  await rodar(650);
  marca('fin');
  const estado = await page.evaluate(() => ({ carro: window.__arnes.carro().subtotal, llamadas: window.__arnesLlamadas || [] }));
  fs.writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify({ K, clip, dsf: 2, marcas, cuadros }));
  console.log(VISTA, 'cam', CAM, JSON.stringify({ n: cuadros.length, saltados, marcas, estado, fps: +(cuadros.length / (cuadros[cuadros.length - 1].t / 1000)).toFixed(1) }));
  quejas.slice(0, 8).forEach((q) => console.log(q));
  await browser.close();
})().catch((e) => { console.error('FALLO', e); process.exit(1); });
