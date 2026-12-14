/* Contacto 12 dic 2026: copiar dirección y día de hoy en el horario. Sin librerías. */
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
})();

/* Contacto: formulario más dinámico (tema con un toque, etiquetas que se mueven, avance y ✓). El formulario y su ALTCHA siguen siendo los de Jumpseller. */
(function(){
  var tpl=document.getElementById('mc-ct-form-extra'),form=document.getElementById('contact_form'),cp=document.getElementById('contactpage');
  if(!tpl||!form||!cp)return;
  var frag;if(tpl.content){frag=tpl.content.cloneNode(true)}else{frag=document.createDocumentFragment();while(tpl.firstChild)frag.appendChild(tpl.firstChild);tpl.parentNode.removeChild(tpl)}
  var lado=frag.querySelector('.mc-ct-lado__extra'),temas=frag.querySelector('.mc-ct-temas'),avance=frag.querySelector('.mc-ct-avance');
  var head=document.querySelector('#theme-section-contact-form-1 .theme-section__heading');
  if(head&&lado)head.appendChild(lado);
  form.insertBefore(temas,cp);
  var act=cp.querySelector('.actions');cp.insertBefore(avance,cp.querySelector('p.required')||act);
  var sub=document.getElementById('submit_contact');if(sub)sub.value='Enviar mensaje';
  var email=document.getElementById('contact_email'),nombre=document.getElementById('contact_name'),fono=document.getElementById('contact_phone'),msj=document.getElementById('contact_message');
  [email,nombre,fono,msj].forEach(function(x){if(x&&!x.getAttribute('placeholder'))x.setAttribute('placeholder',' ')});
  var barra=avance.querySelector('i'),txt=avance.querySelector('.mc-ct-avance__txt');
  function cuerpo(){return (msj?msj.value:'').replace(/^Tema: .*\n?/,'').trim()}
  function revisa(){
    var ok=[email&&email.value.trim()!==''&&email.checkValidity(),nombre&&nombre.value.trim().length>1,cuerpo().length>=10];
    [[email,ok[0]],[nombre,ok[1]],[msj,ok[2]]].forEach(function(p){if(p[0])p[0].parentNode.classList.toggle('is-ok',!!p[1])});
    if(fono)fono.parentNode.classList.toggle('is-ok',fono.value.replace(/\D/g,'').length>=8);
    var n=ok.filter(Boolean).length;barra.style.width=(n/3*100)+'%';
    avance.classList.toggle('is-listo',n===3);txt.textContent=n===3?'¡Listo para enviar!':n+' de 3 campos listos';
  }
  [email,nombre,fono,msj].forEach(function(x){if(x){x.addEventListener('input',revisa);x.addEventListener('blur',revisa)}});
  temas.querySelectorAll('[data-mc-tema]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-mc-tema');
      temas.querySelectorAll('[data-mc-tema]').forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});
      temas.querySelectorAll('[data-mc-aviso]').forEach(function(a){a.hidden=a.getAttribute('data-mc-aviso')!==t});
      if(msj){var resto=msj.value.replace(/^Tema: .*\n?/,'');msj.value='Tema: '+t+'\n'+resto;msj.focus();var L=msj.value.length;try{msj.setSelectionRange(L,L)}catch(e){}}
      revisa();
    });
  });
  revisa();
})();
