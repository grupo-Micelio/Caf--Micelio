/* Propuesta C · Tienda con filtros: barra lateral (computador) o chips (celular); ordenar usa el orden nativo de Jumpseller. */
(function(T){if(!T)return;
  T.items.forEach(function(it){it.f={tipo:it.cafe?'Cafés':'Accesorios',origen:it.cafe?(/^Blend/i.test(it.origen)?'Blend':it.origen):'',proceso:it.cafe&&it.proceso?it.proceso:'',marca:it.marca||''}});
  var GR=[['tipo','Tipo'],['origen','Origen'],['proceso','Proceso'],['marca','Marca']];
  function valores(k){var c={};T.items.forEach(function(it){var v=it.f[k];if(v)c[v]=(c[v]||0)+1});return Object.keys(c).map(function(v){return [v,c[v]]})}
  function grupo(g){return '<fieldset class="mc-c-gr"><legend>'+g[1]+'</legend>'+valores(g[0]).map(function(v){return '<button type="button" class="mc-c-op" data-k="'+g[0]+'" data-v="'+v[0]+'" aria-pressed="false"><span class="mc-c-op__box" aria-hidden="true"></span>'+v[0]+'<small>'+v[1]+'</small></button>'}).join('')+'</fieldset>'}
  function tarjeta(it){return '<li data-tipo="'+it.f.tipo+'" data-origen="'+it.f.origen+'" data-proceso="'+it.f.proceso+'" data-marca="'+it.f.marca+'"><a class="mc-c-card" href="'+it.href+'">'+(it.nuevo?'<span class="mc-t-nuevo">Nuevo</span>':'')+'<span class="mc-c-card__foto">'+T.img(it,'(max-width:575px) 50vw, 300px','mc-t-foto')+'</span><span class="mc-c-card__txt">'+(it.badge?'<span class="mc-t-badge">'+it.badge+'</span>':(it.marca?'<span class="mc-c-card__marca">'+it.marca+'</span>':''))+'<h3 class="mc-c-card__t">'+it.nombre+'</h3>'+(it.meta?'<span class="mc-c-card__m">'+it.meta+'</span>':'')+T.precioCorto(it)+'</span></a></li>'}
  var ORD=[['position-asc','Recomendados'],['price-asc','Precio: menor a mayor'],['price-desc','Precio: mayor a menor'],['name-asc','Nombre A–Z']];
  var actual=(new URLSearchParams(location.search).get('sorting'))||'position-asc';
  var html='<section class="mc-c-cab">'+T.rama(3,'#39433A','mc-c-rama')+'<div class="mc-t-eje mc-c-cab__in"><div><p class="mc-t-kicker">Tienda · Puerto Varas</p><h1 class="mc-t-h1">Café de especialidad y accesorios</h1><p class="mc-c-cab__p">Tostado en pequeños lotes en Puerto Varas. Grano o molido, envío a todo Chile.</p></div>'+
    '<label class="mc-c-ord">Ordenar<select onchange="location.search=\'?sorting=\'+this.value">'+ORD.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===actual?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label></div></section>'+
    '<div class="mc-t-eje mc-c-cuerpo"><aside class="mc-c-lado" aria-label="Filtros"><div class="mc-c-lado__cab"><p>Filtrar</p><button type="button" class="mc-c-limpiar" hidden>Limpiar</button></div>'+GR.map(grupo).join('')+'</aside>'+
    '<section class="mc-c-res" aria-labelledby="mc-c-res-t"><div class="mc-c-res__cab"><h2 class="mc-c-res__t" id="mc-c-res-t"><span data-mc-n>'+T.items.length+'</span> productos</h2><div class="mc-c-activos" aria-live="polite"></div></div><ul class="mc-c-grid">'+T.items.map(tarjeta).join('')+'</ul></section></div>'+T.cierre;
  var w=T.montar(html,'mc-tienda--c');
  var ops=w.querySelectorAll('.mc-c-op'),lis=w.querySelectorAll('.mc-c-grid > li'),n=w.querySelector('[data-mc-n]'),act=w.querySelector('.mc-c-activos'),limp=w.querySelector('.mc-c-limpiar');
  function aplicar(){var sel={};[].forEach.call(ops,function(o){if(o.getAttribute('aria-pressed')==='true'){(sel[o.dataset.k]=sel[o.dataset.k]||[]).push(o.dataset.v)}});
    var c=0;[].forEach.call(lis,function(li){var ok=Object.keys(sel).every(function(k){return sel[k].indexOf(li.dataset[k])>-1});li.hidden=!ok;if(ok)c++});
    n.textContent=c;var todos=[].concat.apply([],Object.keys(sel).map(function(k){return sel[k]}));
    act.innerHTML=todos.map(function(v){return '<span class="mc-c-tag">'+v+'</span>'}).join('');limp.hidden=!todos.length}
  [].forEach.call(ops,function(o){o.addEventListener('click',function(){o.setAttribute('aria-pressed',o.getAttribute('aria-pressed')==='true'?'false':'true');aplicar()})});
  limp.addEventListener('click',function(){[].forEach.call(ops,function(o){o.setAttribute('aria-pressed','false')});aplicar()});
})(window.mcTienda);
