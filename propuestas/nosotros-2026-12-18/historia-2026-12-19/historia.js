(function(){
  var s=document.querySelector('.mc-a-hist'); if(!s) return;
  var pista=s.querySelector('.mc-a-hist__pista'), via=s.querySelector('.mc-a-hist__via'), lleno=s.querySelector('.mc-a-hist__lleno'), per=s.querySelector('.mc-a-hist__perilla');
  var fa=s.querySelector('.mc-a-hist__fl--a'), fs=s.querySelector('.mc-a-hist__fl--s');
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hitos=pista.querySelectorAll('.mc-a-hito');
  function paso(){ return hitos[1]?hitos[1].offsetLeft-hitos[0].offsetLeft:320; }
  function max(){ return Math.max(0,pista.scrollWidth-pista.clientWidth); }
  var svg=s.querySelector('.mc-a-hist__hifa'), crece=s.querySelector('.mc-a-hist__crece'), NS='http://www.w3.org/2000/svg', ramas=[], meta=0, vis=0, anim=0, visto=false, W=0;
  function rnd(n){ var x=Math.sin(n*9301+49297)*233280; return x-Math.floor(x); }
  function el(t,a){ var e=document.createElementNS(NS,t); for(var k in a) e.setAttribute(k,a[k]); return e; }
  /* 19-dic tarde: la hifa nace en el primer nodo y crece hacia el último (pedido del dueño: que no se despegue) */
  function nodo(h){ var r=h.getBoundingClientRect(); return r.left+20.5; }
  function tramoX(){ return nodo(hitos[hitos.length-1])-nodo(hitos[0]); }
  function inicio(){ return nodo(hitos[0])-via.getBoundingClientRect().left; }
  function armar(){
    var w=Math.round(tramoX()); if(!svg||w<40||w===W) return; W=w; ramas=[];
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('width',w); svg.setAttribute('viewBox','0 0 '+w+' 50');
    var y=25, d='M0 '+y, x=0, i=0;
    while(x<w){ var l=60+rnd(i+1)*50, a=(rnd(i+7)-.5)*3.2; d+=' Q'+(x+l/2).toFixed(1)+' '+(y+a).toFixed(1)+' '+Math.min(w,x+l).toFixed(1)+' '+(y+(rnd(i+3)-.5)*1.2).toFixed(1); x+=l; i++; }
    svg.appendChild(el('path',{'class':'mc-a-hist__hifa-t',d:d}));
    x=18+rnd(40)*20; i=0;
    while(x<w-12){
      var arriba=(i%2===0)!==(rnd(i+60)<.25), sg=arriba?-1:1, L=9+rnd(i+80)*9, dx=4+rnd(i+90)*8;
      var ex=x+dx, ey=y+sg*L, rd='M'+x.toFixed(1)+' '+y+' q'+(dx*.25).toFixed(1)+' '+(sg*L*.6).toFixed(1)+' '+dx.toFixed(1)+' '+(sg*L).toFixed(1);
      if(rnd(i+100)<.45){ var bx=x+dx*.55, by=y+sg*L*.6; rd+=' M'+bx.toFixed(1)+' '+by.toFixed(1)+' q'+(2+rnd(i+110)*2).toFixed(1)+' '+(sg*2.5).toFixed(1)+' '+(5+rnd(i+120)*4).toFixed(1)+' '+(sg*(3+rnd(i+130)*3)).toFixed(1); }
      var p=el('path',{'class':'mc-a-hist__rama',d:rd,pathLength:'1'}), c=el('circle',{'class':'mc-a-hist__punta',cx:ex.toFixed(1),cy:ey.toFixed(1),r:'1.6'});
      svg.appendChild(p); svg.appendChild(c); ramas.push({x:x/w,p:p,c:c});
      x+=26+rnd(i+140)*40; i++;
    }
    dibujar();
  }
  function dibujar(){ var a=inicio(), t=a+vis*W; if(crece){ crece.style.left=a.toFixed(1)+'px'; crece.style.width=(vis*W).toFixed(1)+'px'; } per.style.left=t.toFixed(1)+'px'; ramas.forEach(function(r){ var on=r.x<vis-.004; r.p.classList.toggle('is-on',on); r.c.classList.toggle('is-on',on); }); }
  function crecer(){ var d=meta-vis; if(Math.abs(d)<.0012||quieto){ vis=meta; dibujar(); anim=0; return; } vis+=d*.045; dibujar(); anim=requestAnimationFrame(crecer); }
  function pintar(){ var m=max(), p=m?pista.scrollLeft/m:0; p=Math.min(1,Math.max(0,p)); meta=visto?Math.max(p,.04):0; fa.disabled=pista.scrollLeft<4; fs.disabled=pista.scrollLeft>m-4; if(!anim) anim=requestAnimationFrame(crecer); }
  if('IntersectionObserver' in window){ new IntersectionObserver(function(e){ if(e[0].isIntersecting&&!visto){ visto=true; pintar(); } },{threshold:.3}).observe(s); } else { visto=true; }
  if(document.documentElement.classList.contains('mc-captura')){ visto=true; quieto=true; }
  [fa,fs].forEach(function(b){ b.addEventListener('click',function(){ pista.scrollBy({left:paso()*(b===fa?-1:1),behavior:quieto?'auto':'smooth'}); }); });
  function ir(e,suave){ var r=via.getBoundingClientRect(), x=e.clientX-r.left, a0=inicio()+pista.scrollLeft, d=W-max(), p=d>r.width*.3?(x-a0)/d:x/r.width; p=Math.min(1,Math.max(0,p)); pista.scrollTo({left:p*max(),behavior:suave&&!quieto?'smooth':'auto'}); }
  var arr=false;
  via.addEventListener('pointerdown',function(e){ arr=true; via.classList.add('is-arrastre'); pista.style.scrollSnapType='none'; via.setPointerCapture(e.pointerId); ir(e,true); });
  via.addEventListener('pointermove',function(e){ if(arr) ir(e,false); });
  function soltar(){ if(!arr) return; arr=false; via.classList.remove('is-arrastre'); pista.style.scrollSnapType=''; }
  via.addEventListener('pointerup',soltar); via.addEventListener('pointercancel',soltar);
  pista.addEventListener('scroll',function(){ pintar(); dibujar(); },{passive:true}); addEventListener('resize',function(){ armar(); pintar(); }); armar(); pintar();
  /* arreglo 19-dic: la imagen quedaba pegada al mouse (el arrastre nativo de la foto cancelaba el puntero y nunca llegaba el "soltar") */
  [].forEach.call(pista.querySelectorAll('img'),function(i){ i.draggable=false; });
  pista.addEventListener('dragstart',function(e){ e.preventDefault(); });
  var tomado=false;
  pista.addEventListener('pointerdown',function(e){ if(e.pointerType==='mouse'&&e.button===0) tomado=true; });
  function liberar(){ if(!tomado) return; tomado=false; window.dispatchEvent(new PointerEvent('pointerup',{pointerType:'mouse'})); pista.classList.remove('is-arrastre'); }
  addEventListener('pointerup',function(){ tomado=false; });
  addEventListener('pointercancel',liberar); addEventListener('blur',liberar); document.addEventListener('mouseleave',liberar);
  addEventListener('pointermove',function(e){ if(tomado&&e.pointerType==='mouse'&&e.buttons===0) liberar(); },{passive:true});
})();
