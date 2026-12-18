/* ===== NOSOTROS 18 dic · PROPUESTA B "La barra" ===== */
(function(){
  var raiz = document.querySelector('.mc-nos--b'); if(!raiz) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var captura = document.documentElement.classList.contains('mc-captura');
  function $$(s, el){ return Array.prototype.slice.call((el || raiz).querySelectorAll(s)); }

  /* Aparecer al bajar */
  if('IntersectionObserver' in window && !quieto && !captura){
    raiz.classList.add('js-revela');
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-visto'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    $$('.mc-nos-revela').forEach(function(el){ io.observe(el); });
  }

  /* ¿Por qué Micelio?: cambia la parada, la foto y el ambiente */
  var mapa = raiz.querySelector('[data-mc-mapa]');
  if(mapa){
    var paradas = $$('.mc-b-mapa__ruta li', mapa), fotos = $$('.mc-b-mapa__foto img', mapa), amb = $$('.mc-b-mapa__amb img', mapa);
    var barra = mapa.querySelector('.mc-b-mapa__barra i'), activo = 0, visible = false, pausa = false, reloj = 0;
    function ir(i){
      activo = i;
      paradas.forEach(function(p, k){ p.classList.toggle('is-on', k === i); p.querySelector('button').setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
      fotos.forEach(function(f, k){ f.classList.toggle('is-on', k === i); });
      amb.forEach(function(f, k){ f.classList.toggle('is-on', k === i); });
      if(barra && !quieto && !captura){ barra.classList.remove('is-corre'); void barra.offsetWidth; barra.classList.add('is-corre'); }
      programar();
    }
    function programar(){
      clearTimeout(reloj);
      if(quieto || captura) return;
      reloj = setTimeout(function(){ if(visible && !pausa && !document.hidden) ir((activo + 1) % paradas.length); else programar(); }, 6000);
    }
    paradas.forEach(function(p, i){ p.querySelector('button').addEventListener('click', function(){ ir(i); }); });
    var ruta = mapa.querySelector('.mc-b-mapa__ruta') || mapa;
    ruta.addEventListener('mouseenter', function(){ pausa = true; });
    ruta.addEventListener('mouseleave', function(){ pausa = false; });
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }, {threshold:.3}).observe(mapa);
    ir(0);
  }

  /* Nuestra historia: la línea crece mientras bajas */
  var lista = raiz.querySelector('.mc-b-hist__lista');
  if(lista){
    function crecer(){
      if(captura){ lista.style.setProperty('--avance', 1); return; }
      var r = lista.getBoundingClientRect(), v = innerHeight * .6;
      var a = Math.min(1, Math.max(0, (v - r.top) / r.height));
      lista.style.setProperty('--avance', a.toFixed(3));
    }
    addEventListener('scroll', crecer, {passive:true}); addEventListener('resize', crecer); crecer();
  }
})();
