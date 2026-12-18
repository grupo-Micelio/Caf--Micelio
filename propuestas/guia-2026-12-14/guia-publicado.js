(function(){
function orig(){return document.querySelectorAll('.mc-cat--home:not(.mc-g2-cat) .mc-card[data-slug]')}
function conPrecio(){return [].every.call(orig(),function(c){var b=c.querySelector('.mc-e-precio');return b&&/\$/.test(b.textContent)})}
function listo(){return orig().length>=6&&conPrecio()}
function precios(){[].forEach.call(document.querySelectorAll('.mc-g2-cat .mc-card[data-slug]'),function(k){var o=document.querySelector('.mc-cat--home:not(.mc-g2-cat) .mc-card[data-slug="'+k.getAttribute('data-slug')+'"]');var a=o&&o.querySelector('.mc-e-precio'),b=k.querySelector('.mc-e-precio');if(a&&b&&a.innerHTML!==b.innerHTML)b.innerHTML=a.innerHTML})}
function init(){

var P='B',d=document,g=d.querySelector('.mc-guia');if(!g||g.classList.contains('mc-g2'))return;
var U='https://assets.jumpseller.com/store/micelio-cafe/themes/996583/mc-sabor-';
['micorriza','manzanares','gaseke-a1','huila-natural','geisha-montana-azul','la-secreta-decaf'].forEach(function(s){var i=new Image();i.decoding='async';i.src=U+s+'.webp'});
g.classList.add('mc-g2','mc-g2--'+P);
var tabs=g.querySelector('.mc-guia__tabs');
if(tabs&&!tabs.querySelector('.mc-g2-ind')){var ind=d.createElement('span');ind.className='mc-g2-ind';ind.setAttribute('aria-hidden','true');tabs.appendChild(ind);}
function mover(){var t=tabs&&tabs.querySelector('[aria-selected="true"]'),i=tabs&&tabs.querySelector('.mc-g2-ind');if(!t||!i)return;i.style.width=t.offsetWidth+'px';i.style.height=t.offsetHeight+'px';i.style.transform='translate('+t.offsetLeft+'px,'+t.offsetTop+'px)';}
[].forEach.call(g.querySelectorAll('[role=tabpanel]'),function(p){
 var box=p.querySelector('.mc-guia__cafes');if(!box||box.querySelector('.mc-g2-cat'))return;
 var slugs=[].map.call(box.querySelectorAll('a.mc-guia__cafe[href]'),function(a){return a.getAttribute('href').replace(/^\//,'').split(/[?#]/)[0]}).filter(function(s){return s&&s!=='contact'});
 var cat=d.createElement('div');cat.className='mc-cat mc-cat--home mc-g2-cat';
 slugs.forEach(function(s){var o=d.querySelector('.mc-cat--home:not(.mc-g2-cat) .mc-card[data-slug="'+s+'"]');if(!o)return;var c=o.cloneNode(true);
  [].forEach.call(c.querySelectorAll('.mc-e-q,[id]'),function(x){if(x.classList.contains('mc-e-q'))x.remove();else x.removeAttribute('id')});
  var tg=c.querySelector('.mc-card__tag');if(tg)[].slice.call(tg.childNodes).forEach(function(n){if(n.nodeType===3)n.remove()});
  var ag=c.querySelector('.mc-e-agregar');if(ag){ag.removeAttribute('aria-controls');ag.removeAttribute('aria-expanded')}
  var im=c.querySelector('.mc-card__img');if(im&&P==='B'){im.insertAdjacentHTML('beforeend','<span class="mc-g2-rueda" aria-hidden="true" style="background-image:url('+U+s+'.webp)"></span>')}
  cat.appendChild(c)});
 [].forEach.call(box.children,function(ch){ch.hidden=true});
 var tb=g.querySelector('[aria-controls="'+p.id+'"]'),n=cat.children.length;if(tb&&!tb.querySelector('.mc-g2-n'))tb.insertAdjacentHTML('beforeend','<span class="mc-g2-n" aria-hidden="true">'+n+(n===1?' café':' cafés')+'</span>');
 box.appendChild(cat);
 if(P==='C'&&slugs.length>1){var dots='<div class="mc-g2-dots" role="group" aria-label="Cafés recomendados">';slugs.forEach(function(s,i){dots+='<button type="button" aria-label="Ver café '+(i+1)+'"'+(i?'':' aria-current="true"')+'></button>'});box.insertAdjacentHTML('beforeend',dots+'</div>');
  var dd=box.querySelector('.mc-g2-dots');dd.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=[].indexOf.call(dd.children,b);var c=cat.children[i];cat.scrollTo({left:c.offsetLeft-cat.offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
  cat.addEventListener('scroll',function(){var i=Math.round(cat.scrollLeft/cat.clientWidth);[].forEach.call(dd.children,function(b,k){b.toggleAttribute('aria-current',k===i)})},{passive:true});}
});
if(tabs){tabs.addEventListener('click',function(){setTimeout(mover,0)});tabs.addEventListener('keydown',function(){setTimeout(mover,0)});addEventListener('resize',mover);setTimeout(mover,50);}
}
var n=0;(function esperar(){if(listo()){init();precios()}else if(n++<60)setTimeout(esperar,150);else if(orig().length>=6){init();var k=0,t=setInterval(function(){precios();if(conPrecio()||++k>40)clearInterval(t)},250)}})();
})();
