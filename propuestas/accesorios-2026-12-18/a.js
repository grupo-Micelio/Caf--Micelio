(function(){
  var H=document.documentElement, g=document.querySelector('.mc-ac__lista .mc-ac__grid'), bar=document.querySelector('.mc-ac__barra');
  var arts=[].slice.call(document.querySelectorAll('#component-product-feed article.product-block'));
  if(!g||!bar||!arts.length)return;
  function met(a){var n=(a.querySelector('.product-block__name')||a).textContent;return /chemex/i.test(n)?'chemex':/aeropress/i.test(n)?'aeropress':/v60|hario/i.test(n)?'v60':'otro';}
  arts.forEach(function(a){a.setAttribute('data-m',met(a));g.appendChild(a);});
  H.classList.add('mc-ac-on','mc-ac-a');
  [].forEach.call(bar.querySelectorAll('.mc-ac__f'),function(b){var f=b.getAttribute('data-f');if(f!=='todo'&&!g.querySelector('[data-m="'+f+'"]'))b.hidden=true;});
  bar.addEventListener('click',function(e){
    var b=e.target.closest('.mc-ac__f');if(!b)return;var f=b.getAttribute('data-f');
    [].forEach.call(bar.querySelectorAll('.mc-ac__f'),function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
    arts.forEach(function(a){var on=f==='todo'||a.getAttribute('data-m')===f;a.classList.toggle('mc-ac-off',!on);a.classList.remove('mc-ac-in');if(on){void a.offsetWidth;a.classList.add('mc-ac-in');}});
    var top=bar.getBoundingClientRect().top+window.pageYOffset-(parseInt(getComputedStyle(bar).top,10)||84);
    if(window.pageYOffset>top+2)window.scrollTo({top:top,behavior:'smooth'});
  });
  function mcSizes(){arts.forEach(function(a){var i=a.querySelector('img[srcset]');if(i)i.sizes=Math.ceil(i.parentNode.getBoundingClientRect().width*1.34)+'px';});}
  requestAnimationFrame(mcSizes);
})();
