/* HILO DESPACHO GRATIS 24 dic */
/* Carrito emergente: un hilo de micelio avanza hasta el sello del despacho gratis y ofrece ideas de un toque
   (otro café con la molienda de la persona, subir de formato, el accesorio disponible más barato que completa).
   Lo llama pintar() del bloque CARRITO EMERGENTE: window.mcEnvio(carro, raiz, {recargar: cargar}). Estilos: bloque del mismo nombre en micelio-ux.css.
   30 dic: el módulo ya no se arma de nuevo en cada pintada (eso hacía parpadear las ramas al reabrir el carro); cada vez que
   el carro se abre, el recorrido se llena otra vez desde el inicio y el camión se mueve.
   OJO: el mínimo del despacho gratis (Bluexpress) está escrito aquí en UMBRAL. Si cambia en Jumpseller, hay que cambiarlo también acá. */
(function(){try{
 if(window.mcEnvio)return;
 var d=document,UMBRAL=49000,QUIETO=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 /* MAQUETA 30 dic: tres ejemplos del camión. 1 siempre en marcha en su círculo, 2 recorre el hilo, 3 llega a su círculo y se detiene */
 var CAM=Math.max(1,Math.min(3,+window.MC_ENVIO_CAMION||1));
 /* Orden del catálogo */
 var CAFES=[['micorriza','Micorriza'],['manzanares','Manzanares'],['gaseke-a1','Gaseke A1'],['huila-natural','Huila Natural'],['la-secreta-decaf','La Secreta Decaf'],['geisha-montana-azul','Geisha Montaña Azul']];
 var CARRO='<g class="mc-env__cam-c"><path d="M2.5 6.5h11v9.5h-11z"/><path d="M13.5 9.5h4l3 3.2V16h-7"/><circle cx="7" cy="17.3" r="1.7"/><circle cx="17" cy="17.3" r="1.7"/></g>';
 var CAMION='<svg class="mc-env__cam" viewBox="0 0 24 24" aria-hidden="true">'+CARRO+'<path class="mc-env__cam-r" d="M1.5 21.6h21"/></svg>';
 var CAMION2='<svg class="mc-env__cam" viewBox="0 0 24 24" aria-hidden="true"><path class="mc-env__cam-v" d="M-7.5 9.2h5M-5.5 13.4h3.4"/>'+CARRO+'</svg>';
 var OK='<svg class="mc-env__ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>';
 var MAS='<span class="mc-env__mas" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9"/></svg></span>';
 function FL(dir){return '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="'+(dir<0?'M7.5 2L3.5 6l4 4':'M4.5 2l4 4-4 4')+'"/></svg>'}
 /* El hilo: una hifa con cinco ramas. Se dibuja en una caja de 320 x 28 y se estira al ancho. */
 var HILO='M1,16 C18,7 34,22 56,14 C74,8 88,9 104,15 C122,22 140,21 158,13 C176,5 196,8 214,15 C232,22 252,20 270,13 C288,6 304,10 319,14';
 var RAMAS=[['M56,14 C61,19 66,23 74,24','M74,24h.01',76],['M104,15 C109,9 115,5 123,4','M123,4h.01',125],['M158,13 C163,19 169,23 177,23','M177,23h.01',179],['M214,15 C219,9 225,5 233,5','M233,5h.01',235],['M270,13 C275,19 281,22 288,23','M288,23h.01',290]];
 /* hecho: hasta dónde llegó el hilo la última vez (null si no hay módulo); firma: el carro para el que se calcularon las ideas */
 var hecho=null,firma=null,viendo=null,accs=null,turno=0,ronda=0,sumado=false;
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function pesos(n){return '$'+Math.round(+n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
 function fmtC(n){return String(n).replace(/\s*grs?\.?$/i,' g').replace(/\s*kilos?$/i,' kg').replace(/\s+/g,' ').trim()}
 function molC(n){var s=String(n).trim().replace(/^molido\s+/i,'');return s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()}
 function esFmt(t){return /\d\s*(grs?|g|kilos?|kg)\b/i.test(t)}
 function total(c){return +(c.subtotal_with_discount!=null?c.subtotal_with_discount:c.subtotal)||0}
 function foto(id){return id?'https://cdnx.jumpseller.com/micelio-cafe/image/'+id+'/resize/180/216':''}
 function val(x,quiero){var r=(x.values||[]).filter(function(o){return esFmt(o.value.name)===quiero})[0];return r?r.value:null}
 function ficha(slug){return Promise.resolve().then(function(){return window.mcFicha(slug,true)})}
 /* Molienda de la persona: si lleva algo en grano entero se sugiere en grano (tiene molino); si no, la de su última línea */
 function molienda(c){var m=null,grano=false;(c.products||[]).forEach(function(p){(p.options||[]).forEach(function(o){if(o.value&&!esFmt(o.value)){m=o.value;if(/grano/i.test(o.value))grano=o.value}})});return grano||m}

 /* --- Ideas --- */
 function otroGrano(c,slug,nombre){
  var mol=molienda(c);
  return ficha(slug).then(function(r){
   var vs=r.v.filter(function(x){return x.status!=='not-available'&&x.status!=='out-of-stock'});
   var mios=vs.filter(function(x){var m=val(x,false);return !mol||(m&&m.name.toLowerCase()===String(mol).toLowerCase())});if(!mios.length)mios=vs;
   mios.sort(function(a,b){return a.variant.price-b.variant.price});var x=mios[0];if(!x)return null;
   var f=val(x,true),m=val(x,false),o={};(x.values||[]).forEach(function(v){o[v.value.option]=v.value.id});
   return {tipo:'otro',slug:slug,nombre:nombre,detalle:[f?fmtC(f.name):'',m?molC(m.name):''].filter(Boolean).join(' · '),precio:x.variant.price,cobro:pesos(x.variant.price),pid:x.variant.product_id,vid:x.variant.id,ops:o,img:foto(x.image_id||x.variant.image_id)};
  }).catch(function(){return null});
 }
 function subir(c,falta){
  var ps=(c.products||[]).filter(function(p){return (p.options||[]).length&&p.qty===1});
  return Promise.all(ps.map(function(p){return ficha(p.url).then(function(r){
   var yo=r.v.filter(function(x){return x.variant.id==p.variant_id})[0];if(!yo)return null;var mf=val(yo,true),mm=val(yo,false);if(!mf)return null;
   var sig=r.v.filter(function(x){var m=val(x,false);return x.status!=='not-available'&&x.status!=='out-of-stock'&&x.variant.price>yo.variant.price&&(!mm||(m&&m.id==mm.id))}).sort(function(a,b){return a.variant.price-b.variant.price})[0];if(!sig||!val(sig,true))return null;
   var dif=(sig.variant.price-yo.variant.price)*p.qty,o={};(sig.values||[]).forEach(function(v){o[v.value.option]=v.value.id});
   return {tipo:'formato',linea:p,slug:p.url,nombre:p.original_name||p.name,detalle:'Cámbialo a '+fmtC(val(sig,true).name),precio:dif,cobro:'+'+pesos(dif),pid:p.product_id,vid:sig.variant.id,ops:o,img:foto((p.image||{}).id)};
  }).catch(function(){return null})})).then(function(l){l=l.filter(function(i){return i&&i.precio>=falta}).sort(function(a,b){return a.precio-b.precio});return l[0]||null});
 }
 /* Los accesorios no tienen variantes: se leen de /accesorios (nombre, precio, foto y si están agotados) */
 function leerAccs(){
  if(accs)return accs;
  accs=fetch('/accesorios',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(t){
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
   '<div class="mc-env__avance"><svg viewBox="0 0 320 28" preserveAspectRatio="none" aria-hidden="true"><path class="mc-env__r1" d="'+HILO+'"/>'+ramas+'</svg></div>'+(CAM===2?'<span class="mc-env__movil">'+CAMION2+'</span>':'<i class="mc-env__punta"></i>')+'</div>'+
   '<span class="mc-env__sello">'+(CAM===2?'':CAM===3?'<span class="mc-env__vent">'+CAMION+'</span>':CAMION)+OK+'</span></div>';
 }
 function alturaEn(path,pct){var y=14;try{var L=path.getTotalLength(),x=pct/100*320,a=0,b=L,i=0,pt;for(;i<18;i++){var m=(a+b)/2;pt=path.getPointAtLength(m);if(pt.x<x)a=m;else b=m}if(pt)y=pt.y}catch(e){}return y}
 /* Deja el hilo en p (0 a 100): la punta, la altura de la punta y las ramas que ya quedaron atrás */
 function pon(mod,p){
  var via=mod.querySelector('.mc-env__via'),path=mod.querySelector('.mc-env__r1');if(!via||!path)return;
  via.style.setProperty('--p',p.toFixed(2));via.style.setProperty('--y',alturaEn(path,p).toFixed(1)+'px');
  if(CAM===2){var w=via.clientWidth||300;via.style.setProperty('--a',(Math.atan2(alturaEn(path,Math.min(100,p+1.5))-alturaEn(path,Math.max(0,p-1.5)),.03*w)*180/Math.PI*.8).toFixed(1))}
  [].forEach.call(mod.querySelectorAll('.mc-env__rama'),function(r){r.classList.toggle('is-on',p/100*320>=+r.getAttribute('data-fin'))});
  mod._p=p;
 }
 /* Lleva el hilo desde donde está hasta a. Mientras avanza, el módulo lleva la clase is-andando */
 function avanzar(mod,a,dur,alLlegar){
  var de=mod._p==null?a:mod._p;
  if(QUIETO||de===a){++turno;mod.classList.remove('is-andando','is-llega');pon(mod,a);if(alLlegar)alLlegar(false);return}
  var t0=null,yo=++turno;dur=dur||Math.max(450,Math.min(1100,Math.abs(a-de)*28));
  mod.classList.add('is-andando');
  requestAnimationFrame(function paso(t){if(yo!==turno)return;if(t0==null)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);pon(mod,de+(a-de)*e);if(k<1)requestAnimationFrame(paso);else{mod.classList.remove('is-andando','is-llega');if(alLlegar)alLlegar(true)}});
 }
 /* Lleva el hilo hasta pct; si con eso se completa el despacho gratis, el sello se marca al llegar */
 function llevar(mod,pct,dur){
  var sello=mod.querySelector('.mc-env__sello'),logrado=pct>=100;
  sello.classList.remove('is-sello');mod.classList.remove('is-red');
  if(logrado&&!QUIETO&&mod._p!=null&&mod._p<100){mod.setAttribute('data-estado','falta');avanzar(mod,100,dur,function(anim){mod.setAttribute('data-estado','logrado');if(anim){sello.classList.add('is-sello');mod.classList.add('is-red')}})}
  else{mod.setAttribute('data-estado',logrado?'logrado':'falta');avanzar(mod,pct,dur)}
 }
 function durAbrir(pct){return 700+pct*6}
 /* Cada vez que el carro se abre, el recorrido se llena de nuevo desde el inicio */
 function alAbrir(raiz){
  var mod=raiz.querySelector('.mc-env');if(!mod||hecho==null||QUIETO)return;
  var yo=++turno,pct=hecho;
  mod.classList.remove('is-andando','is-red');mod.querySelector('.mc-env__sello').classList.remove('is-sello');mod.setAttribute('data-estado','falta');
  pon(mod,0);mod.style.setProperty('--env-dur',Math.round(durAbrir(pct)+160)+'ms');mod.classList.add('is-llega');
  setTimeout(function(){if(yo===turno&&mod.isConnected)llevar(mod,pct,durAbrir(pct))},160);
 }
 /* El carrito marca .mc-cart con is-on al abrirse */
 function vigilar(raiz){
  if(viendo===raiz||!window.MutationObserver)return;viendo=raiz;var on=raiz.classList.contains('is-on');
  new MutationObserver(function(){var x=raiz.classList.contains('is-on');if(x===on)return;on=x;if(on)alAbrir(raiz)}).observe(raiz,{attributes:true,attributeFilter:['class']});
 }

 /* --- Sumar una idea --- */
 function bien(r){return r&&!r.status&&!r.error&&!r.errors&&r.products_count!=null}
 function sumar(btn,idea,api){
  var J=window.Jumpseller;if(!J||btn.disabled)return;btn.disabled=true;
  /* Si la tienda no responde en 12 s, se vuelve a leer el carro para mostrar lo que de verdad quedó */
  var espera=setTimeout(function(){if(btn.isConnected&&api&&api.recargar){firma=null;api.recargar()}},12000);
  function mal(){clearTimeout(espera);if(!btn.isConnected)return;btn.disabled=false;var t=btn.querySelector('.mc-env__id');if(t&&!t._txt){t._txt=t.textContent;t.textContent='No se pudo sumar';setTimeout(function(){t.textContent=t._txt;t._txt=null},2600)}}
  function listo(aviso,c,esNuevo){clearTimeout(espera);sumado=!!esNuevo;if(api&&api.recargar)api.recargar(aviso,c)}
  try{
   if(idea.tipo==='formato'){
    /* Igual que "Cambiar" del carrito: entra el formato nuevo, sale el anterior y la línea conserva su lugar */
    var p=idea.linea,ord;try{ord=JSON.parse(sessionStorage.getItem('mcCartOrden'))||[]}catch(e){ord=[]}
    var i=ord.indexOf(p.variant_id);if(i>=0){var j=ord.indexOf(idea.vid);if(j>=0)ord.splice(j,1);ord.splice(ord.indexOf(p.variant_id),1,idea.vid);try{sessionStorage.setItem('mcCartOrden',JSON.stringify(ord))}catch(e){}}
    J.addProductToCart(p.product_id,p.qty,idea.ops,{callback:function(r){if(!bien(r)){mal();return}J.updateCart(p.id,0,{callback:function(c){listo(idea.vid,c,false)}})}});
   }else J.addProductToCart(idea.pid,1,idea.ops,{callback:function(r){if(!bien(r)){mal();return}listo(idea.vid||null,r,true)}});
  }catch(e){mal()}
 }

 /* --- Pintar --- */
 function msg(falta){return falta>0?'Te faltan <b>'+pesos(falta)+'</b> para el despacho gratis':'Despacho gratis con Blue Express'}
 function ideaHTML(i,n){return '<button type="button" class="mc-env__idea" data-i="'+n+'" aria-label="Sumar '+esc(i.nombre)+', '+esc(i.detalle)+', '+esc(i.cobro)+'"><span class="mc-env__if'+(i.tipo==='accesorio'?' mc-env__if--acc':'')+'">'+(i.img?'<img src="'+esc(i.img)+'" alt="" loading="lazy">':'')+'</span><span class="mc-env__it"><span class="mc-env__in">'+esc(i.nombre)+'</span><span class="mc-env__id">'+esc(i.detalle)+'</span><span class="mc-env__ip">'+esc(i.cobro)+MAS+'</span></span></button>'}
 function esperaHTML(){var t='<span class="mc-env__idea mc-env__idea--espera"><span class="mc-env__if"></span><span class="mc-env__it"><span class="mc-env__in">Cargando</span><span class="mc-env__id">250 g</span><span class="mc-env__ip">&nbsp;</span></span></span>';return t+t}
 function flechas(mod){
  var caja=mod.querySelector('.mc-env__ideas'),fl=mod.querySelector('.mc-env__fl'),bs=fl?fl.querySelectorAll('button'):[];if(!caja||bs.length<2)return;
  var max=caja.scrollWidth-caja.clientWidth;fl.classList.toggle('is-on',max>4);bs[0].disabled=caja.scrollLeft<4;bs[1].disabled=caja.scrollLeft>max-4;
 }
 /* Las ideas se calculan solo cuando cambia el carro: al reabrir el mismo carro quedan como estaban */
 function ideas(c,mod,falta,logrado){
  var yo=++ronda,fl=mod.querySelector('.mc-env__fl'),caja=mod.querySelector('.mc-env__ideas');mod._ideas=null;
  if(logrado){if(fl)fl.remove();if(caja)caja.remove();return}
  if(!fl){fl=d.createElement('span');fl.className='mc-env__fl';fl.innerHTML='<button type="button" data-fl="-1" aria-label="Ideas anteriores">'+FL(-1)+'</button><button type="button" data-fl="1" aria-label="Más ideas">'+FL(1)+'</button>';mod.querySelector('.mc-env__cab').appendChild(fl)}
  fl.classList.remove('is-on');
  if(!caja){caja=d.createElement('div');caja.className='mc-env__ideas';mod.appendChild(caja);caja.addEventListener('scroll',function(){flechas(mod)},{passive:true})}
  caja.innerHTML=esperaHTML();
  var ot=otros(c),og=function(k){return k?otroGrano(c,k[0],k[1]):null};
  Promise.all([og(ot[0]),subir(c,falta),accesorio(c,falta),og(ot[1])]).then(function(l){
   if(yo!==ronda||!mod.isConnected)return;if(l[1])l[3]=null;l=[l[0],l[1]||l[3],l[2]].filter(Boolean);
   if(!l.length){caja.remove();return}
   caja.innerHTML=l.map(ideaHTML).join('');mod._ideas=l;flechas(mod);
  }).catch(function(e){console.error('[micelio-ux.js] hilo-despacho ideas',e);if(yo===ronda&&caja.querySelector('.mc-env__idea--espera'))caja.remove()});
 }

 window.mcEnvio=function(c,raiz,api){
  raiz=raiz||d.querySelector('.mc-cart');if(!raiz)return;
  var pie=raiz.querySelector('.mc-cart__pie'),lista=raiz.querySelector('.mc-cart__lista'),nota=raiz.querySelector('.mc-cart__nota');if(!pie||!lista||!nota)return;
  vigilar(raiz);
  var mod=raiz.querySelector('.mc-env'),tot=c?total(c):0,vacio=!c||!(c.products||[]).length;
  if(vacio){if(mod)mod.remove();pie.classList.remove('mc-env-on');hecho=null;firma=null;sumado=false;++turno;return}
  var falta=Math.max(0,UMBRAL-tot),pct=Math.max(6,Math.min(100,tot/UMBRAL*100)),logrado=falta<=0,nuevo=!mod;
  pie.classList.add('mc-env-on');
  /* Lo sumado desde una idea reemplaza el aviso "Cambio guardado" del carrito y queda a la vista */
  if(sumado){sumado=false;var av=lista.querySelector('.mc-cart__aviso');if(av)av.textContent='Sumado a tu pedido';try{lista.scrollTop=lista.scrollHeight}catch(e){}}

  if(nuevo){
   mod=d.createElement('div');mod.className='mc-env';mod.setAttribute('data-estado','falta');mod.setAttribute('data-camion',CAM);
   mod.innerHTML=hiloHTML()+'<div class="mc-env__cab"><p class="mc-env__msg" role="status"></p></div>';
   mod.querySelector('.mc-env__hilo').setAttribute('role','img');
   nota.parentNode.insertBefore(mod,nota);hecho=null;firma=null;
   mod.addEventListener('click',function(e){
    var f=e.target.closest('[data-fl]');if(f){var cj=mod.querySelector('.mc-env__ideas');if(cj)cj.scrollBy({left:(+f.getAttribute('data-fl'))*190,behavior:QUIETO?'auto':'smooth'});return}
    var b=e.target.closest('[data-i]');if(b&&mod._ideas){var i=mod._ideas[+b.getAttribute('data-i')];if(i)sumar(b,i,mod._api)}
   });
  }
  mod._api=api;
  var m=mod.querySelector('.mc-env__msg'),h=msg(falta);if(m._h!==h){m._h=h;m.innerHTML=h}
  mod.querySelector('.mc-env__hilo').setAttribute('aria-label',logrado?'Despacho gratis alcanzado':'Llevas '+pesos(tot)+' de '+pesos(UMBRAL)+' para el despacho gratis');
  if(nuevo){if(!QUIETO){pon(mod,0);mod.style.setProperty('--env-dur',Math.round(durAbrir(pct))+'ms');mod.classList.add('is-llega')}llevar(mod,pct,durAbrir(pct))}
  else if(hecho!==pct)llevar(mod,pct);
  hecho=pct;
  var f=(c.products||[]).map(function(p){return p.id+':'+p.variant_id+':'+p.qty}).join(',')+'|'+tot;
  if(f!==firma){firma=f;ideas(c,mod,falta,logrado)}
 };
}catch(e){console.error('[micelio-ux.js] hilo-despacho',e)}})();
/* FIN HILO DESPACHO GRATIS 24 dic */
