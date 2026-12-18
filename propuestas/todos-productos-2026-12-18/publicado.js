<script id="micelio-todos-js">
(function(){
  var H=document.documentElement; if(!H.classList.contains('mc-todos-on'))return;
  var cb=document.querySelector('#component-custom-code-18819 .mc-catblock'); if(!cb)return;
  H.classList.add('mc-td-b');
  var cafes=cb.querySelector('.mc-cat'), accs=cb.querySelector('.mc-accs'); if(!cafes||!accs)return;
  if(!accs.id)accs.id='accesorios';
  var n={cafes:cafes.querySelectorAll('.mc-card').length,accs:accs.querySelectorAll('.mc-acc').length};
  [].forEach.call(document.querySelectorAll('.mc-td [data-n]'),function(s){s.textContent=n[s.getAttribute('data-n')];});
})();
</script>
<!-- FIN TODOS LOS PRODUCTOS 18 dic -->