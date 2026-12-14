/* FICHA RÁPIDA 14 dic: "Agregar" del catálogo abre una ficha rápida en ventana (escritorio) u hoja desde abajo (celular).
   Complementa micelio-catalogo-js (no lo modifica): intercepta el clic en .mc-e-agregar y en "Agregar al carro" de la ficha técnica.
   Formatos, moliendas, precios y ficha se leen de la página de cada café. Carro: Jumpseller.addProductToCart + aviso nativo del tema. */
(function(){
if(window.mcFichaRapida||!document.querySelector('.mc-cat .mc-card[data-slug]'))return;window.mcFichaRapida=true;
var d=document,quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tx(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
function pesos(n){return '$'+Math.round(n).toLocaleString('es-CL')}
function corto(f){return f.replace(/\s*grs?$/i,' g').replace(/^1\s*kilo$/i,'1 kg')}
var CARRO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.1 10.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.5-1.2L20.6 8H6.1"/><circle cx="9.6" cy="19.4" r="1.4"/><circle cx="16.9" cy="19.4" r="1.4"/></svg>';
var TAZA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.8 1 .8 1.8 0 3M12 3.5c-.8 1 .8 1.8 0 3"/></svg>';
/* dibujos de molienda (mismos de la ficha de producto) */
function dots(n,r,seed){var s='',k=seed;for(var i=0;i<n;i++){k=(k*9301+49297)%233280;var v=k/233280;k=(k*9301+49297)%233280;var u=k/233280;var y=13+Math.sqrt(v)*15;var h=(y-11)*0.85+1.5;var x=17+(u*2-1)*h;s+='<circle class="g" style="animation-delay:'+(i*25)+'ms" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'"/>'}return s}
function chunks(){var p=[[8,26],[17,27],[25,23],[12,18],[21,16],[27,11],[10,10]],s='';p.forEach(function(q,i){s+='<path class="g" style="animation-delay:'+(i*40)+'ms" d="M'+(q[0]-3)+' '+q[1]+'l2-3 3.5 .5 1.2 3-2.4 2.6-3.4-.6z"/>'});return s}
var MOL={fino:{svg:dots(40,.95,7),hint:'Espresso y moka'},medio:{svg:dots(18,1.6,3),hint:'V60, Chemex y AeroPress'},grueso:{svg:chunks(),hint:'Prensa francesa'},grano:{svg:'<g class="g"><ellipse cx="17" cy="19" rx="7.5" ry="10.5" transform="rotate(28 17 19)"/></g><path class="ln" style="stroke:#fff" d="M12.5 11.5c4 3 1.5 7.5 4.5 9.5s1.8 6.5 4.6 7.6"/>',hint:'Muélelo en casa justo antes de preparar'}};
function molKey(t){t=t.toLowerCase();if(/entero|grano/.test(t))return'grano';if(/fino/.test(t))return'fino';if(/medio/.test(t))return'medio';if(/grueso/.test(t))return'grueso';return null}
function molCorta(m){m=m.replace(/^molido\s+/i,'').toLowerCase();return m.charAt(0).toUpperCase()+m.slice(1)}
/* datos de la página del café */
var pags={},listos={};
function pagina(slug){if(!pags[slug])pags[slug]=fetch('/'+slug,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(html){var i=html.indexOf('[{"variant":'),v=[];if(i>=0){var dd=0,j=i;for(;j<html.length;j++){var c=html[j];if(c==='[')dd++;else if(c===']'){dd--;if(!dd)break}}try{v=JSON.parse(html.slice(i,j+1))}catch(e){}}var r={v:v,doc:new DOMParser().parseFromString(html,'text/html')};listos[slug]=r;return r});pags[slug].catch(function(){delete pags[slug]});return pags[slug]}
function opciones(v){var ops={};v.forEach(function(x){(x.values||[]).forEach(function(o){var k=o.value.option;(ops[k]=ops[k]||{id:k,vals:{},orden:[]});if(!ops[k].vals[o.value.id]){ops[k].vals[o.value.id]=o.value.name;ops[k].orden.push(o.value.id)}})});
 var l=Object.keys(ops).map(function(k){return ops[k]});
 var fmt=l.filter(function(o){return o.orden.some(function(id){return /\d\s*(grs?|g|kilos?|kg)\b/i.test(o.vals[id])})})[0],mol=l.filter(function(o){return o!==fmt})[0];
 function precio(fid){var p=1e12;v.forEach(function(x){if((x.values||[]).some(function(o){return o.value.id==fid}))p=Math.min(p,x.variant.price)});return p}
 return {fmt:fmt,mol:mol,fmts:fmt?fmt.orden.map(function(id){return {id:id,n:fmt.vals[id],p:precio(id)}}).sort(function(a,b){return a.p-b.p}):[],mols:mol?mol.orden.map(function(id){return {id:id,n:mol.vals[id]}}):[],pid:v[0]&&v[0].variant.product_id}}
/* ventana */
var dlg=d.createElement('dialog');dlg.className='mc-fr';dlg.setAttribute('aria-labelledby','mc-fr-t');
dlg.innerHTML='<button type="button" class="mc-fr__x" aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><figure class="mc-fr__foto"></figure><div class="mc-fr__col"><div class="mc-fr__in"></div><div class="mc-fr__pie"><div class="mc-fr__qty" role="group" aria-label="Cantidad"><button type="button" data-q="-1" aria-label="Quitar uno">−</button><output aria-live="polite">1</output><button type="button" data-q="1" aria-label="Sumar uno">+</button></div><button type="button" class="mc-fr__ok">'+CARRO+'<span class="mc-fr__ok-t">Agregar al carro</span></button></div></div>';
d.body.appendChild(dlg);
var foto=dlg.querySelector('.mc-fr__foto'),inn=dlg.querySelector('.mc-fr__in'),qo=dlg.querySelector('output'),ok=dlg.querySelector('.mc-fr__ok'),okT=dlg.querySelector('.mc-fr__ok-t');
var act=null,volver=null,qty=1;
function precioSel(){var r=dlg.querySelector('input[name="mc-fr-f"]:checked');return r?+r.getAttribute('data-precio'):0}
function pinta(){var p=precioSel();okT.textContent='Agregar al carro'+(p?' · '+pesos(p*qty):'');var pp=dlg.querySelector('.mc-fr__p b');if(pp&&p)pp.textContent=pesos(p);var f=dlg.querySelector('input[name="mc-fr-f"]:checked'),fs=dlg.querySelector('.mc-fr__p small');if(f&&fs)fs.textContent='· '+corto(f.getAttribute('data-n'))}
function hint(){var h=dlg.querySelector('.mc-fr__hint'),m=dlg.querySelector('input[name="mc-fr-m"]:checked');if(!h)return;var k=m&&molKey(m.getAttribute('data-n'));h.innerHTML=k?TAZA+'<span><b>'+esc(molCorta(m.getAttribute('data-n')))+':</b> '+MOL[k].hint+'</span>':''}
function abrir(card,desde){
 var slug=card.getAttribute('data-slug'),n=tx(card.querySelector('.mc-card__n')),sub=tx(card.querySelector('.mc-e-sub')),im=card.querySelector('.mc-card__img img'),src=im?(im.currentSrc||im.src):'';
 var chips=[].map.call(card.querySelectorAll('.mc-e-chips li'),tx);
 act={card:card,slug:slug,n:n,op:null};volver=desde;qty=1;qo.textContent='1';ok.disabled=false;ok.classList.remove('is-ok');okT.textContent='Agregar al carro';
 foto.innerHTML=src?'<img src="'+esc(src)+'" alt="'+esc(n)+'">':'';
 inn.innerHTML='<div class="mc-fr__cab">'+(src?'<span class="mc-fr__mini" style="background-image:url(\''+esc(src)+'\')" aria-hidden="true"></span>':'')+'<div><p class="mc-fr__k">'+esc(sub)+'</p><h2 class="mc-fr__t" id="mc-fr-t" tabindex="-1">'+esc(n)+'</h2><p class="mc-fr__p"><b></b><small></small></p></div></div><p class="mc-fr__carga">Cargando formatos…</p>';
 if(!dlg.open){dlg.showModal();d.documentElement.classList.add('mc-fr-sin-scroll')}
 inn.scrollTop=0;dlg.querySelector('#mc-fr-t').focus({preventScroll:true});
 var pintar=function(pg){if(!act||act.card!==card)return;var op=opciones(pg.v);act.op=op;var h='';
  if(op.fmts.length)h+='<fieldset class="mc-fr__g"><legend class="mc-fr__l">'+'Formato'+'</legend><div class="mc-fr__ops mc-fr__ops--fmt">'+op.fmts.map(function(f,i){return '<label class="mc-fr__op"><input type="radio" name="mc-fr-f" value="'+f.id+'" data-precio="'+f.p+'" data-n="'+esc(f.n)+'"'+(i?'':' checked')+'><span>'+esc(corto(f.n))+'</span></label>'}).join('')+'</div></fieldset>';
  if(op.mols.length){var def=op.mols.filter(function(m){return molKey(m.n)==='grano'})[0]||op.mols[0];
   h+='<fieldset class="mc-fr__g"><legend class="mc-fr__l">Molienda</legend><div class="mc-fr__ops mc-fr__ops--mol">'+op.mols.map(function(m){var k=molKey(m.n);return '<label class="mc-fr__op"><input type="radio" name="mc-fr-m" value="'+m.id+'" data-n="'+esc(m.n)+'"'+(m===def?' checked':'')+'><span>'+(k?'<svg class="mc-mol-ic" viewBox="0 0 34 34" aria-hidden="true">'+MOL[k].svg+'</svg>':'')+esc(molCorta(m.n))+'</span></label>'}).join('')+'</div><p class="mc-fr__hint" aria-live="polite"></p></fieldset>'}
  var f=pg.doc.querySelector('.mc-ficha'),notas=f?[].map.call(f.querySelectorAll('.mc-ficha-notas li'),tx).filter(Boolean):chips;
  var perfil=f?[].map.call(f.querySelectorAll('.mc-ficha-perfil > div'),function(x){return [tx(x.querySelector('dt')),tx(x.querySelector('dd'))]}).filter(function(p){return p[0]&&p[1]}):[];
  var tabla=f?[].map.call(f.querySelectorAll('.mc-ficha-tabla tr'),function(r){return [tx(r.querySelector('th')),tx(r.querySelector('td'))]}).filter(function(p){return p[0]&&p[1]}):[];
  var se=f&&f.querySelector('.mc-ficha-sello'),sello=se?[].map.call(se.children.length?se.children:[se],tx).join(' '):'',sm=sello.match(/^\s*([\d.,+]+)\s*(.*)$/);
  foto.querySelector('.mc-fr__sello')&&foto.querySelector('.mc-fr__sello').remove();
  if(sm)foto.insertAdjacentHTML('beforeend','<span class="mc-fr__sello" aria-label="Puntaje '+esc(sello)+'"><b>'+esc(sm[1])+'</b><small>'+esc(sm[2]||'SCA')+'</small></span>');
  h+='<div class="mc-fr__ficha">'+(notas.length?'<ul class="mc-fr__chips" aria-label="Notas de sabor">'+notas.map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul>':'')+
   (perfil.length?'<dl class="mc-fr__perfil">'+perfil.map(function(p){return '<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd></div>'}).join('')+'</dl>':'')+
   (tabla.length?'<details class="mc-fr__mas"><summary>Ficha técnica</summary><dl class="mc-fr__tabla">'+tabla.map(function(p){return '<dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd>'}).join('')+'</dl></details>':'')+
   '<a class="mc-fr__link" href="/'+esc(slug)+'">Ver página del café <span aria-hidden="true">→</span></a></div>';
  inn.querySelector('.mc-fr__carga').outerHTML=h;pinta();hint();
 };
 if(listos[slug])pintar(listos[slug]);else pagina(slug).then(pintar,function(){if(act&&act.card===card){var c=inn.querySelector('.mc-fr__carga');if(c)c.innerHTML='No se pudo cargar. <a href="/'+esc(slug)+'">Abrir la página del café</a>'}});
}
function cerrar(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',function(){d.documentElement.classList.remove('mc-fr-sin-scroll');if(volver&&volver.isConnected)volver.focus({preventScroll:true});act=null});
dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.mc-fr__x')){cerrar();return}var q=e.target.closest('[data-q]');if(q){qty=Math.max(1,Math.min(20,qty+ +q.getAttribute('data-q')));qo.textContent=qty;pinta();return}if(e.target.closest('.mc-fr__ok'))agregar()});
dlg.addEventListener('change',function(e){if(e.target.name==='mc-fr-f')pinta();if(e.target.name==='mc-fr-m')hint()});
function agregar(){
 if(!act||ok.disabled)return;var op=act.op,o={};
 if(!op||!op.pid||!window.Jumpseller||!Jumpseller.addProductToCart){location.href='/'+act.slug;return}
 var f=dlg.querySelector('input[name="mc-fr-f"]:checked'),m=dlg.querySelector('input[name="mc-fr-m"]:checked');
 if(op.fmt&&f)o[op.fmt.id]=+f.value;if(op.mol&&m)o[op.mol.id]=+m.value;
 var n=act.n,antes=okT.textContent;ok.disabled=true;okT.textContent='Agregando…';
 function fin(bien,msg){ok.disabled=false;if(bien){ok.classList.add('is-ok');okT.textContent='Agregado al carro ✓';setTimeout(function(){ok.classList.remove('is-ok');cerrar()},1000)}else{okT.textContent=msg||'No se pudo agregar. Intenta de nuevo';setTimeout(function(){okT.textContent=antes},2600)}}
 try{Jumpseller.addProductToCart(op.pid,qty,o,{callback:function(data){var bien=data&&!data.status&&!data.error&&!data.errors&&data.products_count!=null;
  if(bien){if(typeof window.normalAddToCartCallback==='function'){try{normalAddToCartCallback(data,n,qty)}catch(e){}}else if(typeof window.updateHeaderCartCounter==='function'){try{updateHeaderCartCounter(data.products_count)}catch(e){}}fin(true)}
  else{var msg=data&&(data.message||(data.errors&&[].concat(data.errors)[0]));fin(false,typeof msg==='string'&&msg.length<90?msg:'')}}})}catch(e){fin(false)}
}
/* precarga: los datos de cada café se leen al cargar la página, para que la ficha abra al instante */
(function(){var sl=[].map.call(d.querySelectorAll('.mc-cat .mc-card[data-slug]'),function(c){return c.getAttribute('data-slug')}).filter(function(x,i,a){return a.indexOf(x)===i}),i=0;
 function sig(){if(i>=sl.length)return;var x=sl[i++];pagina(x).then(sig,sig)}
 function go(){sig();sig()}
 if(d.readyState==='complete')setTimeout(go,300);else addEventListener('load',function(){setTimeout(go,300)})})();
d.addEventListener('pointerover',function(e){var c=e.target.closest&&e.target.closest('.mc-cat .mc-card[data-slug]');if(c)pagina(c.getAttribute('data-slug'))},{passive:true});
/* intercepta antes que el catálogo */
d.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.mc-cat .mc-e-agregar');
 var fc=e.target.closest&&e.target.closest('.mc-e-ficha__carro');
 if(!b&&!fc)return;
 var card=b?b.closest('.mc-card'):null;
 if(fc){var fd=fc.closest('dialog');var t=fd&&tx(fd.querySelector('.mc-e-ficha__t'));card=[].filter.call(d.querySelectorAll('.mc-cat .mc-card[data-slug]'),function(c){return tx(c.querySelector('.mc-card__n'))===t})[0];if(fd&&fd.open)fd.close()}
 if(!card)return;
 e.preventDefault();e.stopImmediatePropagation();
 [].forEach.call(d.querySelectorAll('.mc-e-q:not([hidden])'),function(q){q.hidden=true});var v=d.querySelector('.mc-e-velo');if(v)v.hidden=true;
 abrir(card,b||card.querySelector('.mc-e-agregar'));
},true);
})();
