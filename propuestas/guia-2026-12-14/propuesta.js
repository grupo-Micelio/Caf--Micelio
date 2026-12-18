/* Guía "¿Qué café va contigo?": maqueta A/B/C (14-dic). window.MC_GUIA='A'|'B'|'C' */
(function(){
var P=(window.MC_GUIA||'A').toUpperCase(),d=document,g=d.querySelector('.mc-guia');if(!g)return;
var U='https://assets.jumpseller.com/store/micelio-cafe/themes/996583/mc-sabor-';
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
var G='#39433A',T='#A84A35',C='#EEF0EC';
var css=
'.mc-g2 .mc-guia__tabs{position:relative;isolation:isolate}'+
'.mc-g2 .mc-g2-ind{position:absolute;left:0;top:0;z-index:-1;border-radius:14px;background:'+G+';box-shadow:0 8px 20px rgba(57,67,58,.22);transition:transform .35s cubic-bezier(.2,.7,.2,1),width .35s,height .35s}'+
'.mc-g2 .mc-guia__tab{background:transparent!important;transition:color .25s}'+
'.mc-g2 .mc-guia__tab[aria-selected="true"]{color:#fff!important}'+
'.mc-g2 .mc-guia__tab:not([aria-selected="true"]):hover{background:rgba(57,67,58,.06)!important}'+
'.mc-g2 [role=tabpanel]:not([hidden]) .mc-g2-cat .mc-card{animation:mcG2In .45s cubic-bezier(.2,.7,.2,1) both}'+
'.mc-g2 [role=tabpanel]:not([hidden]) .mc-g2-cat .mc-card:nth-child(2){animation-delay:.07s}.mc-g2 [role=tabpanel]:not([hidden]) .mc-g2-cat .mc-card:nth-child(3){animation-delay:.14s}'+
'@keyframes mcG2In{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'+
'.mc-g2 .mc-g2-cat{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;justify-content:start;margin:0!important;padding:0!important;background:none!important;width:100%}'+
'.mc-g2 .mc-g2-cat .mc-card{margin:0!important;width:auto!important;max-width:290px!important}.mc-g2 .mc-g2-cat .mc-card__img{aspect-ratio:1/1!important;height:auto!important}'+
'.mc-g2 .mc-guia__cafes{display:block!important}'+
'@media (max-width:767.98px){.mc-g2 .mc-g2-cat{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding:2px 2px 8px!important;scrollbar-width:none}.mc-g2 .mc-g2-cat::-webkit-scrollbar{display:none}.mc-g2 .mc-g2-cat .mc-card{flex:0 0 calc(50% - 6px);scroll-snap-align:start}}'+
'.mc-g2 .mc-g2-cat .mc-e-chips{display:none!important}'+'body .mc-g2 .mc-g2-cat .mc-card .mc-e-mini{margin-top:10px!important}body .mc-g2 .mc-g2-cat .mc-card .mc-e-pie{margin-top:auto!important;padding-top:12px!important}'+'.mc-g2 .mc-card__tag{padding:0!important;background:none!important;box-shadow:none!important}.mc-g2 .mc-card__tag .mc-sello-mini{background:rgba(30,38,32,.9)!important;color:#EEF0EC!important}'+'.mc-g2 .mc-guia__tab{position:relative;transition:color .25s,transform .25s,box-shadow .25s!important}'+'.mc-g2 .mc-guia__tab:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(57,67,58,.14)}'+'.mc-g2 .mc-guia__tab[aria-selected="true"]:hover{box-shadow:none}'+'.mc-g2 .mc-guia__ico{transition:transform .35s cubic-bezier(.2,.7,.2,1),background .25s!important}'+'.mc-g2 .mc-guia__tab:hover .mc-guia__ico{transform:scale(1.1) rotate(-8deg)}'+'.mc-g2 .mc-guia__tab[aria-selected="true"] .mc-guia__ico{background:'+T+'!important;color:#fff!important}'+'.mc-g2 .mc-guia__tab[aria-selected="true"] .mc-guia__ico svg{animation:mcG2Ico 2.6s ease-in-out infinite}'+'@keyframes mcG2Ico{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}'+'.mc-g2 .mc-g2-n{margin-left:auto;flex:none;align-self:center;font-size:11px;font-weight:700;letter-spacing:.04em;padding:4px 9px;border-radius:999px;background:rgba(57,67,58,.08);color:#515E52;transition:background .25s,color .25s}'+'.mc-g2 .mc-guia__tab[aria-selected="true"] .mc-g2-n{background:rgba(255,255,255,.16);color:#fff}'+'@media (max-width:767.98px){.mc-g2 .mc-guia__tabs{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;overflow:visible!important;gap:8px!important;margin:0 0 14px!important;padding:0!important;scroll-snap-type:none!important}.mc-g2 .mc-guia__tab{width:100%!important;max-width:none!important;flex:none!important;display:flex!important;align-items:center;gap:12px;text-align:left;padding:12px 14px!important;border-radius:16px!important;border:1px solid rgba(57,67,58,.14)!important;min-height:64px}.mc-g2 .mc-guia__tab small{display:block!important}.mc-g2 .mc-guia__tab:hover{transform:none}.mc-g2 .mc-guia__tab:active{transform:scale(.98)}.mc-g2 .mc-g2-ind{border-radius:16px}.mc-g2 .mc-g2-n{display:inline-block}body .mc-g2 .mc-g2-cat .mc-card .mc-e-pie{margin-top:12px!important}.mc-g2 .mc-g2-cat .mc-e-precio{justify-content:center!important;flex-wrap:wrap;text-align:center;column-gap:6px}.mc-g2 .mc-g2-cat .mc-e-precio small{flex-basis:100%;text-align:center}.mc-g2 .mc-guia__tab::after{content:"";flex:none;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:0 4px 4px 2px;opacity:.5;transition:transform .3s}.mc-g2 .mc-guia__tab[aria-selected="true"]::after{transform:rotate(-135deg);margin-bottom:-4px;opacity:.9}}'+'@media (prefers-reduced-motion:reduce){.mc-g2 *{animation:none!important;transition:none!important}.mc-g2 .mc-guia__tab:hover{transform:none}}';
var v={
A:'',
B:
'.mc-g2--B .mc-card__img{position:relative}'+
'.mc-g2--B .mc-g2-rueda{position:absolute;inset:0;background:#F7F5F0 center/86% no-repeat;transition:opacity .45s,transform .45s;z-index:1}.mc-g2--B .mc-card__img>*:not(img):not(.mc-g2-rueda){z-index:3}'+
'.mc-g2--B .mc-card:hover .mc-g2-rueda,.mc-g2--B .mc-card:focus-within .mc-g2-rueda{opacity:0;transform:scale(1.06)}',
C:
'.mc-g2--C .mc-g2-cat{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:0;scrollbar-width:none;border-radius:16px}.mc-g2--C .mc-g2-cat::-webkit-scrollbar{display:none}'+
'.mc-g2--C .mc-g2-cat .mc-card{max-width:none!important;width:100%!important;flex:0 0 100%!important;scroll-snap-align:start;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);animation:none!important}'+
'.mc-g2--C .mc-g2-cat .mc-card .mc-card__img{aspect-ratio:auto!important;height:100%!important;min-height:300px}'+
'.mc-g2--C .mc-g2-cat .mc-card .mc-card__body{padding:22px!important;justify-content:center}'+
'.mc-g2--C .mc-g2-cat .mc-card .mc-card__n{font-size:24px!important}'+
'.mc-g2--C .mc-g2-cat .mc-card .mc-e-chips{max-height:none!important}.mc-g2--C .mc-g2-cat .mc-card .mc-e-mini{margin-top:6px!important}.mc-g2--C .mc-g2-cat .mc-card .mc-e-pie{margin-top:18px!important}.mc-g2--C .mc-g2-cat .mc-card .mc-card__body{padding:32px!important}'+
'.mc-g2--C .mc-g2-dots{display:flex;gap:8px;justify-content:center;margin-top:14px}.mc-g2--C .mc-g2-dots button{width:9px;height:9px;padding:0;border:0;border-radius:99px;background:rgba(238,240,236,.4);transition:width .3s,background .3s;cursor:pointer}.mc-g2--C .mc-g2-dots button[aria-current]{width:26px;background:'+T+'}'+
'@media (max-width:767.98px){.mc-g2--C .mc-g2-cat .mc-card{grid-template-columns:1fr;flex-basis:100%!important}.mc-g2--C .mc-g2-cat .mc-card .mc-card__img{min-height:0;aspect-ratio:4/3!important}.mc-g2--C .mc-g2-cat .mc-card .mc-card__n{font-size:19px!important}}'
};
var st=d.getElementById('mc-g2-css');if(st)st.remove();st=d.createElement('style');st.id='mc-g2-css';st.textContent=css+v[P];d.head.appendChild(st);
})();
