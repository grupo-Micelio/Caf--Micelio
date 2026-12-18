(function(){
  var H=document.documentElement, arts=[].slice.call(document.querySelectorAll('#component-product-feed article.product-block'));
  var gs={v60:document.querySelector('.mc-ac__grid[data-g="v60"]'),aeropress:document.querySelector('.mc-ac__grid[data-g="aeropress"]'),chemex:document.querySelector('.mc-ac__grid[data-g="chemex"]')};
  if(!gs.v60||!arts.length)return;
  arts.forEach(function(a){var n=(a.querySelector('.product-block__name')||a).textContent,m=/chemex/i.test(n)?'chemex':/aeropress/i.test(n)?'aeropress':'v60';gs[m].appendChild(a);});
  Object.keys(gs).forEach(function(k){var g=gs[k];g.setAttribute('data-n',g.children.length);if(!g.children.length){var s=g.closest('.mc-ac__met');if(s)s.hidden=true;var l=document.querySelector('.mc-ac__metodos a[href="#'+k+'"]');if(l)l.hidden=true;}});
  H.classList.add('mc-ac-on','mc-ac-c');
  function mcSizes(){arts.forEach(function(a){var i=a.querySelector('img[srcset]');if(i)i.sizes=Math.ceil(i.parentNode.getBoundingClientRect().width*1.34)+'px';});}
  requestAnimationFrame(mcSizes);
})();
