/* CONTACTO 17 dic: red de hifas de la tarjeta de Contacto (A: rodea los dibujos · B: une los botones con la taza) */
(function(){
  var S=document.querySelector('.mc-cx2'); if(!S||S.dataset.mcOk) return; S.dataset.mcOk='1';
  var T=S.querySelector('.mc-cx2__txt'), caja=S.querySelector('.mc-cx2__svg'), NS='http://www.w3.org/2000/svg', ultimoW=0;
  var modoA=S.classList.contains('mc-cx2--a'), modoB=S.classList.contains('mc-cx2--b');
  function rng(s){return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
  function rel(el){var a=el.getBoundingClientRect(),b=T.getBoundingClientRect();return {x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height,cx:a.left-b.left+a.width/2,cy:a.top-b.top+a.height/2}}
  function curva(pts){
    var p='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);
    for(var j=1;j<pts.length-1;j++){var a=pts[j],b=pts[j+1];p+=' Q'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' '+((a[0]+b[0])/2).toFixed(1)+' '+((a[1]+b[1])/2).toFixed(1)}
    var f=pts[pts.length-1]; return p+' L'+f[0].toFixed(1)+' '+f[1].toFixed(1);
  }
  function linea(d,g,op,dl,t,cls,extra){return '<path'+(cls?' class="'+cls+'"':'')+(extra||'')+' pathLength="1" d="'+d+'" stroke-width="'+g+'" stroke-opacity="'+op+'" style="--d:'+dl.toFixed(2)+'s;--t:'+t.toFixed(2)+'s"/>'}
  function nodo(x,y,r,dl){return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" style="--d:'+dl.toFixed(2)+'s"/>'}

  /* A: hifas que nacen del borde inferior y de los lados y se detienen al llegar a cada dibujo */
  function dibujaA(W,H,movil){
    var r=rng(7), out='', n=0, max=movil?60:110, paso=movil?18:24;
    var dib=[].map.call(S.querySelectorAll('.mc-cx2__dib img'),function(i){var b=rel(i);return {cx:b.cx,cy:b.cy+b.h*.08,rx:b.w*.5+10,ry:b.h*.5+8}});
    if(!dib.length) return '';
    var techo=rel(S.querySelector('.mc-cx2__circs')); var yMin=techo.y+techo.h+6;
    function choca(x,y){for(var i=0;i<dib.length;i++){var a=(x-dib[i].cx)/dib[i].rx,b=(y-dib[i].cy)/dib[i].ry;if(a*a+b*b<1) return true}return false}
    function cerca(x,y){var m=dib[0],dm=1e9;dib.forEach(function(d){var q=(d.cx-x)*(d.cx-x)+(d.cy-y)*(d.cy-y);if(q<dm){dm=q;m=d}});return m}
    function crece(x,y,ang,prof,d){
      if(n>=max) return; n++;
      var pts=[[x,y]], largo=0, pasos=(prof?3:8)+Math.floor(r()*4), toco=false, m=cerca(x,y);
      for(var i=0;i<pasos;i++){
        var ta=Math.atan2(m.cy-y,m.cx-x), dif=Math.atan2(Math.sin(ta-ang),Math.cos(ta-ang));
        ang+=(r()-.5)*1.1+dif*(prof?.12:.2);
        var l=paso*(.6+r()*.8); x+=Math.cos(ang)*l; y+=Math.sin(ang)*l; largo+=l;
        if(choca(x,y)){toco=true;break}
        if(x<-30||x>W+30||y>H+30||y<yMin-34) break;
        pts.push([x,y]);
        if(prof<2&&r()<.3) crece(x,y,ang+(r()<.5?-1:1)*(.6+r()*.7),prof+1,d+largo/220);
      }
      if(pts.length<2) return;
      var t=Math.max(.5,largo/200), g=[1.7,1.2,.9][prof]*(movil?.8:1), op=[.8,.65,.5][prof], f=pts[pts.length-1];
      out+=linea(curva(pts),g,op,d,t);
      if(prof<1) out+=linea(curva(pts),(g+1).toFixed(1),1,d+t+r()*2.5,3+r()*3,'mc-pulso');
      out+=nodo(f[0],f[1],toco?(movil?2.4:3):(movil?1.6:2),d+t);
    }
    var k=movil?5:7, i;
    [].forEach.call(S.querySelectorAll('.mc-cx2__circ'),function(a,ix){var b=rel(a);crece(b.cx+(r()-.5)*10,b.y+b.h+8,Math.PI/2+(r()-.5)*.4,0,.1+ix*.1)});
    for(i=0;i<k;i++) crece(W*(i+.5)/k+(r()-.5)*30,H+16,-Math.PI/2+(r()-.5)*.5,0,i*.08);
    for(i=0;i<(movil?1:2);i++){crece(-16,yMin+(H-yMin)*(.35+i*.35),0,0,.2+i*.1);crece(W+16,yMin+(H-yMin)*(.35+i*.35),Math.PI,0,.25+i*.1)}
    return out;
  }

  /* B: una hifa por botón, del círculo a la taza, con brotes cortos y un pulso que viaja */
  function dibujaB(W,H,movil){
    var r=rng(19), out='', taza=S.querySelector('.mc-cx2__taza'); if(!taza) return '';
    var tz=rel(taza), os=S.querySelectorAll('.mc-cx2__o');
    [].forEach.call(os,function(o,idx){
      var a=rel(o), lab=rel(o.parentNode), x0=a.cx, y0=lab.y+lab.h+8, ang0=Math.atan2(tz.cy-y0,tz.cx-x0);
      var x1=tz.cx+Math.cos(Math.PI+ang0)*0, y1=tz.y+2, n=movil?7:9, pts=[[x0,y0]];
      x1=tz.cx+(x0-tz.cx)*.16; y1=tz.cy-Math.sqrt(Math.max(0,tz.w*tz.w/4-(x1-tz.cx)*(x1-tz.cx)))+2;
      for(var i=1;i<n;i++){
        var u=i/n, e=u*u*(3-2*u), bx=x0+(x1-x0)*e, by=y0+(y1-y0)*u;
        var amp=(movil?6:10)*Math.sin(u*Math.PI);
        pts.push([bx+(r()-.5)*amp*2, by+(r()-.5)*amp*.6]);
      }
      pts.push([x1,y1]);
      var d=curva(pts), dl=.2+idx*.12;
      out+=linea(d,movil?1.3:1.7,.75,dl,1.1,'','  data-i="'+idx+'"');
      out+=linea(d,movil?2.2:2.8,1,dl+1.4+r()*1.6,2.6+r()*1.8,'mc-pulso',' data-i="'+idx+'"');
      for(var b=2;b<pts.length-2;b+=2){
        if(r()<.55){var p=pts[b],sg=r()<.5?-1:1,L=(movil?12:18)+r()*16,an=Math.atan2(pts[b+1][1]-p[1],pts[b+1][0]-p[0])+sg*(.7+r()*.5);
          var q=[[p[0],p[1]],[p[0]+Math.cos(an)*L*.55+(r()-.5)*4,p[1]+Math.sin(an)*L*.55],[p[0]+Math.cos(an)*L,p[1]+Math.sin(an)*L]];
          out+=linea(curva(q),movil?.8:1,.5,dl+.5+b*.06,.5)+nodo(q[2][0],q[2][1],movil?1.4:1.8,dl+1+b*.06);}
      }
      out+=nodo(x0,y0,movil?2:2.6,dl);
    });
    return out;
  }

  function dibuja(){
    if(!caja) return;
    var W=T.clientWidth,H=T.clientHeight; if(!W||!H||W===ultimoW) return; ultimoW=W;
    var movil=window.innerWidth<992, out=modoA?dibujaA(W,H,movil):modoB?dibujaB(W,H,movil):'';
    caja.innerHTML='<svg xmlns="'+NS+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+out+'</svg>';
  }
  function listo(){dibuja(); S.classList.add('mc-js')}
  var imgs=S.querySelectorAll('.mc-cx2__dib img,.mc-cx2__taza img'), faltan=imgs.length;
  if(!faltan) listo(); else [].forEach.call(imgs,function(i){if(i.complete){if(!--faltan) listo()}else{i.addEventListener('load',function(){if(!--faltan) listo()});i.addEventListener('error',function(){if(!--faltan) listo()})}});
  var tm; window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){ultimoW=0;dibuja()},200)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){S.classList.add('is-in');io.disconnect()}},{threshold:.25});
    io.observe(S);
  } else S.classList.add('is-in');
  if(modoB){
    [].forEach.call(S.querySelectorAll('.mc-cx2__circ'),function(a,idx){
      function on(v){T.classList.toggle('is-cerca',v);[].forEach.call(S.querySelectorAll('.mc-cx2__svg path[data-i="'+idx+'"]'),function(p){p.classList.toggle('is-on',v)})}
      a.addEventListener('pointerenter',function(){on(true)});a.addEventListener('pointerleave',function(){on(false)});
      a.addEventListener('focus',function(){on(true)});a.addEventListener('blur',function(){on(false)});
    });
  }
})();
