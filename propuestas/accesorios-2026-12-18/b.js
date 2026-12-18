(function(){
  var H=document.documentElement, eq=document.querySelector('.mc-ac__grid[data-g="equipos"]'), fi=document.querySelector('.mc-ac__grid[data-g="filtros"]');
  var arts=[].slice.call(document.querySelectorAll('#component-product-feed article.product-block'));
  if(!eq||!fi||!arts.length)return;
  arts.forEach(function(a){var n=(a.querySelector('.product-block__name')||a).textContent;(/filtro/i.test(n)?fi:eq).appendChild(a);});
  [eq,fi].forEach(function(g){if(!g.children.length){var s=g.closest('.mc-ac__grupo');if(s)s.hidden=true;}});
  H.classList.add('mc-ac-on','mc-ac-b');
  function mcSizes(){arts.forEach(function(a){var i=a.querySelector('img[srcset]');if(i)i.sizes=Math.ceil(i.parentNode.getBoundingClientRect().width*1.34)+'px';});}
  requestAnimationFrame(mcSizes);
})();
