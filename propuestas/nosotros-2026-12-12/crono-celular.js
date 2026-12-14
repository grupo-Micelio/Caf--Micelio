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
