(function(){
 /* Reemplaza el aviso verde "Añadido al carro exitosamente" del tema por una animación que sube al ícono del carrito.
    Variante: window.MC_ADD = 'A' (el café vuela), 'B' (píldora "Agregado"), 'C' (sello de carrito).
    17 dic: en la página de un café el botón responde al instante ("Agregando…"), la foto sale apenas la tienda confirma
    (sin esperar a que el tema vuelva a leer el carrito) y el círculo usa la miniatura de la galería, no la foto grande. */
 if(window.mcAgregado)return;
 var d=document,ult={el:null,card:null},vivos=[];
 function V(){return window.MC_ADD||'A'}
 function quieto(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
 var CARRO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20 7.5H6.2"/><circle cx="9.6" cy="19.4" r="1.3"/><circle cx="17" cy="19.4" r="1.3"/></svg>';
 var TIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

 /* Desde dónde sale: el último botón que se tocó fuera de una ventana (en el catálogo, el "Agregar" de la tarjeta).
    Va en window porque la ficha rápida corta el clic en document antes de que llegue aquí. */
 window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a,input[type="submit"]');if(!b||b.closest('dialog,.mc-cart,.mc-add,header'))return;ult.el=b;ult.card=b.closest('.mc-card');ult.t=Date.now()},true);
 function icono(){var l=d.querySelectorAll('header [data-bs-target="#sidebar-cart"]');for(var i=0;i<l.length;i++){if(l[i].getClientRects().length)return l[i]}return null}
 /* 17 dic: en la página de un café el círculo (68 px) usa la miniatura de la galería (200 x 267) en vez de la foto grande (1600 x 2133).
    Se pide y decodifica antes del vuelo; si aún no está lista, se usa la grande como antes. */
 var pre=null;
 function chica(u){return u.replace(/(\/image\/\d+\/)(?:thumb|resize)\/\d+\/\d+/,'$1thumb/200/267')}
 function galeria(){var im=d.querySelector('.product-gallery__image:not(.product-gallery__image--thumb)');return im?(im.currentSrc||im.src):''}
 function precargar(){var u=galeria(),c=u&&chica(u);if(!c||c===u||(pre&&pre.mc===c))return;pre=new Image();pre.mc=c;pre.decoding='async';pre.src=c;if(pre.decode)pre.decode().catch(function(){})}
 function foto(){var c=ult.card,im=c&&c.isConnected&&c.querySelector('.mc-card__img img:not(.mc-card__img2)');if(im)return im.currentSrc||im.src;var u=galeria(),m=u&&chica(u);return m&&pre&&pre.mc===m&&pre.complete&&pre.naturalWidth?m:u}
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
 var ya=0;
 function enganchar(){var f=window.addToCartNotification;if(typeof f!=='function'||f.mc)return !!(f&&f.mc);var n=function(nombre){if(Date.now()-ya<6000){ya=0;return}try{avisar(nombre)}catch(e){}};n.mc=true;n.tema=f;window.addToCartNotification=n;return true}

 /* 17 dic: botón "Agregar al Carro" de la página de un café. Antes pasaban cerca de 1,2 s sin ninguna señal: el tema espera
    la respuesta de la tienda y después vuelve a leer el carrito. Ahora el botón dice "Agregando…" al instante y la foto sale
    apenas la tienda confirma. Si falla, el botón vuelve a su texto y el tema muestra su aviso de error. */
 var AG='Agregando…',OK='Agregado al carro ✓';
 function ocupar(){
  var b=ult.el;if(!b||b.tagName!=='BUTTON'||!b.isConnected||ult.card||Date.now()-(ult.t||0)>700||b.classList.contains('mc-add-busy'))return null;
  var s=b.querySelector('span')||b,t=s.textContent,listo=false,tm;if(t!==AG&&t!==OK)b.mcTxt=t;var antes=b.mcTxt||t;
  clearTimeout(b.mcT);b.classList.add('mc-add-busy');b.setAttribute('aria-busy','true');s.textContent=AG;precargar();
  function soltar(bien){
   if(listo)return;listo=true;clearTimeout(tm);b.classList.remove('mc-add-busy');b.removeAttribute('aria-busy');
   if(bien){s.textContent=OK;b.mcT=setTimeout(function(){if(s.textContent===OK)s.textContent=antes},1300)}else if(s.textContent===AG)s.textContent=antes;
  }
  tm=setTimeout(function(){soltar(false)},12000);
  return soltar;
 }
 /* addToCart es la función del tema que envía el producto; se envuelve para saber cuándo parte y cuándo responde la tienda */
 function envolver(){
  var f=window.addToCart;if(typeof f!=='function')return false;if(f.mc)return true;
  var n=function(id,nombre){
   var J=window.Jumpseller,orig=J&&J.addProductToCart,soltar=typeof orig==='function'?ocupar():null,habia=typeof window.getCartCount==='function'?window.getCartCount():0;
   if(soltar)J.addProductToCart=function(pid,qty,o,cfg){
    J.addProductToCart=orig;var cb=cfg&&cfg.callback;
    if(typeof cb==='function')cfg.callback=function(data){
     var bien=!!data&&(!data.status||data.status==200)&&data.products_count!=null;
     try{soltar(bien);if(bien&&habia>0){ya=Date.now();avisar(nombre)}}catch(e){}
     return cb.apply(this,arguments);
    };else soltar(false);
    return orig.apply(this,arguments);
   };
   try{return f.apply(this,arguments)}finally{if(soltar&&J.addProductToCart!==orig){J.addProductToCart=orig;soltar(false)}}
  };
  n.mc=true;n.tema=f;window.addToCart=n;return true;
 }
 function armar(){var a=enganchar(),b=envolver();return a&&b}
 var k=0;(function espera(){if(armar()||++k>60)return;setTimeout(espera,250)})();
 d.addEventListener('DOMContentLoaded',armar);addEventListener('load',function(){armar();if(d.getElementById('add-to-cart'))setTimeout(precargar,1500)});
 window.mcAgregado={correr:correr,limpiar:function(){vivos.forEach(function(x){x.anims.forEach(function(q){q.cancel()});x.capa.remove()});vivos=[]}};
})();
