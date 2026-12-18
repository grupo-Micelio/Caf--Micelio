/* ===== NOSOTROS 18 dic · PROPUESTA C "La red" ===== */
(function(){
  var raiz = document.querySelector('.mc-nos--c'); if(!raiz) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var captura = document.documentElement.classList.contains('mc-captura');
  var mueve = !quieto && !captura;
  function $$(s, el){ return Array.prototype.slice.call((el || raiz).querySelectorAll(s)); }
  function verCuando(el, fn){
    if(!('IntersectionObserver' in window)){ fn(true); return; }
    new IntersectionObserver(function(es){ fn(es[0].isIntersecting); }, {threshold:.3}).observe(el);
  }
  /* Solo el foco con teclado detiene el avance (un clic no lo deja pausado) */
  function teclado(e){ try { return e.target.matches(':focus-visible'); } catch(_){ return true; } }
  function reiniciar(barra){ if(!barra || !mueve) return; barra.classList.remove('is-corre'); void barra.offsetWidth; barra.classList.add('is-corre'); }

  /* Aparecer al bajar */
  if('IntersectionObserver' in window && mueve){
    raiz.classList.add('js-revela');
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-visto'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    $$('.mc-nos-revela').forEach(function(el){ io.observe(el); });
  }

  /* Reconocimientos: al pasar o tocar un año, su foto queda adelante */
  var premios = raiz.querySelector('[data-mc-premios]');
  if(premios){
    var filas = $$('.mc-c-premio', premios), fotosP = $$('.mc-c-premios__fotos img', premios);
    function premio(i){
      filas.forEach(function(f, k){ f.classList.toggle('is-on', k === i); });
      fotosP.forEach(function(f, k){ f.classList.toggle('is-on', k === i); });
    }
    filas.forEach(function(f, i){
      f.addEventListener('mouseenter', function(){ premio(i); });
      f.addEventListener('focusin', function(){ premio(i); });
      f.addEventListener('click', function(){ premio(i); });
    });
    var pila = premios.querySelector('.mc-c-premios__fotos');
    if(pila) pila.addEventListener('click', function(){ var a = fotosP.findIndex(function(f){ return f.classList.contains('is-on'); }); premio((a + 1) % fotosP.length); });
  }

  /* ¿Por qué Micelio?: la red recorre sus cinco puntos */
  var red = raiz.querySelector('[data-mc-red]');
  if(red){
    var nodos = $$('.mc-c-red__nodo', red), centro = $$('.mc-c-red__centro img', red), rayos = $$('.mc-c-red__rayo', red), pasos = $$('.mc-c-red__paso', red);
    var barraR = red.querySelector('.mc-c-red__barra i'), actR = 0, verR = false, pausaR = false, relojR = 0;
    function irR(i){
      actR = i;
      nodos.forEach(function(n, k){ n.classList.toggle('is-on', k === i); n.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      [centro, rayos, pasos].forEach(function(l){ l.forEach(function(el, k){ el.classList.toggle('is-on', k === i); }); });
      reiniciar(barraR); programarR();
    }
    function programarR(){
      clearTimeout(relojR); if(!mueve) return;
      relojR = setTimeout(function(){ if(verR && !pausaR && !document.hidden) irR((actR + 1) % nodos.length); else programarR(); }, 5500);
    }
    nodos.forEach(function(n, i){ n.addEventListener('click', function(){ irR(i); }); });
    /* Se detiene solo con el mouse sobre la red (no sobre toda la sección) */
    var escR = red.querySelector('.mc-c-red__esc');
    escR.addEventListener('mouseenter', function(){ pausaR = true; });
    escR.addEventListener('mouseleave', function(){ pausaR = false; });
    red.addEventListener('focusin', function(e){ if(teclado(e)) pausaR = true; });
    red.addEventListener('focusout', function(){ pausaR = false; });
    verCuando(red, function(v){ verR = v; });
    irR(0);
  }

  /* Nuestra historia: un capítulo a la vez, con flechas, riel y deslizar */
  var hist = raiz.querySelector('[data-mc-hist]');
  if(hist){
    var figs = $$('.mc-c-hist__f', hist), caps = $$('.mc-c-hist__cap', hist), items = $$('.mc-c-hist__riel li', hist);
    var riel = hist.querySelector('.mc-c-hist__riel'), barraH = hist.querySelector('.mc-c-hist__barra i');
    var actH = 0, verH = false, pausaH = false, relojH = 0, total = caps.length;
    function irH(i, desdeRiel){
      actH = (i + total) % total;
      figs.forEach(function(f, k){ f.classList.toggle('is-on', k === actH); });
      caps.forEach(function(c, k){ c.classList.toggle('is-on', k === actH); });
      items.forEach(function(li, k){
        li.classList.toggle('is-hecho', k < actH);
        var b = li.querySelector('button');
        if(k === actH) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      /* En celular el riel se corre solo, sin mover la página */
      if(riel && riel.scrollWidth > riel.clientWidth + 4 && !desdeRiel){
        var li = items[actH], x = li.offsetLeft - riel.offsetLeft - 20;
        riel.scrollTo({left: Math.max(0, x), behavior: mueve ? 'smooth' : 'auto'});
      }
      reiniciar(barraH); programarH();
    }
    function programarH(){
      clearTimeout(relojH); if(!mueve) return;
      relojH = setTimeout(function(){ if(verH && !pausaH && !document.hidden) irH(actH + 1); else programarH(); }, 7000);
    }
    items.forEach(function(li, i){ li.querySelector('button').addEventListener('click', function(){ irH(i, true); }); });
    $$('[data-mc-dir]', hist).forEach(function(b){ b.addEventListener('click', function(){ irH(actH + (+b.getAttribute('data-mc-dir'))); }); });
    var fotosH = hist.querySelector('.mc-c-hist__fotos'), x0 = null, y0 = null;
    [fotosH, riel].forEach(function(el){ if(!el) return; el.addEventListener('mouseenter', function(){ pausaH = true; }); el.addEventListener('mouseleave', function(){ pausaH = false; }); });
    hist.addEventListener('focusin', function(e){ if(teclado(e)) pausaH = true; });
    hist.addEventListener('focusout', function(){ pausaH = false; });
    fotosH.addEventListener('pointerdown', function(e){ x0 = e.clientX; y0 = e.clientY; });
    fotosH.addEventListener('pointerup', function(e){
      if(x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) irH(actH + (dx < 0 ? 1 : -1));
    });
    fotosH.addEventListener('pointercancel', function(){ x0 = null; });
    hist.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight'){ irH(actH + 1); e.preventDefault(); }
      if(e.key === 'ArrowLeft'){ irH(actH - 1); e.preventDefault(); }
    });
    verCuando(hist, function(v){ verH = v; });
    irH(0);
  }

  /* Lo que hemos aprendido: la frase y su tarjeta cambian juntas */
  var apr = raiz.querySelector('[data-mc-apr]');
  if(apr){
    var frases = $$('.mc-c-apr__rota > span', apr), tarjetas = $$('.mc-c-apr__c', apr), actA = 0, verA = false, pausaA = false, relojA = 0;
    function irA(i){
      var antes = actA; actA = i;
      frases.forEach(function(f, k){
        f.classList.toggle('is-on', k === i);
        f.classList.toggle('is-sale', k === antes && k !== i);
      });
      tarjetas.forEach(function(t, k){ t.classList.toggle('is-on', k === i); t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      programarA();
    }
    function programarA(){
      clearTimeout(relojA); if(!mueve) return;
      relojA = setTimeout(function(){ if(verA && !pausaA && !document.hidden) irA((actA + 1) % frases.length); else programarA(); }, 4200);
    }
    tarjetas.forEach(function(t, i){ t.addEventListener('click', function(){ irA(i); }); });
    var listaA = apr.querySelector('.mc-c-apr__lista');
    listaA.addEventListener('mouseenter', function(){ pausaA = true; });
    listaA.addEventListener('mouseleave', function(){ pausaA = false; });
    verCuando(apr, function(v){ verA = v; });
    irA(0);
  }

  /* Un día en Micelio: arma las columnas que suben y bajan despacio */
  var gal = raiz.querySelector('[data-mc-gal]');
  if(gal){
    var fotosG = $$('img', gal), formas = ['1/1', '4/5', '3/4', '4/5', '4/5', '1/1', '4/5', '3/4'];
    var cel = window.matchMedia ? matchMedia('(max-width:767px)') : {matches:false};
    function armar(){
      var n = cel.matches ? 2 : 4, copias = cel.matches ? 1 : 2;
      if(gal.getAttribute('data-n') === String(n)) return;
      gal.setAttribute('data-n', n); gal.innerHTML = '';
      var pistas = [];
      for(var c = 0; c < n; c++){
        var col = document.createElement('div'); col.className = 'mc-c-gal__col';
        var pista = document.createElement('div'); pista.className = 'mc-c-gal__pista';
        col.appendChild(pista); gal.appendChild(col); pistas.push(pista);
      }
      fotosG.forEach(function(f, i){ f.style.setProperty('--r', formas[i % formas.length]); pistas[i % n].appendChild(f); });
      /* Cada mitad de la pista mide más que la ventana: así el giro no deja huecos */
      pistas.forEach(function(p){
        var base = Array.prototype.slice.call(p.children), veces = copias * 2 - 1;
        for(var v = 0; v < veces; v++) base.forEach(function(f){ var k = f.cloneNode(true); k.alt = ''; k.setAttribute('aria-hidden', 'true'); p.appendChild(k); });
      });
      gal.classList.add('is-listo');
    }
    armar();
    if(cel.addEventListener) cel.addEventListener('change', armar);
  }
})();
