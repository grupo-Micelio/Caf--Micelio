/* ===== NOSOTROS 18 dic · PROPUESTA A "Los tres" ===== */
(function(){
  var raiz = document.querySelector('.mc-nos--a'); if(!raiz) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var celu = window.matchMedia('(max-width:767px)');
  var captura = document.documentElement.classList.contains('mc-captura');
  function $$(s, el){ return Array.prototype.slice.call((el || raiz).querySelectorAll(s)); }

  /* Aparecer al bajar */
  if('IntersectionObserver' in window && !quieto && !captura){
    raiz.classList.add('js-revela');
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-visto'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    $$('.mc-nos-revela').forEach(function(el){ io.observe(el); });
  }

  /* Fotos de personas: mientras no estén subidas al tema se ve una foto de la casa; al subirlas con su nombre aparecen solas */
  $$('img[data-mc-foto]').forEach(function(im){
    var p = new Image();
    p.onload = function(){ if(!p.naturalWidth) return; im.alt = im.getAttribute('data-mc-alt') || ''; im.src = p.src; im.removeAttribute('data-mc-foto'); };
    p.src = im.getAttribute('data-mc-foto');
  });

  /* Portada en celular: las tres fotos se turnan, solas y con las flechas */
  var fotos = $$('.mc-a-trio__p'), turno = 0, relojTrio = 0;
  function verFoto(i){ fotos[turno].classList.remove('is-on'); turno = (i + fotos.length) % fotos.length; fotos[turno].classList.add('is-on'); }
  function andarTrio(){
    clearInterval(relojTrio); if(quieto || captura) return;
    relojTrio = setInterval(function(){ if(celu.matches && !document.hidden) verFoto(turno + 1); }, 4500);
  }
  $$('.mc-a-trio__fl').forEach(function(b){ b.addEventListener('click', function(){ verFoto(turno + (+b.getAttribute('data-dir'))); andarTrio(); }); });
  andarTrio();

  /* ¿Por qué Micelio?: paneles que se abren solos y al tocarlos */
  var caja = raiz.querySelector('[data-mc-paneles]');
  if(caja){
    var ps = $$('.mc-a-red__p', caja), nodos = $$('.mc-a-red__hifa i'), activo = 0, reloj = 0, pausa = false, visible = false;
    function abrir(i, desdeScroll){
      activo = i;
      ps.forEach(function(p, k){ p.classList.toggle('is-on', k === i); p.setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
      nodos.forEach(function(n, k){ n.classList.toggle('is-on', k === i); });
      if(celu.matches && !desdeScroll) caja.scrollTo({left: ps[i].offsetLeft - 20, behavior: quieto ? 'auto' : 'smooth'});
    }
    ps.forEach(function(p, i){
      p.addEventListener('click', function(){ abrir(i); });
      p.addEventListener('mouseenter', function(){ if(!celu.matches) abrir(i); });
      p.addEventListener('focus', function(){ abrir(i); });
    });
    caja.addEventListener('mouseenter', function(){ pausa = true; });
    caja.addEventListener('mouseleave', function(){ pausa = false; });
    caja.addEventListener('scroll', function(){
      if(!celu.matches) return;
      var x = caja.scrollLeft, mejor = 0, md = Infinity;
      ps.forEach(function(p, k){ var d = Math.abs(p.offsetLeft - 20 - x); if(d < md){ md = d; mejor = k; } });
      if(mejor !== activo) abrir(mejor, true);
    }, {passive:true});
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }, {threshold:.35}).observe(caja);
    if(!quieto && !captura) reloj = setInterval(function(){ if(visible && !pausa && !document.hidden && !celu.matches) abrir((activo + 1) % ps.length); }, 5500);
    abrir(0, true);
  }

  /* Nuestra historia: flechas, arrastre y avance */
  var pista = raiz.querySelector('.mc-a-hist__pista'), barra = raiz.querySelector('.mc-a-hist__avance i');
  if(pista){
    var hitos = $$('.mc-a-hito', pista);
    function paso(){ return hitos[1] ? hitos[1].offsetLeft - hitos[0].offsetLeft : 320; }
    $$('.mc-a-hist__flechas button').forEach(function(b){
      b.addEventListener('click', function(){ pista.scrollBy({left: paso() * +b.getAttribute('data-dir'), behavior: quieto ? 'auto' : 'smooth'}); });
    });
    function avance(){
      var max = pista.scrollWidth - pista.clientWidth, ancho = pista.clientWidth / pista.scrollWidth;
      barra.style.width = Math.max(12, ancho * 100) + '%';
      barra.style.transform = 'translateX(' + (max > 0 ? (pista.scrollLeft / max) * (100 / Math.max(ancho, .12) - 100) : 0) + '%)';
    }
    pista.addEventListener('scroll', avance, {passive:true}); addEventListener('resize', avance); avance();
    /* Arrastrar con el mouse */
    var x0 = 0, s0 = 0, abajo = false, movio = false;
    pista.addEventListener('pointerdown', function(e){ if(e.pointerType !== 'mouse') return; abajo = true; movio = false; x0 = e.clientX; s0 = pista.scrollLeft; });
    addEventListener('pointermove', function(e){ if(!abajo) return; var dx = e.clientX - x0; if(Math.abs(dx) > 4){ movio = true; pista.classList.add('is-arrastre'); } pista.scrollLeft = s0 - dx; });
    addEventListener('pointerup', function(){ if(!abajo) return; abajo = false; pista.classList.remove('is-arrastre'); });
    pista.addEventListener('click', function(e){ if(movio){ e.preventDefault(); e.stopPropagation(); } }, true);
    pista.addEventListener('keydown', function(e){ if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); pista.scrollBy({left: paso() * (e.key === 'ArrowRight' ? 1 : -1), behavior: quieto ? 'auto' : 'smooth'}); } });
  }
})();
