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
/* Cronología en celular: carrusel horizontal que avanza solo cada 4,5 s hasta que la persona lo toca. Sin librerías. */
(function(){
  var list=document.querySelector('.mc-ab-crono__lista');if(!list||!list.children.length)return;
  var mq=window.matchMedia('(max-width: 767.98px)'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items=[].slice.call(list.children),act=0,timer=null,visto=false,tocado=false,raf=0;
  var nav=document.createElement('div'),dots=document.createElement('div'),cont=document.createElement('span');
  nav.className='mc-ab-crono__nav';dots.className='mc-ab-crono__dots';cont.className='mc-ab-crono__n';cont.setAttribute('aria-hidden','true');
  items.forEach(function(it,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ver hito '+(i+1)+' de '+items.length);
    b.addEventListener('click',function(){parar();ir(i)});dots.appendChild(b)});
  nav.appendChild(dots);nav.appendChild(cont);list.parentNode.insertBefore(nav,list.nextSibling);
  function marcar(i){act=i;items.forEach(function(it,k){it.classList.toggle('is-act',k===i)});
    [].forEach.call(dots.children,function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    cont.textContent=(i+1)+' / '+items.length}
  function ir(i){i=(i+items.length)%items.length;list.scrollTo({left:items[i].offsetLeft-items[0].offsetLeft,behavior:reduce?'auto':'smooth'});marcar(i)}
  list.addEventListener('scroll',function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var x=list.scrollLeft,best=0,d=1e9;
    items.forEach(function(it,k){var dd=Math.abs(it.offsetLeft-items[0].offsetLeft-x);if(dd<d){d=dd;best=k}});if(best!==act)marcar(best)})},{passive:true});
  function quieto(){if(timer){clearInterval(timer);timer=null}}
  function parar(){tocado=true;quieto()}
  ['pointerdown','touchstart','wheel','keydown'].forEach(function(ev){list.addEventListener(ev,parar,{passive:true})});
  function arrancar(){if(timer||tocado||reduce||!mq.matches||!visto)return;timer=setInterval(function(){ir(act+1)},4500)}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){visto=e.isIntersecting;if(visto)arrancar();else quieto()})},{threshold:.35}).observe(list);
  if(mq.addEventListener)mq.addEventListener('change',function(){if(mq.matches)arrancar();else quieto()});
  marcar(0);
})();
