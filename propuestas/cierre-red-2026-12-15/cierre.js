/* CIERRE RED 15 dic: dibuja la red de hifas del cierre de portada */
(function(){
  var S=document.querySelector('.mc-cierre'); if(!S||S.dataset.mcOk) return; S.dataset.mcOk='1';
  var caja=S.querySelector('.mc-cierre__red'), NS='http://www.w3.org/2000/svg', ultimoW=0;
  var sur=S.querySelector('.mc-cierre__sur');
  function paisaje(){
    if(!sur||sur.firstChild) return;
    var q=rng(5), t='', x, h, w, i, av='';
    for(x=-20;x<1470;x+=13+q()*15){
      var centro=Math.abs(x-760)<360?.26:(Math.abs(x-760)<470?.6:1); h=(20+q()*46)*centro; w=6+h*.2;
      if(q()<.62) t+='M'+(x-w).toFixed(0)+' 222L'+x.toFixed(0)+' '+(220-h).toFixed(0)+'L'+(x+w).toFixed(0)+' 222Z';
      else t+='M'+(x-2).toFixed(0)+' 222V'+(220-h*.5).toFixed(0)+'a'+(h*.3).toFixed(1)+' '+(h*.34).toFixed(1)+' 0 1 1 4 0V222Z';
    }
    var aves=[[0,-150,46,-22],[26,-128,46,-22],[-22,-122,46,-22],[8,-64,58,-30],[38,-48,58,-30]];
    for(i=0;i<aves.length;i++){var a=aves[i];
      av+='<g class="s-ave" style="--t:'+a[2]+'s;--d:-'+(i<3?6:27)+'s;--y:'+a[3]+'px"><g transform="translate('+a[0]+' '+a[1]+')"><path d="M-16 -5Q-8 -13 0 0Q8 -13 16 -5"/></g></g>';
    }
    sur.innerHTML='<svg xmlns="'+NS+'" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">'
      +'<defs><radialGradient id="mc-sur-g" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#E0A48F" stop-opacity=".34"/><stop offset="1" stop-color="#E0A48F" stop-opacity="0"/></radialGradient></defs>'
      +'<rect class="s-brillo" x="200" y="-160" width="1040" height="380"/>'
      +'<g transform="translate(0 -16)"><path class="s-volcan2" d="M250 196L372 128L410 104L436 110L458 92L486 100L508 90L540 106L566 100L650 150L760 196Z"/>'
      +'<path class="s-nieve" d="M410 104L436 110L458 92L486 100L508 90L540 106L522 112L500 104L478 114L456 104L438 118Z" opacity=".7"/>'
      +'<path class="s-volcan" d="M660 196Q800 158 872 66Q900 32 928 66Q1000 158 1160 196Z"/>'
      +'<path class="s-nieve" d="M857 84Q878 60 884 52Q900 34 916 52Q922 60 943 84Q930 78 922 90Q912 76 902 92Q892 76 880 90Q870 78 857 84Z"/>'
      +'<path class="s-cerros" d="M0 196Q130 166 270 184Q420 200 560 188Q760 176 960 190Q1180 202 1300 180Q1380 168 1440 176V240H0Z"/></g>'
      +'<rect class="s-lago" x="0" y="178" width="1440" height="44"/>'
      +'<path class="s-reflejo" d="M810 180Q870 184 900 214Q930 184 990 180Z"/>'
      +'<path class="s-onda" style="--t:7s" d="M360 188H1160"/><path class="s-onda" style="--t:11s" d="M400 197H1120"/><path class="s-onda" style="--t:9s" d="M440 206H1080"/>'
      +'<path class="s-bosque" d="'+t+'"/><rect class="s-bosque" x="0" y="216" width="1440" height="6"/>'
      +av+'</svg>';
  }
  paisaje();
  function rng(s){return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
  function dibuja(){
    var W=S.clientWidth,H=S.clientHeight; if(!W||!H||W===ultimoW) return; ultimoW=W;
    var r=rng(11), movil=W<700, tx=S.querySelector('.mc-cierre__in'), cx=W/2, cy=tx.offsetTop+tx.offsetHeight/2, piso=H-(sur?sur.offsetHeight*.8:0);
    var rx=movil?W*.62:Math.min(W*.27,620), ry=tx.offsetHeight/2+(movil?10:30);
    var paso=movil?24:Math.max(40,W/40), max=movil?46:90, n=0, out='';
    function dentro(x,y){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<1||y>piso}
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
    var k,i2;
    function raiz(x,y,ang,d){
      out+='<g class="mc-raiz" style="transform-origin:'+x.toFixed(0)+'px '+y.toFixed(0)+'px;--s:'+(6+r()*5).toFixed(1)+'s;--a:'+((r()<.5?-1:1)*(1.1+r()*1.3)).toFixed(2)+'deg">';
      crece(x,y,ang,0,d); out+='</g>';
    }
    if(movil){k=7;for(i2=0;i2<k;i2++){raiz(W*(i2+.5)/k+(r()-.5)*30,-24,Math.PI/2,i2*.12)}for(i2=0;i2<2;i2++){raiz(-24,piso*(.35+i2*.3),0,.3+i2*.2);raiz(W+24,piso*(.4+i2*.3),Math.PI,.4+i2*.2)}}
    else{k=6;for(i2=0;i2<k;i2++){raiz(-30,piso*(i2+.5)/k+(r()-.5)*40,0,i2*.1);raiz(W+30,piso*(i2+.5)/k+(r()-.5)*40,Math.PI,.05+i2*.1)}}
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
