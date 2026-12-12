/* Carga la propuesta SOBRE la portada abierta, solo en esta pestaña. No guarda nada en Jumpseller.
   Uso: window.__mcOpt = 'A' o 'B'; luego ejecutar este archivo. Recargar la página = vuelve a lo publicado. */
(async function(doc,win){
  var B=win.__mcBase;
  var get=function(f){return fetch(B+f).then(function(r){return r.text()})};
  var css=(await get('propuesta.css')).split('ASSET/').join(B+'assets/');
  var st=doc.getElementById('mc-prev-css');if(!st){st=doc.createElement('style');st.id='mc-prev-css';doc.head.appendChild(st)}st.textContent=css;
  // 3 · logo
  var lg=doc.querySelector('img.header__logo');
  if(lg&&!lg.classList.contains('mc-logo-sello')){
    var pic=doc.createElement('picture');
    pic.innerHTML='<source media="(max-width: 991.98px)" srcset="'+B+'assets/micelio-palabra-blanco-48.webp">';
    lg.parentNode.insertBefore(pic,lg);pic.appendChild(lg);
    lg.src=B+'assets/micelio-sello-blanco.webp';lg.removeAttribute('srcset');lg.width=257;lg.height=200;
    lg.alt='Micelio, café de especialidad, Puerto Varas, Chile';lg.classList.add('mc-logo-sello');
  }
  // 2 · reconocimiento
  var star=[].slice.call(doc.querySelectorAll('.mc-home-trust-item')).filter(function(i){return /Best Coffee/i.test(i.textContent)})[0];
  if(star){var t=doc.createElement('div');t.innerHTML=(await get('reconocimiento.html')).split('ASSET/').join(B+'assets/');
    var neo=t.querySelector('.mc-home-trust-item');star.replaceWith(neo)}
  // 5 y 6 · guía y colecciones
  var bottom=doc.querySelector('.mc-home-bottom');
  if(bottom){
    var secs=bottom.querySelectorAll(':scope>section');
    var g=doc.createElement('div');g.innerHTML=await get(win.__mcOpt==='B'?'guia-b.html':'guia-a.html');
    var c=doc.createElement('div');c.innerHTML=await get('colecciones.html');
    secs[0].replaceWith(g.querySelector('section'));secs[1].replaceWith(c.querySelector('section'));
  }
  var bags=win.__mcBags||{},fotos=win.__mcPick||{};
  doc.querySelectorAll('img[data-mc-bag]').forEach(function(i){i.src=bags[i.dataset.mcBag]||''});
  doc.querySelectorAll('img[data-mc-foto]').forEach(function(i){i.src=fotos[i.dataset.mcFoto]||''});
  var js=await get('comportamiento.js');var s=doc.createElement('script');s.textContent=js;doc.body.appendChild(s);
  return 'ok';
})(window.__mcDoc||document,window);
