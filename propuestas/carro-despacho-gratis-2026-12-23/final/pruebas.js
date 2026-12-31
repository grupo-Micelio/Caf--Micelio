/* Pruebas del hilo del despacho gratis sobre la réplica local del carro (tienda de utilería).
   Uso: node pruebas.js [--final=0]   (sale con código 1 si algo falla; deja capturas en capturas-pruebas/)
   Sin argumentos usa final/ (lo que está en vivo desde el 31-dic-2026: el camión recorre el hilo);
   --final=0 usa anterior/ (lo que estuvo en vivo del 24 al 31-dic). */
const { chromium } = require('playwright') ;
const fs = require('fs'), path = require('path');
const rutas = require('./rutas.js');
const CAPTURAS = path.join(__dirname, 'capturas-pruebas'); fs.mkdirSync(CAPTURAS, { recursive: true });
const ARG = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.join('=') || '1']; }));
const FINAL = ARG.final || '1', CAMION = +(ARG.camion || 2);
const fallas = []; let hechas = 0;
function ok(cond, nombre, extra) { hechas++; if (!cond) { fallas.push(nombre + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')); console.log('  ✗ ' + nombre, extra !== undefined ? JSON.stringify(extra) : ''); } else console.log('  ✓ ' + nombre); }

async function abrir(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.ancho || 1440, height: o.alto || 900 }, deviceScaleFactor: 1, isMobile: !!o.movil, hasTouch: !!o.movil, reducedMotion: o.quieto ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(); page.quejas = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) page.quejas.push('[consola] ' + m.text().slice(0, 300)); });
  page.on('pageerror', (e) => page.quejas.push('[error] ' + String(e).slice(0, 300)));
  await page.addInitScript((n) => { window.MC_ENVIO_CAMION = n; }, CAMION);
  await rutas(page, { final: FINAL, carro: o.carro || 'dueno', cart: o.cart ? '1' : '0' });
  await page.goto('https://www.miceliocafe.cl/arnes', { waitUntil: 'load' });
  await page.waitForFunction(() => typeof window.mcCarritoAbrir === 'function');
  if (!o.cart) await page.evaluate(() => window.mcCarritoAbrir());
  await page.waitForSelector('.mc-cart__p');
  await page.waitForTimeout(o.espera || 1800);
  return page;
}
const estado = (page) => page.evaluate(() => {
  const q = (s, r) => (r || document).querySelector(s), qa = (s, r) => [].slice.call((r || document).querySelectorAll(s));
  const mod = q('.mc-env'), c = window.__arnes.carro();
  return {
    total: c.subtotal, n: c.products_count, lineas: c.products.map((p) => p.original_name + '|' + p.options.map((x) => x.value).join(',') + '|' + p.qty),
    dom: qa('.mc-cart__it').map((it) => q('.mc-cart__nom,.mc-cart__n1,h3,b', it) ? it.innerText.split('\n').slice(0, 3).join(' / ') : ''),
    sub: (q('.mc-cart__sub b') || {}).textContent, modulo: !!mod, est: mod && mod.getAttribute('data-estado'), msg: mod && q('.mc-env__msg', mod).textContent,
    p: mod && q('.mc-env__via', mod).style.getPropertyValue('--p'), ideas: mod ? qa('.mc-env__idea:not(.mc-env__idea--espera)', mod).map((b) => b.innerText.replace(/\n+/g, ' | ')) : [],
    espera: mod ? qa('.mc-env__idea--espera', mod).length : 0, aviso: qa('.mc-cart__aviso').map((a) => a.textContent), sello: mod && q('.mc-env__sello', mod).className, red: mod && mod.className,
    ramas: mod ? qa('.mc-env__rama.is-on', mod).length : 0, notaVisible: q('.mc-cart__nota') ? getComputedStyle(q('.mc-cart__nota')).display : null, pieOn: q('.mc-cart__pie').classList.contains('mc-env-on'), pieHidden: q('.mc-cart__pie').hidden,
    llamadas: window.__arnesLlamadas || [], desborde: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  };
});

