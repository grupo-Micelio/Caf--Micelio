(function(){
  try{
    var s=document.querySelector('.mc-a-eqa'); if(!s) return;
    var bs=[].slice.call(s.querySelectorAll('.mc-a-eqa-p')), hs=[].slice.call(s.querySelectorAll('.mc-a-eqa-h'));
    var i=0,t=null,tocado=false,visible=false,quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function ver(n){
      i=(n+bs.length)%bs.length;
      bs.forEach(function(b,k){
        var on=k===i; b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on?'true':'false');
        var bar=b.querySelector('.mc-a-eqa-p__b'); if(bar){ bar.style.display='none'; void bar.offsetWidth; bar.style.display=''; }
      });
      hs.forEach(function(h,k){ h.classList.toggle('is-on',k===i); if(k===i) h.removeAttribute('aria-hidden'); else h.setAttribute('aria-hidden','true'); });
    }
    function andar(){
      clearTimeout(t);
      if(quieto||tocado||!visible){ s.classList.remove('is-anda'); return; }
      s.classList.add('is-anda');
      t=setTimeout(function(){ ver(i+1); andar(); },7000);
    }
    bs.forEach(function(b,k){ b.addEventListener('click',function(){ tocado=true; ver(k); andar(); }); });
    if('IntersectionObserver' in window){ new IntersectionObserver(function(e){ visible=e[0].isIntersecting; andar(); },{threshold:.35}).observe(s); }
    else { visible=true; andar(); }
  }catch(e){ if(window.console) console.warn('eqa',e); }
})();
