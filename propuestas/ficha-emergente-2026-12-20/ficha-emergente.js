(function(){
/* FICHA EMERGENTE 20 dic. Valores por confirmar con el dueño: NIV[café][nota]=1..100. Sin valor, se muestra un ejemplo marcado. */
var NIV={},EJ=[78,62,48,36,28,22];
var CU={ligero:2,sedoso:2,suave:2,medio:3,redondo:3,jugoso:4,cremoso:4,denso:5,pesado:5};
var AC={suave:2,media:3,moderada:3,dulce:2,'cítrica':4,citrica:4,brillante:4,vibrante:5,alta:5};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pal(v){return v>=70?'Intenso':v>=45?'Medio':'Sutil'}
function nv(map,txt,def){var k=String(txt).toLowerCase().split(/[ ,]/)[0];return map[k]||def}
function seg(n){var h='';for(var i=0;i<5;i++)h+='<i class="'+(i<n?'mc-f':'')+'" style="--i:'+i+'"></i>';return '<div class="mc-med__s" aria-hidden="true">'+h+'</div>'}
function med(t,v,n,a,b){return '<div class="mc-med__c"><p class="mc-med__h"><span class="mc-med__t">'+t+'</span><span class="mc-med__v">'+esc(v)+'</span></p>'+seg(n)+'<p class="mc-med__e" aria-hidden="true"><span>'+a+'</span><span>'+b+'</span></p></div>'}
function tr(c,dlg){
  if(!c||c.querySelector('.mc-pc')||!c.querySelector('.mc-e-chips'))return;
  var nombre=(dlg.querySelector('.mc-e-ficha__t')||{}).textContent||'',key=nombre.trim().toLowerCase();
  var ns=[].map.call(c.querySelectorAll('.mc-e-chips li'),function(x){return x.textContent.trim()});
  var ej=false;
  var bars=ns.map(function(n,i){var v=(NIV[key]||{})[n.toLowerCase()];if(!v){v=EJ[i]||20;ej=true}
    return '<li class="mc-nb__i" tabindex="0" style="--v:'+v+';--d:'+i+'"><span class="mc-nb__n">'+esc(n)+'</span><span class="mc-nb__b"><i></i></span><span class="mc-nb__p">'+pal(v)+'</span></li>'}).join('');
  var pf={};[].forEach.call(c.querySelectorAll('.mc-e-perfil > div'),function(d){pf[d.querySelector('dt').textContent.trim().toLowerCase()]=d.querySelector('dd').textContent.trim()});
  var h='<section class="mc-pc" aria-label="Perfil en taza"><p class="mc-pc__k">Perfil en taza</p><ul class="mc-nb">'+bars+'</ul>';
  if(pf.cuerpo||pf.acidez){h+='<div class="mc-med">'+(pf.cuerpo?med('Cuerpo',pf.cuerpo,nv(CU,pf.cuerpo,3),'Ligero','Pleno'):'')+(pf.acidez?med('Acidez',pf.acidez,nv(AC,pf.acidez,3),'Suave','Vibrante'):'')+'</div>';ej=ej||true}
  var ideal=pf['ideal para'];
  if(ideal){h+='<div class="mc-ideal"><span class="mc-ideal__t">Ideal para</span>'+ideal.split(/,| y /).map(function(x){x=x.trim();return x?'<span class="mc-ch">'+esc(x.charAt(0).toUpperCase()+x.slice(1))+'</span>':''}).join('')+'</div>'}
  if(ej&&!window.mcFichaSinAviso)h+='<p class="mc-ej">VALORES DE EJEMPLO: faltan las intensidades reales</p>';
  h+='</section>';
  var fila=c.querySelector('.mc-e-ficha__fila');if(fila)fila.remove();
  var p=c.querySelector('.mc-e-perfil');if(p)p.remove();
  c.insertAdjacentHTML('afterbegin',h);
  var box=c.querySelector('.mc-pc');box.className+=' ';
  requestAnimationFrame(function(){requestAnimationFrame(function(){box.classList.add('mc-in')})});
}
function init(){
  var dlg=document.querySelector('dialog.mc-e-ficha');if(!dlg)return false;
  var c=dlg.querySelector('.mc-e-ficha__cuerpo');
  new MutationObserver(function(){tr(c,dlg)}).observe(c,{childList:true});
  dlg.addEventListener('click',function(e){var i=e.target.closest('.mc-nb__i');if(i){[].forEach.call(dlg.querySelectorAll('.mc-nb__i.mc-on'),function(x){if(x!==i)x.classList.remove('mc-on')});i.classList.toggle('mc-on')}});
  dlg.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('mc-nb__i')){e.preventDefault();e.target.classList.toggle('mc-on')}});
  return true;
}
if(!init()){var n=0,t=setInterval(function(){if(init()||++n>40)clearInterval(t)},250)}
})();
