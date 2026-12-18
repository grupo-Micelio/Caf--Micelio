(function(){
  var H=document.documentElement; if(!H.classList.contains('mc-todos-on'))return;
  var cb=document.querySelector('#component-custom-code-18819 .mc-catblock'), bar=document.querySelector('.mc-td__barra');
  if(!cb||!bar)return; H.classList.add('mc-td-a');
  var cafes=cb.querySelector('.mc-cat'), accs=cb.querySelector('.mc-accs'); if(!cafes||!accs)return;
  if(!accs.id)accs.id='accesorios';
  cb.insertBefore(bar,cb.firstChild);
  var n={cafes:cafes.querySelectorAll('.mc-card').length,accs:accs.querySelectorAll('.mc-acc').length}; n.todo=n.cafes+n.accs;
  [].forEach.call(document.querySelectorAll('.mc-td [data-n]'),function(s){s.textContent=n[s.getAttribute('data-n')];});
  bar.addEventListener('click',function(e){
    var b=e.target.closest('.mc-td__f'); if(!b)return; var f=b.getAttribute('data-f');
    [].forEach.call(bar.querySelectorAll('.mc-td__f'),function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
    [[cafes,f!=='accs'],[accs,f!=='cafes']].forEach(function(p){p[0].classList.toggle('mc-td-off',!p[1]);p[0].classList.remove('mc-td-in');if(p[1]){void p[0].offsetWidth;p[0].classList.add('mc-td-in');}});
    var top=bar.getBoundingClientRect().top+window.pageYOffset-(parseInt(getComputedStyle(bar).top,10)||84);
    if(window.pageYOffset>top+2)window.scrollTo({top:top,behavior:'smooth'});
  });
})();
