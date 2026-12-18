<!-- CONTACTO 17 dic -->
<script id="micelio-contacto-js">
(function(){
 /* Contacto (/contact): entrada de la foto y los botones, y la red del cierre "Únete a la red de Micelio" (mismo dibujo que en Inicio). */
 var S=document.querySelector('.mc-cx2');if(!S||S.dataset.mcOk)return;S.dataset.mcOk='1';S.classList.add('mc-js');
 function ver(el,cb){if(!('IntersectionObserver' in window)){cb();return}var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){cb();io.disconnect()}},{threshold:.25});io.observe(el)}
 ver(S,function(){S.classList.add('is-in')});
 if(!document.querySelector('.mc-cx2-cierre .mc-cierre'))return;
/* CIERRE RED 15 dic: dibuja la red de hifas del cierre de portada */
(function(){
  var S=document.querySelector('.mc-cierre'); if(!S||S.dataset.mcOk) return; S.dataset.mcOk='1';
  var caja=S.querySelector('.mc-cierre__red'), NS='http://www.w3.org/2000/svg', ultimoW=0;
  function rng(s){return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
  function dibuja(){
    var W=S.clientWidth,H=S.clientHeight; if(!W||!H||W===ultimoW) return; ultimoW=W;
    var r=rng(11), movil=W<700, tx=S.querySelector('.mc-cierre__in'), cx=W/2, cy=tx.offsetTop+tx.offsetHeight/2;
    var rx=movil?W*.6:Math.min(W*.25,620), ry=tx.offsetHeight/2+(movil?14:34);
    var paso=movil?24:Math.max(40,W/40), max=movil?64:120, n=0, out='';
    function dentro(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<1}
    function crece(x,y,ang,prof,d){
      if(n>=max) return; n++;
      var pts=[[x,y]], largo=0, pasos=(prof?4:9)+Math.floor(r()*5), toco=false;
      for(var i=0;i<pasos;i++){
        var ta=Math.atan2(cy-y,cx-x), dif=Math.atan2(Math.sin(ta-ang),Math.cos(ta-ang));
        ang+=(r()-.5)*1.0+dif*(prof?.10:.22);
        var l=paso*(.6+r()*.8); x+=Math.cos(ang)*l; y+=Math.sin(ang)*l; largo+=l;
        if(dentro(x,y)){toco=true;break}
        pts.push([x,y]);
        if(prof<3&&r()<.34) crece(x,y,ang+(r()<.5?-1:1)*(.5+r()*.7),prof+1,d+largo/260);
      }
      if(pts.length<2) return;
      var p='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);
      for(var j=1;j<pts.length-1;j++){var a=pts[j],b=pts[j+1];p+=' Q'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' '+((a[0]+b[0])/2).toFixed(1)+' '+((a[1]+b[1])/2).toFixed(1)}
      var f=pts[pts.length-1]; p+=' L'+f[0].toFixed(1)+' '+f[1].toFixed(1);
      var t=Math.max(.5,largo/260), g=[2,1.4,1.1,.9][prof]*(movil?.7:1), op=[.62,.5,.42,.34][prof];
      out+='<path pathLength="1" d="'+p+'" stroke-width="'+g+'" stroke-opacity="'+op+'" style="--d:'+d.toFixed(2)+'s;--t:'+t.toFixed(2)+'s"/>';
      if(prof<2) out+='<path class="mc-pulso" pathLength="1" d="'+p+'" stroke-width="'+(g+1.1).toFixed(1)+'" style="--d:'+(d+t+r()*2.5).toFixed(2)+'s;--t:'+(3.2+r()*3.4).toFixed(2)+'s"/>';
      out+='<circle'+(toco?' class="es-punta"':'')+' cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((toco?3.4:2.2)*(movil?.7:1))+'" style="--d:'+(d+t).toFixed(2)+'s"/>';
    }
    var i2;
    function raiz(x,y,ang,d){
      out+='<g class="mc-raiz" style="transform-origin:'+x.toFixed(0)+'px '+y.toFixed(0)+'px;--s:'+(6+r()*5).toFixed(1)+'s;--a:'+((r()<.5?-1:1)*(1.1+r()*1.3)).toFixed(2)+'deg">';
      crece(x,y,ang,0,d); out+='</g>';
    }
    var kx=movil?4:7, ky=movil?3:4;
    for(i2=0;i2<kx;i2++){raiz(W*(i2+.5)/kx+(r()-.5)*40,-24,Math.PI/2,i2*.1);raiz(W*(i2+.5)/kx+(r()-.5)*40,H+24,-Math.PI/2,.05+i2*.1)}
    for(i2=0;i2<ky;i2++){raiz(-26,H*(i2+.5)/ky+(r()-.5)*40,0,.1+i2*.12);raiz(W+26,H*(i2+.5)/ky+(r()-.5)*40,Math.PI,.15+i2*.12)}
    caja.innerHTML='<svg xmlns="'+NS+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+out+'</svg>';
  }
  dibuja(); S.classList.add('mc-js');
  var tm; window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(dibuja,200)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){S.classList.add('is-in');io.disconnect()}},{threshold:.3});
    io.observe(S);
  } else S.classList.add('is-in');
  if(window.matchMedia&&matchMedia('(hover:hover)').matches){
    S.addEventListener('pointermove',function(e){var b=S.getBoundingClientRect();S.style.setProperty('--mx',(e.clientX-b.left)+'px');S.style.setProperty('--my',(e.clientY-b.top)+'px');S.style.setProperty('--px',((e.clientX-b.left)/b.width*2-1).toFixed(3));S.style.setProperty('--py',((e.clientY-b.top)/b.height*2-1).toFixed(3))},{passive:true});
  }
})();
})();
</script>
<!-- FIN CONTACTO 17 dic -->
