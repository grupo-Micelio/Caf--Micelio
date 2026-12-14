/* Propuesta A · Catálogo en dos tiempos: cafés grandes primero, accesorios después.
   12-dic noche (pedido del dueño): botón de carrito en cada tarjeta. En los cafés abre un selector rápido de formato y molienda.
   Maqueta: "Agregar al carro" solo muestra la confirmación, no toca el carro real. En vivo usaría Jumpseller.addProductToCart con la variante elegida. */
(function(T){if(!T)return;
  var CARRO='<svg class="mc-a-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2.2l2.1 10.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.5-1.2L20.6 8H6.1"/><circle cx="9.6" cy="19.4" r="1.4"/><circle cx="16.9" cy="19.4" r="1.4"/></svg>';
  var MOL=['Grano entero','Fino','Medio','Grueso'];
  function grupo(nombre,leyenda,ops){return '<fieldset class="mc-a-q__ops"><legend class="mc-a-q__l">'+leyenda+'</legend>'+ops.map(function(o,j){return '<label class="mc-a-op"><input type="radio" name="'+nombre+'" value="'+o[0]+'"'+(o[1]?' data-precio="'+o[1]+'"':'')+(j===0?' checked':'')+'><span>'+o[0]+'</span></label>'}).join('')+'</fieldset>'}
  function tarjeta(it,i){
    var id='mc-a-q-'+i,tam=it.tam||[];
    var q=tam.length?'<div class="mc-a-q" id="'+id+'" role="group" aria-label="Agregar '+it.nombre+' al carro" hidden><div class="mc-a-q__cab"><p class="mc-a-q__n">'+it.nombre+'</p><button type="button" class="mc-a-q__x" aria-label="Cerrar">×</button></div>'+
      grupo('mc-a-tam-'+i,'Formato',tam)+grupo('mc-a-mol-'+i,'Molienda',MOL.map(function(m){return [m]}))+
      '<button type="button" class="mc-a-q__ok">'+CARRO+'<span class="mc-a-q__ok-t">Agregar al carro · <span class="mc-a-q__p">'+T.pesos(tam[0][1])+'</span></span></button></div>':'';
    var boton=tam.length?'<button type="button" class="mc-a-carro" aria-expanded="false" aria-controls="'+id+'">'+CARRO+'<span class="mc-a-carro__txt" aria-hidden="true">Agregar</span><span class="mc-vh">Agregar '+it.nombre+' al carro</span></button>':'';
    return '<li><article class="mc-a-card">'+(it.nuevo?'<span class="mc-t-nuevo">Nuevo</span>':'')+'<span class="mc-a-card__foto">'+T.img(it,'(max-width:575px) 50vw, (max-width:991px) 33vw, 400px','mc-t-foto')+'</span><div class="mc-a-card__txt">'+(it.badge?'<span class="mc-t-badge">'+it.badge+'</span>':'')+'<h3 class="mc-a-card__t"><a href="'+it.href+'">'+it.nombre+'</a></h3><span class="mc-a-card__m">'+it.meta+'</span><div class="mc-a-card__pie">'+T.precioCorto(it)+boton+'</div></div>'+q+'</article></li>';
  }
  function acc(it){return '<li><article class="mc-a-acc">'+(it.nuevo?'<span class="mc-t-nuevo">Nuevo</span>':'')+'<span class="mc-a-acc__foto">'+T.img(it,'(max-width:575px) 50vw, 200px','mc-t-foto')+'</span>'+(it.marca?'<span class="mc-a-acc__marca">'+it.marca+'</span>':'')+'<h3 class="mc-a-acc__t"><a href="'+it.href+'">'+it.nombre+'</a></h3><div class="mc-a-acc__pie">'+T.precioCorto(it)+'<button type="button" class="mc-a-acc__carro" aria-label="Agregar '+it.nombre+' al carro">'+CARRO+'</button></div></article></li>'}
  var html='<section class="mc-a-cab">'+T.red+T.rama(2,'#FFFFFF','mc-a-rama-cab')+'<div class="mc-t-eje mc-a-cab__in"><div class="mc-a-cab__a"><p class="mc-t-kicker">Tienda · Puerto Varas</p><h1 class="mc-t-h1">Café de especialidad y accesorios</h1><p class="mc-t-lead">Cafés de Colombia, Ruanda y Perú tostados en pequeños lotes en Puerto Varas, en grano o molido a tu gusto. Envío a todo Chile o retiro en Los Tilos 669.</p><nav class="mc-t-chips" aria-label="Secciones de la tienda"><a class="mc-t-chip" href="#mc-cafes">Cafés <b>'+T.cafes.length+'</b></a><a class="mc-t-chip" href="#mc-preparar">Para preparar <b>'+T.acc.length+'</b></a></nav></div>'+
    '<ol class="mc-a-pasos"><li><b>1</b><span>Elige tu café</span></li><li><b>2</b><span>Grano entero o molido fino, medio o grueso</span></li><li><b>3</b><span>Envío a todo Chile o retiro en la cafetería</span></li></ol></div></section>'+
    '<section class="mc-a-sec" id="mc-cafes" aria-labelledby="mc-cafes-t"><div class="mc-t-eje"><div class="mc-a-sec__cab"><div><h2 class="mc-t-h2" id="mc-cafes-t">Cafés de especialidad</h2><p class="mc-a-sec__p">Recién tostados. Elige tamaño y molienda en cada café.</p></div><a class="mc-a-sec__link" href="/cafes">Ver solo cafés →</a></div><ul class="mc-a-grid">'+T.cafes.map(tarjeta).join('')+'</ul></div></section>'+
    '<section class="mc-a-sec mc-a-sec--acc" id="mc-preparar" aria-labelledby="mc-preparar-t">'+T.rama(3,'#39433A','mc-a-rama-acc')+'<div class="mc-t-eje"><div class="mc-a-sec__cab"><div><h2 class="mc-t-h2" id="mc-preparar-t">Para preparar en casa</h2><p class="mc-a-sec__p">Métodos y filtros AeroPress, Chemex y Hario.</p></div></div><ul class="mc-a-grid mc-a-grid--acc">'+T.acc.map(acc).join('')+'</ul></div></section>'+T.cierre+'<div class="mc-a-velo" hidden></div>';
  var w=T.montar(html,'mc-tienda--a'),velo=w.querySelector('.mc-a-velo');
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
  function fotoDe(el){var x=el.closest('.mc-a-card,.mc-a-acc');return x&&x.querySelector('img.mc-t-foto')}
  function listo(el,txt){var t=el.querySelector('.mc-a-q__ok-t'),antes=t?t.innerHTML:'';el.classList.add('is-ok');if(t)t.textContent=txt;setTimeout(function(){el.classList.remove('is-ok');if(t)t.innerHTML=antes},1600)}
  w.addEventListener('click',function(e){
    var b=e.target.closest('.mc-a-carro');
    if(b){if(b.getAttribute('aria-expanded')==='true')cerrar(document.getElementById(b.getAttribute('aria-controls')));else abrir(b);return}
    var x=e.target.closest('.mc-a-q__x');if(x){cerrar(x.closest('.mc-a-q')).focus();return}
    if(e.target===velo){var q=w.querySelector('.mc-a-q:not([hidden])');if(q)cerrar(q).focus();return}
    var ok=e.target.closest('.mc-a-q__ok');if(ok){var q1=ok.closest('.mc-a-q');listo(ok,'Agregado al carro ✓');setTimeout(function(){if(!q1.hidden)cerrar(q1)},700);volar(fotoDe(ok));return}
    var ac=e.target.closest('.mc-a-acc__carro');if(ac){listo(ac,'');volar(fotoDe(ac))}
  });
  w.addEventListener('change',function(e){var r=e.target;if(r.hasAttribute('data-precio'))r.closest('.mc-a-q').querySelector('.mc-a-q__p').textContent=T.pesos(+r.getAttribute('data-precio'))});
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var q=w.querySelector('.mc-a-q:not([hidden])');if(q)cerrar(q).focus()});
})(window.mcTienda);
