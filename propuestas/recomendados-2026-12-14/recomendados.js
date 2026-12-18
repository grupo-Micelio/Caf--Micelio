(function(){
/* "También te puede gustar" en las fichas (propuesta A, 14-dic). Va ANTES de micelio-catalogo-js:
   arma tarjetas .mc-cat con las mismas clases de Productos para que el catálogo les ponga Ficha técnica y Agregar.
   La sección nativa de Jumpseller queda oculta (no se borra). Café nuevo: sumarlo a la lista C. */
var d=document,sec=d.querySelector('[id^="theme-section-recommended-products"]');if(!sec||sec.querySelector('.mc-rec'))return;
var T='https://assets.jumpseller.com/store/micelio-cafe/themes/996583/';
var C=[
 ['geisha-montana-azul','Geisha Montaña Azul','Perú · Cajamarca · Lavado',T+'mc-p-geisha.jpg','Geisha Montaña Azul, bolsa Micelio Coffee Roaster Co. Edición Reserva',1],
 ['manzanares','Manzanares','Colombia · Caldas · Lavado',T+'mc-p-manzanares.jpg','Manzanares, bolsa Micelio Coffee Roaster Co.'],
 ['huila-natural','Huila Natural','Colombia · Huila · Natural',T+'mc-p-huila.jpg','Huila Natural, bolsa Micelio Coffee Roaster Co.'],
 ['micorriza','Micorriza','Blend de la casa · Blend espresso','https://cdnx.jumpseller.com/micelio-cafe/image/85543722/resize/900/1200','Micorriza, bolsa Micelio Coffee Roaster Co.'],
 ['gaseke-a1','Gaseke A1','Ruanda · Nyakabuye · Lavado',T+'mc-p-gaseke.jpg','Gaseke A1, bolsa Micelio Coffee Roaster Co.'],
 ['la-secreta-decaf','La Secreta Decaf','Colombia · Antioquia · Descafeinado',T+'mc-p-decaf.jpg','La Secreta Decaf, bolsa Micelio Coffee Roaster Co.']
];
function slugDe(h){return (h||'').replace(/^https?:\/\/[^/]+/,'').replace(/^\//,'').split(/[?#]/)[0]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var orden=C.map(function(x){return x[0]}),actual=slugDe(location.pathname);
var bloques=[].slice.call(sec.querySelectorAll('.product-block'));
var recs=bloques.map(function(b){var a=b.querySelector('a.product-block__anchor,a.product-block__name');return slugDe(a&&a.getAttribute('href'))});
var cafes=recs.filter(function(s){return orden.indexOf(s)>=0&&s!==actual});
orden.forEach(function(s){if(cafes.indexOf(s)<0&&s!==actual)cafes.push(s)});cafes=cafes.slice(0,4);
var h='<section class="mc-cat mc-rec-cat"><div class="mc-cat__wrap"><div class="mc-cat__head mc-cat__head--fila mc-rec__head"><div><p class="mc-eyebrow">Sigue explorando</p><h2 class="mc-rec__t">También te puede gustar</h2></div><a class="mc-rec__todo" href="/all">Ver todo el catálogo <i class="ph ph-arrow-right" aria-hidden="true"></i></a></div><div class="mc-cat__grid mc-rec__grid">';
cafes.forEach(function(s){var c=C[orden.indexOf(s)];h+='<article class="mc-card'+(c[5]?' mc-card--reserva':'')+'" data-slug="'+c[0]+'"><a class="mc-card__img" href="/'+c[0]+'" tabindex="-1" aria-hidden="true"><img src="'+c[3]+'" alt="'+esc(c[4])+'" loading="lazy"></a><div class="mc-card__body">'+(c[5]?'<p class="mc-card__tag"><span class="mc-sello-mini">89<small>SCA</small></span> Edición Reserva</p>':'')+'<p class="mc-card__o">'+esc(c[2])+'</p><h3 class="mc-card__n"><a href="/'+c[0]+'">'+esc(c[1])+'</a></h3></div></article>'});
h+='</div></div></section>';
var accs=[];bloques.forEach(function(b,i){var s=recs[i];if(!s||orden.indexOf(s)>=0||s===actual)return;var n=b.querySelector('.product-block__name'),im=b.querySelector('img.product-block__image'),src=im&&(im.getAttribute('src')||im.getAttribute('data-src'));if(!src)return;var ps=[].filter.call(b.querySelectorAll('.product-block__price'),function(p){return /\$/.test(p.textContent)});
 accs.push('<a class="mc-acc" href="/'+s+'" data-slug="'+s+'"><span class="mc-acc__img"><img src="'+esc(src)+'" alt="'+esc(n?n.textContent.trim():'')+'" loading="lazy"></span><span class="mc-acc__n">'+esc(n?n.textContent.trim():s)+'</span><span class="mc-acc__p">'+esc(ps.length?ps[ps.length-1].textContent.trim():'')+'</span></a>')});
h+='<section class="mc-accs mc-rec-accs"'+(accs.length?'':' hidden')+'><div class="mc-cat__wrap"><div class="mc-cat__head mc-cat__head--fila"><div><p class="mc-eyebrow">Para prepararlo</p><h2>Accesorios</h2></div></div><div class="mc-accs__grid">'+accs.slice(0,3).join('')+'</div></div></section>';
var w=d.createElement('div');w.className='mc-rec mc-rec--A';w.innerHTML=h;
var cont=sec.querySelector('.theme-section__container')||sec;
[].forEach.call(cont.children,function(x){x.hidden=true});cont.appendChild(w);sec.classList.add('mc-rec-sec');
/* si Jumpseller recomienda menos de 3 accesorios, se completan con los de Productos al acercarse a la sección */
if(accs.length<3&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;io.disconnect();
 fetch('/all').then(function(r){return r.text()}).then(function(t){var doc=new DOMParser().parseFromString(t,'text/html'),g=w.querySelector('.mc-rec-accs .mc-accs__grid'),ya=[].map.call(g.children,function(a){return a.getAttribute('data-slug')});
  [].forEach.call(doc.querySelectorAll('.mc-accs .mc-acc[data-slug]'),function(a){var s=a.getAttribute('data-slug');var im=a.querySelector('img');if(g.children.length<3&&ya.indexOf(s)<0&&s!==actual&&im&&im.getAttribute('src')){if(im)im.setAttribute('loading','lazy');g.appendChild(d.importNode(a,true))}});
  if(g.children.length)w.querySelector('.mc-rec-accs').hidden=false}).catch(function(){})},{rootMargin:'600px 0px'});io.observe(w)}
})();
