/* equipo 20 dic */
(function(){
  try{
    var s=document.querySelector('.mc-a-eqb'); if(!s) return;
    var l=s.querySelector('.mc-a-eqb-lista'), bs=[].slice.call(s.querySelectorAll('.mc-a-eqb-fl__b'));
    var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function paso(){ var c=l.querySelector('.mc-a-eqb-c'); return c? c.getBoundingClientRect().width+14 : 300; }
    function estado(){
      var max=l.scrollWidth-l.clientWidth-2;
      bs[0].disabled=l.scrollLeft<=2; bs[1].disabled=l.scrollLeft>=max;
    }
    bs.forEach(function(b){ b.addEventListener('click',function(){
      var d=+b.getAttribute('data-dir');
      l.scrollTo({left:l.scrollLeft+d*paso(),behavior:quieto?'auto':'smooth'});
    }); });
    l.addEventListener('scroll',estado,{passive:true}); window.addEventListener('resize',estado); estado();
  }catch(e){ if(window.console) console.warn('eqb',e); }
})();
/* fin equipo 20 dic */
