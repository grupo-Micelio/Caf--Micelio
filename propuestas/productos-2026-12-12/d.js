/* Propuesta D · Combinada (pedido del dueño 12-dic noche): cabecera y tarjetas de A, selector rápido de formato y molienda, efecto que sube al carrito,
   tabla de sabor y acidez de cada café (imágenes c1 del dueño) que funciona como botón a la ficha técnica, accesorios por método de B,
   rama y flores de fondo, y menú horizontal en celular.
   Maqueta: los botones de carro no tocan el carro real. En vivo: Jumpseller.addProductToCart con la variante elegida; la tabla como imagen extra o campo del producto;
   en la ficha, un id="ficha-tecnica" (o un script que baje a .mc-ficha cuando la dirección termina en #ficha-tecnica). */
(function(T){if(!T)return;
  var CARRO='<svg class="mc-a-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2.2l2.1 10.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.5-1.2L20.6 8H6.1"/><circle cx="9.6" cy="19.4" r="1.4"/><circle cx="16.9" cy="19.4" r="1.4"/></svg>';
  var MOL=['Grano entero','Fino','Medio','Grueso'];
  var BASE=(function(){try{return window.parent.mcBase||''}catch(e){return ''}})();
  /* Tabla de sabor: textos leídos de las imágenes del dueño (fotos-web/<café>/c1.webp; Gaseke trae c2.webp). Geisha no indica acidez. Micorriza aún no tiene ficha técnica en su página. */
  var SAB={'/huila-natural':['huila-natural','Media','frutos rojos, chocolate blanco, vainilla y caramelo'],'/manzanares':['manzanares','Cítrica','chocolate dulce, caramelo, frutos secos y manjar blanco'],'/micorriza':['micorriza','Suave','buen cuerpo, dulzor, perfil redondo y retrogusto largo; 70 % lavado y 30 % natural'],'/gaseke-a1':['gaseke-a1','Media','durazno, flor de jamaica y naranja'],'/la-secreta-decaf':['la-secreta-decaf','Fina','azúcar morena y naranja'],'/geisha-montana-azul':['geisha-montana-azul','','jazmín, frutas del bosque, frambuesa, cereza y moris']};
  var HOJA='<svg class="mc-a-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z"/><path d="M5 19 13 11"/></svg>';
  function grupo(nombre,leyenda,ops){return '<fieldset class="mc-a-q__ops"><legend class="mc-a-q__l">'+leyenda+'</legend>'+ops.map(function(o,j){return '<label class="mc-a-op"><input type="radio" name="'+nombre+'" value="'+o[0]+'"'+(o[1]?' data-precio="'+o[1]+'"':'')+(j===0?' checked':'')+'><span>'+o[0]+'</span></label>'}).join('')+'</fieldset>'}
  function tarjeta(it,i){
    var id='mc-a-q-'+i,tam=it.tam||[],sb=SAB[it.href],ficha=it.href+'#ficha-tecnica';
    var q=tam.length?'<div class="mc-a-q" id="'+id+'" role="group" aria-label="Agregar '+it.nombre+' al carro" hidden><div class="mc-a-q__cab"><p class="mc-a-q__n">'+it.nombre+'</p><button type="button" class="mc-a-q__x" aria-label="Cerrar">×</button></div>'+
      grupo('mc-a-tam-'+i,'Formato',tam)+grupo('mc-a-mol-'+i,'Molienda',MOL.map(function(m){return [m]}))+
      '<button type="button" class="mc-a-q__ok">'+CARRO+'<span class="mc-a-q__ok-t">Agregar al carro · <span class="mc-a-q__p">'+T.pesos(tam[0][1])+'</span></span></button></div>':'';
    var boton=tam.length?'<button type="button" class="mc-a-carro" aria-expanded="false" aria-controls="'+id+'">'+CARRO+'<span class="mc-a-carro__txt" aria-hidden="true">Agregar</span><span class="mc-vh">Agregar '+it.nombre+' al carro</span></button>':'';
    return '<li><article class="mc-a-card">'+(it.nuevo?'<span class="mc-t-nuevo">Nuevo</span>':'')+'<span class="mc-a-card__foto mc-d-foto">'+T.img(it,'(max-width:575px) 80vw, (max-width:991px) 33vw, 400px','mc-t-foto')+'</span>'+(sb?'<a class="mc-d-sabor" href="'+ficha+'" tabindex="-1"><img src="'+BASE+'sabor/sabor-'+sb[0]+'.webp" alt="Tabla de sabor de '+it.nombre+': '+sb[2]+(sb[1]?'. Acidez '+sb[1].toLowerCase():'')+'" loading="lazy" decoding="async" width="800" height="1067"><span class="mc-d-sabor__ir">Ver ficha técnica <span aria-hidden="true">→</span></span></a><button type="button" class="mc-d-ver" aria-pressed="false">'+HOJA+'<span>Sabor y acidez</span></button>':'')+'<div class="mc-a-card__txt">'+(it.badge?'<span class="mc-t-badge">'+it.badge+'</span>':'')+'<h3 class="mc-a-card__t"><a href="'+it.href+'">'+it.nombre+'</a></h3><span class="mc-a-card__m">'+it.meta+'</span>'+(sb&&sb[1]?'<span class="mc-d-acidez"><i aria-hidden="true"></i>Acidez '+sb[1].toLowerCase()+'</span>':'')+'<div class="mc-a-card__pie">'+T.precioCorto(it)+boton+'</div></div>'+q+'</article></li>';
  }
  var grupos={};T.acc.forEach(function(it){var g=it.marca||'Otros';(grupos[g]=grupos[g]||[]).push(it)});
  var NOMBRE={'Hario':'Hario V60'};
  function metodo(g){return '<li class="mc-b-met"><h3 class="mc-b-met__t">'+(NOMBRE[g]||g)+'</h3><ul>'+grupos[g].map(function(it){return '<li class="mc-d-fila"><a class="mc-b-met__foto" href="'+it.href+'" tabindex="-1" aria-hidden="true">'+T.img(it,'72px','mc-t-foto')+'</a><a class="mc-b-met__n" href="'+it.href+'">'+it.nombre+'</a><span class="mc-t-precio">'+it.precio+'</span><button type="button" class="mc-a-acc__carro" aria-label="Agregar '+it.nombre+' al carro">'+CARRO+'</button></li>'}).join('')+'</ul></li>'}
  var html='<section class="mc-a-cab">'+T.red+T.rama(2,'#FFFFFF','mc-a-rama-cab')+'<div class="mc-t-eje mc-a-cab__in"><div class="mc-a-cab__a"><p class="mc-t-kicker">Tienda · Puerto Varas</p><h1 class="mc-t-h1">Café de especialidad y accesorios</h1><p class="mc-t-lead">Cafés de Colombia, Ruanda y Perú tostados en pequeños lotes en Puerto Varas, en grano o molido a tu gusto. Envío a todo Chile o retiro en Los Tilos 669.</p><nav class="mc-t-chips" aria-label="Secciones de la tienda"><a class="mc-t-chip" href="#mc-cafes">Cafés <b>'+T.cafes.length+'</b></a><a class="mc-t-chip" href="#mc-preparar">Para preparar <b>'+T.acc.length+'</b></a></nav></div>'+
    '<ol class="mc-a-pasos"><li><b>1</b><span>Elige tu café</span></li><li><b>2</b><span>Grano entero o molido fino, medio o grueso</span></li><li><b>3</b><span>Envío a todo Chile o retiro en la cafetería</span></li></ol></div></section>'+
    '<section class="mc-a-sec" id="mc-cafes" aria-labelledby="mc-cafes-t"><div class="mc-t-eje"><div class="mc-a-sec__cab"><div><h2 class="mc-t-h2" id="mc-cafes-t">Cafés de especialidad</h2><p class="mc-a-sec__p">Recién tostados. Elige tamaño y molienda en cada café.</p></div><a class="mc-a-sec__link" href="/cafes">Ver solo cafés →</a></div><ul class="mc-a-grid mc-d-riel">'+T.cafes.map(tarjeta).join('')+'</ul><div class="mc-b-puntos" role="group" aria-label="Cafés del carrusel"></div></div></section>'+
    '<section class="mc-a-sec mc-a-sec--acc" id="mc-preparar" aria-labelledby="mc-preparar-t">'+T.rama(3,'#39433A','mc-a-rama-acc')+'<div class="mc-t-eje"><div class="mc-a-sec__cab"><div><h2 class="mc-t-h2" id="mc-preparar-t">Para preparar en casa</h2><p class="mc-a-sec__p">Métodos y filtros AeroPress, Chemex y Hario.</p></div></div><ul class="mc-b-mets mc-d-riel">'+Object.keys(grupos).map(metodo).join('')+'</ul><div class="mc-b-puntos" role="group" aria-label="Métodos del carrusel"></div></div></section>'+T.cierre+'<div class="mc-a-velo" hidden></div>';
  var w=T.montar(html,'mc-tienda--a mc-tienda--d'),velo=w.querySelector('.mc-a-velo');
  function cerrar(q){var b=w.querySelector('[aria-controls="'+q.id+'"]');q.hidden=true;velo.hidden=true;b.setAttribute('aria-expanded','false');q.parentNode.classList.remove('is-q');return b}
  function abrir(b){var q=document.getElementById(b.getAttribute('aria-controls'));[].forEach.call(w.querySelectorAll('.mc-a-q:not([hidden])'),cerrar);q.hidden=false;velo.hidden=false;b.setAttribute('aria-expanded','true');q.parentNode.classList.add('is-q');var f=q.querySelector('input:checked');if(f)f.focus({preventScroll:true})}
  /* Efecto "sube al carrito" (pedido 12-dic noche): copia de la foto que vuela en arco hasta el carrito de la barra; el carrito salta y el contador sube. Con movimiento reducido solo cambia el contador. */
  var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function carroBarra(){return [].filter.call(document.querySelectorAll('.header__item--cart'),function(e){return e.getBoundingClientRect().width>0})[0]}
  function sumar(meta){var c=meta&&meta.querySelector('.theme-cart-counter');if(c)c.textContent=(parseInt(c.textContent,10)||0)+1}
  function volar(img){
    var meta=carroBarra();if(!meta)return;
    if(quieto||!img||!img.animate){sumar(meta);return}
    var a=img.getBoundingClientRect(),b=meta.getBoundingClientRect(),t=Math.min(a.width,a.height,200);
    var x0=a.left+a.width/2,y0=a.top+a.height/2,dx=b.left+b.width/2-x0,dy=b.top+b.height/2-y0;
    var v=document.createElement('div');v.className='mc-vuelo';v.setAttribute('aria-hidden','true');
    v.style.cssText='left:'+(x0-t/2)+'px;top:'+(y0-t/2)+'px;width:'+t+'px;height:'+t+'px';
    var c=img.cloneNode();c.removeAttribute('srcset');c.removeAttribute('sizes');c.removeAttribute('loading');c.src=img.currentSrc||img.src;c.alt='';c.className='mc-vuelo__img';
    v.appendChild(c);document.body.appendChild(v);
    var ms=850;
    v.animate([{transform:'translateX(0)'},{transform:'translateX('+dx+'px)'}],{duration:ms,easing:'cubic-bezier(.25,.6,.35,1)',fill:'forwards'});
    var y=c.animate([{transform:'translateY(0) scale(1)',borderRadius:'18px',opacity:1},{transform:'translateY('+(dy*.35)+'px) scale(.7)',borderRadius:'40%',opacity:1,offset:.45},{transform:'translateY('+dy+'px) scale(.14)',borderRadius:'50%',opacity:.75}],{duration:ms,easing:'cubic-bezier(.55,0,.85,.4)',fill:'forwards'});
    y.onfinish=function(){v.remove();sumar(meta);meta.animate([{transform:'scale(1)'},{transform:'scale(1.28)'},{transform:'scale(.92)'},{transform:'scale(1)'}],{duration:480,easing:'ease-out'})};
  }
  function fotoDe(el){var x=el.closest('.mc-a-card,.mc-a-acc,.mc-d-fila');return x&&x.querySelector('img.mc-t-foto')}
  function listo(el,txt){var t=el.querySelector('.mc-a-q__ok-t'),antes=t?t.innerHTML:'';el.classList.add('is-ok');if(t)t.textContent=txt;setTimeout(function(){el.classList.remove('is-ok');if(t)t.innerHTML=antes},1600)}
  w.addEventListener('click',function(e){
    var b=e.target.closest('.mc-a-carro');
    if(b){if(b.getAttribute('aria-expanded')==='true')cerrar(document.getElementById(b.getAttribute('aria-controls')));else abrir(b);return}
    var x=e.target.closest('.mc-a-q__x');if(x){cerrar(x.closest('.mc-a-q')).focus();return}
    if(e.target===velo){var q=w.querySelector('.mc-a-q:not([hidden])');if(q)cerrar(q).focus();return}
    var ok=e.target.closest('.mc-a-q__ok');if(ok){var q1=ok.closest('.mc-a-q');listo(ok,'Agregado al carro ✓');setTimeout(function(){if(!q1.hidden)cerrar(q1)},700);volar(fotoDe(ok));return}
    var vs=e.target.closest('.mc-d-ver');if(vs){var on=vs.getAttribute('aria-pressed')!=='true',cd=vs.closest('.mc-a-card');vs.setAttribute('aria-pressed',on);cd.classList.toggle('is-sabor',on);cd.querySelector('.mc-d-sabor').tabIndex=on?0:-1;return}
    var ac=e.target.closest('.mc-a-acc__carro');if(ac){listo(ac,'');volar(fotoDe(ac))}
  });
  w.addEventListener('change',function(e){var r=e.target;if(r.hasAttribute('data-precio'))r.closest('.mc-a-q').querySelector('.mc-a-q__p').textContent=T.pesos(+r.getAttribute('data-precio'))});
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var q=w.querySelector('.mc-a-q:not([hidden])');if(q)cerrar(q).focus()});
  /* Menú horizontal en celular (de B): cafés y métodos se deslizan de lado, con puntos. */
  [].forEach.call(w.querySelectorAll('.mc-d-riel'),function(lista){
    var puntos=lista.nextElementSibling,items=[].slice.call(lista.children),pend=0;
    puntos.innerHTML=items.map(function(it,i){var n=it.querySelector('h3');return '<button type="button" aria-label="Ver '+(n?n.textContent:i+1)+'"'+(i?'':' aria-current="true"')+'></button>'}).join('');
    function marcar(){var b0=lista.getBoundingClientRect().left+parseFloat(getComputedStyle(lista).paddingLeft),k=0,min=1e9;items.forEach(function(it,j){var d=Math.abs(it.getBoundingClientRect().left-b0);if(d<min){min=d;k=j}});[].forEach.call(puntos.children,function(b,j){if(j===k)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
    lista.addEventListener('scroll',function(){if(!pend){pend=1;requestAnimationFrame(function(){pend=0;marcar()})}},{passive:true});
    puntos.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var it=items[[].indexOf.call(puntos.children,b)];lista.scrollTo({left:it.offsetLeft-items[0].offsetLeft,behavior:quieto?'auto':'smooth'})});
  });
})(window.mcTienda);
