/* Rutas de la réplica local: todo lo que pide la página se responde con archivos locales o datos de utilería. */
const fs = require('fs'), path = require('path');
const D = require('./datos.js');
const DIR = __dirname;
const IMG = { 85540324: 'mc-p-manzanares.jpg', 85544162: 'mc-p-gaseke.jpg', 85542654: 'mc-p-huila.jpg', 85545014: 'mc-p-decaf.jpg', 85545724: 'mc-p-geisha.jpg', 85543722: 'real-micorriza.png', 86619232: 'real-v60-100-ancha.png', 85265970: 'real-filtros-aeropress.png', 85266007: 'real-filtros-chemex.png', 85266090: 'real-kit-v60.png', 85265940: 'real-aeropress.png' };
const CARROS = {
  dueno: [{ slug: 'manzanares', vid: 121366566 }, { slug: 'gaseke-a1', vid: 121131303 }],            // $42.980 (carro real del dueño el 23-dic)
  uno: [{ slug: 'manzanares', vid: 121121807 }],                                                      // $14.490
  tres: [{ slug: 'manzanares', vid: 121121804, qty: 3 }],                                              // $43.470
  kilo: [{ slug: 'manzanares', vid: 121366571 }],                                                      // $43.990
  logrado: [{ slug: 'manzanares', vid: 121366566 }, { slug: 'gaseke-a1', vid: 121131303 }, { slug: 'micorriza', vid: 121129533 }], // $60.970
  vacio: [],
  hoy: [{ slug: 'geisha-montana-azul', vid: 124201135 }, { slug: 'micorriza', vid: 121129533 }],   // $38.980 (carro real del dueño el 30-dic)
};
const TIPOS = { '.css': 'text/css', '.js': 'application/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml' };
function datosPagina() {
  const cafes = {}; Object.keys(D.CAFES).forEach((s) => { cafes[s] = { pid: D.CAFES[s].pid, img: D.CAFES[s].img, nombre: D.CAFES[s].nombre, vars: D.variantes(s) }; });
  return { cafes, accs: D.ACCS };
}
function bloqueAcc(a) {
  return `<div class="product-block" data-product-id="${a.pid}"><a class="product-block__anchor" href="/${a.slug}">` +
    (a.img ? `<img class="product-block__image" src="https://cdnx.jumpseller.com/micelio-cafe/image/${a.img}/resize/480/270" alt="">` : '') +
    `</a><a class="product-block__name" href="/${a.slug}">${a.nombre}</a><div class="product-block__price">$${String(a.precio).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}</div>` +
    (a.agotado ? '<span class="product-block__label">Agotado</span>' : '') + '</div>';
}
module.exports = async function rutas(page, A) {
  A = A || {};
  await page.route('**/*', async (route) => {
    const u = new URL(route.request().url());
    const sirve = (f, tipo) => { if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: 'no' }); return route.fulfill({ status: 200, contentType: tipo || TIPOS[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); };
    if (u.hostname === 'www.miceliocafe.cl') {
      const p = u.pathname;
      if (p === '/arnes') {
        let h = fs.readFileSync(path.join(DIR, 'pagina.html'), 'utf8');
        const stub = fs.readFileSync(path.join(DIR, 'stub.js'), 'utf8').replace('__DATOS__', JSON.stringify(datosPagina())).replace('__CARRO__', JSON.stringify(CARROS[A.carro || 'dueno']));
        h = h.replace('/*STUB*/', () => stub);
        if (A.cart === '1') h = h.replace('<div class="arnes-fondo"></div>', '<main class="cart-page"></main>');
        if (!/^(1|2|2[123])$/.test(A.final || '') && A.maqueta !== '0') h = h.replace('<!--CSS_MAQUETA-->', '<link rel="stylesheet" href="/__m/mc-envio.css">').replace('<!--JS_MAQUETA-->', '<script src="/__m/mc-envio.js"></script>');
        return route.fulfill({ status: 200, contentType: TIPOS['.html'], body: h });
      }
      if (A.final === '1' && /^\/__t\/micelio-ux\.(js|css)$/.test(p)) return sirve(path.join(DIR, 'final', p.slice(5)));
      if (A.final === '2' && /^\/__t\/micelio-ux\.(js|css)$/.test(p)) return sirve(path.join(DIR, 'v2', p.slice(5)));
      if (/^2[123]$/.test(A.final || '') && /^\/__t\/micelio-ux\.(js|css)$/.test(p)) return sirve(path.join(DIR, 'vf' + A.final[1], p.slice(5)));   // versión final de cada ejemplo del camión (finales.py)
      if (p.startsWith('/__t/')) return sirve(path.join(DIR, 'tema', p.slice(5)));
      if (p.startsWith('/__f/')) return sirve(path.join(DIR, 'fuentes', p.slice(5)));
      if (p.startsWith('/__m/')) return sirve(path.join(DIR, 'maqueta', p.slice(5)));
      const slug = p.slice(1);
      if (D.CAFES[slug]) return route.fulfill({ status: 200, contentType: TIPOS['.html'], body: '<div id="product-template"><script>var v=' + JSON.stringify(D.variantes(slug)) + ';</script></div>' });
      if (slug === 'accesorios') return route.fulfill({ status: 200, contentType: TIPOS['.html'], body: '<html><body>' + D.ACCS.map(bloqueAcc).join('') + '</body></html>' });
      return route.fulfill({ status: 404, body: 'no' });
    }
    if (u.hostname === 'cdnx.jumpseller.com') {
      const m = u.pathname.match(/\/image\/(\d+)\//); const f = m && IMG[m[1]];
      if (f && fs.existsSync(path.join(DIR, 'img', f))) return sirve(path.join(DIR, 'img', f));
      return route.fulfill({ status: 404, body: 'no' });
    }
    return route.abort();
  });
};
module.exports.CARROS = CARROS;
