(function(){
 /* Reemplaza el aviso verde "Añadido al carro exitosamente" del tema por una animación que sube al ícono del carrito.
    Variante: window.MC_ADD = 'A' (el café vuela), 'B' (píldora "Agregado"), 'C' (sello de carrito). */
 if(window.mcAgregado)return;
 var d=document,ult={el:null,card:null},vivos=[];
 function V(){return window.MC_ADD||'A'}
 function quieto(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
 var CARRO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20 7.5H6.2"/><circle cx="9.6" cy="19.4" r="1.3"/><circle cx="17" cy="19.4" r="1.3"/></svg>';
 var TIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

 /* Desde dónde sale: el último botón que se tocó fuera de una ventana (en el catálogo, el "Agregar" de la tarjeta).
    Va en window porque la ficha rápida corta el clic en document antes de que llegue aquí. */
 window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a,input[type="submit"]');if(!b||b.closest('dialog,.mc-cart,.mc-add,header'))return;ult.el=b;ult.card=b.closest('.mc-card')},true);
 function icono(){var l=d.querySelectorAll('header [data-bs-target="#sidebar-cart"]');for(var i=0;i<l.length;i++){if(l[i].getClientRects().length)return l[i]}return null}
 function foto(){var c=ult.card,im=c&&c.isConnected&&c.querySelector('.mc-card__img img:not(.mc-card__img2)');if(!im)im=d.querySelector('.product-gallery__image:not(.product-gallery__image--thumb)');return im?(im.currentSrc||im.src):''}
 function centro(el){if(el&&el.isConnected){var r=el.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)return [r.left+r.width/2,r.top+r.height/2]}return [innerWidth/2,innerHeight*.72]}
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

 function correr(v,opt){
  opt=opt||{};var ic=icono();if(!ic)return;
  var a=centro(opt.origen||ult.el),rI=ic.getBoundingClientRect(),b=[rI.left+rI.width/2,rI.top+rI.height/2],dx=b[0]-a[0],dy=b[1]-a[1];
  var src=opt.foto!=null?opt.foto:foto(),anims=[],T=1000;
  function an(el,kf,o){o.fill='both';var x=el.animate(kf,o);anims.push(x);return x}
  var capa=d.createElement('div');capa.className='mc-add mc-add--'+v;capa.setAttribute('aria-hidden','true');d.body.appendChild(capa);
  var EX='cubic-bezier(.5,0,.75,.6)',EY='cubic-bezier(.2,.7,.4,1)';
  function vuelo(desde){
   var x=d.createElement('div'),y=d.createElement('div');x.className='mc-add__x';y.className='mc-add__y';x.style.left=a[0]+'px';x.style.top=a[1]+'px';x.appendChild(y);capa.appendChild(x);
   an(x,[{transform:'translateX(0)',offset:0},{transform:'translateX(0)',offset:desde,easing:EX},{transform:'translateX('+dx+'px)',offset:1}],{duration:T});
   an(y,[{transform:'translateY(0)',offset:0},{transform:'translateY(0)',offset:desde,easing:EY},{transform:'translateY('+dy+'px)',offset:1}],{duration:T});
   return y;
  }
  function pulso(desde){an(ic,[{transform:'scale(1)',offset:0},{transform:'scale(1)',offset:desde},{transform:'scale(1.24)',offset:desde+(1-desde)*.4},{transform:'scale(1)',offset:1}],{duration:T*1.22,easing:'ease-out'})}

  if(quieto()||v==='B'){
   /* Píldora bajo el ícono; con "reducir movimiento" solo aparece y se va, sin desplazarse */
   T=quieto()?1900:2300;
   var p=d.createElement('button');p.type='button';p.className='mc-add__pill';p.tabIndex=-1;
   p.innerHTML=(src?'<img src="'+esc(src)+'" alt="">':'<span class="mc-add__gl">'+CARRO+'</span>')+'<span>Agregado</span><span class="mc-add__tic">'+TIC+'</span>';
   p.style.top=Math.round(rI.bottom+10)+'px';p.style.right=Math.max(12,Math.round(d.documentElement.clientWidth-rI.right))+'px';
   p.style.transformOrigin='calc(100% - '+Math.round(rI.width/2)+'px) 0';
   p.addEventListener('click',function(){capa.remove();if(window.mcCarritoAbrir)mcCarritoAbrir(ic);else ic.click()});
   capa.appendChild(p);
   var sube=quieto()?'none':'translateY(-'+Math.round(10+rI.height/2)+'px) scale(.25)';
   an(p,[{opacity:0,transform:quieto()?'none':'translateY(8px) scale(.94)',offset:0},{opacity:1,transform:'none',offset:.1},{opacity:1,transform:'none',offset:.8,easing:'cubic-bezier(.5,0,.8,.5)'},{opacity:0,transform:sube,offset:1}],{duration:T});
   if(!quieto())pulso(.78);
  }else if(v==='A'){
   /* La foto del café vuela en arco hasta el carrito */
   T=950;var y=vuelo(.1),c=d.createElement('div');c.className='mc-add__chip';c.innerHTML=src?'<img src="'+esc(src)+'" alt="">':CARRO;y.appendChild(c);
   an(c,[{transform:'scale(.3)',opacity:0,offset:0},{transform:'scale(1)',opacity:1,offset:.16},{transform:'scale(.92)',opacity:1,offset:.7},{transform:'scale(.3)',opacity:.1,offset:1}],{duration:T});
   pulso(.72);
  }else{
   /* Sello de carrito: florece en el botón, se queda un instante y sube al ícono */
   T=1450;var o=d.createElement('div');o.className='mc-add__onda';var y2=vuelo(.46),s=d.createElement('div');s.className='mc-add__sello';s.innerHTML=CARRO+'<span class="mc-add__ok">'+TIC+'</span>';
   var ox=d.createElement('div');ox.className='mc-add__x';ox.style.left=a[0]+'px';ox.style.top=a[1]+'px';ox.appendChild(o);capa.insertBefore(ox,capa.firstChild);y2.appendChild(s);
   var fin=Math.max(.3,Math.min(.7,rI.width/76));
   an(o,[{transform:'scale(.7)',opacity:.55,offset:0},{transform:'scale(2)',opacity:0,offset:.42},{transform:'scale(2)',opacity:0,offset:1}],{duration:T,easing:'ease-out'});
   an(s,[{transform:'scale(0)',opacity:1,offset:0,easing:'cubic-bezier(.2,.9,.3,1.3)'},{transform:'scale(1.12)',opacity:1,offset:.17},{transform:'scale(1)',opacity:1,offset:.26},{transform:'scale(1)',opacity:1,offset:.46},{transform:'scale('+fin+')',opacity:1,offset:.94},{transform:'scale('+fin+')',opacity:0,offset:1}],{duration:T});
   pulso(.76);
  }
  if(opt.pausa!=null){anims.forEach(function(x){x.pause();x.currentTime=opt.pausa*T});vivos.push({capa:capa,anims:anims});return}
  setTimeout(function(){capa.remove()},T*1.22+80);
 }

 /* Lectores de pantalla */
 var voz=d.createElement('div');voz.className='mc-add-voz';voz.setAttribute('role','status');voz.setAttribute('aria-live','polite');
 function limpio(n){return String(n||'').replace(/<[^>]*>/g,'').replace(/\s*\d+\+?\s*(pts\.?\s*)?SCA\s*$/i,'').trim()}
 function avisar(nombre){
  if(!voz.isConnected&&d.body)d.body.appendChild(voz);voz.textContent='';setTimeout(function(){voz.textContent=(limpio(nombre)||'Producto')+' agregado al carrito'},60);
  var dlg=d.querySelector('dialog[open]');
  if(dlg)dlg.addEventListener('close',function(){setTimeout(function(){var f=d.activeElement,c=f&&f.closest&&f.closest('.mc-card');if(c){ult.el=f;ult.card=c}correr(V())},80)},{once:true});else correr(V());
 }
 /* El tema define addToCartNotification en un script con defer: se reemplaza cuando ya existe */
 function enganchar(){var f=window.addToCartNotification;if(typeof f!=='function'||f.mc)return !!(f&&f.mc);var n=function(nombre){try{avisar(nombre)}catch(e){}};n.mc=true;n.tema=f;window.addToCartNotification=n;return true}
 var k=0;(function espera(){if(enganchar()||++k>60)return;setTimeout(espera,250)})();
 d.addEventListener('DOMContentLoaded',enganchar);addEventListener('load',enganchar);
 window.mcAgregado={correr:correr,limpiar:function(){vivos.forEach(function(x){x.anims.forEach(function(q){q.cancel()});x.capa.remove()});vivos=[]}};
})();
