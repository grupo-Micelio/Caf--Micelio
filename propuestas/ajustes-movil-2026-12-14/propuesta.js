(function(){
function init(){
 var f=document.querySelector('footer.footer');if(!f||f.classList.contains('mc-pie'))return;f.classList.add('mc-pie');
 var menus=f.querySelectorAll('.footer__menu');
 [].forEach.call(menus,function(m){
  var hs=[].map.call(m.querySelectorAll('a.footer__link'),function(a){return a.getAttribute('href')||''});
  var col=m.closest('.footer__column');if(!col)return;
  if(hs.some(function(h){return /instagram\.com/.test(h)})){col.classList.add('mc-pie-contacto');
   [].forEach.call(m.querySelectorAll('a.footer__link'),function(a){if(a.querySelector('i.ph'))return;var h=a.getAttribute('href')||'',ic=/instagram/.test(h)?'instagram-logo':/contact/.test(h)?'envelope-simple':'map-pin';a.insertAdjacentHTML('afterbegin','<i class="ph ph-'+ic+'" aria-hidden="true"></i>');if(/instagram/.test(h))a.lastChild.nodeType===3&&(a.setAttribute('aria-label','Síguenos en Instagram'))});
   var ig=[].find.call(m.querySelectorAll('a.footer__link'),function(a){return /instagram/.test(a.getAttribute('href')||'')});if(ig){[].forEach.call(ig.childNodes,function(n){if(n.nodeType===3&&/Síguenos en Instagram/.test(n.textContent))n.textContent=' Instagram'})}
  }else if(hs.some(function(h){return /terminos|politica/.test(h)})){col.classList.add('mc-pie-legal');
   [].forEach.call(m.querySelectorAll('.footer__item'),function(li){var a=li.querySelector('a');if(a&&/\/contact$/.test((a.getAttribute('href')||'').split('?')[0]))li.classList.add('mc-pie-dup')})}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
