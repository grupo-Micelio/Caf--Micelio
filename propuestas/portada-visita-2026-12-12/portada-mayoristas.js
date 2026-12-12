/* Portada y Mayoristas 12 dic 2026: "abierto ahora" y pasos de Mayoristas. */
/* "Abierto ahora": calcula con la hora de Chile (America/Santiago). Lunes a domingo 08:00 a 21:00. */
(function(){
  var el=document.querySelector('[data-mc-abierto]');if(!el)return;
  try{
    var p=new Intl.DateTimeFormat('es-CL',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var h=+p.find(function(x){return x.type==='hour'}).value%24,m=+p.find(function(x){return x.type==='minute'}).value,t=h*60+m;
    var abierto=t>=480&&t<1260;
    el.textContent=abierto?'Abierto ahora · cierra a las 21:00':'Cerrado ahora · abre a las 08:00';
    el.classList.toggle('is-abierto',abierto);el.hidden=false;
  }catch(e){}
})();
/* Mayoristas: los pasos se encienden al bajar y el hilo terracota los une. Respeta movimiento reducido. */
(function(){
  var pasos=document.querySelectorAll('.mxb-paso'),fill=document.querySelector('.mxb-hilo__fill'),hilo=document.querySelector('.mxb-hilo');
  if(!pasos.length)return;
  function upd(){var last=null;pasos.forEach(function(p){if(p.classList.contains('is-on'))last=p});if(fill&&last){fill.style.height=(last.offsetTop+28-28)+'px'}}
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){pasos.forEach(function(p){p.classList.add('is-on')});upd();return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-on');upd()}})},{rootMargin:'0px 0px -35% 0px'});
  pasos.forEach(function(p){io.observe(p)});
})();
