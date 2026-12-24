/* DESPACHO GRATIS EN EL CARRO · maqueta 23 dic (sin publicar) */
/* Tres propuestas sobre el carro emergente. window.MC_ENVIO_VARIANTE = 'A' | 'B' | 'C'.
   A: hilo de micelio que crece hasta el sello + ideas de un toque. B: un café recomendado a la vez. C: subir de formato en la misma línea.
   window.mcEnvio(carro, raiz, api) pinta el módulo; api.recargar(aviso, carro) vuelve a pintar el carro (lo entrega el carrito emergente). */
(function(){
 if(window.mcEnvio)return;
 var d=document,UMBRAL=49000,QUIETO=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* Orden del catálogo; la nota es la que ya está publicada en la guía de Inicio */
 var CAFES=[['micorriza','Micorriza','Dulce, redondo y con cuerpo'],['manzanares','Manzanares','Caramelo, chocolate dulce y manjar'],['gaseke-a1','Gaseke A1','Durazno, flor de jamaica y naranja'],['huila-natural','Huila Natural','Frutos rojos, cacao blanco y vainilla'],['la-secreta-decaf','La Secreta Decaf','Azúcar morena y naranja'],['geisha-montana-azul','Geisha Montaña Azul','Jazmín, frutos del bosque y frambuesa']];
 var CAMION='<svg class="mc-env__cam" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5h11v9.5h-11z"/><path d="M13.5 9.5h4l3 3.2V16h-7"/><circle cx="7" cy="17.3" r="1.7"/><circle cx="17" cy="17.3" r="1.7"/></svg>';
 var OK='<svg class="mc-env__ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>';
 var MAS='<span class="mc-env__mas" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9"/></svg></span>';
 var FL=function(dir){return '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="'+(dir<0?'M7.5 2L3.5 6l4 4':'M4.5 2l4 4-4 4')+'"/></svg>'};
 /* El hilo: una hifa con cinco ramas. Se dibuja en una caja de 320 x 28 y se estira al ancho. */
 var HILO='M1,16 C18,7 34,22 56,14 C74,8 88,9 104,15 C122,22 140,21 158,13 C176,5 196,8 214,15 C232,22 252,20 270,13 C288,6 304,10 319,14';
 var RAMAS=[['M56,14 C61,19 66,23 74,24','M74,24h.01',76],['M104,15 C109,9 115,5 123,4','M123,4h.01',125],['M158,13 C163,19 169,23 177,23','M177,23h.01',179],['M214,15 C219,9 225,5 233,5','M233,5h.01',235],['M270,13 C275,19 281,22 288,23','M288,23h.01',290]];
 var antes=null,accs=null,turno=0,posB=0;
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function pesos(n){return '$'+Math.round(+n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
 function fmtC(n){return String(n).replace(/\s*grs?\.?$/i,' g').replace(/\s*kilos?$/i,' kg').replace(/\s+/g,' ').trim()}
 function molC(n){var s=String(n).trim().replace(/^molido\s+/i,'');return s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()}
 function esFmt(t){return /\d\s*(grs?|g|kilos?|kg)\b/i.test(t)}
 function total(c){return +(c.subtotal_with_discount!=null?c.subtotal_with_discount:c.subtotal)||0}
 function foto(id){return id?'https://cdnx.jumpseller.com/micelio-cafe/image/'+id+'/resize/180/216':''}
 function val(x,quiero){var r=(x.values||[]).filter(function(o){return esFmt(o.value.name)===quiero})[0];return r?r.value:null}
 /* Molienda de la persona: si lleva algo en grano entero se sugiere en grano (tiene molino); si no, la de su última línea */
 function molienda(c){var m=null,grano=false;(c.products||[]).forEach(function(p){(p.options||[]).forEach(function(o){if(o.value&&!esFmt(o.value)){m=o.value;if(/grano/i.test(o.value))grano=o.value}})});return grano||m}

 function otroGrano(c,slug,nombre,nota){
  var mol=molienda(c);
  return window.mcFicha(slug,true).then(function(r){
   var vs=r.v.filter(function(x){return x.status!=='not-available'&&x.status!=='out-of-stock'});
   var mios=vs.filter(function(x){var m=val(x,false);return !mol||(m&&m.name.toLowerCase()===String(mol).toLowerCase())});if(!mios.length)mios=vs;
   mios.sort(function(a,b){return a.variant.price-b.variant.price});var x=mios[0];if(!x)return null;
   var f=val(x,true),m=val(x,false),o={};(x.values||[]).forEach(function(v){o[v.value.option]=v.value.id});
   return {tipo:'otro',slug:slug,nombre:nombre,nota:nota,detalle:[f?fmtC(f.name):'',m?molC(m.name):''].filter(Boolean).join(' · '),precio:x.variant.price,cobro:pesos(x.variant.price),pid:x.variant.product_id,vid:x.variant.id,ops:o,img:foto(x.image_id||x.variant.image_id)};
  }).catch(function(){return null});
 }
 function subir(c,falta){
  var ps=(c.products||[]).filter(function(p){return (p.options||[]).length&&p.qty===1});
  return Promise.all(ps.map(function(p){return window.mcFicha(p.url,true).then(function(r){
   var yo=r.v.filter(function(x){return x.variant.id==p.variant_id})[0];if(!yo)return null;var mf=val(yo,true),mm=val(yo,false);if(!mf)return null;
   var sig=r.v.filter(function(x){var m=val(x,false);return x.variant.price>yo.variant.price&&(!mm||(m&&m.id==mm.id))}).sort(function(a,b){return a.variant.price-b.variant.price})[0];if(!sig)return null;
   var dif=(sig.variant.price-yo.variant.price)*p.qty,o={};(sig.values||[]).forEach(function(v){o[v.value.option]=v.value.id});
   return {tipo:'formato',linea:p,slug:p.url,nombre:p.original_name||p.name,a:fmtC(val(sig,true).name),detalle:'Cámbialo a '+fmtC(val(sig,true).name),precio:dif,cobro:'+'+pesos(dif),pid:p.product_id,vid:sig.variant.id,ops:o,img:foto((p.image||{}).id)};
  }).catch(function(){return null})})).then(function(l){l=l.filter(function(i){return i&&i.precio>=falta}).sort(function(a,b){return a.precio-b.precio});return l[0]||null});
 }
 function leerAccs(){
  if(accs)return accs;
  accs=fetch('/accesorios',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
   var doc=new DOMParser().parseFromString(t,'text/html'),ya={},l=[];
   [].forEach.call(doc.querySelectorAll('.product-block'),function(b){
    var a=b.querySelector('a.product-block__anchor,a.product-block__name'),s=(a&&a.getAttribute('href')||'').replace(/^https?:\/\/[^/]+/,'').replace(/^\//,'').split(/[?#]/)[0];if(!s||ya[s])return;ya[s]=1;
    var n=b.querySelector('.product-block__name'),im=b.querySelector('img'),src=im&&(im.getAttribute('src')||im.getAttribute('data-src'))||'',mi=src.match(/\/image\/(\d+)\//);
    var pr=[].map.call(b.querySelectorAll('.product-block__price'),function(p){return +p.textContent.replace(/[^\d]/g,'')}).filter(Boolean);
    var nom=n?n.textContent.trim():s,par=nom.match(/\(([^)]+)\)/);
    l.push({tipo:'accesorio',slug:s,nombre:nom.replace(/\s*\([^)]*\)/,'').replace(/\s+de papel/i,''),detalle:par?par[1]:'Para preparar',precio:pr.length?pr[pr.length-1]:0,pid:+b.getAttribute('data-product-id')||0,ops:{},img:mi?'https://cdnx.jumpseller.com/micelio-cafe/image/'+mi[1]+'/resize/480/270':'',agotado:/agotado/i.test(b.textContent)});
   });return l;
  }).catch(function(){accs=null;return []});
  return accs;
 }
 function accesorio(c,falta){
  var mios=(c.products||[]).map(function(p){return p.url});
  return leerAccs().then(function(l){l=l.filter(function(a){return !a.agotado&&a.pid&&a.precio>=falta&&mios.indexOf(a.slug)<0}).sort(function(a,b){return a.precio-b.precio});var a=l[0];if(!a)return null;a.cobro=pesos(a.precio);return a});
 }
 function otros(c){var mios=(c.products||[]).map(function(p){return p.url});return CAFES.filter(function(k){return mios.indexOf(k[0])<0})}

 /* --- Dibujo del hilo --- */
 function hiloHTML(){
  var ramas=RAMAS.map(function(r){return '<g class="mc-env__rama" data-fin="'+r[2]+'"><path class="mc-env__rm" d="'+r[0]+'"/><path class="mc-env__nd" d="'+r[1]+'"/></g>'}).join('');
  return '<div class="mc-env__hilo"><div class="mc-env__via"><svg viewBox="0 0 320 28" preserveAspectRatio="none" aria-hidden="true"><path class="mc-env__r0" d="'+HILO+'"/></svg>'+
   '<div class="mc-env__avance"><svg viewBox="0 0 320 28" preserveAspectRatio="none" aria-hidden="true"><path class="mc-env__r1" d="'+HILO+'"/>'+ramas+'</svg></div><i class="mc-env__punta"></i></div>'+
   '<span class="mc-env__sello">'+CAMION+OK+'</span></div>';
 }
 function alturaEn(path,pct){var L=path.getTotalLength(),x=pct/100*320,a=0,b=L,i=0,pt;for(;i<18;i++){var m=(a+b)/2;pt=path.getPointAtLength(m);if(pt.x<x)a=m;else b=m}return pt?pt.y:14}
 function avanzar(mod,de,a,alLlegar){
  var via=mod.querySelector('.mc-env__via'),path=mod.querySelector('.mc-env__r1');if(!via||!path)return;
  var rs=mod.querySelectorAll('.mc-env__rama');
  function pon(p){via.style.setProperty('--p',p.toFixed(2));via.style.setProperty('--y',alturaEn(path,p).toFixed(1)+'px');[].forEach.call(rs,function(r){r.classList.toggle('is-on',p/100*320>=+r.getAttribute('data-fin'))})}
  if(QUIETO||de===a||de==null){pon(a);if(alLlegar)alLlegar(false);return}
  var t0=null,dur=Math.max(450,Math.min(1100,Math.abs(a-de)*28)),yo=++turno;pon(de);
  requestAnimationFrame(function paso(t){if(yo!==turno)return;if(t0==null)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);pon(de+(a-de)*e);if(k<1)requestAnimationFrame(paso);else if(alLlegar)alLlegar(true)});
 }

 /* --- Acciones --- */
 function bien(r){return r&&!r.status&&!r.error&&!r.errors&&r.products_count!=null}
 function sumar(btn,idea,api){
  var J=window.Jumpseller;if(!J||btn.disabled||window.MC_ENVIO_SOLO_VER)return;btn.disabled=true;
  function mal(){btn.disabled=false}
  try{
   if(idea.tipo==='formato'){
    var p=idea.linea,ord;try{ord=JSON.parse(sessionStorage.getItem('mcCartOrden'))||[]}catch(e){ord=[]}
    var i=ord.indexOf(p.variant_id);if(i>=0){var j=ord.indexOf(idea.vid);if(j>=0)ord.splice(j,1);ord.splice(ord.indexOf(p.variant_id),1,idea.vid);try{sessionStorage.setItem('mcCartOrden',JSON.stringify(ord))}catch(e){}}
    J.addProductToCart(p.product_id,p.qty,idea.ops,{callback:function(r){if(!bien(r)){mal();return}J.updateCart(p.id,0,{callback:function(c){api&&api.recargar&&api.recargar(idea.vid,c)}})}});
   }else J.addProductToCart(idea.pid,1,idea.ops,{callback:function(r){if(!bien(r)){mal();return}window.mcEnvioSumado=idea.vid||idea.pid;api&&api.recargar&&api.recargar(idea.vid||null,r)}});
  }catch(e){mal()}
 }

 /* --- Pintar --- */
 function msg(falta,sinVisto){return falta>0?'Te faltan <b>'+pesos(falta)+'</b> para el despacho gratis':(sinVisto?'':'<span class="mc-env__check">'+OK.replace(' class="mc-env__ok"','')+'</span>')+'Despacho gratis con Blue Express'}
 function ideaHTML(i,n){return '<button type="button" class="mc-env__idea" data-i="'+n+'" aria-label="Sumar '+esc(i.nombre)+', '+esc(i.detalle)+', '+esc(i.cobro)+'"><span class="mc-env__if'+(i.tipo==='accesorio'?' mc-env__if--acc':'')+'">'+(i.img?'<img src="'+esc(i.img)+'" alt="" loading="lazy">':'')+'</span><span class="mc-env__it"><span class="mc-env__in">'+esc(i.nombre)+'</span><span class="mc-env__id">'+esc(i.detalle)+'</span><span class="mc-env__ip">'+esc(i.cobro)+MAS+'</span></span></button>'}
 function esperaHTML(){var t='<span class="mc-env__idea mc-env__idea--espera"><span class="mc-env__if"></span><span class="mc-env__it"><span class="mc-env__in">Cargando</span><span class="mc-env__id">250 g</span><span class="mc-env__ip">&nbsp;</span></span></span>';return t+t}

 window.mcEnvio=function(c,raiz,api){
  raiz=raiz||d.querySelector('.mc-cart');if(!raiz)return;
  var V=(window.MC_ENVIO_VARIANTE||'A').toUpperCase(),pie=raiz.querySelector('.mc-cart__pie'),lista=raiz.querySelector('.mc-cart__lista'),nota=raiz.querySelector('.mc-cart__nota');
  var viejo=raiz.querySelector('.mc-env'),tot=c?total(c):0,vacio=!c||!(c.products||[]).length;
  [].forEach.call(raiz.querySelectorAll('.mc-env__sube'),function(b){b.remove()});
  if(vacio){if(viejo)viejo.remove();pie.classList.remove('mc-env-on');antes=null;return}
  var falta=Math.max(0,UMBRAL-tot),pct=Math.max(6,Math.min(100,tot/UMBRAL*100)),logrado=falta<=0,yo=++window.mcEnvio.n;
  var mod=d.createElement('div');mod.className='mc-env mc-env--'+V.toLowerCase();mod.setAttribute('data-estado',logrado?'logrado':'falta');
  pie.classList.add('mc-env-on');
  /* El sumado desde una idea reemplaza el aviso "Cambio guardado" del carrito */
  if(window.mcEnvioSumado){var av=lista.querySelector('.mc-cart__aviso');if(av)av.textContent='Sumado a tu pedido';window.mcEnvioSumado=null;var ult=lista.querySelector('.mc-cart__it:last-child');if(ult&&ult.scrollIntoView)try{lista.scrollTop=lista.scrollHeight}catch(e){}}

  if(V==='A'){
   mod.innerHTML=hiloHTML()+'<div class="mc-env__cab"><p class="mc-env__msg" role="status">'+msg(falta,true)+'</p>'+(logrado?'':'<span class="mc-env__fl"><button type="button" data-fl="-1" aria-label="Ideas anteriores">'+FL(-1)+'</button><button type="button" data-fl="1" aria-label="Más ideas">'+FL(1)+'</button></span>')+'</div>'+(logrado?'':'<div class="mc-env__ideas">'+esperaHTML()+'</div>');
   mod.querySelector('.mc-env__hilo').setAttribute('role','img');mod.querySelector('.mc-env__hilo').setAttribute('aria-label',logrado?'Despacho gratis alcanzado':'Llevas '+pesos(tot)+' de '+pesos(UMBRAL)+' para el despacho gratis');
   if(viejo)viejo.replaceWith(mod);else nota.parentNode.insertBefore(mod,nota);
   var sello=mod.querySelector('.mc-env__sello'),de=antes==null?(QUIETO?pct:Math.max(0,pct-38)):antes;
   if(logrado&&antes!=null&&antes<100){mod.setAttribute('data-estado','falta');avanzar(mod,de,100,function(anim){mod.setAttribute('data-estado','logrado');if(anim){sello.classList.add('is-sello');mod.classList.add('is-red')}})}
   else avanzar(mod,de,pct);
   antes=pct;
   var ot=otros(c),og=function(k){return k?otroGrano(c,k[0],k[1],k[2]):null};
   if(!logrado)Promise.all([og(ot[0]),subir(c,falta),accesorio(c,falta),og(ot[1])]).then(function(l){
    if(yo!==window.mcEnvio.n||!mod.isConnected)return;if(l[1])l[3]=null;l=[l[0],l[1]||l[3],l[2]].filter(Boolean);var caja=mod.querySelector('.mc-env__ideas');
    if(!l.length){caja.remove();return}
    caja.innerHTML=l.map(ideaHTML).join('');mod._ideas=l;
    var fl=mod.querySelector('.mc-env__fl'),bs=fl.querySelectorAll('button');
    function flechas(){var max=caja.scrollWidth-caja.clientWidth;fl.classList.toggle('is-on',max>4);bs[0].disabled=caja.scrollLeft<4;bs[1].disabled=caja.scrollLeft>max-4}
    caja.addEventListener('scroll',flechas,{passive:true});flechas();
   });
  }
  else if(V==='B'){
   mod.innerHTML='<p class="mc-env__msg" role="status">'+msg(falta)+'</p>'+(logrado?'':'<div class="mc-env__rec" hidden></div>');
   if(viejo)viejo.replaceWith(mod);else nota.parentNode.insertBefore(mod,nota);
   var cand=otros(c);
   if(!logrado&&cand.length){
    var rec=mod.querySelector('.mc-env__rec');
    var pintaB=function(){var k=cand[((posB%cand.length)+cand.length)%cand.length];otroGrano(c,k[0],k[1],k[2]).then(function(i){
      if(yo!==window.mcEnvio.n||!mod.isConnected||!i)return;mod._ideas=[i];rec.hidden=false;
      rec.innerHTML='<span class="mc-env__rf">'+(i.img?'<img src="'+esc(i.img)+'" alt="">':'')+'</span><div class="mc-env__rt"><b class="mc-env__rn">'+esc(i.nombre)+'</b><span class="mc-env__rd">'+esc(i.nota)+'</span><span class="mc-env__rm2">'+esc(i.detalle)+'</span>'+
       '<div class="mc-env__ra"><button type="button" class="mc-env__sumar" data-i="0">Sumar por '+esc(i.cobro)+'</button>'+(cand.length>1?'<span class="mc-env__fl"><button type="button" data-rec="-1" aria-label="Café anterior">'+FL(-1)+'</button><button type="button" data-rec="1" aria-label="Otro café">'+FL(1)+'</button></span>':'')+'</div></div>';
     })};
    mod._pintaB=pintaB;pintaB();
   }
  }
  else{
   mod.innerHTML='<p class="mc-env__msg" role="status">'+msg(falta)+'</p>';
   if(viejo)viejo.replaceWith(mod);else nota.parentNode.insertBefore(mod,nota);
   if(!logrado)subir(c,falta).then(function(i){
    if(yo!==window.mcEnvio.n||!mod.isConnected||!i)return;var it=lista.querySelector('.mc-cart__it[data-id="'+i.linea.id+'"]');if(!it)return;
    var b=d.createElement('button');b.type='button';b.className='mc-env__sube';b.innerHTML='<span>Llévalo en '+esc(i.a)+' por <b>'+esc(pesos(i.precio))+'</b> más y el despacho va gratis</span>'+MAS;
    b.addEventListener('click',function(e){e.stopPropagation();sumar(b,i,api)});
    it.insertBefore(b,it.querySelector('.mc-cart__ed'));
   });
  }
  mod.addEventListener('click',function(e){
   var f=e.target.closest('[data-fl]');if(f){var caja=mod.querySelector('.mc-env__ideas');if(caja)caja.scrollBy({left:(+f.getAttribute('data-fl'))*190,behavior:QUIETO?'auto':'smooth'});return}
   var r=e.target.closest('[data-rec]');if(r){posB+=+r.getAttribute('data-rec');if(mod._pintaB)mod._pintaB();return}
   var b=e.target.closest('[data-i]');if(b&&mod._ideas){var i=mod._ideas[+b.getAttribute('data-i')];if(i)sumar(b,i,api)}
  });
 };
 window.mcEnvio.n=0;
})();
