/* Micelio · Guía de elección (pestañas y mapa). Sin librerías. Va en layout.liquid, justo antes de </body>. */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Opción A: pestañas accesibles (clic, flechas, Inicio/Fin)
  document.querySelectorAll('.mc-guia__tabs').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('[role="tab"]'));
    var stage=list.parentNode.querySelector('.mc-guia__stage');
    function show(t,focus){
      tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
        var p=document.getElementById(x.getAttribute('aria-controls'));if(p){p.hidden=!on;p.classList.toggle('is-on',on)}});
      if(focus)t.focus();
      if(stage&&!reduce){stage.classList.remove('is-growing');void stage.offsetWidth;stage.classList.add('is-growing')}
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){show(t)});
      t.addEventListener('keydown',function(e){var k=e.key,n=null;
        if(k==='ArrowRight')n=tabs[(i+1)%tabs.length];else if(k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
        else if(k==='Home')n=tabs[0];else if(k==='End')n=tabs[tabs.length-1];
        if(n){e.preventDefault();show(n,true)}});
    });
  });
  // Opción B: mapa de sabor
  var D={
    'micorriza':['Blend de la casa · Espresso y con leche','Micorriza','Dulce, redondo y con cuerpo','$17.990'],
    'manzanares':['Colombia · Lavado','Manzanares','Caramelo, chocolate dulce y manjar','$14.490'],
    'la-secreta-decaf':['Colombia · Sugar Cane · Sin cafeína','La Secreta Decaf','Azúcar morena y naranja','$17.990'],
    'huila-natural':['Colombia · Natural','Huila Natural','Frutos rojos, cacao blanco y vainilla','$20.990'],
    'gaseke-a1':['Ruanda · Lavado','Gaseke A1','Durazno, flor de jamaica y naranja','$16.490'],
    'geisha-montana-azul':['Perú · Edición Reserva · 89 SCA','Geisha Montaña Azul','Jazmín, frutos del bosque y frambuesa','$20.990']
  };
  document.querySelectorAll('.mc-mapa').forEach(function(m){
    var det=m.querySelector('.mc-mapa__detalle');
    m.querySelectorAll('.mc-mapa__nodo').forEach(function(b){
      b.addEventListener('click',function(){
        var k=b.getAttribute('data-cafe'),d=D[k];if(!d||!det)return;
        m.querySelectorAll('.mc-mapa__nodo').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
        var img=det.querySelector('img'),src=b.querySelector('img');if(img&&src)img.src=src.currentSrc||src.src;
        det.querySelector('.mc-mapa__meta').textContent=d[0];det.querySelector('h3').textContent=d[1];
        det.querySelector('h3').nextElementSibling.textContent=d[2];
        det.querySelector('.mc-guia__precio').innerHTML='<span>desde</span>'+d[3];
        det.querySelector('.mc-mapa__btn').setAttribute('href','/'+k);
        if(!reduce){det.style.animation='none';void det.offsetWidth;det.style.animation=''}
      });
    });
  });
})();
