/* Menú del celular: propuestas A/B/C (maqueta, 14-dic). window.MC_PROP = 'A'|'B'|'C' */
(function(){
var P=(window.MC_PROP||'A').toUpperCase();
var m=document.getElementById('mobile-menu'); if(!m) return;
var old=document.getElementById('mc-mm-css'); if(old) old.remove();
var ic={
 '/all':'<path d="M6 8h12l-1 11H7L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 '/mayoristas':'<rect x="4" y="9" width="16" height="10" rx="1"/><path d="M8 9V6h8v3"/>',
 '/nosotros':'<path d="M12 20c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z"/><circle cx="12" cy="10" r="2.5"/>',
 '/contact':'<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>'
};
function svg(p){return '<svg class="mc-mm-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
var flecha='<svg class="mc-mm-fl" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 6l6 6-6 6"/></svg>';
m.querySelectorAll('.mc-mm-x').forEach(function(e){e.remove();});
m.className=m.className.replace(/\bmc-mm--\w\b/g,'')+' mc-mm mc-mm--'+P;
var i=0;
m.querySelectorAll('a.sidebar-accordion__button').forEach(function(a){
 var h=(a.getAttribute('href')||'').split('?')[0];
 a.querySelectorAll('.mc-mm-ic,.mc-mm-fl').forEach(function(e){e.remove();});
 a.style.setProperty('--i',i++);
 if(P!=='A') a.insertAdjacentHTML('afterbegin',svg(ic[h]||ic['/all']));
 if(P!=='B') a.insertAdjacentHTML('beforeend',flecha);
});
var body=m.querySelector('.offcanvas-body');
var cafes=[['micorriza','Micorriza'],['manzanares','Manzanares'],['gaseke-a1','Gaseke'],['huila-natural','Huila'],['la-secreta-decaf','La Secreta'],['geisha-montana-azul','Geisha']];
var pie='<div class="mc-mm-x mc-mm-pie"><p class="mc-mm-dato"><span class="mc-mm-punto"></span>Todos los días · 08:00–21:00</p><p class="mc-mm-dir">Los Tilos 669, Puerto Varas</p><a class="mc-mm-cta" href="/cafes">Elegir tu café</a></div>';
if(P==='A') body.insertAdjacentHTML('beforeend',pie);
if(P==='B'){ m.insertAdjacentHTML('afterbegin','<span class="mc-mm-x mc-mm-asa" aria-hidden="true"></span>'); body.insertAdjacentHTML('beforeend','<div class="mc-mm-x mc-mm-pie"><a class="mc-mm-cta" href="/cafes">Elegir tu café</a><p class="mc-mm-dir">Los Tilos 669, Puerto Varas · 08:00–21:00</p></div>'); }
if(P==='C'){ var s='<div class="mc-mm-x mc-mm-cafes"><p class="mc-mm-tit">Nuestros cafés</p><div class="mc-mm-fila">'; cafes.forEach(function(c,k){s+='<a href="/'+c[0]+'" style="--i:'+(k+4)+'"><span class="mc-mm-bola" style="background-image:url(https://assets.jumpseller.com/store/micelio-cafe/themes/996583/mc-mini2-'+c[0]+'.webp)"></span>'+c[1]+'</a>';}); s+='</div></div>'; body.insertAdjacentHTML('beforeend',s); }
var G='#39433A',T='#A84A35',C='#EEF0EC';
var base=
'#mobile-menu.mc-mm{font-family:Lato,sans-serif;visibility:visible}'+
'.mc-mm .sidebar-accordion__button{display:flex!important;align-items:center;gap:14px;text-decoration:none}'+
'.mc-mm .mc-mm-ic{width:22px;height:22px;flex:none}.mc-mm .mc-mm-fl{width:18px;height:18px;margin-left:auto;opacity:.55;transition:transform .25s}'+
'.mc-mm .sidebar-accordion__button:active .mc-mm-fl{transform:translateX(4px)}'+
'.mc-mm .theme-social:empty{display:none}'+
'.mc-mm.show .sidebar-accordion__item--level1,.mc-mm.showing .sidebar-accordion__item--level1{animation:mcMmIn .42s cubic-bezier(.2,.7,.2,1) both}'+
'.mc-mm .sidebar-accordion__item--level1:nth-child(2){animation-delay:.06s!important}.mc-mm .sidebar-accordion__item--level1:nth-child(3){animation-delay:.12s!important}.mc-mm .sidebar-accordion__item--level1:nth-child(4){animation-delay:.18s!important}'+
'@keyframes mcMmIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
'.mc-mm-cta{display:block;text-align:center;background:'+T+';color:#fff!important;font-weight:700;font-size:15px;letter-spacing:.04em;padding:14px 18px;border-radius:999px;text-decoration:none}'+
'.offcanvas-backdrop.show:has(~#mobile-menu),body:has(#mobile-menu.show) .offcanvas-backdrop{background:#1d231e}'+
'@media (prefers-reduced-motion:reduce){.mc-mm,.mc-mm *{animation:none!important;transition:none!important}}';
var css={
A:
'#mobile-menu.mc-mm--A{width:min(80vw,320px)!important;border-radius:0 22px 22px 0;background:'+G+';box-shadow:12px 0 40px rgba(0,0,0,.28);display:flex;flex-direction:column}'+
'body:has(#mobile-menu.show) .offcanvas-backdrop.show{opacity:.45;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}'+
'.mc-mm--A .sidebar-header{padding:22px 22px 8px}.mc-mm--A .sidebar-header__logo{max-width:150px;height:auto}'+
'.mc-mm--A .offcanvas-body{display:flex;flex-direction:column;padding:8px 22px 26px}'+
'.mc-mm--A .sidebar-accordion__button{color:'+C+'!important;font-size:19px!important;font-weight:700!important;letter-spacing:.06em;text-transform:uppercase;padding:16px 0!important;border-bottom:1px solid rgba(238,240,236,.14)}'+
'.mc-mm--A .mc-mm-pie{margin-top:auto;padding-top:22px;color:'+C+'}'+
'.mc-mm-dato{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:14px;font-weight:700}.mc-mm-punto{width:8px;height:8px;border-radius:50%;background:#8fbf8a;box-shadow:0 0 0 4px rgba(143,191,138,.2)}'+
'.mc-mm-dir{margin:0 0 16px;font-size:13px;opacity:.7}',
B:
'#mobile-menu.mc-mm--B{top:auto!important;bottom:0!important;left:0!important;right:0!important;width:100%!important;height:auto!important;max-height:78dvh;border-radius:24px 24px 0 0;background:'+C+';color:'+G+';transform:translateY(100%)}'+
'#mobile-menu.mc-mm--B.showing,#mobile-menu.mc-mm--B.show:not(.hiding){transform:none!important}'+
'body:has(#mobile-menu.show) .offcanvas-backdrop.show{opacity:.4}'+
'.mc-mm-asa{display:block;width:44px;height:5px;border-radius:3px;background:#9CA195;margin:10px auto 0}'+
'.mc-mm--B .sidebar-header{padding:10px 20px 4px;justify-content:space-between}.mc-mm--B .sidebar-header__logo{max-width:118px;height:auto;filter:brightness(0) saturate(100%) invert(22%) sepia(8%) saturate(900%) hue-rotate(80deg)}'+
'.mc-mm--B .sidebar-header__close{color:'+G+'!important}'+
'.mc-mm--B .offcanvas-body{padding:8px 18px calc(18px + env(safe-area-inset-bottom))}'+
'.mc-mm--B .sidebar-accordion{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'.mc-mm--B .sidebar-accordion__item--level1{border:0!important;margin:0!important}'+
'.mc-mm--B .sidebar-accordion__button{flex-direction:column;align-items:flex-start!important;justify-content:space-between;gap:18px;min-height:96px;background:#fff!important;border-radius:16px;padding:16px!important;color:'+G+'!important;font-size:14px!important;font-weight:700!important;letter-spacing:.05em;text-transform:uppercase;box-shadow:0 1px 0 rgba(57,67,58,.08);transition:transform .2s,background .2s}'+
'.mc-mm--B .sidebar-accordion__button:active{transform:scale(.97);background:#e3e7df}'+
'.mc-mm--B .mc-mm-ic{width:28px;height:28px;color:'+T+'}'+
'.mc-mm--B .mc-mm-pie{margin-top:14px}.mc-mm--B .mc-mm-dir{text-align:center;margin:10px 0 0;font-size:12.5px;color:#667667}',
C:
'#mobile-menu.mc-mm--C{top:86px!important;left:12px!important;right:12px!important;width:auto!important;height:auto!important;bottom:auto!important;border-radius:20px;background:'+G+';box-shadow:0 18px 50px rgba(0,0,0,.35);transform:translateY(-14px) scale(.98)!important;opacity:0;transition:transform .3s cubic-bezier(.2,.7,.2,1),opacity .25s!important}'+
'#mobile-menu.mc-mm--C.showing,#mobile-menu.mc-mm--C.show:not(.hiding){transform:none!important;opacity:1}'+
'body:has(#mobile-menu.show) .offcanvas-backdrop.show{opacity:.35}'+
'.mc-mm--C .sidebar-header{display:none!important}'+
'.mc-mm--C .offcanvas-body{padding:10px 18px 18px}'+
'.mc-mm--C .sidebar-accordion__button{color:'+C+'!important;font-size:16px!important;font-weight:700!important;letter-spacing:.06em;text-transform:uppercase;padding:14px 4px!important;border-bottom:1px solid rgba(238,240,236,.12)}'+
'.mc-mm--C .mc-mm-ic{color:#c9cfc4}'+
'.mc-mm-cafes{margin-top:14px}.mc-mm-tit{margin:0 0 10px;color:#9CA195;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}'+
'.mc-mm-fila{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px;scrollbar-width:none}.mc-mm-fila::-webkit-scrollbar{display:none}'+
'.mc-mm-fila a{flex:none;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:6px;width:64px;color:'+C+';font-size:11.5px;text-decoration:none;text-align:center}'+
'.mc-mm-bola{width:52px;height:52px;border-radius:50%;background-color:#EEF0EC;background-size:100%;background-position:center;background-repeat:no-repeat;border:2px solid rgba(238,240,236,.5);transition:transform .2s}'+
'.mc-mm-fila a:active .mc-mm-bola{transform:scale(.92);border-color:'+T+'}'
};
var st=document.createElement('style'); st.id='mc-mm-css'; st.textContent=base+css[P]; document.head.appendChild(st);
})();
