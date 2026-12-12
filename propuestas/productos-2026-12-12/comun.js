/* Productos 12 dic 2026 · base común de las 3 propuestas (solo maqueta: en producción esto va en Liquid, con precios y tamaños leídos de Jumpseller). */
window.mcTienda=(function(){
  var feed=document.getElementById('theme-section-product-feed');
  if(!feed||document.querySelector('.mc-tienda'))return null;
  /* Precios por tamaño: lista vigente del proyecto, comparada el 12-dic con las fichas en vivo. */
  var TAM={'/huila-natural':[['250 g',20990],['500 g',36990],['1 kg',59990]],'/manzanares':[['250 g',14490],['500 g',26490],['1 kg',43990]],'/micorriza':[['250 g',17990],['500 g',30990],['1 kg',54990]],'/gaseke-a1':[['250 g',16490],['500 g',29990],['1 kg',51990]],'/la-secreta-decaf':[['250 g',17990],['500 g',30990],['1 kg',54990]],'/geisha-montana-azul':[['200 g',20990],['400 g',38490]]};
  var SABOR={'/huila-natural':'frutal','/manzanares':'dulce','/micorriza':'dulce','/gaseke-a1':'frutal','/la-secreta-decaf':'decaf','/geisha-montana-azul':'floral'};
  function $t(el,s){var x=el.querySelector(s);return x?x.textContent.trim():''}
  var items=[].map.call(feed.querySelectorAll('.product-block'),function(b){
    var a=b.querySelector('.product-block__name'),img=b.querySelector('img.product-block__image');
    var meta=$t(b,'.mc-card-meta'),partes=meta?meta.split(' · '):[];
    var href=a.getAttribute('href');
    return {href:href,nombre:a.textContent.trim(),img:img?{src:img.getAttribute('src'),srcset:img.getAttribute('srcset'),alt:img.getAttribute('alt')||a.textContent.trim()}:null,
      meta:meta,origen:partes[0]||'',proceso:partes.length>2?partes[1]:'',notas:partes.length>1?partes[partes.length-1]:'',
      badge:$t(b,'.mc-badge'),nuevo:!!b.querySelector('.product-block__label--new'),marca:$t(b,'.product-block__brand'),
      precio:$t(b,'.product-block__price:not(.product-block__price--text)'),tam:TAM[href]||null,sabor:SABOR[href]||'',cafe:!!meta};
  });
  function pesos(n){return '$'+n.toLocaleString('es-CL')}
  function img(it,sizes,cls){
    if(!it.img)return '<span class="'+cls+' '+cls+'--vacia" aria-hidden="true">MICELIO</span>';
    return '<img class="'+cls+'" src="'+it.img.src+'" srcset="'+(it.img.srcset||'')+'" sizes="'+sizes+'" alt="'+it.img.alt.replace(/"/g,'&quot;')+'" loading="lazy" decoding="async">';
  }
  function precioCorto(it){return it.tam?'<span class="mc-t-precio"><small>'+it.tam[0][0]+' ·</small> '+pesos(it.tam[0][1])+'</span>':'<span class="mc-t-precio">'+it.precio+'</span>'}
  var red='<svg class="mc-t-red" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-20 520 C 180 470, 300 540, 470 430 S 760 300, 900 350 S 1180 430, 1460 300"/><path d="M470 430 C 450 340, 520 260, 480 160 S 520 40, 600 -20"/><path d="M900 350 C 940 260, 900 180, 980 100 S 1120 20, 1200 -10"/><path d="M300 500 C 250 570, 180 610, 120 660"/><path d="M700 375 C 720 470, 800 550, 860 660"/><path d="M1180 390 C 1240 470, 1330 500, 1460 510"/></svg>';
  var cierre='<section class="mc-t-cierre"><div class="mc-t-eje"><div class="mc-t-cierre__caja"><div class="mc-t-cierre__fila"><div><p class="mc-t-kicker">Para negocios</p><p class="mc-t-cierre__t">¿Tienes una cafetería, restaurante u hotel?</p></div><a class="mc-t-btn mc-t-btn--claro" href="/mayoristas">Cotiza en Mayoristas <span aria-hidden="true">→</span></a></div><ul class="mc-t-confianza"><li>Pago con Webpay</li><li>Envío a todo Chile con Bluexpress</li><li>Retiro en Los Tilos 669, Puerto Varas · lunes a domingo, 08:00 a 21:00</li></ul></div></div></section>';
  /* Rama de cafeto (ilustración del dueño, 12-dic): en la maqueta el SVG se trae del repo y se recolorea; en vivo sería un activo del tema ya coloreado. */
  var BASE=(function(){try{return window.parent.mcBase||''}catch(e){return ''}})(),svgs={};
  function rama(n,color,cls){return '<img class="mc-t-rama '+cls+'" alt="" aria-hidden="true" decoding="async" data-mc-rama="'+n+'" data-mc-color="'+color+'">'}
  function ramas(w){[].forEach.call(w.querySelectorAll('img[data-mc-rama]'),function(im){var n=im.getAttribute('data-mc-rama'),c=im.getAttribute('data-mc-color');
    (svgs[n]=svgs[n]||fetch(BASE+'ilustraciones/mc-rama-cafeto-'+n+'.svg').then(function(r){return r.text()})).then(function(t){im.src=URL.createObjectURL(new Blob([t.replace(/#000/g,c)],{type:'image/svg+xml'}))})})}
  function montar(html,cls){
    var w=document.createElement('div');w.className='mc-tienda '+cls;w.innerHTML=html;
    var ancla=document.getElementById('component-category-heading-1')||feed;
    ancla.parentNode.insertBefore(w,ancla);
    var h=document.querySelector('#theme-section-category-heading-1 h1');
    if(h){var d=document.createElement('div');d.className=h.className;d.textContent=h.textContent;h.replaceWith(d)}
    document.body.classList.add('mc-tienda-on');ramas(w);return w;
  }
  return {items:items,cafes:items.filter(function(i){return i.cafe}),acc:items.filter(function(i){return !i.cafe}),pesos:pesos,img:img,precioCorto:precioCorto,red:red,rama:rama,cierre:cierre,montar:montar};
})();
