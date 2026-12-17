(function(){
 /* LÁMINA 3 TUESTE 17 dic: video cuadrado del tostador. Carga solo al llegar a la lámina y se pausa al salir. */
 var s=document.getElementById('slide-slide-24231');if(!s||s.querySelector('.mc-l3'))return;
 var A='ASSETS/';
 var t=s.querySelector('.theme-section__title');
 if(t&&!t.querySelector('b')){var x=t.textContent.replace(/\s+/g,' ').trim(),i=x.indexOf(', ');if(i>0){t.textContent=x.slice(0,i+1)+' ';var b=document.createElement('b');b.textContent=x.slice(i+2);t.appendChild(b)}}
 var g=s.querySelector('.theme-slider__gallery')||s;
 var w=document.createElement('div');w.className='mc-l3';w.setAttribute('aria-hidden','true');
 w.innerHTML='<div class="mc-l3__v"><div class="mc-l3__z"></div></div>';
 g.appendChild(w);
 var z=w.querySelector('.mc-l3__z'),v=null;
 var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function make(){
  v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;
  v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('tabindex','-1');v.preload='auto';
  v.addEventListener('playing',function(){v.classList.add('is-on')});
  v.src=A+'mc-tueste.mp4';z.appendChild(v);
 }
 function tick(){
  if(quieto)return;
  if(s.classList.contains('swiper-slide-active')){if(!v)make();var p=v.play();if(p&&p.catch)p.catch(function(){})}
  else if(v){v.pause()}
 }
 new MutationObserver(tick).observe(s,{attributes:true,attributeFilter:['class']});tick();
})();
