/* RED INTERACTIVA 19 dic: la red del cierre "Únete a la red de Micelio" reacciona al mouse y crece con cada clic */
(function(){
  var secs=document.querySelectorAll('.mc-cierre'); if(!secs.length) return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  for(var q=0;q<secs.length;q++) (function(S){
    if(S.dataset.mcRi) return; S.dataset.mcRi='1';
    var cv=document.createElement('canvas'); cv.className='mc-ri'; cv.setAttribute('aria-hidden','true');
    var red=S.querySelector('.mc-cierre__red'); S.insertBefore(cv,red?red.nextSibling:S.firstChild);
    var ctx=cv.getContext('2d'), W=0,H=0,dpr=1, nodes=[], segs=[], tips=[], mouse={x:-999,y:-999,on:false}, raf=0, last=0, ell={x:0,y:0,rx:1,ry:1};
    var MAXN=230, MAXS=2600, hoverOK=window.matchMedia&&matchMedia('(hover:hover)').matches;
    function R(a,b){return a+Math.random()*(b-a)}
    function dentro(x,y,m){var a=(x-ell.x)/(ell.rx+(m||0)),b=(y-ell.y)/(ell.ry+(m||0));return a*a+b*b<1}
    function medir(){
      var w=S.clientWidth,h=S.clientHeight; if(!w||!h) return;
      dpr=Math.min(window.devicePixelRatio||1,2); W=w;H=h;
      cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+'px'; cv.style.height=h+'px';
      var t=S.querySelector('.mc-cierre__in'); if(t){ell.x=t.offsetLeft+t.offsetWidth/2;ell.y=t.offsetTop+t.offsetHeight/2;ell.rx=t.offsetWidth/2+20;ell.ry=t.offsetHeight/2+20}
      if(!nodes.length) sembrar();
      pintar();
    }
    function sembrar(){
      var n=W<700?26:Math.min(70,Math.round(W/28));
      for(var i=0;i<n;i++){var x,y,k=0;do{x=R(0,W);y=R(0,H);k++}while(dentro(x,y,30)&&k<20);
        nodes.push({x:x,y:y,vx:R(-.12,.12),vy:R(-.12,.12),r:R(1.3,2.4),g:0})}
    }
    function brote(x,y,ang,prof,largo){tips.push({x:x,y:y,a:ang,p:prof,l:largo,v:R(1.6,2.6)})}
    function crece(x,y){
      if(dentro(x,y,6)){var d=Math.atan2(y-ell.y,x-ell.x);x=ell.x+Math.cos(d)*(ell.rx+14);y=ell.y+Math.sin(d)*(ell.ry+14)}
      var n=W<700?5:7, base=R(0,6.28);
      nodes.push({x:x,y:y,vx:0,vy:0,r:3.4,g:1});
      for(var i=0;i<n;i++) brote(x,y,base+i*6.283/n+R(-.35,.35),0,R(90,190));
      if(nodes.length>MAXN) nodes.splice(0,nodes.length-MAXN);
      go();
    }
    function paso(dt){
      var f=dt/16.7, nt=[];
      for(var i=0;i<tips.length;i++){var t=tips[i];
        var v=t.v*f; t.a+=R(-.13,.13)*f; var nx=t.x+Math.cos(t.a)*v, ny=t.y+Math.sin(t.a)*v;
        if(nx<-30||nx>W+30||ny<-30||ny>H+30||dentro(nx,ny,4)){t.l=0}
        else{segs.push({x1:t.x,y1:t.y,x2:nx,y2:ny,p:t.p,a:1});t.x=nx;t.y=ny;t.l-=v;
          if(t.p<2&&Math.random()<.035*f) brote(nx,ny,t.a+(Math.random()<.5?-1:1)*R(.5,1.1),t.p+1,t.l*R(.5,.8))}
        if(t.l>0) nt.push(t);
        else if(nx>-30&&nx<W+30&&ny>-30&&ny<H+30&&!dentro(nx,ny,4)&&Math.random()<.5){nodes.push({x:t.x,y:t.y,vx:0,vy:0,r:2.2,g:1}); if(nodes.length>MAXN) nodes.shift()}
      }
      tips=nt; if(segs.length>MAXS) segs.splice(0,segs.length-MAXS);
      for(var j=0;j<nodes.length;j++){var n=nodes[j];
        if(n.vx||n.vy){n.x+=n.vx*f;n.y+=n.vy*f; if(n.x<0||n.x>W)n.vx*=-1; if(n.y<0||n.y>H)n.vy*=-1}
        if(mouse.on&&hoverOK){var dx=mouse.x-n.x,dy=mouse.y-n.y,d2=dx*dx+dy*dy;
          if(d2<22500&&d2>1){var d=Math.sqrt(d2),k=(1-d/150)*.5*f; n.x+=dx/d*k;n.y+=dy/d*k}}
      }
    }
    function pintar(){
      if(!W) return; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H); ctx.lineCap='round';
      var i,j,a,b,d2,L=W<700?80:120, L2=L*L;
      ctx.lineWidth=.8; ctx.strokeStyle='rgba(244,239,230,.16)'; ctx.beginPath();
      for(i=0;i<nodes.length;i++){a=nodes[i]; for(j=i+1;j<nodes.length;j++){b=nodes[j];var dx=a.x-b.x,dy=a.y-b.y;d2=dx*dx+dy*dy;if(d2<L2){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}}}
      ctx.stroke();
      ctx.lineWidth=1.3; ctx.strokeStyle='rgba(244,239,230,.5)'; ctx.beginPath();
      for(i=0;i<segs.length;i++){var s=segs[i]; if(s.p<2){ctx.moveTo(s.x1,s.y1);ctx.lineTo(s.x2,s.y2)}} ctx.stroke();
      ctx.lineWidth=.9; ctx.strokeStyle='rgba(244,239,230,.38)'; ctx.beginPath();
      for(i=0;i<segs.length;i++){s=segs[i]; if(s.p>=2){ctx.moveTo(s.x1,s.y1);ctx.lineTo(s.x2,s.y2)}} ctx.stroke();
      if(mouse.on&&hoverOK){ctx.lineWidth=1; ctx.strokeStyle='rgba(242,183,162,.7)'; ctx.beginPath();
        for(i=0;i<nodes.length;i++){a=nodes[i];var ex=a.x-mouse.x,ey=a.y-mouse.y;if(ex*ex+ey*ey<26000){ctx.moveTo(mouse.x,mouse.y);ctx.lineTo(a.x,a.y)}} ctx.stroke()}
      for(i=0;i<nodes.length;i++){a=nodes[i];var near=mouse.on&&hoverOK&&((a.x-mouse.x)*(a.x-mouse.x)+(a.y-mouse.y)*(a.y-mouse.y)<26000);
        ctx.fillStyle=near||a.g?'#E0A48F':'rgba(244,239,230,.7)'; ctx.beginPath(); ctx.arc(a.x,a.y,near?a.r+1.2:a.r,0,6.283); ctx.fill()}
      for(i=0;i<tips.length;i++){ctx.fillStyle='#F2B7A2';ctx.beginPath();ctx.arc(tips[i].x,tips[i].y,2.2,0,6.283);ctx.fill()}
    }
    function bucle(t){
      var dt=Math.min(40,t-(last||t)); last=t; paso(dt); pintar();
      var mueve=nodes.some(function(n){return n.vx||n.vy});
      if(tips.length||mouse.on||(mueve&&visible)) raf=requestAnimationFrame(bucle); else {raf=0;last=0}
    }
    var visible=true;
    function go(){ if(reduce){while(tips.length)paso(16.7);pintar();return} if(!raf) raf=requestAnimationFrame(bucle) }
    function pos(e){var b=S.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}}
    S.addEventListener('pointermove',function(e){if(reduce||e.pointerType==='touch')return;var p=pos(e);mouse.x=p.x;mouse.y=p.y;mouse.on=true;go()},{passive:true});
    S.addEventListener('pointerleave',function(){mouse.on=false;mouse.x=mouse.y=-999;go()});
    S.addEventListener('pointerdown',function(e){
      if(e.button>0||e.target.closest('a,button')) return; var p=pos(e); crece(p.x,p.y);
    });
    if('IntersectionObserver' in window) new IntersectionObserver(function(en){visible=en[0].isIntersecting;if(visible)go()}).observe(S);
    var tm; window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){nodes.length=0;segs.length=0;tips.length=0;medir()},200)});
    medir(); if(!reduce) go();
  })(secs[q]);
})();
