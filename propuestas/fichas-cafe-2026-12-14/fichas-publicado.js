/* FICHAS CAFÉ 14 dic (propuesta B v2). Solo cafés: páginas con opción Molienda o con .mc-ficha. Estilos en micelio-ux. */
(function(){
var P='B', d=document;
if(!d.querySelector('.product-page'))return;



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

/* ---- solo cafés ---- */
var esCafe=!!d.querySelector('.product-page .mc-ficha')||[].some.call(d.querySelectorAll('.product-page label.product-options__selector span'),function(x){return molKey(x.textContent)});
if(!esCafe)return;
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

if(P==='B'){
 var t4=[['pin','Origen',fila['origen']],['monte','Altitud',fila['altitud']],['gota','Proceso',fila['proceso']],['taza','Ideal para',per['ideal para']]].filter(function(x){return x[2]});
 var v=tienda('<div class="mc-vist">'+t4.map(function(x){return '<div>'+IC[x[0]]+'<small>'+x[1]+'</small><b>'+x[2]+'</b></div>'}).join('')+'</div>');
 ins.after(v);
 var m=tienda('<details class="mc-mas"><summary>Ficha técnica completa y recetas</summary><div></div></details>'),mi=m.querySelector('div');
 [perfil,tabla,ebRec].concat(recs).forEach(function(n){if(n)mi.appendChild(n)});
 v.after(m);
}
})();
