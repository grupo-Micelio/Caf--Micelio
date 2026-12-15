/* COLECCIONES 15 dic: las tarjetas entran al llegar a la sección */
(function(){
  var S=document.querySelector('.mc-colec'); if(!S||S.dataset.mcOk) return; S.dataset.mcOk='1';
  if(!('IntersectionObserver' in window)) return;
  S.classList.add('mc-js');
  var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){S.classList.add('is-in');io.disconnect()}},{threshold:.2});
  io.observe(S);
})();
