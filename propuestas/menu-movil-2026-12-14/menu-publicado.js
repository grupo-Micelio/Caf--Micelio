(function(){
var m=document.getElementById('mobile-menu'); if(!m||m.classList.contains('mc-mm')) return;
m.classList.add('mc-mm');
var ic={'/all':'<path d="M6 8h12l-1 11H7L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>','/mayoristas':'<rect x="4" y="9" width="16" height="10" rx="1"/><path d="M8 9V6h8v3"/>','/nosotros':'<path d="M12 20c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z"/><circle cx="12" cy="10" r="2.5"/>','/contact':'<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>'};
var sv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
m.querySelectorAll('a.sidebar-accordion__button').forEach(function(a){
 var h=(a.getAttribute('href')||'').split('?')[0];
 if(ic[h]) a.insertAdjacentHTML('afterbegin',sv+' class="mc-mm-ic">'+ic[h]+'</svg>');
 a.insertAdjacentHTML('beforeend',sv+' class="mc-mm-fl"><path d="M9 6l6 6-6 6"/></svg>');
});
var b=m.querySelector('.offcanvas-body'); if(!b) return;
var u='https://assets.jumpseller.com/store/micelio-cafe/themes/996583/mc-mini2-';
var c=[['micorriza','Micorriza'],['manzanares','Manzanares'],['gaseke-a1','Gaseke'],['huila-natural','Huila'],['la-secreta-decaf','La Secreta'],['geisha-montana-azul','Geisha']];
var s='<nav class="mc-mm-cafes" aria-label="Nuestros cafés"><p class="mc-mm-tit">Nuestros cafés</p><div class="mc-mm-fila">';
c.forEach(function(x){s+='<a href="/'+x[0]+'"><span class="mc-mm-bola" style="background-image:url('+u+x[0]+'.webp)"></span>'+x[1]+'</a>';});
b.insertAdjacentHTML('beforeend',s+'</div></nav>');
})();
