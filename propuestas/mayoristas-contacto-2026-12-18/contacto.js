/* MAYORISTAS CONTACTO 18 dic: la zona bajo "Tres toques y conversamos" reacciona al formulario (#mxb-form). */
(function(){
  var form = document.getElementById('mxb-form'); if(!form) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function corto(r){ var l = r.closest('label'); return (l ? l.textContent : r.value).replace(/\s+/g, ' ').trim(); }
  function giro(){ var r = form.querySelector('input[name="giro"]:checked'); return r ? corto(r) : ''; }
  function val(n){ var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; }
  function alVerse(el, fn){
    if(!('IntersectionObserver' in window)){ fn(); return; }
    var io = new IntersectionObserver(function(es){ if(es[0].isIntersecting){ io.disconnect(); fn(); } }, { threshold: .3 });
    io.observe(el);
  }

  /* 1 · Ficha que se arma sola */
  var k1 = document.querySelector('[data-mxb-k1]');
  if(k1){
    var pon = function(k, v, ph){
      var li = k1.querySelector('[data-k="' + k + '"]'); if(!li) return;
      var em = li.querySelector('em'), t = v || ph;
      if(em.textContent === t) return;
      em.textContent = t; em.classList.toggle('vacio', !v); li.classList.toggle('ok', !!v);
      em.classList.remove('nuevo'); void em.offsetWidth; if(v && !quieto) em.classList.add('nuevo');
    };
    var ficha = function(){
      var nom = [val('nombre'), val('empresa')].filter(Boolean).join(' · ');
      var mail = val('email'), tel = val('telefono');
      var con = /.+@.+\..+/.test(mail) ? mail : (tel.replace(/\D/g, '').length >= 9 ? tel : '');
      pon('giro', giro(), 'Tu negocio');
      pon('nombre', nom, 'Tu nombre');
      pon('contacto', con, 'Tu correo o teléfono');
      k1.classList.toggle('listo', !!(giro() && nom && con));
    };
    form.addEventListener('input', ficha); form.addEventListener('change', ficha); ficha();
  }

  /* 2 · La palabra sigue tu elección */
  var k2 = document.querySelector('[data-mxb-k2]');
  if(k2){
    var cont = k2.querySelector('.mxb-k2__w'), ws = [].slice.call(cont.children), i = 0, eligio = false;
    var mapa = { 'Restaurante': 'restaurante', 'Hotel': 'hotel', 'Cafetería': 'cafetería', 'Empresa': 'empresa', 'Otro': 'negocio' };
    var base = ['cafetería', 'restaurante', 'hotel', 'empresa'];
    var muestra = function(txt){
      var n = ws.filter(function(s){ return s.textContent === txt; })[0];
      if(!n){ n = document.createElement('span'); n.textContent = txt; cont.appendChild(n); ws.push(n); }
      var act = cont.querySelector('.on'); if(act === n) return;
      if(act){ act.classList.remove('on'); act.classList.add('sale'); setTimeout(function(){ act.classList.remove('sale'); }, 520); }
      n.classList.add('on');
    };
    if(!quieto) setInterval(function(){ if(eligio || document.hidden) return; i = (i + 1) % base.length; muestra(base[i]); }, 2400);
    form.addEventListener('change', function(e){
      if(e.target.name !== 'giro') return;
      eligio = true; muestra(mapa[corto(e.target)] || 'negocio');
    });
    alVerse(k2, function(){ k2.classList.add('en-vista'); });
  }

  /* 3 · Conversación */
  var k3 = document.querySelector('[data-mxb-k3]');
  if(k3){
    var ms = [].slice.call(k3.querySelectorAll('.mxb-k3__m')), g1 = k3.querySelector('[data-k3-giro]');
    var art = { 'Restaurante': 'un restaurante', 'Hotel': 'un hotel', 'Cafetería': 'una cafetería', 'Empresa': 'una empresa', 'Otro': 'un negocio' };
    if(g1 && giro()) g1.textContent = art[giro()] || 'un negocio';
    alVerse(k3, function(){ ms.forEach(function(m, n){ setTimeout(function(){ m.classList.add('on'); }, quieto ? 0 : 250 + n * 1100); }); });
    form.addEventListener('change', function(e){
      if(e.target.name !== 'giro' || !g1) return;
      var t = art[corto(e.target)] || 'un negocio'; if(g1.textContent === t) return;
      g1.textContent = t;
      var m = g1.closest('.mxb-k3__m'); m.classList.remove('flash'); void m.offsetWidth; if(!quieto) m.classList.add('flash');
    });
  }
})();
