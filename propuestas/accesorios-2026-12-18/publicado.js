<script id="micelio-accesorios-js">
(function(){
  function run(){
    var H=document.documentElement, eq=document.querySelector('.mc-ac__grid[data-g="equipos"]'), fi=document.querySelector('.mc-ac__grid[data-g="filtros"]');
    if(!eq||!fi)return;
    var arts=[].slice.call(document.querySelectorAll('#component-product-feed article.product-block'));
    if(!arts.length){H.classList.remove('mc-ac-on','mc-ac-b');[].forEach.call(document.querySelectorAll('section.mc-ac'),function(x){x.remove();});return;}
    arts.forEach(function(a){var n=(a.querySelector('.product-block__name')||a).textContent;(/filtro/i.test(n)?fi:eq).appendChild(a);});
    [eq,fi].forEach(function(g){if(!g.children.length){var s=g.closest('.mc-ac__grupo');if(s){var l=document.querySelector('.mc-td__lado[href="#'+s.id+'"]');if(l)l.removeAttribute('href');s.remove();}}});
    H.classList.add('mc-ac-on','mc-ac-b');
    function sizes(){arts.forEach(function(a){var i=a.querySelector('img[srcset]');if(i)i.sizes=Math.ceil(i.parentNode.getBoundingClientRect().width*1.34)+'px';});}
    requestAnimationFrame(sizes);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
</script>
<!-- FIN ACCESORIOS 18 dic -->
