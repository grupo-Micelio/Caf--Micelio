/* Micelio · Nosotros 12 dic 2026: juego de fotos, cronología que aparece al bajar y mapa de la red. Sin librerías. */
/* Juego de fotos: cada mosaico rota su foto con fundido. Sin librerías. Respeta movimiento reducido. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('[data-mc-fotos]').forEach(function(t,i){
    var list=t.getAttribute('data-mc-fotos').split('|'),k=0,img=t.querySelector('img');if(!img||list.length<2)return;
    setInterval(function(){k=(k+1)%list.length;var n=new Image();n.src=list[k];n.onload=function(){img.classList.add('is-out');setTimeout(function(){img.src=list[k];img.classList.remove('is-out')},700)}},4200+i*900);
  });
})();
/* Revela hitos y pasos al bajar. Sin librerías; con movimiento reducido todo queda visible. */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-mc-revela]').forEach(function(l){
    if(reduce||!('IntersectionObserver' in window))return;
    l.classList.add('is-js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
    [].forEach.call(l.children,function(c){io.observe(c)});
  });
})();
/* ¿Por qué Micelio?: el mapa de la red avanza solo cada 6 s hasta que la persona toca un punto o un botón. Sin librerías. */
(function(){
  var red=document.querySelector('[data-mc-red]');if(!red)return;
  var box=red.parentNode,nodos=red.querySelectorAll('.mc-ab-red2__nodo'),segs=red.querySelectorAll('.mc-ab-red2__seg'),
      pasos=box.querySelectorAll('[data-paso]'),n=box.querySelector('[data-mc-n]'),barra=box.querySelector('[data-mc-barra]'),
      total=pasos.length,act=0,timer=null,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ir(i){
    act=(i+total)%total;
    pasos.forEach(function(p,k){p.hidden=k!==act});
    nodos.forEach(function(b,k){b.classList.toggle('is-on',k===act);b.setAttribute('aria-pressed',k===act)});
    segs.forEach(function(s,k){s.classList.toggle('is-on',k<act)});
    if(n)n.textContent=('0'+(act+1)).slice(-2)+' / '+('0'+total).slice(-2);
    if(barra)barra.style.width=((act+1)/total*100)+'%';
  }
  function parar(){if(timer){clearInterval(timer);timer=null}}
  nodos.forEach(function(b){b.addEventListener('click',function(){parar();ir(+b.getAttribute('data-i'))})});
  var prev=box.querySelector('[data-mc-prev]'),next=box.querySelector('[data-mc-next]');
  if(prev)prev.addEventListener('click',function(){parar();ir(act-1)});
  if(next)next.addEventListener('click',function(){parar();ir(act+1)});
  ir(0);
  if(reduce){var svg=red.querySelector('svg');if(svg&&svg.pauseAnimations)svg.pauseAnimations();return}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!timer&&act===0){timer=setInterval(function(){ir(act+1)},6000)}})},{threshold:.4}).observe(red);
  }
})();
/* Fundadores: si la foto aún no se sube al tema, mostrar la inicial (sin imagen rota) */
(function(){
  document.querySelectorAll('.mc-ab-duo img').forEach(function(i){
    function sin(){var f=i.closest('figure');if(f)f.classList.add('is-sinfoto')}
    if(i.complete&&i.naturalWidth===0&&i.getAttribute('src'))sin();else i.addEventListener('error',sin);
  });
})();
