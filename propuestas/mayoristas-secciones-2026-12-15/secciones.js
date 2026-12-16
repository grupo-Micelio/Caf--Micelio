(function(){
  /* Oferta: los círculos entran de a uno y la hifa se dibuja al llegar a la sección */
  var n=document.querySelector('[data-mxb-r3n]');
  if(n && 'IntersectionObserver' in window && !(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    n.classList.add('mxb-r3anim');
    var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){n.classList.add('in');io.disconnect();}});},{threshold:.25});
    io.observe(n);
  }
  /* Contacto: formulario de a un paso. Sin este script se ven todos los campos juntos. */
  var f=document.querySelector('form.mxb-r3card'); if(!f) return;
  var st=[].slice.call(f.querySelectorAll('.mxb-r3st')), bar=f.querySelectorAll('.mxb-r3bar i'), m=f.querySelector('.mxb-r3msg'), act=0;
  if(st.length<2) return;
  f.classList.add('is-wiz');
  function ir(i,foco){
    act=Math.max(0,Math.min(st.length-1,i));
    st.forEach(function(s,k){s.classList.toggle('on',k===act);});
    [].forEach.call(bar,function(b,k){b.classList.toggle('on',k<=act);});
    if(foco){var c=st[act].querySelector('input:not([type=radio])')||st[act].querySelector('input:checked'); if(c){try{c.focus({preventScroll:true});}catch(e){c.focus();}}}
  }
  function valido(){
    var ins=st[act].querySelectorAll('input'), ok=true;
    for(var i=0;i<ins.length;i++){ if(!ins[i].checkValidity()){ ok=false; ins[i].reportValidity(); break; } }
    return ok;
  }
  f.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('button'):null; if(!t) return;
    if(t.classList.contains('mxb-r3next')){ if(valido()){ if(m) m.textContent=''; ir(act+1,true); } }
    else if(t.classList.contains('mxb-r3back')){ ir(act-1,true); }
  });
  f.addEventListener('keydown',function(e){
    if(e.key==='Enter' && act<st.length-1 && e.target.tagName==='INPUT'){ e.preventDefault(); if(valido()) ir(act+1,true); }
  });
  /* Si al enviar falta algo de un paso anterior, se vuelve a ese paso (corre antes que el envío) */
  f.addEventListener('submit',function(){
    for(var k=0;k<st.length;k++){ var bad=st[k].querySelector('input:invalid'); if(bad){ if(k!==act) ir(k,false); break; } }
  },true);
  ir(0,false);
})();
