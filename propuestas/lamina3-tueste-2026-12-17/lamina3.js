(function(){
 /* LÁMINA 3 TUESTE 17 dic: video del tostador a pantalla completa (horizontal en web, vertical en celular).
    Carga solo al llegar a la lámina y se pausa al salir. La segunda parte del título va en negrita, como en las láminas 1 y 2. */
 var s=document.getElementById('slide-slide-24231');if(!s||s.mcL3)return;s.mcL3=1;
 var A='ASSETS/';
 var t=s.querySelector('.theme-section__title');
 if(t&&!t.querySelector('b')){var x=t.textContent.replace(/\s+/g,' ').trim(),i=x.indexOf(', ');if(i>0){t.textContent=x.slice(0,i+1)+' ';var b=document.createElement('b');b.textContent=x.slice(i+2);t.appendChild(b)}}
 var g=s.querySelector('.theme-slider__gallery');if(!g)return;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var v=null;
 function make(){
  v=document.createElement('video');v.className='mc-l3v';v.muted=true;v.loop=true;v.playsInline=true;
  v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.setAttribute('tabindex','-1');v.preload='auto';
  v.addEventListener('playing',function(){v.classList.add('is-on')});
  v.src=A+(matchMedia('(max-width:767px)').matches?'mc-tueste-v.mp4':'mc-tueste-h.mp4');g.appendChild(v);
 }
 function tick(){
  if(s.classList.contains('swiper-slide-active')){if(!v)make();var p=v.play();if(p&&p.catch)p.catch(function(){})}
  else if(v){v.pause()}
 }
 new MutationObserver(tick).observe(s,{attributes:true,attributeFilter:['class']});tick();
})();
