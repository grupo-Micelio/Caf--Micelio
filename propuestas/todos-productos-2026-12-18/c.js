(function(){
  var H=document.documentElement; if(!H.classList.contains('mc-todos-on'))return;
  var cb=document.querySelector('#component-custom-code-18819 .mc-catblock'), fr=document.querySelector('.mc-td__franja');
  if(!cb||!fr)return;
  var cafes=cb.querySelector('.mc-cat'), accs=cb.querySelector('.mc-accs'); if(!cafes||!accs)return;
  H.classList.add('mc-td-c');
  fr.id='accesorios'; accs.parentNode.insertBefore(fr,accs);
  var n={cafes:cafes.querySelectorAll('.mc-card').length,accs:accs.querySelectorAll('.mc-acc').length};
  [].forEach.call(document.querySelectorAll('.mc-td [data-n]'),function(s){s.textContent=n[s.getAttribute('data-n')];});
})();
