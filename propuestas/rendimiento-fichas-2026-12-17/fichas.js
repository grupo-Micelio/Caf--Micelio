/* FICHAS COMPARTIDAS 17 dic: cada café se lee una sola vez y lo usan el catálogo, la ficha rápida y el carrito.
   Se pide solo la sección del producto (?sections=product-template, la misma dirección que usa la vista rápida del tema):
   trae las variantes y la ficha (.mc-ficha) sin el resto de la página. Si esa respuesta no trae variantes, se lee la página completa.
   mcFicha(slug[, baja]) devuelve una promesa {v, doc}; mcFicha.cuando(slug, fn) avisa cuando ese café ya está, sin pedirlo; mcFicha.lista(slug) lo entrega si ya está. */
(function(){
 if(window.mcFicha)return;
 var cache={},listos={},espera={};
 function variantes(html){var i=html.indexOf('[{"variant":'),v=[];if(i>=0){var d=0,j=i;for(;j<html.length;j++){var c=html[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}try{v=JSON.parse(html.slice(i,j+1))}catch(e){}}return v}
 function texto(url,baja){var o={credentials:'same-origin'};if(baja)o.priority='low';return fetch(url,o).then(function(r){if(!r.ok)throw r.status;return r.text()})}
 function armar(html){return {v:variantes(html),doc:new DOMParser().parseFromString(html,'text/html')}}
 function leer(slug,baja){
  return texto('/'+slug+'?sections=product-template',baja).then(function(html){var r=armar(html);if(r.v.length)return r;throw 0})
   .catch(function(){return texto('/'+slug,baja).then(armar)});
 }
 function mcFicha(slug,baja){
  if(!cache[slug]){
   cache[slug]=leer(slug,baja);
   cache[slug].then(function(r){listos[slug]=r;(espera[slug]||[]).splice(0).forEach(function(f){try{f(r)}catch(e){}})},function(){delete cache[slug]});
  }
  return cache[slug];
 }
 mcFicha.cuando=function(slug,f){if(listos[slug]){f(listos[slug]);return}(espera[slug]=espera[slug]||[]).push(f)};
 mcFicha.lista=function(slug){return listos[slug]||null};
 window.mcFicha=mcFicha;
})();
