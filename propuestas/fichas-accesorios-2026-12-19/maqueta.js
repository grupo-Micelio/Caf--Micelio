/* MAQUETA (sin publicar) · fichas de equipos y filtros · 19-dic-2026
   Uso en la consola de la página real: window.mxFicha('A' | 'B' | 'C')
   Funciona en /accesorios (tarjetas) y en la página de cada accesorio.
   Todos los datos salen de la descripción que ya tiene cada producto. */
window.mxFicha = function (V) {
  var d = document, H = d.documentElement, slug = location.pathname.replace(/^\/|\/$/g, '');
  var D = {
    'aeropress-clear': { marca: 'AeroPress', nombre: 'AeroPress Clear', meta: 'Inmersión y presión',
      datos: [['ph-drop-half', 'Método', 'Inmersión y presión'], ['ph-cube', 'Material', 'Tritan transparente'], ['ph-timer', 'Tiempo', 'Un par de minutos'], ['ph-package', 'Incluye', 'Filtros de papel']],
      par: [['gaseke-a1', 'Gaseke A1'], ['manzanares', 'Manzanares']] },
    'kit-v60-hario': { marca: 'Hario', nombre: 'Kit V60 Hario', meta: 'Dripper y server de vidrio',
      datos: [['ph-funnel', 'Método', 'Café filtrado'], ['ph-package', 'Incluye', 'Dripper y server de vidrio'], ['ph-coffee', 'Rinde', '1 a 4 tazas'], ['ph-ruler', 'Tamaño', 'V60 02']],
      par: [['huila-natural', 'Huila Natural'], ['gaseke-a1', 'Gaseke A1']] },
    'filtros-de-papel-aeropress': { marca: 'AeroPress', nombre: 'Filtros AeroPress', meta: 'Original, Clear y Go',
      datos: [['ph-check-circle', 'Para', 'AeroPress Original, Clear y Go'], ['ph-file', 'Tipo', 'Micro filtros de papel'], ['ph-coffee', 'Taza', 'Limpia y brillante']], par: [] },
    'filtros-de-papel-chemex': { marca: 'Chemex', nombre: 'Filtros Chemex', meta: 'Chemex de 6 a 10 tazas',
      datos: [['ph-check-circle', 'Para', 'Chemex de 6 a 10 tazas'], ['ph-file', 'Papel', 'Más grueso que el común'], ['ph-coffee', 'Taza', 'Limpia, dulce y clara']],
      par: [['geisha-montana-azul', 'Geisha Montaña Azul'], ['huila-natural', 'Huila Natural']] },
    'filtros-de-papel-v60-100-unidades': { marca: 'Hario', nombre: 'Filtros V60', meta: 'V60 02 · 100 unidades',
      datos: [['ph-check-circle', 'Para', 'Hario V60 02'], ['ph-stack', 'Cantidad', '100 unidades'], ['ph-file', 'Papel', 'Blanco, no aporta sabor']], par: [] },
    'filtros-de-papel-v60-50-unidades': { marca: 'Hario', nombre: 'Filtros V60', meta: 'V60 02 · 50 unidades',
      datos: [['ph-check-circle', 'Para', 'Hario V60 02'], ['ph-stack', 'Cantidad', '50 unidades'], ['ph-file', 'Papel', 'Blanco, no aporta sabor']], par: [] }
  };
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var css = d.getElementById('mx-ficha-css'); if (css) css.remove();
  css = el('style'); css.id = 'mx-ficha-css'; css.textContent = window.mxFichaCSS; d.head.appendChild(css);
  H.classList.add('mx-on', 'mx-' + V);

  /* ---------- TARJETAS en /accesorios ---------- */
  d.querySelectorAll('.mc-ac__grid .product-block').forEach(function (b) {
    var a = b.querySelector('a.product-block__name'); if (!a) return;
    var s = a.getAttribute('href').replace(/^\//, ''), x = D[s]; if (!x) return;
    var c = b.querySelector('.product-block__content'), pr = b.querySelector('.product-block__pricing');
    var agot = /agotado/i.test(b.textContent);
    b.classList.add('mx-card'); if (agot) b.classList.add('mx-agot');
    a.textContent = x.nombre;
    c.insertBefore(el('div', 'mx-card__marca', x.marca), c.firstChild);
    var m = el('div', 'mx-card__meta', x.meta); c.insertBefore(m, pr);
    if (V === 'C' && b.closest('#equipos')) {
      var ul = el('ul', 'mx-card__lista', x.datos.slice(0, 3).map(function (q) { return '<li><i class="ph ' + q[0] + '"></i>' + q[2] + '</li>'; }).join(''));
      c.insertBefore(ul, pr);
    }
    var pie = el('div', 'mx-card__pie'); c.appendChild(pie); pie.appendChild(pr);
    var txt = agot ? 'Agotado' : (V === 'B' ? 'Agregar al carro' : 'Agregar');
    var bt = el('button', 'mx-card__btn', '<i class="ph ph-shopping-cart-simple"></i><span>' + txt + '</span>'); bt.type = 'button'; if (agot) bt.disabled = true;
    pie.appendChild(bt);
  });

  /* ---------- PÁGINA de producto ---------- */
  var info = d.querySelector('.product-page__info'), x = D[slug];
  if (info && x) {
    H.classList.add('mx-p');
    var wrap = d.querySelector('.product-page__wrapper'), tit = d.querySelector('.product-page__title').parentNode;
    var precio = info.querySelector('product-price'), form = info.querySelector('product-form'), desc = info.querySelector('.product-page__description');
    var share = info.querySelector('share-component');
    tit.insertBefore(el('div', 'mx-marca', x.marca), tit.firstChild);
    var datos = el('div', 'mx-datos mx-n' + x.datos.length, x.datos.map(function (q) {
      return '<div class="mx-dato"><i class="ph ' + q[0] + '"></i><span>' + q[1] + '</span><b>' + q[2] + '</b></div>'; }).join(''));
    var envio = el('div', 'mx-envio', '<div><i class="ph ph-storefront"></i><span><b>Retiro en tienda</b>Los Tilos 669, Puerto Varas</span></div><div><i class="ph ph-truck"></i><span><b>Envíos a todo Chile</b>Despacho por Bluexpress</span></div>');
    var par = el('div', 'mx-par', x.par.length ? '<h2 class="mx-par__t">Va bien con</h2><div class="mx-par__g"></div>' : '');
    /* el párrafo "Combínala con…" pasa a ser las tarjetas de café */
    var ps = desc.querySelectorAll('.product-page__body p'); if (x.par.length && ps.length > 1) ps[ps.length - 1].classList.add('mx-oculto');
    var caja = el('div', 'mx-compra'); info.insertBefore(caja, precio); caja.appendChild(precio); caja.appendChild(form);
    if (V === 'A') { info.insertBefore(datos, desc); info.insertBefore(par, share); info.insertBefore(envio, share); }
    if (V === 'B') { info.insertBefore(datos, desc); info.insertBefore(envio, share); var bajo = el('div', 'mx-bajo'); bajo.appendChild(par); wrap.parentNode.appendChild(bajo); }
    if (V === 'C') {
      if (info.contains(tit)) caja.insertBefore(tit, caja.firstChild); caja.appendChild(envio);
      var fr = el('div', 'mx-franja'), c1 = el('div', 'mx-col'), c2 = el('div', 'mx-col'), c3 = el('div', 'mx-col');
      c1.appendChild(el('h2', 'mx-par__t', 'Qué es')); c1.appendChild(desc);
      c2.appendChild(el('h2', 'mx-par__t', 'En breve')); c2.appendChild(datos);
      c3.appendChild(par); fr.appendChild(c1); fr.appendChild(c2); if (x.par.length) fr.appendChild(c3);
      wrap.parentNode.appendChild(fr);
    }
    x.par.forEach(function (p) {
      var a = el('a', 'mx-cafe', '<span class="mx-cafe__f"></span><span class="mx-cafe__n"><b>' + p[1] + '</b><em></em></span><i class="ph ph-arrow-right"></i>'); a.href = '/' + p[0];
      par.querySelector('.mx-par__g').appendChild(a);
      fetch('/' + p[0]).then(function (r) { return r.text(); }).then(function (t) {
        var o = new DOMParser().parseFromString(t, 'text/html'), im = o.querySelector('meta[property="og:image"]');
        if (im) a.querySelector('.mx-cafe__f').style.backgroundImage = 'url(' + im.content + ')';
        var pm = o.querySelector('meta[property="product:price:amount"]') || o.querySelector('meta[itemprop="price"]');
        var n = pm && parseInt(pm.content, 10);
        if (!n) { var mm = t.match(/"(?:lowPrice|price)"\s*:\s*"?(\d{4,6})/); n = mm && parseInt(mm[1], 10); }
        if (n) a.querySelector('em').textContent = 'Desde $' + n.toLocaleString('es-CL');
      });
    });
    window.dispatchEvent(new Event('resize'));
  }
};
