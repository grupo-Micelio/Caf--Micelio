/* Micelio · Visítanos 3x2 (15 dic 2026): repertorio de fotos que rota, sello que mezcla y estado abierto/cerrado. Sin librerías. */
(function(){
  var sec=document.querySelector('.mc-vis');if(!sec)return;
  var grid=sec.querySelector('[data-mc-vis]'),sello=sec.querySelector('.mc-vis__sello');
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tiles=[].slice.call(sec.querySelectorAll('.mc-vis__t'));
  var base=(tiles[0].querySelector('img').getAttribute('src')||'').replace(/[^\/]+$/,'');
  sec.classList.add('mc-js');
  tiles.forEach(function(t,i){
    t.style.setProperty('--i',i);
    t._rep=t.getAttribute('data-mc-rep').split(';').map(function(p){p=p.split('|');return{src:base+p[0]+'.webp',txt:p[1]}});
    t._k=0;
    t.setAttribute('aria-label','Ver otra foto: '+t._rep[0].txt);
    t.addEventListener('click',function(e){pasar(t,true);amor(e)});
  });
  /* corazones que suben desde donde se toca */
  function amor(e){
    if(quieto||!grid)return;
    var r=grid.getBoundingClientRect(),x=(e.clientX||r.left+r.width/2)-r.left,y=(e.clientY||r.top+r.height/2)-r.top;
    for(var n=0;n<3;n++){(function(n){setTimeout(function(){
      var c=document.createElement('i');c.className='mc-vis__amor';c.setAttribute('aria-hidden','true');
      c.style.left=(x+(n-1)*16)+'px';c.style.top=(y-n*6)+'px';c.style.setProperty('--dx',((n-1)*18)+'px');c.style.setProperty('--r',((n-1)*16)+'deg');
      grid.appendChild(c);setTimeout(function(){c.remove()},1150);
    },n*110)})(n)}
  }
  function pasar(t,toque){
    if(t._ocupado||t._rep.length<2)return;t._ocupado=true;
    var k=(t._k+1)%t._rep.length,f=t._rep[k],pre=new Image();
    pre.onload=function(){
      var vieja=t.querySelector('.mc-vis__i.is-on'),nueva=document.createElement('img');
      nueva.className='mc-vis__i';nueva.alt=vieja?vieja.alt:'';nueva.src=f.src;
      t.appendChild(nueva);
      void nueva.offsetWidth;nueva.classList.add('is-on');
      if(vieja){vieja.classList.remove('is-on');setTimeout(function(){vieja.remove()},quieto?0:1000)}
      t.setAttribute('aria-label','Ver otra foto: '+f.txt);
      t._k=k;
      if(toque&&!quieto){t.classList.remove('is-pop');void t.offsetWidth;t.classList.add('is-pop')}
      setTimeout(function(){t._ocupado=false},quieto?0:950);
    };
    pre.onerror=function(){t._ocupado=false};
    pre.src=f.src;
  }
  if(sello)sello.addEventListener('click',function(e){
    amor(e);
    if(!quieto){sello.classList.remove('is-giro');void sello.offsetWidth;sello.classList.add('is-giro');setTimeout(function(){sello.classList.remove('is-giro')},950)}
    tiles.forEach(function(t,i){setTimeout(function(){pasar(t,false)},quieto?0:i*110)});
  });
  /* rota sola: una foto a la vez, solo mientras la sección está a la vista */
  var visible=false,turno=0;
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible)sec.classList.add('is-in')},{threshold:.2}).observe(sec);
  }else{visible=true;sec.classList.add('is-in')}
  if(!quieto)setInterval(function(){
    if(!visible||document.hidden||sec.matches(':hover'))return;
    var orden=[0,4,2,3,1,5];pasar(tiles[orden[turno%orden.length]],false);turno++;
  },3200);
  /* punto verde si está abierto según la hora de Puerto Varas (lunes a domingo, 08:00 a 21:00); al tocar el reloj lo dice */
  var hora=sec.querySelector('.mc-vis__circ--hora'),chico=hora&&hora.querySelector('small'),fijo=chico?chico.textContent:'',abierto=false;
  function estado(){
    try{
      var p=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Santiago',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':');
      var m=(+p[0])*60+(+p[1]);abierto=m>=480&&m<1260;
      sec.classList.toggle('is-abierto',abierto);
    }catch(e){}
  }
  estado();setInterval(estado,60000);
  if(hora&&chico)hora.addEventListener('click',function(){
    estado();chico.textContent=abierto?'Abierto ahora':'Cerrado ahora';chico.classList.add('is-aviso');
    clearTimeout(hora._t);hora._t=setTimeout(function(){chico.textContent=fijo;chico.classList.remove('is-aviso')},2600);
  });
})();