(async () => {
  const browser = await chromium.launch();
  let page, e;

  console.log('1. Carro del dueño ($42.980): ideas');
  page = await abrir(browser); e = await estado(page);
  ok(e.modulo && e.est === 'falta', 'módulo presente, estado falta', e.est);
  ok(e.msg === 'Te faltan $6.020 para el despacho gratis', 'mensaje con lo que falta', e.msg);
  ok(e.ideas.length === 3 && /^Micorriza \| 250 g · Grano entero \| \$17\.990/.test(e.ideas[0]) && /^Gaseke A1 \| Cámbialo a 500 g \| \+\$13\.500/.test(e.ideas[1]) && /^Filtros V60 \| 100 unidades \| \$13\.200/.test(e.ideas[2]), 'tres ideas: otro café, subir de formato, accesorio', e.ideas);
  ok(Math.abs(+e.p - 42980 / 49000 * 100) < 0.02, 'hilo en 87,7 %', e.p);
  ok(e.notaVisible === 'none' && e.pieOn, '"Despacho se calcula al pagar." oculto', e.notaVisible);
  ok(e.espera === 0, 'sin tarjetas de espera pegadas', e.espera);

  console.log('2. Sumar el café sugerido');
  await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(350); let m = await estado(page);
  ok(m.aviso.join() === 'Sumado a tu pedido', 'aviso "Sumado a tu pedido" en la línea nueva', m.aviso);
  await page.waitForTimeout(2300); e = await estado(page);
  ok(e.n === 3 && e.total === 60970, '3 unidades, $60.970', [e.n, e.total]);
  ok(e.lineas[2] === 'Micorriza|Grano Entero,250 gr|1', 'línea nueva: Micorriza 250 g grano entero', e.lineas);
  ok(e.est === 'logrado' && e.msg === 'Despacho gratis con Blue Express', 'estado logrado y mensaje', [e.est, e.msg]);
  ok(/is-sello/.test(e.sello) && /is-red/.test(e.red) && e.ramas === 5 && +e.p === 100, 'sello marcado, red encendida, hilo al 100 %', [e.sello, e.red, e.ramas, e.p]);
  ok(e.ideas.length === 0 && e.espera === 0, 'sin ideas al completar', e.ideas);
  ok(JSON.stringify(e.llamadas) === JSON.stringify([['add', 36257002, 1, '{"1586142":6035932,"1586196":6036216}']]), 'una sola llamada: agregar Micorriza 250 g grano entero', e.llamadas);
  ok(e.sub === '$60.970', 'subtotal en pantalla', e.sub);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  console.log('   2b. Al cerrar y abrir de nuevo, el recorrido se llena otra vez y el sello se marca al llegar');
  await page.evaluate(() => document.querySelector('.mc-cart [data-cerrar]').click()); await page.waitForTimeout(500);
  await page.evaluate(() => window.mcCarritoAbrir()); await page.waitForTimeout(350); m = await estado(page);
  if (FINAL === '0') { await page.waitForTimeout(550); e = await estado(page); ok(e.est === 'logrado' && +e.p === 100 && !/is-sello/.test(e.sello), 'reabierto (versión del 24-dic): completo, sin repetir la animación', [e.est, e.p, e.sello]); }
  else { ok(m.est === 'falta' && +m.p < 60, 'reabierto: el recorrido va a medio camino', [m.est, m.p]); await page.waitForTimeout(2100); e = await estado(page);
    ok(e.est === 'logrado' && +e.p === 100 && /is-sello/.test(e.sello) && e.ramas === 5, 'y termina completo, con el sello marcado', [e.est, e.p, e.sello, e.ramas]); }
  console.log('   2c. Quitar una línea vuelve a ofrecer ideas');
  await page.click('.mc-cart__it:nth-child(3) .mc-cart__del'); await page.waitForTimeout(2200); e = await estado(page);
  ok(e.n === 2 && e.est === 'falta' && e.ideas.length === 3 && Math.abs(+e.p - 87.71) < 0.02, 'vuelve a faltar $6.020 con 3 ideas', [e.n, e.est, e.ideas.length, e.p]);
  await page.context().close();

  console.log('3. Subir de formato');
  page = await abrir(browser); await page.click('.mc-env__idea[data-i="1"]'); await page.waitForTimeout(450); m = await estado(page);
  ok(m.aviso.join() === 'Cambio guardado', 'aviso "Cambio guardado" en la línea', m.aviso);
  await page.waitForTimeout(2300); e = await estado(page);
  ok(e.n === 2 && e.total === 56480, '2 unidades, $56.480', [e.n, e.total]);
  ok(/Gaseke A1/.test(e.dom[1]) && /500 g · Grano entero/.test(e.dom[1]) && /Manzanares/.test(e.dom[0]), 'Gaseke sigue en su lugar, ahora 500 g grano entero', e.dom);
  ok(e.est === 'logrado' && /is-sello/.test(e.sello), 'completa el despacho', [e.est, e.sello]);
  ok(e.llamadas.length === 2 && e.llamadas[0][0] === 'add' && e.llamadas[0][1] === 36257316 && e.llamadas[0][3] === '{"1586142":6035932,"1586196":6036217}' && e.llamadas[1][0] === 'upd' && e.llamadas[1][2] === 0, 'agrega 500 g y quita la línea de 250 g', e.llamadas);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('4. Sumar el accesorio');
  page = await abrir(browser); await page.click('.mc-env__idea[data-i="2"]'); await page.waitForTimeout(2700); e = await estado(page);
  ok(e.n === 3 && e.total === 56180, '3 unidades, $56.180', [e.n, e.total]);
  ok(/Filtros de papel V60/.test(e.lineas[2]), 'línea nueva: filtros V60 100 u', e.lineas);
  ok(e.est === 'logrado' && e.msg === 'Despacho gratis con Blue Express', 'completa el despacho', [e.est, e.msg]);
  ok(JSON.stringify(e.llamadas) === JSON.stringify([['add', 1235504884, 1, '{}']]), 'una llamada: agregar el accesorio', e.llamadas);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('5. Carro chico ($14.490): sumar no alcanza y siguen las ideas');
  page = await abrir(browser, { carro: 'uno' }); e = await estado(page);
  ok(e.msg === 'Te faltan $34.510 para el despacho gratis', 'mensaje', e.msg);
  ok(e.ideas.length >= 2, 'ideas', e.ideas); const ideas5 = e.ideas;
  await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(2600); e = await estado(page);
  ok(e.n === 2 && e.est === 'falta' && e.total === 14490 + 17990, 'sumado, aún falta', [e.n, e.est, e.total]);
  ok(e.msg === 'Te faltan $16.520 para el despacho gratis', 'mensaje nuevo', e.msg);
  ok(e.ideas.length >= 2 && !/^Micorriza/.test(e.ideas[0]), 'ideas nuevas, sin repetir el café sumado', e.ideas);
  ok(Math.abs(+e.p - 32480 / 49000 * 100) < 0.02, 'hilo en 66,3 %', e.p);
  console.log('     ideas antes:', JSON.stringify(ideas5)); console.log('     ideas después:', JSON.stringify(e.ideas));
  await page.context().close();

  console.log('6. La tienda rechaza el agregado');
  page = await abrir(browser); await page.evaluate(() => { window.__ARNES_FALLA = '422'; });
  await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(400);
  let f = await page.evaluate(() => { const b = document.querySelector('.mc-env__idea[data-i="0"]'); return { dis: b.disabled, txt: b.querySelector('.mc-env__id').textContent }; }); e = await estado(page);
  ok(!f.dis && f.txt === 'No se pudo sumar', 'botón libre y aviso en la tarjeta', f);
  ok(e.n === 2 && e.total === 42980 && e.est === 'falta', 'el carro no cambió', [e.n, e.total]);
  await page.waitForTimeout(2700); f = await page.evaluate(() => document.querySelector('.mc-env__idea[data-i="0"] .mc-env__id').textContent);
  ok(f === '250 g · Grano entero', 'el texto de la tarjeta vuelve', f);
  await page.evaluate(() => { window.__ARNES_FALLA = null; }); await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(2600); e = await estado(page);
  ok(e.n === 3 && e.est === 'logrado', 'el segundo intento sí agrega', [e.n, e.est]);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('6b. La tienda no responde: a los 12 s se vuelve a leer el carro');
  page = await abrir(browser); await page.evaluate(() => { window.__ARNES_FALLA = 'mudo'; });
  await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(600);
  f = await page.evaluate(() => document.querySelector('.mc-env__idea[data-i="0"]').disabled); ok(f === true, 'mientras espera, la idea queda en pausa', f);
  await page.waitForTimeout(13200); e = await estado(page);
  f = await page.evaluate(() => { const b = document.querySelector('.mc-env__idea[data-i="0"]'); return b ? b.disabled : null; });
  ok(f === false && e.n === 2 && e.total === 42980 && e.ideas.length === 3, 'a los 12 s el carro se vuelve a leer y las ideas quedan libres', [f, e.n, e.total, e.ideas.length]);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas);
  await page.context().close();

  console.log('7. Movimiento reducido');
  page = await abrir(browser, { quieto: true, espera: 700 }); e = await estado(page);
  ok(Math.abs(+e.p - 87.71) < 0.02 && e.ideas.length === 3, 'hilo puesto de una vez y con ideas', [e.p, e.ideas.length]);
  await page.click('.mc-env__idea[data-i="0"]'); await page.waitForTimeout(600); e = await estado(page);
  ok(e.est === 'logrado' && +e.p === 100 && !/is-sello/.test(e.sello) && !/is-red/.test(e.red), 'completa sin animación', [e.est, e.p, e.sello, e.red]);
  const anim = await page.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.mc-env')).length);
  ok(anim === 0, 'ninguna animación corriendo en el módulo', anim);
  await page.context().close();

  console.log('8. Carro vacío y vaciar el carro');
  page = await abrir(browser, { carro: 'vacio' }); e = await estado(page);
  ok(!e.modulo && e.pieHidden, 'vacío: sin módulo', [e.modulo, e.pieHidden]); await page.context().close();
  page = await abrir(browser, { carro: 'uno' }); await page.click('.mc-cart__it .mc-cart__del'); await page.waitForTimeout(900); e = await estado(page);
  ok(!e.modulo && !e.pieOn && e.pieHidden, 'al vaciar se retira el módulo', [e.modulo, e.pieOn, e.pieHidden]);
  ok(!page.quejas.length, 'sin errores de consola', page.quejas); await page.context().close();

  console.log('9. El carrito sigue funcionando: cantidad y "Cambiar"');
  page = await abrir(browser, { carro: 'uno' });
  await page.click('.mc-cart__it [data-q="1"]'); await page.waitForTimeout(1500); e = await estado(page);
  ok(e.n === 2 && e.total === 28980 && e.msg === 'Te faltan $20.020 para el despacho gratis', 'sumar una unidad actualiza el hilo', [e.n, e.total, e.msg]);
  ok(e.ideas.length >= 2 && !e.ideas.some((t) => /Cámbialo/.test(t)), 'con 2 bolsas iguales no se ofrece subir de formato', e.ideas);
  await page.click('.mc-cart__it .mc-cart__cambiar'); await page.waitForTimeout(900);
  const ed = await page.evaluate(() => { const x = document.querySelector('.mc-cart__it .mc-cart__ed'); return x && !x.hidden ? x.innerText.slice(0, 200) : null; });
  ok(!!ed, 'se abre el editor de la línea', ed);
  await page.context().close();

  console.log('10. Tamaños de pantalla');
  for (const t of [[2560, 1279, 0], [1920, 1080, 0], [1440, 900, 0], [1024, 768, 0], [390, 844, 1], [375, 667, 1], [360, 640, 1], [320, 568, 1]]) {
    page = await abrir(browser, { ancho: t[0], alto: t[1], movil: !!t[2], espera: 1700 });
    const g = await page.evaluate(() => { const r = (s) => { const x = document.querySelector(s); if (!x) return null; const b = x.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
      const l = document.querySelector('.mc-cart__lista'); return { panel: r('.mc-cart__p'), pagar: r('.mc-cart__pagar'), seguir: r('.mc-cart__seguir'), mod: r('.mc-env'), lista: r('.mc-cart__lista'), listaAlto: l.clientHeight, listaScroll: l.scrollHeight, vw: innerWidth, vh: innerHeight, desb: document.documentElement.scrollWidth - innerWidth }; });
    const dentro = g.panel[0] >= 0 && g.panel[2] <= g.vw && g.panel[3] <= g.vh && g.seguir[3] <= g.panel[3] + 1 && g.mod[0] >= g.panel[0] && g.mod[2] <= g.panel[2];
    ok(dentro && g.desb <= 0, t[0] + '×' + t[1] + ': panel y botones dentro de la pantalla, sin desborde', g);
    console.log('     lista visible ' + g.listaAlto + ' de ' + g.listaScroll + ' px · panel ' + JSON.stringify(g.panel));
    await page.screenshot({ path: path.join(CAPTURAS, 't-' + t[0] + 'x' + t[1] + '.png') });
    await page.context().close();
  }

  console.log('11. Página /cart (carro centrado)');
  for (const t of [[1440, 900, 0], [390, 844, 1]]) {
    page = await abrir(browser, { ancho: t[0], alto: t[1], movil: !!t[2], cart: true, espera: 2600 }); e = await estado(page);
    const g = await page.evaluate(() => { const r = (s) => { const x = document.querySelector(s); if (!x) return null; const b = x.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; }; return { cp: document.documentElement.className, panel: r('.mc-cart__p'), mod: r('.mc-env'), ideas: r('.mc-env__ideas'), desb: document.documentElement.scrollWidth - innerWidth }; });
    ok(/mc-cpB/.test(g.cp) && e.modulo && e.ideas.length === 3 && g.desb <= 0, '/cart ' + t[0] + ': módulo con 3 ideas, sin desborde', g);
    await page.screenshot({ path: path.join(CAPTURAS, 'cart-' + t[0] + '.png') });
    await page.context().close();
  }

  console.log('12. Teclado');
  page = await abrir(browser);
  const foco = await page.evaluate(() => { const b = document.querySelector('.mc-env__idea[data-i="0"]'); b.focus(); return document.activeElement === b; });
  ok(foco, 'la idea recibe foco'); await page.keyboard.press('Enter'); await page.waitForTimeout(2600); e = await estado(page);
  ok(e.n === 3 && e.est === 'logrado', 'Enter sobre la idea la suma', [e.n, e.est]);
  await page.context().close();

  await browser.close();
  console.log('\n' + (hechas - fallas.length) + ' de ' + hechas + ' comprobaciones pasaron.');
  if (fallas.length) { console.log('FALLAS:\n - ' + fallas.join('\n - ')); process.exit(1); }
})().catch((err) => { console.error('FALLO DEL GUION', err); process.exit(2); });
