/* Solo para maquetar sin guardar: window.__mcCierre(doc, base) inyecta el cierre en un documento del sitio */
window.__mcCierre=async function(doc,base){
  var q=function(f){return fetch(base+f).then(function(r){return r.text()})};
  var css=await q('cierre.css'),html=await q('cierre.html'),js=await q('cierre.js');
  var old=doc.querySelector('#component-slider-1 img'),src=old?(old.currentSrc||old.src):'';
  var st=doc.createElement('style');st.id='mc-cierre-prueba';st.textContent=css;doc.head.appendChild(st);
  var c=doc.querySelector('#component-custom-code-74219');c.innerHTML=html;
  if(src)c.querySelector('.mc-cierre').style.setProperty('--mc-cierre-foto','url("'+src+'")');
  var s=doc.createElement('script');s.textContent=js;doc.body.appendChild(s);
  return 'ok';
};
