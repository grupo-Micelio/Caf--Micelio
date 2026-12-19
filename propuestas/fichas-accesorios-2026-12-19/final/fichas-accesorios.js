/* <script id="micelio-fichas-accesorios-js"> FICHAS ACCESORIOS 19 dic */
try{
(function(){
  var d=document,H=d.documentElement;
  /* Datos tomados de la descripción de cada producto. [ícono, etiqueta, valor, frase] */
  var D={
    'aeropress-clear':{marca:'AeroPress',nombre:'AeroPress Clear',meta:'Inmersión y presión',
      datos:[['ph-drop-half','Método','Inmersión y presión','Cafetera de inmersión y presión.'],['ph-cube','Material','Tritan transparente','Hecha en Tritan transparente, liviana y resistente.'],['ph-timer','Tiempo','Un par de minutos','En un par de minutos, un café limpio y con cuerpo.'],['ph-package','Incluye','Filtros de papel','Incluye filtros de papel para empezar.']],
      par:[['gaseke-a1','Gaseke A1'],['manzanares','Manzanares']]},
    'kit-v60-hario':{marca:'Hario',nombre:'Kit V60 Hario',meta:'Dripper y server de vidrio',
      datos:[['ph-funnel','Método','Café filtrado','Todo lo necesario para preparar café filtrado en casa.'],['ph-package','Incluye','Dripper y server','Set Hario V60 02 con dripper y server de vidrio.'],['ph-coffee','Rinde','1 a 4 tazas','Prepara de 1 a 4 tazas.'],['ph-sparkle','Resalta','Aromas y acidez','Resalta los aromas y la acidez de cada origen.']],
      par:[['huila-natural','Huila Natural'],['gaseke-a1','Gaseke A1']]},
    'filtros-de-papel-aeropress':{marca:'AeroPress',nombre:'Filtros AeroPress',meta:'Original, Clear y Go',
      datos:[['ph-check-circle','Para','Original, Clear y Go','Compatibles con AeroPress Original, Clear y Go.'],['ph-file','Tipo','Micro filtros','Micro filtros de papel originales AeroPress.'],['ph-coffee','Taza','Limpia y brillante','Retienen el sedimento y dejan una taza limpia y brillante.']],par:[]},
    'filtros-de-papel-chemex':{marca:'Chemex',nombre:'Filtros Chemex',meta:'Chemex de 6 a 10 tazas',
      datos:[['ph-check-circle','Para','6 a 10 tazas','Para cafeteras Chemex de 6 a 10 tazas.'],['ph-file','Papel','Más grueso','Originales Chemex, más gruesos que un filtro común.'],['ph-coffee','Taza','Limpia y dulce','Retienen aceites y sedimentos: taza muy limpia, dulce y clara.']],
      par:[['geisha-montana-azul','Geisha Montaña Azul'],['huila-natural','Huila Natural']]},
    'filtros-de-papel-v60-100-unidades':{marca:'Hario',nombre:'Filtros V60',meta:'V60 02 · 100 unidades',
      datos:[['ph-check-circle','Para','Hario V60 02','Filtros de papel Hario para V60 02.'],['ph-stack','Cantidad','100 unidades','Caja de 100: rinde más de tres meses de café diario.'],['ph-file','Papel','Blanco','Papel blanco que no aporta sabor y deja correr el agua pareja.']],par:[]},
    'filtros-de-papel-v60-50-unidades':{marca:'Hario',nombre:'Filtros V60',meta:'V60 02 · 50 unidades',
      datos:[['ph-check-circle','Para','Hario V60 02','Filtros de papel Hario para V60 02.'],['ph-stack','Cantidad','50 unidades','Paquete de 50 unidades.'],['ph-file','Papel','Blanco','Papel blanco que no aporta sabor y deja correr el agua pareja.']],par:[]}
  };
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}

  /* ---- tarjetas de /accesorios ---- */
  function tarjetas(){
    var n=0;
    d.querySelectorAll('.mc-ac__grid .product-block:not(.mc-fa-card)').forEach(function(b){
      var a=b.querySelector('a.product-block__name');if(!a)return;
      var x=D[(a.getAttribute('href')||'').replace(/^\/|\/$/g,'')];if(!x)return;
      var c=b.querySelector('.product-block__content'),pr=b.querySelector('.product-block__pricing');if(!c||!pr)return;
      var id=+b.getAttribute('data-product-id'),completo=a.textContent.trim(),agot=/agotado/i.test(b.textContent);
      H.classList.add('mc-fa');b.classList.add('mc-fa-card');n++;
      a.textContent=x.nombre;a.setAttribute('aria-label',completo);
      c.insertBefore(el('div','mc-fa-card__marca',x.marca),c.firstChild);
      c.insertBefore(el('div','mc-fa-card__meta',x.meta),pr);
      var pie=el('div','mc-fa-card__pie');c.appendChild(pie);pie.appendChild(pr);
      var bt=el('button','mc-fa-card__btn','<i class="ph ph-shopping-cart-simple" aria-hidden="true"></i><span>'+(agot?'Agotado':'Agregar')+'</span>');
      bt.type='button';bt.setAttribute('aria-label',(agot?'Agotado: ':'Agregar al carro: ')+completo);
      if(agot)bt.disabled=true;
      bt.addEventListener('click',function(){
        if(bt.disabled)return;
        if(typeof window.addToCart!=='function'||!id){location.href=a.getAttribute('href');return}
        var s=bt.querySelector('span');bt.disabled=true;bt.classList.add('is-ocupado');s.textContent='Agregando…';
        try{window.addToCart(id,completo,1,{})}catch(e){location.href=a.getAttribute('href');return}
        setTimeout(function(){bt.disabled=false;bt.classList.remove('is-ocupado');s.textContent='Agregar'},1800);
      });
      pie.appendChild(bt);
    });
    return n;
  }
  if(/^\/accesorios\/?$/.test(location.pathname)){
    var hechas=0,veces=0;
    (function ciclo(){hechas+=tarjetas();if(hechas<6&&++veces<40)setTimeout(ciclo,250)})();
  }

  /* ---- página de cada accesorio ---- */
  function pagina(){
    var x=D[location.pathname.replace(/^\/|\/$/g,'')],info=d.querySelector('.product-page__info'),h1=d.querySelector('.product-page__title');
    if(!x||!info||!h1||H.classList.contains('mc-fa-p'))return;
    var desc=info.querySelector('.product-page__description'),share=info.querySelector('share-component');if(!desc)return;
    H.classList.add('mc-fa','mc-fa-p');
    h1.parentNode.insertBefore(el('div','mc-fa-marca',x.marca),h1);
    var datos=el('div','mc-fa-datos mc-fa-n'+x.datos.length),det=el('p','mc-fa-det');det.setAttribute('aria-live','polite');
    var bts=[],act=-1,auto=null;
    function elegir(i){
      if(i===act)return;act=i;
      bts.forEach(function(b,k){b.classList.toggle('is-on',k===i);b.setAttribute('aria-pressed',k===i?'true':'false')});
      det.innerHTML='<i class="ph '+x.datos[i][0]+'" aria-hidden="true"></i><span>'+x.datos[i][3]+'</span>';
    }
    function parar(){if(auto){clearInterval(auto);auto=null}}
    x.datos.forEach(function(q,i){
      var b=el('button','mc-fa-dato','<i class="ph '+q[0]+'" aria-hidden="true"></i><span>'+q[1]+'</span><b>'+q[2]+'</b>');b.type='button';
      b.addEventListener('click',function(){parar();elegir(i)});
      b.addEventListener('mouseenter',function(){parar();elegir(i)});
      b.addEventListener('focus',parar);
      datos.appendChild(b);bts.push(b);
    });
    elegir(0);
    if(!quieto)auto=setInterval(function(){if(!d.hidden)elegir((act+1)%bts.length)},3200);
    info.insertBefore(datos,desc);info.insertBefore(det,desc);
    var envio=el('div','mc-fa-envio','<div><i class="ph ph-storefront" aria-hidden="true"></i><span><b>Retiro en tienda</b>Los Tilos 669, Puerto Varas</span></div><div><i class="ph ph-truck" aria-hidden="true"></i><span><b>Envíos a todo Chile</b>Despacho por Bluexpress</span></div>');
    var antes=share&&share.parentNode===info?share:null;
    if(x.par.length){
      var ps=desc.querySelectorAll('.product-page__body p');if(ps.length>1)ps[ps.length-1].classList.add('mc-fa-oculto');
      var par=el('div','mc-fa-par','<h2 class="mc-fa-par__t">Va bien con</h2><div class="mc-fa-par__g"></div>');
      info.insertBefore(par,antes);
      x.par.forEach(function(p){
        var a=el('a','mc-fa-cafe','<span class="mc-fa-cafe__f"></span><span class="mc-fa-cafe__n"><b>'+p[1]+'</b><em></em></span><i class="ph ph-arrow-right" aria-hidden="true"></i>');a.href='/'+p[0];
        par.querySelector('.mc-fa-par__g').appendChild(a);
        function pintar(o){if(o.f)a.querySelector('.mc-fa-cafe__f').style.backgroundImage='url("'+o.f+'")';if(o.n)a.querySelector('em').textContent='Desde $'+Number(o.n).toLocaleString('es-CL')}
        var k='mcFaCafe:'+p[0],g=null;try{g=JSON.parse(sessionStorage.getItem(k))}catch(e){}
        if(g){pintar(g);return}
        fetch('/'+p[0]).then(function(r){return r.ok?r.text():''}).then(function(t){
          if(!t)return;var o=new DOMParser().parseFromString(t,'text/html'),im=o.querySelector('meta[property="og:image"]'),pm=o.querySelector('meta[property="product:price:amount"]');
          var n=pm&&parseInt(pm.content,10);if(!n){var m=t.match(/"(?:lowPrice|price)"\s*:\s*"?(\d{4,6})/);n=m&&parseInt(m[1],10)}
          var res={f:im?im.content:'',n:n||0};pintar(res);try{sessionStorage.setItem(k,JSON.stringify(res))}catch(e){}
        }).catch(function(){});
      });
    }
    info.insertBefore(envio,antes);
    try{window.dispatchEvent(new Event('resize'))}catch(e){}
  }
  if(window.mcTpl==='product'){if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',pagina);else pagina()}
  window.mcFichaAccesorios={tarjetas:tarjetas,pagina:pagina};
})();
}catch(e){console.error("[micelio-ux.js] micelio-fichas-accesorios-js",e)}
/* FIN FICHAS ACCESORIOS 19 dic */
