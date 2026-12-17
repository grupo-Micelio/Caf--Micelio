function (html) {
  const log = [];
  function uno(text, re, after, label) { const m = text.match(new RegExp(re.source, re.flags.replace('g', '') + 'g')) || []; if (m.length !== 1) throw new Error(label + ': ' + m.length + ' coincidencias'); log.push(label + ' ok (' + m[0].length + ' car.)'); return text.replace(re, typeof after === 'function' ? after : function () { return after; }); }
  function lit(text, before, after, label) { const n = text.split(before).length - 1; if (n !== 1) throw new Error(label + ': ' + n + ' coincidencias'); log.push(label + ' ok'); return text.replace(before, function () { return after; }); }
  function bloque(id, fn) { const tag = '<script id="' + id + '">'; const a = html.indexOf(tag); if (a < 0 || html.indexOf(tag, a + 1) >= 0) throw new Error('script ' + id + ' no único'); const b = html.indexOf('</' + 'script>', a); const antes = html.slice(a + tag.length, b); const despues = fn(antes); html = html.slice(0, a + tag.length) + despues + html.slice(b); log.push(id + ': ' + antes.length + ' -> ' + despues.length); }
  bloque('micelio-catalogo-js', function (t) {
    t = uno(t, /var pags=\{\};\s*function pagina\(slug\)\{\s*if\(!pags\[slug\]\)pags\[slug\]=fetch\('\/'\+slug[\s\S]*?return pags\[slug\];\s*\}/, "/* 17 dic: las fichas se leen una sola vez, con micelio-fichas-js (compartido con la ficha rápida y el carrito) */\n  function pagina(slug){return window.mcFicha(slug)}\n  /* 17 dic: el precio \"desde\" ya viene en la página (grilla nativa oculta o la propia tarjeta), así no espera ninguna descarga */\n  function precioYa(slug,card){var a=document.querySelector('.product-block a[href=\"/'+slug+'\"]'),b=a&&a.closest('.product-block'),p=(b&&b.querySelector('.product-block__price-wrapper'))||card.querySelector('[data-mc-precio]'),m=p&&p.textContent.match(/\\$\\s?\\d[\\d.]*/);return m?m[0].replace(/\\s/g,''):''}", 'C1 pagina catálogo');
    t = lit(t, '<span class="mc-e-precio"><b>…</b><small>CLP</small></span>', '<span class="mc-e-precio"><b>\'+(precioYa(slug,card)||\'…\')+\'</b><small>CLP</small></span>', 'C2 precio al instante');
    t = lit(t, "card.querySelector('.mc-e-precio').innerHTML='<b>'+pesos(f.p)+'</b><small>CLP · '+esc(corto(f.n))+'</small>'}", "var pr='<b>'+pesos(f.p)+'</b><small>CLP · '+esc(corto(f.n))+'</small>';[].forEach.call(document.querySelectorAll('.mc-card[data-slug=\"'+slug+'\"] .mc-e-precio'),function(x){x.innerHTML=pr})}", 'C4 precio completo también en las tarjetas de la guía');
    t = uno(t, /pagina\(slug\)\.then\(function\(d\)\{(\s*var op=opciones\(d\.v\),q=card\.querySelector\('\.mc-e-q__in'\);)/, function (m0, g1) { return 'window.mcFicha.cuando(slug,function(d){' + g1; }, 'C3 tarjeta sin descarga al iniciar');
    return t;
  });
  bloque('micelio-ficha-rapida-js', function (t) {
    t = uno(t, /var pags=\{\},listos=\{\};\s*function pagina\(slug\)\{if\(!pags\[slug\]\)pags\[slug\]=fetch\('\/'\+slug[\s\S]*?return pags\[slug\]\}/, "/* 17 dic: una sola descarga por café, compartida con el catálogo y el carrito (micelio-fichas-js) */\nfunction pagina(slug,baja){return window.mcFicha(slug,baja)}", 'F1 pagina ficha rápida');
    t = lit(t, 'if(listos[slug])pintar(listos[slug]);else pagina(slug).then(pintar,', 'var ya=window.mcFicha.lista(slug);if(ya)pintar(ya);else pagina(slug).then(pintar,', 'F2 pinta si ya está');
    t = lit(t, '/* precarga: los datos de cada café se leen al cargar la página, para que la ficha abra al instante */', '/* precarga (17 dic): con la página ya cargada se piden de a dos y con prioridad baja (solo la sección del producto, unos 7 KB por café).\n   Con ahorro de datos o conexión 2G no se precarga: cada ficha se pide al tocar su tarjeta. */', 'F3 comentario precarga');
    t = lit(t, 'function sig(){if(i>=sl.length)return;var x=sl[i++];pagina(x).then(sig,sig)}', 'function sig(){if(i>=sl.length)return;var x=sl[i++];pagina(x,true).then(sig,sig)}', 'F4 prioridad baja');
    t = lit(t, 'function go(){sig();sig()}', "function go(){var c=navigator.connection||{};if(c.saveData||/2g/.test(c.effectiveType||''))return;sig();sig()}", 'F5 sin precarga con ahorro de datos');
    return t;
  });
  bloque('micelio-carrito-js', function (t) {
    t = uno(t, /function pagina\(slug\)\{\s*if\(!pags\[slug\]\)pags\[slug\]=fetch\('\/'\+slug,\{credentials:'same-origin'\}\)\.then\(function\(r\)\{if\(!r\.ok\)throw r\.status;return r\.text\(\)\}\)\.then\(function\(html\)\{\s*var i=html\.indexOf\('\[\{"variant":'\),v=\[\];if\(i>=0\)\{[^\n]*?catch\(e\)\{\}\}/, "function pagina(slug,baja){\n  /* 17 dic: las variantes llegan por micelio-fichas-js (una sola descarga por café, compartida) */\n  if(!pags[slug])pags[slug]=window.mcFicha(slug,baja).then(function(r){\n   var v=r.v;", 'K1 pagina carrito');
    t = lit(t, "ps.forEach(function(p){if((p.options||[]).length)pagina(p.url).catch(function(){})});", "(function sig(l){var p=l.shift();if(p)pagina(p.url,true).then(function(){sig(l)},function(){sig(l)})})(ps.filter(function(p){return (p.options||[]).length}));", 'K2 opciones de a una');
    return t;
  });
  const tag = '<script id="micelio-catalogo-js">';
  html = lit(html, tag, '<!-- FICHAS COMPARTIDAS 17 dic -->\n<script id="micelio-fichas-js">\n' + window.__mcLoader + '\n</' + 'script>\n<!-- FIN FICHAS COMPARTIDAS 17 dic -->\n' + tag, 'L0 cargador');
  return {html, log};
}
