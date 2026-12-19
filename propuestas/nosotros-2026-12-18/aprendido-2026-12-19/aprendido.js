(function(){
  var s=document.querySelector('.mc-a-ap2'); if(!s) return;
  var fotos=[].slice.call(s.querySelectorAll('.mc-a-ap2__escena img')), ls=[].slice.call(s.querySelectorAll('.mc-a-ap2__l'));
  var i=0, t=null, quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches, tocado=false, visible=false;
  function ver(n){ i=(n+ls.length)%ls.length;
    ls.forEach(function(l,k){ l.classList.toggle('is-on',k===i); l.querySelector('button').setAttribute('aria-expanded',k===i?'true':'false'); var b=l.querySelector('.mc-a-ap2__barra'); b.style.display='none'; b.offsetWidth; b.style.display=''; });
    fotos.forEach(function(f,k){ f.classList.toggle('is-on',k===i); }); }
  function andar(){ clearTimeout(t); if(quieto||tocado||!visible){ s.classList.remove('is-anda'); return; } s.classList.add('is-anda'); t=setTimeout(function(){ ver(i+1); andar(); },6000); }
  function parar(){ tocado=true; andar(); }
  ls.forEach(function(l,k){ l.querySelector('button').addEventListener('click',function(){ ver(k); parar(); }); });
  [].forEach.call(s.querySelectorAll('.mc-a-ap2__fl'),function(b){ b.addEventListener('click',function(){ ver(i+(+b.getAttribute('data-dir'))); parar(); }); });
  if('IntersectionObserver' in window){ new IntersectionObserver(function(e){ visible=e[0].isIntersecting; andar(); },{threshold:.35}).observe(s); } else { visible=true; andar(); }
})();
