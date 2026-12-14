/* Maqueta "También te puede gustar" (fichas de producto), 14-dic. window.MC_REC('A'|'B'|'C')
   Usa las tarjetas del catálogo de /all (mismas clases .mc-cat / .mc-accs) y luego activa los scripts del catálogo
   (Ficha técnica + Agregar con ficha rápida). La sección nativa queda oculta, no borrada. */
(function(){
var A=['geisha-montana-azul','manzanares','huila-natural','micorriza','gaseke-a1','la-secreta-decaf'];
function slugDe(h){return (h||'').replace(/^https?:\/\/[^/]+/,'').replace(/^\//,'').split(/[?#]/)[0]}
async function datos(){
 if(window._mcRecDoc)return window._mcRecDoc;
 var h=await fetch('/all').then(function(r){return r.text()});window._mcRecDoc=new DOMParser().parseFromString(h,'text/html');return window._mcRecDoc}
window.MC_REC=async function(P){
 var d=document,sec=d.querySelector('[id^="theme-section-recommended-products"]');if(!sec)return 'sin seccion';
 var actual=slugDe(location.pathname);
 var nat=sec.querySelector('.theme-section__content'),cab=sec.querySelector('.theme-section__container>.row');
 var recs=[].map.call(sec.querySelectorAll('.product-block a.product-block__anchor'),function(a){return slugDe(a.getAttribute('href'))});
 var doc=await datos();
 var cafes=recs.filter(function(s){return A.indexOf(s)>=0&&s!==actual});
 A.forEach(function(s){if(cafes.indexOf(s)<0&&s!==actual)cafes.push(s)});
 var accs=recs.filter(function(s){return A.indexOf(s)<0});
 var old=d.querySelector('.mc-rec');if(old)old.remove();
 var n=P==='B'?cafes.length:3;cafes=cafes.slice(0,n);
 var w=d.createElement('div');w.className='mc-rec mc-rec--'+P;
 var html='<section class="mc-cat mc-rec-cat"><div class="mc-cat__wrap"><div class="mc-cat__head mc-cat__head--fila mc-rec__head"><div><p class="mc-eyebrow">Sigue explorando</p><h2 class="mc-rec__t">También te puede gustar</h2></div>'+(P==='B'?'<div class="mc-rec__nav"><button type="button" class="mc-rec__btn" data-dir="-1" aria-label="Anterior"><i class="ph ph-arrow-left"></i></button><button type="button" class="mc-rec__btn" data-dir="1" aria-label="Siguiente"><i class="ph ph-arrow-right"></i></button></div>':'<a class="mc-rec__todo" href="/all">Ver todo el catálogo <i class="ph ph-arrow-right"></i></a>')+'</div><div class="mc-cat__grid mc-rec__grid">';
 cafes.forEach(function(s){var c=doc.querySelector('.mc-cat .mc-card[data-slug="'+s+'"]');if(c)html+=c.outerHTML});
 html+='</div>'+(P==='B'?'<div class="mc-rec__dots" aria-hidden="true">'+cafes.map(function(x,i){return '<span'+(i?'':' class="is-on"')+'></span>'}).join('')+'</div>':'')+'</div></section>';
 if(P!=='B'){
  var lista=accs.slice();if(lista.length<3)[].forEach.call(doc.querySelectorAll('.mc-accs .mc-acc[data-slug]'),function(a){var s=a.getAttribute('data-slug');if(lista.length<3&&lista.indexOf(s)<0&&s!==actual)lista.push(s)});
  html+='<section class="mc-accs mc-rec-accs"><div class="mc-cat__wrap"><div class="mc-cat__head mc-cat__head--fila"><div><p class="mc-eyebrow">Para prepararlo</p><h2>Accesorios</h2></div></div><div class="mc-accs__grid">';
  lista.forEach(function(s){var a=doc.querySelector('.mc-accs .mc-acc[data-slug="'+s+'"]');if(a)html+=a.outerHTML});
  html+='</div></div></section>';
 }
 w.innerHTML=html;
 if(P==='C'){[].forEach.call(w.querySelectorAll('.mc-card[data-slug]'),function(c){var s=c.getAttribute('data-slug'),im=c.querySelector('.mc-card__img');if(im)im.insertAdjacentHTML('beforeend','<span class="mc-rec-rueda" aria-hidden="true" style="background-image:url(https://assets.jumpseller.com/store/micelio-cafe/themes/996583/mc-sabor-'+s+'.webp)"></span>')})}
 if(nat)nat.hidden=true;if(cab)cab.hidden=true;
 sec.querySelector('.theme-section__container').appendChild(w);sec.classList.add('mc-rec-sec');
 /* activar scripts del catálogo (en producción: este bloque va antes de micelio-catalogo-js) */
 window.mcCatalogoListo=false;window.mcFichaRapida=false;
 ['micelio-catalogo-js','micelio-ficha-rapida-js'].forEach(function(id){var s=d.getElementById(id);if(s&&!w._act){try{(0,eval)(s.textContent)}catch(e){console.log(e)}}});w._act=1;
 if(P==='B'){var g=w.querySelector('.mc-rec__grid'),dots=w.querySelectorAll('.mc-rec__dots span');
  w.querySelector('.mc-rec__nav').addEventListener('click',function(e){var b=e.target.closest('[data-dir]');if(!b)return;var c=g.querySelector('.mc-card');g.scrollBy({left:(+b.getAttribute('data-dir'))*(c.offsetWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
  g.addEventListener('scroll',function(){var c=g.querySelector('.mc-card'),i=Math.round(g.scrollLeft/(c.offsetWidth+16));[].forEach.call(dots,function(x,k){x.classList.toggle('is-on',k===i)})},{passive:true})}
 return {cafes:cafes,accs:accs,P:P};
};
})();
