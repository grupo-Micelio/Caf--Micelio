/* Propuesta B · Elige por sabor: fichas horizontales con todos los tamaños y precios; accesorios por método.
   12-dic noche (pedido del dueño): en celular los cafés pasan a un carrusel horizontal con puntos. */
(function(T){if(!T)return;
  var SAB=[['todos','Todos'],['frutal','Frutales'],['dulce','Dulces y achocolatados'],['floral','Florales'],['decaf','Sin cafeína']];
  function notas(it){return it.notas.split(/,\s*| y /).filter(Boolean).map(function(n){return '<li>'+n.charAt(0).toUpperCase()+n.slice(1)+'</li>'}).join('')}
  function ficha(it){
    var tam=(it.tam||[]).map(function(t){return '<li><span>'+t[0]+'</span><i aria-hidden="true"></i><b>'+T.pesos(t[1])+'</b></li>'}).join('');
    return '<li class="mc-b-ficha" data-sabor="'+it.sabor+'"><a class="mc-b-ficha__foto" href="'+it.href+'" tabindex="-1">'+(it.nuevo?'<span class="mc-t-nuevo">Nuevo</span>':'')+T.img(it,'(max-width:575px) 40vw, 260px','mc-t-foto')+'</a><div class="mc-b-ficha__info">'+(it.badge?'<span class="mc-t-badge">'+it.badge+'</span>':'')+'<h3 class="mc-b-ficha__t"><a href="'+it.href+'">'+it.nombre+'</a></h3><p class="mc-b-ficha__o">'+[it.origen,it.proceso].filter(Boolean).join(' · ')+'</p><ul class="mc-b-notas">'+notas(it)+'</ul></div><div class="mc-b-ficha__compra"><ul class="mc-b-tam">'+tam+'</ul><a class="mc-t-btn mc-t-btn--main" href="'+it.href+'">Elegir molienda <span aria-hidden="true">→</span></a></div></li>'}
  var grupos={};T.acc.forEach(function(it){var k=it.marca||'Otros';(grupos[k]=grupos[k]||[]).push(it)});
  var NOMBRE={'Hario':'Hario V60'};
  function metodo(k){return '<li class="mc-b-met"><p class="mc-b-met__t">'+(NOMBRE[k]||k)+'</p><ul>'+grupos[k].map(function(it){return '<li><a href="'+it.href+'"><span class="mc-b-met__foto">'+T.img(it,'72px','mc-t-foto')+'</span><span class="mc-b-met__n">'+it.nombre+'</span><span class="mc-t-precio">'+it.precio+'</span></a></li>'}).join('')+'</ul></li>'}
  var html='<section class="mc-b-cab">'+T.rama(4,'#39433A','mc-b-rama')+'<div class="mc-t-eje mc-b-cab__in"><div class="mc-b-cab__a"><p class="mc-t-kicker">Tienda · Puerto Varas</p><h1 class="mc-t-h1">Café de especialidad y accesorios</h1><p class="mc-t-lead">Cafés de Colombia, Ruanda y Perú tostados en pequeños lotes en Puerto Varas, en grano o molido a tu gusto. Envío a todo Chile o retiro en Los Tilos 669.</p></div>'+
    '<div class="mc-b-sabor"><p class="mc-b-sabor__t" id="mc-b-sabor-t">¿Qué sabor buscas?</p><div class="mc-t-chips" role="group" aria-labelledby="mc-b-sabor-t">'+SAB.map(function(s,i){return '<button type="button" class="mc-t-chip" data-mc-sabor="'+s[0]+'" aria-pressed="'+(i?'false':'true')+'">'+s[1]+'</button>'}).join('')+'</div></div></div></section>'+
    '<section class="mc-b-sec" id="mc-cafes" aria-labelledby="mc-cafes-t"><div class="mc-t-eje"><div class="mc-b-sec__cab"><h2 class="mc-t-h2" id="mc-cafes-t">Cafés de especialidad</h2><p class="mc-b-sec__n" aria-live="polite"><span data-mc-cuenta>'+T.cafes.length+'</span> cafés</p></div><ul class="mc-b-lista">'+T.cafes.map(ficha).join('')+'</ul><div class="mc-b-puntos" role="group" aria-label="Cafés del carrusel"></div></div></section>'+
    '<section class="mc-b-sec mc-b-sec--acc" id="mc-preparar" aria-labelledby="mc-preparar-t"><div class="mc-t-eje"><div class="mc-b-sec__cab"><h2 class="mc-t-h2" id="mc-preparar-t">Para preparar en casa</h2><p class="mc-b-sec__n">Por método</p></div><ul class="mc-b-mets">'+Object.keys(grupos).map(metodo).join('')+'</ul></div></section>'+T.cierre;
  var w=T.montar(html,'mc-tienda--b');
  var chips=w.querySelectorAll('[data-mc-sabor]'),fichas=w.querySelectorAll('.mc-b-ficha'),cuenta=w.querySelector('[data-mc-cuenta]');
  [].forEach.call(chips,function(c){c.addEventListener('click',function(){var s=c.getAttribute('data-mc-sabor'),n=0;
    [].forEach.call(chips,function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    [].forEach.call(fichas,function(f){var ok=s==='todos'||f.getAttribute('data-sabor')===s;f.hidden=!ok;if(ok)n++});cuenta.textContent=n;lista.scrollLeft=0;pintar();});});
  var lista=w.querySelector('.mc-b-lista'),puntos=w.querySelector('.mc-b-puntos'),suave=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function visibles(){return [].filter.call(fichas,function(f){return !f.hidden})}
  function pintar(){var v=visibles();puntos.innerHTML=v.map(function(f,i){return '<button type="button" aria-label="Ver '+f.querySelector('.mc-b-ficha__t a').textContent+'"'+(i?'':' aria-current="true"')+'></button>'}).join('');puntos.hidden=v.length<2}
  function marcar(){var v=visibles(),b0=lista.getBoundingClientRect().left+parseFloat(getComputedStyle(lista).paddingLeft),k=0,min=1e9;
    v.forEach(function(f,j){var d=Math.abs(f.getBoundingClientRect().left-b0);if(d<min){min=d;k=j}});
    [].forEach.call(puntos.children,function(b,j){if(j===k)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
  var pend=0;lista.addEventListener('scroll',function(){if(!pend){pend=1;requestAnimationFrame(function(){pend=0;marcar()})}},{passive:true});
  puntos.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var j=[].indexOf.call(puntos.children,b),f=visibles()[j];
    lista.scrollTo({left:f.offsetLeft-lista.firstElementChild.offsetLeft,behavior:suave?'smooth':'auto'})});
  pintar();
})(window.mcTienda);
