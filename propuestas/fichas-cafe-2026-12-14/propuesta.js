/* Propuestas fichas de café (14-dic). Maqueta: se inyecta en la página publicada sin guardar.
   window.MC_PROP = 'A' (pestañas) | 'B' (de un vistazo) | 'C' (recorrido del grano). */
(function(){
var P=(window.MC_PROP||'A').toUpperCase(), d=document;
var css=`
/* ---- común ---- */
html body:has(.product-page) #theme-section-breadcrumbs{display:none!important}
html body .product-page product-attributes.product-attributes{display:none!important}
html body .product-page{padding-top:28px!important;padding-bottom:40px!important}
@media (min-width:768px){html body .product-page .product-gallery{position:sticky;top:104px;align-self:flex-start}}
html body .product-page .product-page__info>*{margin-bottom:0}
html body .product-page .product-price{margin:6px 0 14px!important}
html body .product-page .product-options__title{font:700 11px/1 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#667667;margin:0 0 8px}
html body .product-page .product-options__fieldset{margin:0 0 16px}
html body .product-page .product-options__group{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;align-items:stretch!important}
html body .product-page .product-options__group>label{width:auto!important;max-width:none!important;flex:none!important}
html body .product-page .mc-tam .product-options__group{grid-template-columns:repeat(3,1fr)}
html body .product-page label.product-options__selector{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:76px;padding:10px 6px!important;margin:0!important;border:1px solid #cfd4cb!important;border-radius:14px!important;background:#fff!important;color:#39433A!important;font:600 12.5px/1.2 Lato,sans-serif!important;text-transform:none!important;transition:border-color .2s,background .2s,transform .2s;cursor:pointer}
html body .product-page label.product-options__selector::before{display:none!important}
html body .product-page label.product-options__selector:hover{border-color:#667667!important;transform:translateY(-1px)}
html body .product-page label.product-options__selector:has(input:checked){background:#39433A!important;border-color:#39433A!important;color:#fff!important}
html body .product-page label.product-options__selector:has(input:focus-visible){outline:2px solid #A84A35;outline-offset:2px}
.mc-mol-ic{width:40px;height:40px;display:block}
.mc-mol-ic circle,.mc-mol-ic path,.mc-mol-ic ellipse{fill:currentColor}
.mc-mol-ic .ln{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round}
label:has(input:checked) .mc-mol-ic .g{animation:mcCae .55s cubic-bezier(.3,1.4,.5,1) both}
label:hover .mc-mol-ic .g{animation:mcTiembla .6s ease-in-out}
@keyframes mcCae{from{transform:translateY(-7px);opacity:0}to{transform:none;opacity:1}}
@keyframes mcTiembla{0%,100%{transform:none}30%{transform:translate(.6px,-.8px)}60%{transform:translate(-.6px,.5px)}}
.mc-bolsa-ic{display:block;transform-origin:50% 100%;transition:transform .3s}
label:has(input:checked) .mc-bolsa-ic{animation:mcBolsa .5s ease both}
@keyframes mcBolsa{0%{transform:scale(.85)}60%{transform:scale(1.06)}100%{transform:none}}
.mc-mol-hint{display:flex;align-items:center;gap:8px;margin:10px 2px 0;font:400 13px/1.35 Lato,sans-serif;color:#515E52}
.mc-mol-hint b{color:#39433A}
.mc-mol-hint svg{flex:none;color:#A84A35}
html body .product-page .product-page__subtitle{display:none!important}
html body .product-page .product-page__description{border:0!important;margin-top:4px!important;padding-top:0!important}
html body .product-page product-form.product-form{margin-bottom:0!important}
html body .product-page .product-page__body>.mc-ficha{margin-top:0!important}
.mc-d-dup,.mc-d-vacio{display:none!important}
.mc-d-lead{display:none!important} /* pedido del dueño 14-dic: "saca el texto"; queda en el HTML */
.mc-d-lead-old{font:400 17px/1.55 Lato,sans-serif!important;color:#39433A!important;margin:0 0 14px!important}
.mc-d-lead strong,.mc-d-lead b{font-weight:700}
html body .product-page .mc-ficha-head .mc-ficha-eyebrow,html body .product-page .mc-ficha-head h3{display:none!important}
html body .product-page .mc-ficha-head{position:absolute;margin:0!important}
.mc-sello-h1{display:inline-flex!important;flex-direction:column;align-items:center;justify-content:center;vertical-align:middle;margin-left:16px;width:78px;height:78px;border-radius:50%;background:#39433A!important;color:#fff!important;border:0!important;position:relative;top:-6px;box-shadow:inset 0 0 0 3px #39433A,inset 0 0 0 4px rgba(238,240,236,.55),0 6px 18px rgba(57,67,58,.22);animation:mcSello .7s cubic-bezier(.3,1.4,.5,1) both}
.mc-sello-h1 b{font:900 30px/1 Lato,sans-serif!important;color:#fff!important;letter-spacing:-.01em}.mc-sello-h1 small{font:700 8px/1 Lato,sans-serif!important;letter-spacing:.2em;text-transform:uppercase;color:#EEF0EC!important;margin-top:4px;opacity:.9}
@keyframes mcSello{from{transform:scale(.6) rotate(-12deg);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.mc-sello-h1{animation:none!important}}
html body .product-page .mc-ficha-notas{margin:0 0 14px!important}
html body .product-page .product-page__description{padding-top:16px!important}
html body .product-page .mc-ficha-frescura{margin-top:16px!important;padding:12px 16px!important}
.mc-d-extra{margin:10px 0 0;border-top:1px solid #dfe3db;padding-top:8px}
.mc-d-extra summary{cursor:pointer;font:700 12px/1 Lato,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#515E52;list-style:none;padding:8px 0}
.mc-d-extra summary::after{content:" +";color:#A84A35}
.mc-d-extra[open] summary::after{content:" –"}
.mc-d-extra p{font-size:14.5px!important;line-height:1.6!important;color:#515E52!important}
html body .product-page ul.mc-chips{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:6px;margin:0 0 14px!important;padding:0!important;list-style:none!important}
html body .product-page ul.mc-chips>li{display:inline-block!important;flex:none!important;margin:0!important;width:auto!important;list-style:none!important;border:1px solid #cfd4cb;border-radius:99px;padding:5px 12px;font:600 12.5px/1 Lato,sans-serif;color:#39433A;background:#fff}
/* ---- A: pestañas ---- */
.mc-tabs{margin:4px 0 0}
.mc-tabs [role=tablist]{display:flex;gap:4px;border-bottom:1px solid #d6dbd2;margin-bottom:14px}
.mc-tabs [role=tab]{appearance:none;border:0;background:none;padding:10px 14px;font:700 13px/1 Lato,sans-serif;color:#667667;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer}
.mc-tabs [role=tab][aria-selected=true]{color:#39433A;border-bottom-color:#A84A35}
.mc-tabs [role=tabpanel]{animation:mcFade .35s ease}
.mc-tabs [role=tabpanel][hidden]{display:none}
@keyframes mcFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
html body .product-page .mc-tabs .mc-ficha-perfil{margin:0!important}
html body .product-page .mc-tabs table.mc-ficha-tabla{margin:0!important}
html body .product-page .mc-tabs .mc-ficha-eyebrow{display:none!important}
/* ---- B y C: mosaico / recorrido ---- */
.mc-vist{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 14px}
.mc-vist div{background:#fff;border:1px solid #e1e5dd;border-radius:14px;padding:12px 10px 11px;text-align:left}
.mc-vist svg{color:#A84A35;display:block;margin-bottom:8px}
.mc-vist small{display:block;font:700 10px/1 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#667667;margin-bottom:5px}
.mc-vist b{display:block;font:600 13.5px/1.3 Lato,sans-serif;color:#39433A}
.mc-mas{margin:0;border:1px solid #d6dbd2;border-radius:14px;background:#fff;padding:0 14px}
.mc-mas>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;padding:13px 0;font:700 13px/1 Lato,sans-serif;color:#39433A}
.mc-mas>summary::after{content:"+";font-size:18px;color:#A84A35;transition:transform .25s}
.mc-mas[open]>summary::after{transform:rotate(45deg)}
.mc-mas>div{padding:0 0 14px}
html body .product-page .mc-mas .mc-ficha-eyebrow{margin-top:12px!important}
html body .product-page ol.mc-ruta{position:relative;display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:4px;margin:6px 0 18px!important;padding:0!important;list-style:none!important}
html body .product-page ol.mc-ruta>li{margin:0!important;padding:0!important;list-style:none!important;width:auto!important}
html body .product-page ol.mc-ruta>li::before,html body .product-page ol.mc-ruta>li::marker{content:none!important}
.mc-ruta::before{content:"";position:absolute;left:10%;right:10%;top:21px;border-top:1.5px dashed #9CA195}
.mc-ruta li{position:relative;text-align:center;font:400 12px/1.3 Lato,sans-serif;color:#515E52}
.mc-ruta i{display:grid;place-items:center;width:42px;height:42px;margin:0 auto 8px;border-radius:50%;background:#39433A;color:#fff;font-style:normal;transition:transform .3s,background .3s}
.mc-ruta li:last-child i{background:#A84A35}
.mc-ruta li:hover i{transform:translateY(-3px)}
.mc-ruta small{display:block;font:700 9.5px/1 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#667667;margin-bottom:3px}
.mc-ruta b{font-weight:600;color:#39433A}
.mc-rec-seg{display:flex;gap:6px;margin:0 0 10px}
.mc-rec-seg button{flex:1;appearance:none;border:1px solid #cfd4cb;background:#fff;border-radius:99px;padding:9px 6px;font:700 12.5px/1 Lato,sans-serif;color:#39433A;cursor:pointer}
.mc-rec-seg button[aria-pressed=true]{background:#39433A;color:#fff;border-color:#39433A}
html body .product-page .mc-rec-solo details.mc-ficha-recetas{display:none}
html body .product-page .mc-rec-solo details.mc-ficha-recetas.is-on{display:block}
html body .product-page .mc-rec-solo details.mc-ficha-recetas>summary{display:none}
@media (max-width:767.98px){
 html body .product-page{padding-top:12px!important}
 html body .product-page .product-options__group{grid-template-columns:repeat(4,1fr);gap:6px}
 html body .product-page label.product-options__selector{min-height:68px;font-size:11.5px!important;border-radius:12px!important}
 .mc-mol-ic{width:32px;height:32px}
 .mc-vist{grid-template-columns:repeat(2,1fr)}
 html body .product-page ol.mc-ruta{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:0;margin-right:-16px!important;padding-right:16px!important;scrollbar-width:none}
 html body .product-page ol.mc-ruta>li{flex:0 0 28%!important;width:28%!important;scroll-snap-align:start}
 .mc-d-lead{font-size:15.5px!important}
 .mc-ruta::before{left:12%;right:0}
 .mc-sello-h1{width:60px;height:60px;margin-left:10px;top:-3px}.mc-sello-h1 b{font-size:22px!important}.mc-sello-h1 small{font-size:6.5px!important}
}
@media (prefers-reduced-motion:reduce){.mc-mol-ic .g,.mc-bolsa-ic,.mc-tabs [role=tabpanel]{animation:none!important}label.product-options__selector,.mc-ruta i{transition:none!important}}
`;
var st=d.createElement('style');st.id='mc-fichas-prop';st.textContent=css;d.head.appendChild(st);

/* ---- íconos ---- */
function dots(n,r,seed){var s='',k=seed;for(var i=0;i<n;i++){k=(k*9301+49297)%233280;var v=k/233280;k=(k*9301+49297)%233280;var u=k/233280;var y=13+Math.sqrt(v)*15;var half=(y-11)*0.85+1.5;var x=17+(u*2-1)*half;s+='<circle class="g" style="animation-delay:'+(i*25)+'ms" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'"/>'}return s}
function chunks(){var pts=[[8,26],[17,27],[25,23],[12,18],[21,16],[27,11],[10,10]],s='';pts.forEach(function(p,i){s+='<path class="g" style="animation-delay:'+(i*40)+'ms" d="M'+(p[0]-3)+' '+p[1]+'l2-3 3.5 .5 1.2 3-2.4 2.6-3.4-.6z"/>'});return s}
var MOL={
 fino:{svg:dots(40,.95,7),hint:'Espresso y moka'},
 medio:{svg:dots(18,1.6,3),hint:'V60, Chemex y AeroPress'},
 grueso:{svg:chunks(),hint:'Prensa francesa'},
 grano:{svg:'<g class="g"><ellipse cx="17" cy="19" rx="7.5" ry="10.5" transform="rotate(28 17 19)"/></g><path class="ln" style="stroke:#fff;stroke-width:1.6" d="M12.5 11.5c4 3 1.5 7.5 4.5 9.5s1.8 6.5 4.6 7.6"/>',hint:'Muélelo en casa justo antes de preparar'}
};
function molKey(t){t=t.toLowerCase();if(/entero|grano/.test(t))return'grano';if(/fino/.test(t))return'fino';if(/medio/.test(t))return'medio';if(/grueso/.test(t))return'grueso';return null}
function bolsaH(t){var n=parseFloat(t.replace(',','.'))||0;if(/kilo|kg/i.test(t))n=1000;return n>=900?30:n>=400?24:n>=300?22:18}
var IC={
 pin:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 monte:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19z"/><path d="M8 10.5l1.5 1 1.5-1"/></svg>',
 gota:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/></svg>',
 taza:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.8 1 .8 1.8 0 3M12 3.5c-.8 1 .8 1.8 0 3"/></svg>',
 hoja:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/></svg>',
 fuego:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-3-9-2 1-3.5 3-3.5 5-1-1-1.5-2-1.5-3-2 2-4 4.5-4 7a6 6 0 0 0 6 6z"/></svg>'
};

/* ---- selectores de molienda y tamaño ---- */
d.querySelectorAll('.product-page .product-options__fieldset').forEach(function(fs){
 var labs=fs.querySelectorAll('label.product-options__selector'),esMol=false;
 labs.forEach(function(l){var sp=l.querySelector('span'),k=molKey(sp.textContent);if(k){esMol=true;sp.insertAdjacentHTML('beforebegin','<svg class="mc-mol-ic" viewBox="0 0 34 34" aria-hidden="true">'+MOL[k].svg+'</svg>');l.dataset.mol=k}});
 if(esMol){
  fs.classList.add('mc-mol');
  var h=d.createElement('p');h.className='mc-mol-hint';h.setAttribute('aria-live','polite');fs.appendChild(h);
  var upd=function(){var c=fs.querySelector('input:checked'),k=c&&c.closest('label').dataset.mol;h.innerHTML=IC.taza+(k?'<span><b>'+fs.querySelector('input:checked').closest('label').textContent.trim()+':</b> '+MOL[k].hint+'</span>':'')};
  fs.addEventListener('change',upd);upd();
 } else {
  fs.classList.add('mc-tam');
  labs.forEach(function(l){var sp=l.querySelector('span'),hh=bolsaH(sp.textContent);sp.insertAdjacentHTML('beforebegin','<svg class="mc-bolsa-ic" width="'+(hh*.72).toFixed(0)+'" height="'+hh+'" viewBox="0 0 18 25" aria-hidden="true"><path d="M2.5 4.5h13l1 19h-15z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M2.5 4.5l1-3h11l1 3M6 9.5h6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>')});
 }
});

/* ---- descripción ---- */
var body=d.querySelector('.product-page__body');if(!body)return;
var ficha=body.querySelector('.mc-ficha')||(body.querySelector('.mc-ficha-head')?body:null);
var ps=[].slice.call(body.querySelectorAll(':scope > p'));
var DUP=/^(ideal para|notas|origen|finca|altitud|varietal|regi[oó]n|tostado en puerto varas)/i;
var lead=null,extra=[];
ps.forEach(function(p){var t=p.textContent.replace(/\s+/g,' ').trim();if(!t){p.classList.add('mc-d-vacio');return}
 if(p.classList.contains('mc-ficha-eyebrow'))return;
 if(!lead){lead=p;p.classList.add('mc-d-lead');return}
 if(ficha&&DUP.test(t)){p.classList.add('mc-d-dup');return}
 if(!ficha&&/^ideal para/i.test(t)){var ul=d.createElement('ul');ul.className='mc-chips';t.replace(/^ideal para:\s*/i,'').replace(/\.$/,'').split(/,\s*|\s+y\s+/).forEach(function(x){if(x){var li=d.createElement('li');li.textContent=x.charAt(0).toUpperCase()+x.slice(1);ul.appendChild(li)}});p.replaceWith(ul);lead.after(ul);return}
 if(!ficha&&/^tostado en puerto varas/i.test(t)){p.classList.add('mc-d-dup');return}
 extra.push(p)});
if(extra.length){var det=d.createElement('details');det.className='mc-d-extra';det.innerHTML='<summary>'+(ficha?'Sobre este café':'La historia de este café')+'</summary>';extra.forEach(function(p){det.appendChild(p)});var ancla=body.querySelector('.mc-ficha-frescura');if(ancla)ancla.before(det);else body.appendChild(det)}
/* sello junto al nombre */
var sello=body.querySelector('.mc-ficha-sello'),h1=d.querySelector('.product-page h1');
if(sello&&h1){var c=sello.cloneNode(true);c.classList.add('mc-sello-h1');h1.appendChild(c);sello.style.display='none'}
if(!ficha)return;
var notas=body.querySelector('.mc-ficha-notas'),perfil=body.querySelector('.mc-ficha-perfil'),tabla=body.querySelector('.mc-ficha-tabla'),recs=[].slice.call(body.querySelectorAll('details.mc-ficha-recetas')),frescura=body.querySelector('.mc-ficha-frescura');
var ebRec=[].slice.call(body.querySelectorAll('p.mc-ficha-eyebrow')).filter(function(e){return /prepar/i.test(e.textContent)})[0];
if(lead&&lead.parentNode!==ficha&&ficha!==body)ficha.prepend(lead);
if(notas&&lead)lead.after(notas);
var fila={};if(tabla)tabla.querySelectorAll('tr').forEach(function(tr){var k=tr.querySelector('th'),v=tr.querySelector('td');if(k&&v)fila[k.textContent.trim().toLowerCase()]=v.textContent.trim()});
var per={};if(perfil)perfil.querySelectorAll('div').forEach(function(x){var k=x.querySelector('dt'),v=x.querySelector('dd');if(k&&v)per[k.textContent.trim().toLowerCase()]=v.textContent.trim()});
var ins=notas||lead;
function tienda(html){var w=d.createElement('div');w.innerHTML=html;return w.firstChild}

if(P==='A'){
 var w=tienda('<div class="mc-tabs"><div role="tablist" aria-label="Detalle del café"></div></div>'),tl=w.firstChild,uid=0;
 function tab(nom,nodos){if(!nodos.length)return;var id='mcp'+(uid++),b=d.createElement('button');b.type='button';b.setAttribute('role','tab');b.id=id+'t';b.setAttribute('aria-controls',id);b.textContent=nom;tl.appendChild(b);var pn=d.createElement('div');pn.setAttribute('role','tabpanel');pn.id=id;pn.setAttribute('aria-labelledby',id+'t');nodos.forEach(function(n){pn.appendChild(n)});w.appendChild(pn)}
 tab('Sabor',[perfil].filter(Boolean));tab('Origen',[tabla].filter(Boolean));tab('Preparación',recs);
 if(ebRec)ebRec.style.display='none';
 var tabs=[].slice.call(tl.children),pans=[].slice.call(w.querySelectorAll('[role=tabpanel]'));
 function sel(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;pans[j].hidden=i!==j})}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;sel(n);tabs[n].focus()}})});sel(0);
 ins.after(w);
}
if(P==='B'){
 var t4=[['pin','Origen',fila['origen']],['monte','Altitud',fila['altitud']],['gota','Proceso',fila['proceso']],['taza','Ideal para',per['ideal para']]].filter(function(x){return x[2]});
 var v=tienda('<div class="mc-vist">'+t4.map(function(x){return '<div>'+IC[x[0]]+'<small>'+x[1]+'</small><b>'+x[2]+'</b></div>'}).join('')+'</div>');
 ins.after(v);
 var m=tienda('<details class="mc-mas"><summary>Ficha técnica completa y recetas</summary><div></div></details>'),mi=m.querySelector('div');
 [perfil,tabla,ebRec].concat(recs).forEach(function(n){if(n)mi.appendChild(n)});
 v.after(m);
}
if(P==='C'){
 var fin=fila['finca']||'',vr=fila['varietal']?' · '+fila['varietal']:'';
 var st5=[['pin','Origen',fila['origen']],['hoja','Finca',(fin+vr).replace(/^ · /,'')],['monte','Altitud',fila['altitud']],['gota','Proceso',fila['proceso']],['fuego','Tueste','Puerto Varas']].filter(function(x){return x[2]});
 var r=tienda('<ol class="mc-ruta" aria-label="Del origen a tu taza">'+st5.map(function(x){return '<li><i>'+IC[x[0]].replace('stroke="currentColor"','stroke="#fff"')+'</i><small>'+x[1]+'</small><b>'+x[2]+'</b></li>'}).join('')+'</ol>');
 ins.after(r);
 if(perfil)r.after(perfil);
 if(tabla)tabla.style.display='none';
 if(recs.length){
  var seg=tienda('<div class="mc-rec-seg" role="group" aria-label="Cómo prepararlo"></div>'),box=d.createElement('div');box.className='mc-rec-solo';
  recs.forEach(function(rc,i){var b=d.createElement('button');b.type='button';b.textContent=rc.querySelector('summary').textContent.trim();b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';[].forEach.call(seg.children,function(x){x.setAttribute('aria-pressed','false')});recs.forEach(function(x){x.classList.remove('is-on');x.open=false});if(on){b.setAttribute('aria-pressed','true');rc.classList.add('is-on');rc.open=true}});seg.appendChild(b);box.appendChild(rc)});
  var ancla2=ebRec||perfil||r;if(ebRec){perfil&&perfil.after(ebRec)}(ebRec||perfil||r).after(seg);seg.after(box);
 }
}
})();
