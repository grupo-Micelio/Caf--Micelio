(function(){
  try{
    var s=document.querySelector('.mc-a-eqc'); if(!s) return;
    var red=s.querySelector('.mc-a-eqc-red'), svg=s.querySelector('.mc-a-eqc-svg'), nodos=[].slice.call(s.querySelectorAll('.mc-a-eqc-nodo'));
    var NS='http://www.w3.org/2000/svg';
    var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dibujado=false, vis=false;
    function el(n,a){ var e=document.createElementNS(NS,n); for(var k in a) e.setAttribute(k,a[k]); return e; }
    function pts(){
      var R=red.getBoundingClientRect();
      return nodos.map(function(n){ var r=n.getBoundingClientRect(); return {x:r.left-R.left+r.width/2,y:r.top-R.top+r.height/2,r:r.width/2}; });
    }
    function f(n){ return Math.round(n*10)/10; }
    function trazar(){
      var W=red.clientWidth,H=red.clientHeight, P=pts(), vert=window.innerWidth<768, d='', ramas=[], puntas=[];
      svg.setAttribute('viewBox','0 0 '+W+' '+H); while(svg.firstChild) svg.removeChild(svg.firstChild);
      if(!P.length) return;
      if(!vert){
        var y=P[0].y, x0=-6, x1=W+6;
        d='M'+x0+' '+f(y+10)+' C'+f(x0+P[0].x*.4)+' '+f(y-6)+' '+f(P[0].x-P[0].r*1.4)+' '+f(y+7)+' '+f(P[0].x)+' '+f(y);
        for(var i=0;i<P.length-1;i++){
          var a=P[i],b=P[i+1],m=(a.x+b.x)/2,w=b.x-a.x, s=i%2?-1:1;
          d+=' C'+f(a.x+w*.2)+' '+f(y-14*s)+' '+f(m-w*.12)+' '+f(y+16*s)+' '+f(m)+' '+f(y+2*s)+' S'+f(b.x-w*.2)+' '+f(y+12*s)+' '+f(b.x)+' '+f(y);
          var bx=m+w*.1*s;
          ramas.push('M'+f(m)+' '+f(y+2*s)+' q'+f(10*s)+' '+f(-26)+' '+f(34*s)+' '+f(-40)+' M'+f(m-20)+' '+f(y+4)+' q'+f(-6)+' '+f(30)+' '+f(8)+' '+f(52));
          puntas.push([m+34*s,y-42],[m-12,y+56]);
        }
        var L=P[P.length-1];
        d+=' C'+f(L.x+L.r*1.4)+' '+f(y-7)+' '+f(x1-(x1-L.x)*.4)+' '+f(y+8)+' '+f(x1)+' '+f(y-8);
        ramas.push('M'+f(P[0].x-L.r*1.8)+' '+f(y+2)+' q-12 -18 -30 -26','M'+f(L.x+L.r*1.9)+' '+f(y-2)+' q14 18 32 24');
        puntas.push([P[0].x-L.r*1.8-30,y-24],[L.x+L.r*1.9+32,y+22]);
      } else {
        var x=P[0].x, y0=P[0].y, y1=P[P.length-1].y+P[0].r+60;
        d='M'+f(x+3)+' '+f(y0)+' C'+f(x-6)+' '+f(y0+30)+' '+f(x+5)+' '+f(P[0].y-4)+' '+f(x)+' '+f(P[0].y);
        for(var j=0;j<P.length-1;j++){
          var a2=P[j],b2=P[j+1],h=b2.y-a2.y,m2=(a2.y+b2.y)/2, q=j%2?-1:1;
          d+=' C'+f(x+10*q)+' '+f(a2.y+h*.25)+' '+f(x-12*q)+' '+f(m2-h*.1)+' '+f(x)+' '+f(m2)+' S'+f(x+8*q)+' '+f(b2.y-h*.2)+' '+f(x)+' '+f(b2.y);
          ramas.push('M'+f(x)+' '+f(m2)+' q'+f(-14)+' '+f(-4)+' '+f(-24)+' '+f(-20)+' M'+f(x)+' '+f(m2+14)+' q'+f(-8)+' '+f(8)+' '+f(-16)+' '+f(26));
          puntas.push([x-24,m2-20],[x-16,m2+40]);
        }
        var Lp=P[P.length-1];
        d+=' C'+f(x+4)+' '+f(Lp.y+Lp.r+10)+' '+f(x-6)+' '+f(y1-30)+' '+f(x+2)+' '+f(y1);
      }
      var t=el('path',{d:d,'class':'t'}); svg.appendChild(t);
      var rs=ramas.map(function(r){ var p=el('path',{d:r,'class':'r'}); svg.appendChild(p); return p; });
      var cs=puntas.map(function(p){ var c=el('circle',{cx:f(p[0]),cy:f(p[1]),r:3}); svg.appendChild(c); return c; });
      var all=[t].concat(rs), L2=[];
      all.forEach(function(p){ var l=p.getTotalLength(); L2.push(l); p.style.strokeDasharray=l; p.style.strokeDashoffset=(dibujado||quieto)?0:l; });
      svg._p={all:all,L:L2,cs:cs};
      if(dibujado||quieto) cs.forEach(function(c){ c.classList.add('is-on'); });
    }
    function dibujar(){
      if(dibujado) return; dibujado=true; var o=svg._p; if(!o) return;
      if(quieto){ o.all.forEach(function(p){ p.style.strokeDashoffset=0; }); o.cs.forEach(function(c){ c.classList.add('is-on'); }); return; }
      o.all.forEach(function(p,k){
        void p.getBoundingClientRect();
        var main=k===0;
        p.style.transition='stroke-dashoffset '+(main?2.4:1.2)+'s cubic-bezier(.35,.1,.25,1) '+(main?0:(0.5+k*0.18))+'s';
        p.style.strokeDashoffset=0;
      });
      o.cs.forEach(function(c,k){ setTimeout(function(){ c.classList.add('is-on'); },1400+k*120); });
    }
    trazar();
    var rt; window.addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(trazar,120); });
    window.addEventListener('load',function(){ trazar(); if(vis) dibujar(); });
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(e){ if(e[0].isIntersecting){ vis=true; dibujar(); } },{threshold:.25}).observe(red);
    } else { vis=true; dibujar(); }
  }catch(e){ if(window.console) console.warn('eqc',e); }
})();
