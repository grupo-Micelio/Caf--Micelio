/* Contacto 12 dic 2026: copiar dirección, día de hoy en el horario y mapa nativo dentro de "¿Dónde estamos?". Sin librerías. */
(function(){
  var ct=document.querySelector('.mc-ct');if(!ct)return;
  /* Copiar dirección */
  ct.querySelectorAll('[data-mc-copiar]').forEach(function(b){
    var txt0=b.textContent;
    b.addEventListener('click',function(){
      var v=b.getAttribute('data-mc-copiar');
      var ok=function(){b.textContent='¡Dirección copiada!';b.classList.add('is-ok');setTimeout(function(){b.textContent=txt0;b.classList.remove('is-ok')},2200)};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(ok,function(){})}
      else{var t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(t)}
    });
  });
  /* Día de hoy (hora de Chile) */
  try{
    var d=new Intl.DateTimeFormat('en-US',{timeZone:'America/Santiago',weekday:'short'}).format(new Date());
    var n={Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6,Sun:7}[d];
    var li=ct.querySelector('.mc-ct-horas li[data-dia="'+n+'"]');if(li){li.classList.add('is-hoy');li.setAttribute('aria-current','date')}
  }catch(e){}
  /* Mapa: se trae el mapa nativo de la página dentro de la tarjeta; si no está, queda donde estaba */
  var slot=ct.querySelector('[data-mc-mapa]'),emb=document.querySelector('#theme-section-contact-map-1 .theme-section__embed');
  if(slot&&emb){slot.innerHTML='';slot.appendChild(emb);var fr=emb.querySelector('iframe');if(fr)fr.setAttribute('title','Mapa: Micelio Café, Los Tilos 669, Puerto Varas')}
  else if(slot){slot.style.display='none';slot.parentNode.classList.add('mc-ct-donde--sinmapa')}
})();
