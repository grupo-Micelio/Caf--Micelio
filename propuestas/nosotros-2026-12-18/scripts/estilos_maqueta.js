// Saca los estilos calculados de la maqueta A (build/a.html#captura) para compararlos con la página real.
// Uso: node estilos_maqueta.js <anchoClient> <salida.json>
const { chromium } = require('playwright');
const ancho = parseInt(process.argv[2], 10), salida = process.argv[3];
(async () => {
  const b = await chromium.launch();
  let vw = ancho + 15;
  const ctx = await b.newContext({ viewport: { width: vw, height: 1200 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto('file:///home/user/work/build/a.html#captura');
  await p.evaluate(() => document.fonts.ready);
  let cw = await p.evaluate(() => document.documentElement.clientWidth);
  if (cw !== ancho) { await p.setViewportSize({ width: vw + (ancho - cw), height: 1200 }); cw = await p.evaluate(() => document.documentElement.clientWidth); }
  await p.waitForTimeout(800);
  const datos = await p.evaluate(() => {
    const PROPS = ['color','background-color','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-transform','text-decoration-line','text-align','white-space','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-top-style','border-top-color','border-bottom-width','border-top-left-radius','display','position','list-style-type','box-shadow','object-fit','vertical-align','z-index','row-gap','column-gap','max-width','min-height','overflow-x','visibility','flex-direction','grid-template-columns','text-underline-offset','cursor'];
    const raiz = document.getElementById('mc-nosotros');
    const ruta = el => { const r = []; while (el && el !== raiz) { r.unshift(Array.prototype.indexOf.call(el.parentNode.children, el)); el = el.parentNode; } return r.join('.'); };
    const out = {};
    for (const el of [raiz, ...raiz.querySelectorAll('*')]) {
      const cs = getComputedStyle(el), o = {};
      for (const k of PROPS) o[k] = cs.getPropertyValue(k);
      const bb = el.getBoundingClientRect();
      o['_w'] = Math.round(bb.width); o['_h'] = Math.round(bb.height);
      o['_tag'] = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '');
      out[ruta(el) || 'raiz'] = o;
    }
    return out;
  });
  require('fs').writeFileSync(salida, JSON.stringify({ ancho: cw, n: Object.keys(datos).length, datos }));
  console.log('clientWidth', cw, 'elementos', Object.keys(datos).length, 'bytes', JSON.stringify(datos).length);
  await b.close();
})();
