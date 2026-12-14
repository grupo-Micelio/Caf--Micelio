
(function(){
  /* ---------- Ajustes ---------- */
  var AJUSTES = {
    hifas: (innerWidth<768?60:110),                               // cuántas hifas crecen a la vez (menos = más liviano)
    densidad: (innerWidth<768?4:5),                              // qué tan tupido queda el tejido (5 suave, 9 muy denso)
    colorSobreOscuro: 'rgba(242,234,219,.15)',// crema sobre fondos bosque
    colorSobreClaro:  'rgba(57,67,58,.06)',  // bosque muy suave sobre fondos crema
    grosor: .8,                               // grosor de la línea en px
    pasosPorCuadro: 2,                        // velocidad de caída
    soloEnInicio: false,                      // true = solo en la portada
    /* Elementos cuyo fondo se mira para decidir el color de la línea.
       Puedes forzar uno con data-micelio="oscuro" o data-micelio="claro". */
    /* Portadas: la red empieza justo debajo de ellas (nunca dentro) */
    portadas: '.theme-slider, .mc-hero, .mc-ab-hero, .mxb-hero, .mc-ct-hero',
    fondos: 'header, footer, section, .section, [class*="component"], [data-micelio]'
  };

  var red = document.getElementById('micelio-red');
  if(!red) return;
  if(AJUSTES.soloEnInicio && location.pathname !== '/') { red.remove(); return; }

  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CH = 900, BANDA = 60, PASO = 2.4;
  var tramos = [], hifas = [], semillas = [], densidad = [], oscuros = [];
  var libres = [], zonas = [], inicio = 0, W = 0, alto = 0, RES = 1, maxDens = 0, limite = 0, anchoPrevio = 0;

  function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function luz(c){ var m = c.match(/[\d.]+/g); if(!m) return -1; if(m.length > 3 && +m[3] === 0) return -1; return (.299*m[0] + .587*m[1] + .114*m[2]) / 255; }

  /* Franjas oscuras de la página: ahí la línea va en crema */
  function leerFondos(){
    oscuros = [];
    var base = luz(getComputedStyle(document.body).backgroundColor);
    if(base >= 0 && base < .5) oscuros.push([0, alto]);
    $$(AJUSTES.fondos).forEach(function(el){
      var r = el.getBoundingClientRect(); if(r.height < 40 || r.width < innerWidth*.5) return;
      var forzado = el.getAttribute('data-micelio'), L = luz(getComputedStyle(el).backgroundColor);
      var oscuro = forzado ? forzado === 'oscuro' : (L >= 0 && L < .5);
      if(oscuro) oscuros.push([r.top + scrollY, r.bottom + scrollY]);
    });
  }
  function esOscuro(y){ for(var i=0;i<oscuros.length;i++){ if(y >= oscuros[i][0] && y < oscuros[i][1]) return true; } return false; }

  /* Dónde termina la portada de esta página (0 si no tiene) */
  function medirInicio(){
    var y = 0;
    $$(AJUSTES.portadas).forEach(function(el){ var r = el.getBoundingClientRect(); if(r.height > 100 && r.top + scrollY < 400) y = Math.max(y, r.bottom + scrollY); });
    inicio = Math.round(y); red.style.clipPath = 'inset(' + inicio + 'px 0 0 0)';
  }
  /* Tarjetas, fotos y botones quedan por encima de la red: se sube cada bloque con fondo o imagen */
  var MEDIA = /^(IMG|PICTURE|VIDEO|IFRAME|CANVAS)$/;
  function transparente(c){ return !c || c === 'transparent' || /,\s*0\)$/.test(c); }
  function limpiar(){
    var cw = document.documentElement.clientWidth;
    $$('main *, footer *').forEach(function(el){
      if(el.closest('.mc-red-encima, .mc-red-z, .mc-red-ok, header, dialog, .offcanvas, #micelio-red') || el.closest(AJUSTES.portadas)) return;
      var r = el.getBoundingClientRect(); if(r.width < 30 || r.height < 30 || r.width >= cw - 8) return;
      var cs = getComputedStyle(el);
      var tiene = MEDIA.test(el.tagName) || cs.backgroundImage !== 'none' || !transparente(cs.backgroundColor);
      if(!tiene || cs.position === 'fixed' || cs.position === 'sticky') return;
      el.classList.add(cs.position === 'static' ? 'mc-red-encima' : (cs.zIndex === 'auto' ? 'mc-red-z' : 'mc-red-ok'));
    });
    zonas = [];
    $$('.mc-red-encima, .mc-red-z, .mc-red-ok').forEach(function(el){
      var r = el.getBoundingClientRect(); if(!r.width || !r.height) return;
      var z = [r.left - 3, r.top + scrollY - 3, r.right + 3, r.bottom + scrollY + 3];
      for(var k = franja(z[1]); k <= franja(z[3]); k++){ (zonas[k] = zonas[k] || []).push(z); }
    });
    libres = [];
    zonas.forEach(function(l, k){
      if(!l) return;
      var t = l.map(function(z){ return [Math.max(0, z[0]), Math.min(W, z[2])]; }).sort(function(a, b){ return a[0] - b[0]; });
      var tapado = 0, x0 = -1, x1 = -1;
      t.forEach(function(iv){ if(iv[0] > x1){ if(x1 > x0) tapado += x1 - x0; x0 = iv[0]; x1 = iv[1]; } else x1 = Math.max(x1, iv[1]); });
      if(x1 > x0) tapado += x1 - x0;
      libres[k] = Math.max(.15, 1 - tapado / Math.max(1, W));
    });
  }
  function enZona(x, y){ var l = zonas[franja(y)]; if(!l) return false; for(var i=0;i<l.length;i++){ var z = l[i]; if(x >= z[0] && x <= z[2] && y >= z[1] && y <= z[3]) return true; } return false; }
  function tope(b){ return maxDens * (libres[b] == null ? 1 : libres[b]); }
  var esperaLimpiar = 0;
  function limpiarLuego(){ clearTimeout(esperaLimpiar); esperaLimpiar = setTimeout(limpiar, 300); }

  /* Lienzos por tramos de 900 px: livianos de memoria */
  function tramo(i){
    if(tramos[i]) return tramos[i];
    var h = Math.max(1, Math.min(CH, alto - i*CH)), c = document.createElement('canvas');
    c.width = Math.round(W*RES); c.height = Math.round(h*RES);
    c.style.top = (i*CH) + 'px'; c.style.width = W + 'px'; c.style.height = h + 'px';
    red.appendChild(c);
    var g = c.getContext('2d'); g.setTransform(RES, 0, 0, RES, 0, -i*CH*RES); g.lineCap = 'round';
    return (tramos[i] = g);
  }
  function nuevaHifa(x, y, a){ return {x:x, y:y, a:a, vida:0, max:500 + Math.random()*1100, quieta:false}; }
  function preparar(){
    W = document.documentElement.clientWidth; alto = document.body.scrollHeight; anchoPrevio = W;
    RES = Math.min(window.devicePixelRatio || 1, 1.5);
    red.style.height = alto + 'px'; red.innerHTML = ''; tramos = [];
    densidad = new Array(Math.ceil(alto / BANDA) + 2).fill(0);
    maxDens = W * AJUSTES.densidad;
    semillas = []; hifas = [];
    medirInicio();
    var n = Math.min(AJUSTES.hifas, Math.round(W / 11));
    for(var i=0;i<n;i++) hifas.push(nuevaHifa(Math.random()*W, inicio + 1 + Math.random()*10, Math.PI/2 + (Math.random() - .5)*1.0));
    leerFondos(); limpiar(); limite = scrollY + innerHeight + 40;
  }
  /* Si la página cambia de alto (fotos que cargan, filtros), se ajusta sin borrar lo dibujado */
  function crecerPagina(){
    var h = document.body.scrollHeight; if(Math.abs(h - alto) < 2) return;
    alto = h; red.style.height = alto + 'px';
    while(densidad.length < Math.ceil(alto / BANDA) + 2) densidad.push(0);
    medirInicio(); leerFondos(); limpiarLuego();
  }
  function franja(y){ return Math.max(0, Math.floor(y / BANDA)); }

  /* Cuando una hifa termina, renace desde la red ya tejida, en la zona menos tupida de lo que se ve */
  function renacer(h){
    var lim = Math.min(limite, alto), arriba = Math.max(inicio, scrollY - 120), mejor = null, md = Infinity;
    var b = franja(arriba); while(b*BANDA < lim && densidad[b] >= tope(b)) b++;
    if(b*BANDA >= lim){ b = franja(inicio); while(b*BANDA < lim && densidad[b] >= tope(b)) b++; }
    if(b*BANDA >= lim){ h.x = Math.random()*W; h.y = lim + 1; h.a = Math.PI/2 + (Math.random() - .5)*1.4; h.vida = 0; h.quieta = true; return; }
    var y0 = b*BANDA;
    for(var k=0;k<12;k++){
      var q = semillas[(Math.random()*semillas.length) | 0];
      if(!q || q[1] > lim || q[1] < inicio || q[1] < y0 - BANDA*4) continue;
      var d = densidad[franja(q[1])] + Math.abs(q[1] - y0)*2;
      if(d < md){ md = d; mejor = q; }
    }
    if(mejor && densidad[franja(mejor[1])] < tope(franja(mejor[1]))*1.3){ h.x = mejor[0]; h.y = mejor[1]; h.a = Math.random()*Math.PI*2; }
    else { h.x = Math.random()*W; h.y = Math.max(inicio, y0 - 30 - Math.random()*60); h.a = Math.PI/2 + (Math.random() - .5)*1.2; }
    h.vida = 0; h.max = 500 + Math.random()*1100; h.quieta = false;
  }
  function avanzar(h){
    if(h.y > limite){ h.quieta = true; return false; }      // espera a que la persona baje
    h.a += (Math.random() - .5)*.34;                          // se curva
    h.a += (Math.PI/2 - h.a)*.004;                            // y cae, despacio
    var nx = h.x + Math.cos(h.a)*PASO, ny = h.y + Math.sin(h.a)*PASO;
    if(nx < 0 || nx > W){ h.a = Math.PI - h.a; nx = Math.max(0, Math.min(W, nx)); }
    if(ny < inicio){ h.a = Math.PI/2 + (Math.random() - .5)*1.2; ny = inicio + 1; }
    var b = franja(ny);
    var libre = !enZona(nx, ny) && !enZona(h.x, h.y);
    if(ny < alto && libre){
      var color = esOscuro(ny) ? AJUSTES.colorSobreOscuro : AJUSTES.colorSobreClaro;
      var ci = Math.floor(ny / CH), cj = Math.floor(Math.max(0, h.y) / CH);
      [ci, cj].forEach(function(k, n){
        if(n && k === ci) return;
        var g = tramo(k); g.strokeStyle = color; g.lineWidth = AJUSTES.grosor;
        g.beginPath(); g.moveTo(h.x, h.y); g.lineTo(nx, ny); g.stroke();
      });
      densidad[b] += PASO;
    }
    h.x = nx; h.y = ny; h.vida++;
    if(libre && h.vida % 14 === 0){ if(semillas.length < 6000) semillas.push([nx, ny]); else semillas[(Math.random()*6000) | 0] = [nx, ny]; }
    if(h.vida > h.max || ny > alto || densidad[b] > tope(b)*1.6) renacer(h);
    return true;
  }
  function correr(pasos){ var n = 0; for(var s=0;s<pasos;s++){ for(var i=0;i<hifas.length;i++){ if(!hifas[i].quieta && avanzar(hifas[i])) n++; } } return n; }
  function dibujarDeUnaVez(){ for(var k=0;k<400;k++){ if(!correr(4)) break; } }   // para "reducir movimiento"

  function alBajar(){
    limite = scrollY + innerHeight + 40;
    hifas.forEach(function(h){ if(h.quieta){ if(h.y <= limite) h.quieta = false; else if(h.y > limite + 200) renacer(h); } });
    if(quieto) setTimeout(dibujarDeUnaVez, 0);
  }

  function iniciar(){
    preparar();
    addEventListener('scroll', alBajar, {passive:true});
    addEventListener('resize', function(){ if(document.documentElement.clientWidth !== anchoPrevio){ preparar(); if(quieto) dibujarDeUnaVez(); } });
    if('ResizeObserver' in window) new ResizeObserver(crecerPagina).observe(document.body);
    if(quieto){ dibujarDeUnaVez(); return; }
    (function bucle(){
      if(!document.hidden) correr(AJUSTES.pasosPorCuadro);   // pausa si la pestaña no está a la vista
      requestAnimationFrame(bucle);
    })();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
