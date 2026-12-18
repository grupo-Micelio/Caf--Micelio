/* Arma las 3 propuestas del pie. Solo para la maqueta: al publicar, el HTML va en el componente del pie (Liquid). */
(function(){
var IG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/></svg>';
var WA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4.1A8 8 0 1 1 8.3 19L4 20z"/><path d="M9.3 8.6c-.3 2.6 3 5.900 5.700 5.900l.9-1.200-1.700-1-.8.700c-.9-.4-1.700-1.200-2.100-2.100l.7-.8-1-1.700z"/></svg>';
var DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.500h7l4 4V20.500H7z"/><path d="M14 3.500v4h4M10 12h5M10 16h5"/></svg>';
var DEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5L4 9l4 4"/><path d="M4 9h10a5 5 0 0 1 0 10H9"/></svg>';
var CAN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
function redes(){return '<div class="mc-pie2__redes"><a class="mc-pie2__red" href="https://www.instagram.com/grupo.miceliocafe/" target="_blank" rel="noopener" aria-label="Instagram de Micelio">'+IG+'</a><a class="mc-pie2__red" href="https://wa.me/56986712768" target="_blank" rel="noopener" aria-label="WhatsApp de Micelio">'+WA+'</a></div>';}
function copy(){return '<div class="mc-pie2__copy">© 2026 Micelio Coffee Roasters. Todos los derechos reservados. · <a href="https://jumpseller.cl/" target="_blank" rel="noopener">Desarrollado por Jumpseller</a></div>';}
function logo(src){return '<a class="mc-pie2__logo" href="/" aria-label="Micelio Café, inicio"><img src="'+src+'" alt="Micelio Coffee Roasters" width="367" height="255" loading="lazy"></a>';}
function red(){ // línea de hifas: una hifa larga con ramas cortas y nodos
 var s=7,r=function(){s=(s*16807)%2147483647;return s/2147483647;},W=1920,p='',n='';
 for(var k=0;k<3;k++){var y=14+k*9,d='M-10 '+y,x=-10;while(x<W+10){var dx=60+r()*90,ny=12+r()*24;d+=' Q'+(x+dx/2)+' '+(y+(r()-.5)*26)+' '+(x+dx)+' '+ny;x+=dx;y=ny;if(r()>.55){var bx=x+(r()-.5)*50,by=y+(r()>.5?1:-1)*(8+r()*12);p+='<path d="M'+x.toFixed(0)+' '+y.toFixed(0)+' Q'+((x+bx)/2).toFixed(0)+' '+y.toFixed(0)+' '+bx.toFixed(0)+' '+by.toFixed(0)+'"/>';if(r()>.5)n+='<circle cx="'+bx.toFixed(0)+'" cy="'+by.toFixed(0)+'" r="1.800"/>';}}p+='<path d="'+d+'"/>';}
 return '<svg class="mc-pie2__red-linea" viewBox="0 0 1920 46" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#9CA195" stroke-width="1" opacity=".75">'+p+'</g><g fill="#C9694F" opacity=".8">'+n+'</g></svg>';}
window.mcPie2=function(doc,op,maps){
 var f=doc.querySelector('footer.mc-pie')||doc.querySelector('footer');if(!f)return 'sin pie';
 var old=f.querySelector('.mc-pie2');if(old)old.remove();
 var src=f.querySelector('.footer__logo').src,h='';
 var T='<a href="/terminos-y-condiciones">',R='<a href="/politica-de-reembolso">',P='<a href="/politica-de-privacidad">';
 if(op==='a')h='<div class="mc-pie2__eje mc-pie2__fila">'+logo(src)+'<nav class="mc-pie2__legal" aria-label="Información legal">'+T+'Términos y condiciones</a>'+R+'Política de reembolso</a>'+P+'Política de privacidad</a></nav>'+redes()+'</div><div class="mc-pie2__eje mc-pie2__base">'+copy()+'</div>';
 if(op==='b')h='<div class="mc-pie2__eje mc-pie2__fila"><div class="mc-pie2__marca">'+logo(src)+'<p><a href="'+maps+'" target="_blank" rel="noopener">Los Tilos 669, Puerto Varas</a><span>Lunes a domingo, 08:00 a 21:00</span></p>'+redes()+'</div>'
  +'<nav class="mc-pie2__col" aria-label="Tienda"><div class="mc-pie2__tit">Tienda</div><a href="/cafes">Cafés</a><a href="/accesorios">Accesorios</a><a href="/mayoristas">Mayoristas</a></nav>'
  +'<nav class="mc-pie2__col" aria-label="Micelio"><div class="mc-pie2__tit">Micelio</div><a href="/nosotros">Nosotros</a><a href="/contact">Contacto</a></nav>'
  +'<nav class="mc-pie2__col mc-pie2__col--legal" aria-label="Información legal"><div class="mc-pie2__tit">Legal</div>'+T+'Términos y condiciones</a>'+R+'Política de reembolso</a>'+P+'Política de privacidad</a></nav></div><div class="mc-pie2__eje mc-pie2__base">'+copy()+'</div>';
 if(op==='c')h=red()+'<div class="mc-pie2__eje mc-pie2__fila">'+logo(src)+'<nav class="mc-pie2__legal" aria-label="Información legal">'+T+DOC+'Términos y condiciones</a>'+R+DEV+'Política de reembolso</a>'+P+CAN+'Política de privacidad</a></nav>'+redes()+copy()+'</div>';
 var d=doc.createElement('div');d.className='mc-pie2 mc-pie2--'+op;d.innerHTML=h;f.appendChild(d);f.classList.add('mc-pie2-on');
 f.style.background=op==='c'?'#EEF0EC':'';
 return 'ok '+op;};
})();
