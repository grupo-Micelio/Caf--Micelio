(function arranque(){
 /* Carrito emergente Micelio: reemplaza la barra lateral de Beer (#sidebar-cart) por una tarjeta flotante
    que sale del ícono del carrito. Edición de formato y molienda en el mismo panel. */
 if(window.mcCarrito)return;
 /* Jumpseller carga con defer: si aún no está, se reintenta (hasta ~15 s) */
 if(!window.Jumpseller||!Jumpseller.getCart){arranque.n=(arranque.n||0)+1;if(arranque.n<60)setTimeout(arranque,250);return}
 window.mcCarrito=true;
 var d=document,J=window.Jumpseller,cart=null,pags={},abierto=false,volver=null,ORD='mcCartOrden';
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function pesos(n){return '$'+Math.round(+n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
 function fmtC(n){return String(n).replace(/\s*grs?\.?$/i,' g').replace(/\s*kilos?$/i,' kg').replace(/\s+/g,' ').trim()}
 function molC(n){var s=String(n).trim().replace(/^molido\s+/i,'');return s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()}
 function esFmt(t){return /\d\s*(grs?|g|kilos?|kg)\b/i.test(t)}
 function orden(){try{return JSON.parse(sessionStorage.getItem(ORD))||[]}catch(e){return []}}
 function guardaOrden(o){try{sessionStorage.setItem(ORD,JSON.stringify(o.slice(-60)))}catch(e){}}

 /* Variantes de cada producto: se leen de su página (mismo método que la ficha rápida) */
 function pagina(slug){
  if(!pags[slug])pags[slug]=fetch('/'+slug,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(html){
   var i=html.indexOf('[{"variant":'),v=[];if(i>=0){var dd=0,j=i;for(;j<html.length;j++){var c=html[j];if(c==='[')dd++;else if(c===']'){dd--;if(!dd)break}}try{v=JSON.parse(html.slice(i,j+1))}catch(e){}}
   var ops={};v.forEach(function(x){(x.values||[]).forEach(function(o){var k=o.value.option;(ops[k]=ops[k]||{id:k,vals:{},orden:[]});if(!ops[k].vals[o.value.id]){ops[k].vals[o.value.id]=o.value.name;ops[k].orden.push(o.value.id)}})});
   var l=Object.keys(ops).map(function(k){return ops[k]});
   var fmt=l.filter(function(o){return o.orden.some(function(id){return esFmt(o.vals[id])})})[0]||null,mol=l.filter(function(o){return o!==fmt})[0]||null;
   function pmin(id){var p=1e12;v.forEach(function(x){if((x.values||[]).some(function(o){return o.value.id==id}))p=Math.min(p,x.variant.price)});return p}
   if(fmt)fmt.orden.sort(function(a,b){return pmin(a)-pmin(b)});
   if(mol)mol.orden.sort(function(a,b){return (/grano/i.test(mol.vals[b])?1:0)-(/grano/i.test(mol.vals[a])?1:0)});
   return {v:v,fmt:fmt,mol:mol};
  });
  pags[slug].catch(function(){delete pags[slug]});return pags[slug];
 }
 function variante(pg,vid){return pg.v.filter(function(x){return x.variant.id==vid})[0]}
 function buscar(pg,fid,mid){return pg.v.filter(function(x){var ids=(x.values||[]).map(function(o){return o.value.id});return (!pg.fmt||ids.indexOf(+fid)>=0)&&(!pg.mol||ids.indexOf(+mid)>=0)})[0]}
 function valDe(x,op){if(!x||!op)return null;var r=(x.values||[]).filter(function(o){return o.value.option==op.id})[0];return r?r.value.id:null}

 /* Panel */
 var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 var raiz=d.createElement('div');raiz.className='mc-cart';raiz.hidden=true;
 raiz.innerHTML='<div class="mc-cart__velo" data-cerrar></div><section class="mc-cart__p" role="dialog" aria-modal="true" aria-labelledby="mc-cart-t">'+
  '<div class="mc-cart__cab"><h2 id="mc-cart-t" tabindex="-1">Tu carrito</h2><span class="mc-cart__n"></span><button type="button" class="mc-cart__x" data-cerrar aria-label="Cerrar carrito">'+X+'</button></div>'+
  '<div class="mc-cart__lista"><p class="mc-cart__cargando">Cargando…</p></div>'+
  '<div class="mc-cart__pie"><div class="mc-cart__sub"><span>Subtotal</span><b></b></div><p class="mc-cart__nota">Despacho se calcula al pagar.</p><a class="mc-cart__pagar" href="/cart">Ir a pagar</a><button type="button" class="mc-cart__seguir" data-cerrar>Seguir comprando</button></div></section>';
 var lista=raiz.querySelector('.mc-cart__lista'),pie=raiz.querySelector('.mc-cart__pie'),nU=raiz.querySelector('.mc-cart__n'),subB=raiz.querySelector('.mc-cart__sub b'),pagar=raiz.querySelector('.mc-cart__pagar'),panel=raiz.querySelector('.mc-cart__p');

 function ubicar(){
  var h=d.querySelector('header .header, header')||d.querySelector('header'),hb=h?h.getBoundingClientRect().bottom:72;
  var ic=d.querySelector('header [data-bs-target="#sidebar-cart"]'),r=ic&&ic.getBoundingClientRect(),W=d.documentElement.clientWidth;
  var top=Math.max(56,Math.round(hb)+(W<576?8:12));raiz.style.setProperty('--mc-cart-top',top+'px');
  if(W<576){raiz.style.setProperty('--mc-cart-r','12px');raiz.style.setProperty('--mc-cart-pico',(r&&r.width?Math.max(16,Math.round(W-12-(r.left+r.width/2)-7)):24)+'px');return}
  var der=r&&r.width?Math.max(16,Math.round(W-r.right-12)):24;raiz.style.setProperty('--mc-cart-r',der+'px');
  raiz.style.setProperty('--mc-cart-pico',(r&&r.width?Math.max(18,Math.round(W-der-(r.left+r.width/2)-7)):24)+'px');
 }
 function contador(n){if(typeof window.updateHeaderCartCounter==='function'){try{updateHeaderCartCounter(n);return}catch(e){}}d.querySelectorAll('.theme-cart-counter,.header__counter-wrapper .header__text--counter').forEach(function(e){e.textContent=n})}

 function lineas(c){
  var o=orden(),ps=(c&&c.products||[]).slice();
  ps.forEach(function(p){if(o.indexOf(p.variant_id)<0)o.push(p.variant_id)});guardaOrden(o);
  return ps.sort(function(a,b){return o.indexOf(a.variant_id)-o.indexOf(b.variant_id)});
 }
 function meta(p){var f='',m='';(p.options||[]).forEach(function(o){if(esFmt(o.value))f=fmtC(o.value);else if(o.value)m=molC(o.value)});return [f,m].filter(Boolean).join(' · ')}
 function img(p){var i=p.image||{};return i.id?'https://cdnx.jumpseller.com/micelio-cafe/image/'+i.id+'/resize/180/216':(i.url||'')}
 function pintar(c,aviso){
  cart=c;var ps=lineas(c),n=c&&c.products_count||0;
  nU.textContent=n?(n+(n===1?' unidad':' unidades')):'';contador(n);
  if(!ps.length){lista.innerHTML='<div class="mc-cart__vacio">Tu carrito está vacío.<br><a href="/cafes">Elegir café</a></div>';pie.hidden=true;raiz.classList.remove('is-ed');return}
  pie.hidden=false;subB.textContent=pesos(c.subtotal_with_discount!=null?c.subtotal_with_discount:c.subtotal);
  if(c.checkout_url)pagar.href=c.checkout_url;
  lista.innerHTML=ps.map(function(p){var me=meta(p),ed=(p.options||[]).length>0;
   return '<article class="mc-cart__it" data-id="'+p.id+'" data-vid="'+p.variant_id+'">'+
    '<a class="mc-cart__img" href="/'+esc(p.url)+'" tabindex="-1" aria-hidden="true">'+(img(p)?'<img src="'+esc(img(p))+'" alt="" loading="lazy">':'')+'</a>'+
    '<div class="mc-cart__info"><div class="mc-cart__l1"><a class="mc-cart__nom" href="/'+esc(p.url)+'">'+esc(p.original_name||p.name)+'</a><b class="mc-cart__pr">'+esc(p.subtotal_with_discount_formatted||pesos(p.price*p.qty))+'</b></div>'+
    (me||ed?'<div class="mc-cart__l2"><span class="mc-cart__meta">'+esc(me)+'</span>'+(ed?'<button type="button" class="mc-cart__cambiar" aria-expanded="false">Cambiar</button>':'')+'</div>':'')+
    '<div class="mc-cart__l3"><div class="mc-cart__q" role="group" aria-label="Cantidad de '+esc(p.original_name||p.name)+'"><button type="button" data-q="-1" aria-label="Quitar uno">−</button><output>'+p.qty+'</output><button type="button" data-q="1" aria-label="Sumar uno">+</button></div><button type="button" class="mc-cart__del">Eliminar</button></div></div>'+
    '<div class="mc-cart__ed" hidden></div>'+
    (aviso&&aviso==p.variant_id?'<p class="mc-cart__aviso" role="status">Cambio guardado</p>':'')+'</article>'}).join('');
  raiz.classList.remove('is-ed');
  if(aviso)setTimeout(function(){var a=lista.querySelector('.mc-cart__aviso');if(a)a.remove()},2600);
  ps.forEach(function(p){if((p.options||[]).length)pagina(p.url).catch(function(){})});
 }
 function cargar(aviso,c){if(c&&c.products&&c.products_count!=null){pintar(c,aviso);return}J.getCart({callback:function(r){pintar(r,aviso)}})}
 function linea(id){return (cart&&cart.products||[]).filter(function(p){return p.id==id})[0]}

 function abrir(desde){
  volver=desde||d.activeElement;ubicar();raiz.hidden=false;abierto=true;d.documentElement.classList.add('mc-cart-abierto');
  requestAnimationFrame(function(){requestAnimationFrame(function(){raiz.classList.add('is-on')})});
  cargar();raiz.querySelector('#mc-cart-t').focus({preventScroll:true});
 }
 function cerrar(){
  if(!abierto)return;abierto=false;raiz.classList.remove('is-on');d.documentElement.classList.remove('mc-cart-abierto');
  var fin=function(){if(!abierto)raiz.hidden=true};if(matchMedia('(prefers-reduced-motion: reduce)').matches)fin();else setTimeout(fin,240);
  if(volver&&volver.isConnected)try{volver.focus({preventScroll:true})}catch(e){}
 }

 /* Edición en el mismo panel */
 function editar(it){
  var p=linea(it.getAttribute('data-id'));if(!p)return;
  raiz.querySelectorAll('.mc-cart__it.is-ed').forEach(function(o){if(o!==it)cancelar(o)});
  var ed=it.querySelector('.mc-cart__ed');ed.hidden=false;ed.innerHTML='<p class="mc-cart__cargando">Cargando opciones…</p>';
  it.classList.add('is-ed');raiz.classList.add('is-ed');it.querySelector('.mc-cart__cambiar').setAttribute('aria-expanded','true');
  pagina(p.url).then(function(pg){
   var x=variante(pg,p.variant_id),fid=valDe(x,pg.fmt),mid=valDe(x,pg.mol),k='e'+p.id,h='';
   function grupo(op,nom,cual,sel,corta){return '<fieldset class="mc-cart__g"><legend>'+nom+'</legend><div class="mc-cart__ops">'+op.orden.map(function(id){return '<label class="mc-cart__op"><input type="radio" name="'+k+cual+'" value="'+id+'"'+(id==sel?' checked':'')+'><span>'+esc(corta(op.vals[id]))+'</span></label>'}).join('')+'</div></fieldset>'}
   if(pg.fmt)h+=grupo(pg.fmt,'Formato','f',fid,fmtC);if(pg.mol)h+=grupo(pg.mol,'Molienda','m',mid,molC);
   if(!h){ed.innerHTML='<p class="mc-cart__cargando">Este producto no tiene opciones.</p>';return}
   ed.innerHTML=h+'<div class="mc-cart__acc"><button type="button" class="mc-cart__ok">Guardar cambios</button><button type="button" class="mc-cart__no">Cancelar</button></div>';
   it._pg=pg;revisar(it);var c=ed.querySelector('input:checked');if(c)c.focus({preventScroll:true});
  },function(){ed.innerHTML='<p class="mc-cart__cargando">No se pudieron cargar las opciones. <a href="/'+esc(p.url)+'">Abrir el café</a></p>'});
 }
 function sel(it,c){var r=it.querySelector('input[name="e'+it.getAttribute('data-id')+c+'"]:checked');return r?r.value:null}
 function revisar(it){
  var pg=it._pg,p=linea(it.getAttribute('data-id'));if(!pg||!p)return;var f=sel(it,'f');
  if(pg.fmt&&pg.mol)it.querySelectorAll('input[name$="m"]').forEach(function(r){r.disabled=!buscar(pg,f,r.value)});
  var x=buscar(pg,f,sel(it,'m'));it.querySelector('.mc-cart__pr').textContent=x?pesos(x.variant.price*p.qty):'—';
  var ok=it.querySelector('.mc-cart__ok');if(ok)ok.disabled=!x;
 }
 function cancelar(it){
  var p=linea(it.getAttribute('data-id'));it.classList.remove('is-ed');var ed=it.querySelector('.mc-cart__ed');ed.hidden=true;ed.innerHTML='';
  var b=it.querySelector('.mc-cart__cambiar');if(b)b.setAttribute('aria-expanded','false');
  if(p)it.querySelector('.mc-cart__pr').textContent=p.subtotal_with_discount_formatted||pesos(p.price*p.qty);
  if(!raiz.querySelector('.mc-cart__it.is-ed'))raiz.classList.remove('is-ed');
 }
 function fallo(it,msg){it.classList.remove('is-busy');var ed=it.querySelector('.mc-cart__ed');var e=d.createElement('p');e.className='mc-cart__aviso';e.textContent=msg||'No se pudo guardar. Intenta de nuevo';(ed&&!ed.hidden?ed:it).appendChild(e);setTimeout(function(){e.remove()},2600)}
 function guardar(it){
  var pg=it._pg,p=linea(it.getAttribute('data-id'));if(!pg||!p)return;
  var x=buscar(pg,sel(it,'f'),sel(it,'m'));if(!x)return;
  if(x.variant.id==p.variant_id){cancelar(it);return}
  var o={};if(pg.fmt)o[pg.fmt.id]=+sel(it,'f');if(pg.mol)o[pg.mol.id]=+sel(it,'m');
  it.classList.add('is-busy');
  var ord=orden(),i=ord.indexOf(p.variant_id),nv=x.variant.id;if(i>=0){var j=ord.indexOf(nv);if(j>=0)ord.splice(j,1);ord.splice(ord.indexOf(p.variant_id),1,nv)}guardaOrden(ord);
  try{J.addProductToCart(p.product_id,p.qty,o,{callback:function(r){
   var bien=r&&!r.status&&!r.error&&!r.errors&&r.products_count!=null;if(!bien){fallo(it);cargar();return}
   J.updateCart(p.id,0,{callback:function(c){cargar(nv,c)}});
  }})}catch(e){fallo(it)}
 }
 function cantidad(it,dq){
  var p=linea(it.getAttribute('data-id'));if(!p)return;var q=Math.max(0,Math.min(50,p.qty+dq));if(q===p.qty)return;
  it.classList.add('is-busy');it.querySelector('output').textContent=q;
  try{J.updateCart(p.id,q,{callback:function(c){cargar(null,c)}})}catch(e){fallo(it);cargar()}
 }

 raiz.addEventListener('click',function(e){
  if(e.target.closest('[data-cerrar]')){cerrar();return}
  var it=e.target.closest('.mc-cart__it');if(!it)return;
  if(e.target.closest('.mc-cart__cambiar'))editar(it);
  else if(e.target.closest('.mc-cart__no'))cancelar(it);
  else if(e.target.closest('.mc-cart__ok'))guardar(it);
  else if(e.target.closest('.mc-cart__del'))cantidad(it,-1e3);
  else{var q=e.target.closest('[data-q]');if(q)cantidad(it,+q.getAttribute('data-q'))}
 });
 raiz.addEventListener('change',function(e){var it=e.target.closest('.mc-cart__it');if(it)revisar(it)});
 d.addEventListener('keydown',function(e){
  if(!abierto)return;
  if(e.key==='Escape'){var ed=raiz.querySelector('.mc-cart__it.is-ed');if(ed)cancelar(ed);else cerrar();e.preventDefault();return}
  if(e.key==='Tab'){var f=[].filter.call(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):checked,[tabindex="0"]'),function(x){return x.offsetParent!==null});if(!f.length)return;
   if(e.shiftKey&&d.activeElement===f[0]){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&d.activeElement===f[f.length-1]){f[0].focus();e.preventDefault()}}
 });
 addEventListener('resize',function(){if(abierto)ubicar()});

 /* Toda apertura de la barra del tema (ícono del carrito, después de agregar) abre este panel */
 d.addEventListener('show.bs.offcanvas',function(e){if(e.target&&e.target.id==='sidebar-cart'){e.preventDefault();if(abierto)cargar();else abrir(d.querySelector('header [data-bs-target="#sidebar-cart"]'))}},true);
 function montar(){d.body.appendChild(raiz)}
 if(d.body)montar();else d.addEventListener('DOMContentLoaded',montar);
 window.mcCarritoAbrir=abrir;
})();
