(function(){
  var ns=document.querySelectorAll('[data-mxb-n]');if(!ns.length)return;
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var hecho=false;
  function contar(){if(hecho)return;hecho=true;
    ns.forEach(function(el){var fin=+el.getAttribute('data-mxb-n'),t0=null,dur=1100;
      function paso(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur);p=1-Math.pow(1-p,3);el.textContent=Math.round(fin*p);if(p<1)requestAnimationFrame(paso);else el.textContent=fin;}
      el.textContent='0';requestAnimationFrame(paso);});}
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){contar();io.disconnect();}});},{threshold:.4});
  io.observe(ns[0]);
})();
