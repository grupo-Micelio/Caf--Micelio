(function(){
 /* SLIDER INICIO 17 dic: las láminas pasan solas (6 s las fotos, 8 s la del video), siempre hacia la derecha, y los puntos se cambian por dos flechas transparentes.
    Se detiene con el cursor encima, al tocar, con la pestaña oculta o el slider fuera de pantalla, y no corre con "reducir movimiento". */
 var root=document.getElementById('component-slider-67661');if(!root||root.mcSl)return;root.mcSl=1;
 var T=6000,TV=8000,VIDEO='slide-slide-07208',tm=null,dentro=false,visible=true,k=0;
 var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function S(){var e=root.querySelector('swiper-slider,.swiper');return e&&e.swiper}
 function centrar(s){ /* deja siempre una lámina a cada lado de la activa: así de la última a la primera también se avanza hacia la derecha */
  var n=s.slides.length,i=s.activeIndex;if(n<3||s.animating)return;
  if(i===n-1){s.wrapperEl.appendChild(s.slides[0]);s.update();s.slideTo(n-2,0,false)}
  else if(i===0){s.wrapperEl.insertBefore(s.slides[n-1],s.slides[0]);s.update();s.slideTo(1,0,false)}
  else return;void s.wrapperEl.offsetWidth;
 }
 function ir(d){var s=S();if(!s||s.slides.length<2)return;centrar(s);if(d>0)s.slideNext();else s.slidePrev()}
 function plan(){
  clearTimeout(tm);var s=S();if(!s||quieto||dentro||!visible||document.hidden)return;
  var a=s.slides[s.activeIndex];tm=setTimeout(function(){ir(1)},a&&a.id===VIDEO?TV:T);
 }
 function flecha(d){
  var b=document.createElement('button');b.type='button';b.className='mc-sl-fl mc-sl-fl--'+(d<0?'a':'s');b.setAttribute('aria-label',d<0?'Lámina anterior':'Lámina siguiente');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?'M19 12H5M11 6l-6 6 6 6':'M5 12h14M13 6l6 6-6 6')+'"/></svg>';
  b.addEventListener('click',function(){ir(d);plan()});root.appendChild(b);
 }
 function armar(){
  var s=S();if(!s||s.slides.length<2){if(++k<120)setTimeout(armar,250);return} /* el tema crea el carrusel antes de sumarle las láminas */
  root.classList.add('mc-sl-on');flecha(-1);flecha(1);
  s.on('slideChange',plan);s.on('touchStart',function(){centrar(s)});
  root.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){dentro=true;plan()}});
  root.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){dentro=false;plan()}});
  root.addEventListener('touchstart',plan,{passive:true});
  root.addEventListener('focusin',function(e){var v=false;try{v=e.target.matches(':focus-visible')}catch(x){}if(v){dentro=true;plan()}});root.addEventListener('focusout',function(){dentro=false;plan()});
  document.addEventListener('visibilitychange',plan);
  if('IntersectionObserver' in window)new IntersectionObserver(function(l){visible=l[0].isIntersecting;plan()},{threshold:.35}).observe(root);
  plan();
 }
 armar();
})();
