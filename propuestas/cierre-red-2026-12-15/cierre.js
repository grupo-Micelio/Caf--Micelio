/* CIERRE RED 15 dic: dibuja la red de hifas del cierre de portada */
(function(){
  var S=document.querySelector('.mc-cierre'); if(!S||S.dataset.mcOk) return; S.dataset.mcOk='1';
  var caja=S.querySelector('.mc-cierre__red'), NS='http://www.w3.org/2000/svg', ultimoW=0;
  function rng(s){return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
  function dibuja(){
    var W=S.clientWidth,H=S.clientHeight; if(!W||!H||W===ultimoW) return; ultimoW=W;
    var r=rng(11), movil=W<700, cx=W/2, cy=H/2;
    var rx=movil?W*.62:Math.min(W*.27,620), ry=movil?H*.30:H*.44;
    var paso=movil?24:Math.max(40,W/40), max=movil?46:90, n=0, out='';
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
      out+='<circle'+(toco?' class="es-punta"':'')+' cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((toco?3.4:2.2)*(movil?.7:1))+'" style="--d:'+(d+t).toFixed(2)+'s"/>';
    }
    var k,i2;
    if(movil){k=5;for(i2=0;i2<k;i2++){crece(W*(i2+.5)/k+(r()-.5)*30,-6,Math.PI/2,0,i2*.12);crece(W*(i2+.5)/k+(r()-.5)*30,H+6,-Math.PI/2,0,.1+i2*.12)}}
    else{k=6;for(i2=0;i2<k;i2++){crece(-6,H*(i2+.5)/k+(r()-.5)*40,0,0,i2*.1);crece(W+6,H*(i2+.5)/k+(r()-.5)*40,Math.PI,0,.05+i2*.1)}}
    caja.innerHTML='<svg xmlns="'+NS+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+out+'</svg>';
  }
  dibuja(); S.classList.add('mc-js');
  var tm; window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(dibuja,200)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){S.classList.add('is-in');io.disconnect()}},{threshold:.3});
    io.observe(S);
  } else S.classList.add('is-in');
  if(window.matchMedia&&matchMedia('(hover:hover)').matches){
    S.addEventListener('pointermove',function(e){var b=S.getBoundingClientRect();S.style.setProperty('--mx',(e.clientX-b.left)+'px');S.style.setProperty('--my',(e.clientY-b.top)+'px')},{passive:true});
  }
})();
