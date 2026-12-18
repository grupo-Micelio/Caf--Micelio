(function(){
  /* Segunda foto de cada café (galería del producto, imagen 2: reverso de la bolsa). Café nuevo: sumarlo aquí. */
  var F = {'geisha-montana-azul':85545726, 'manzanares':85540325, 'huila-natural':85542655, 'micorriza':85543720, 'gaseke-a1':85544163, 'la-secreta-decaf':85545013};
  var tactil = window.matchMedia && matchMedia('(hover: none)').matches;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vistas = [], io = null;

  function fotos(){
    document.querySelectorAll('.mc-card[data-slug]').forEach(function(c){
      if(c.closest('.mc-g2')) return;
      var id = F[c.getAttribute('data-slug')], a = c.querySelector('.mc-card__img'), img1 = a && a.querySelector('img');
      if(!id || !a || !img1 || a.querySelector('.mc-card__img2')) return;
      var im = document.createElement('img');
      im.className = 'mc-card__img2'; im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.loading = 'lazy'; im.decoding = 'async';
      im.src = 'https://cdnx.jumpseller.com/micelio-cafe/image/' + id + '/resize/900/1200';
      var cs = getComputedStyle(img1); im.style.objectFit = cs.objectFit; im.style.objectPosition = cs.objectPosition;
      if(cs.objectFit === 'contain'){ im.style.transformOrigin = cs.objectPosition; im.style.transform = 'scale(1.2)'; }   // el reverso viene con la bolsa más lejos
      a.appendChild(im);
      if(tactil && !quieto && io) io.observe(c);
    });
  }
  /* Celular: mientras la tarjeta está a la vista, alterna frente y reverso cada ~3,5 s */
  if(tactil && !quieto && 'IntersectionObserver' in window){
    io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        var i = vistas.indexOf(e.target);
        if(e.intersectionRatio >= .6 && i < 0){ vistas.push(e.target); e.target._mcT = Date.now(); }
        else if(e.intersectionRatio < .3 && i >= 0){ vistas.splice(i, 1); e.target.classList.remove('mc-ver2'); }
      });
    }, {threshold:[0, .3, .6, 1]});
    setInterval(function(){
      if(document.hidden) return;
      var t = Date.now();
      vistas.forEach(function(c, k){ if(t - c._mcT > 1200 + k*250){ c.classList.toggle('mc-ver2'); c._mcT = t + 2300; } });
    }, 400);
  }
  /* Sin "89 SCA" en los textos de distintivo */
  function textos(){
    document.querySelectorAll('.mc-badge, .mc-av__kicker, .mc-card__tag').forEach(function(el){
      if(el.querySelector('*') && !el.classList.contains('mc-card__tag')) return;
      el.childNodes.forEach(function(n){ if(n.nodeType === 3 && /SCA/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\s*·\s*\d+\s*(pts\s*)?SCA/i, ''); });
    });
  }
  /* "Retiro gratis en Puerto Varas" → Google Maps (misma dirección que Contacto) */
  function mapa(){
    document.querySelectorAll('.mc-home-trust-item').forEach(function(it){
      var t = it.querySelector('.mc-home-trust-title');
      if(!t || !/Retiro/i.test(t.textContent) || it.querySelector('.mc-trust-mapa')) return;
      var a = document.createElement('a');
      a.className = 'mc-trust-mapa';
      a.href = 'https://maps.google.com/maps?q=Los+Tilos+669+5500000%2C+Puerto+Varas%2C+Puerto+Varas%2C+Los+Lagos%2C+Chile';
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Retiro gratis en Puerto Varas: ver Los Tilos 669 en Google Maps (se abre en otra pestaña)');
      if(getComputedStyle(it).position === 'static') it.style.position = 'relative';
      it.classList.add('mc-home-trust-item--mapa'); it.appendChild(a);
    });
  }
  function todo(){ fotos(); textos(); mapa(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todo); else todo();
  /* Tarjetas que se arman después (Recomendados, carga de precios): revisar un rato */
  var n = 0, r = setInterval(function(){ todo(); if(++n > 12) clearInterval(r); }, 800);
})();
