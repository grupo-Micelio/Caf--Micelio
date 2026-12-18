<!-- CARRITO PÁGINA 17 dic -->
<script id="micelio-carrito-pagina-js">
(function(){
 /* CARRITO PÁGINA 17 dic: en /cart se abre el carrito emergente (micelio-carrito-js), que permite cambiar molienda y tamaño.
    Al cerrarlo (X, Seguir comprando o Escape) se vuelve a /cafes. Si no carga en 9 s, se muestra la página nativa. */
 var main=document.querySelector('main.cart-page');if(!main||main.mcCP)return;main.mcCP=1;
 var h=document.documentElement,k=0,abierto=false;h.classList.add('mc-cpB');
 function nativo(){h.classList.remove('mc-cpB');h.classList.add('mc-cp-nativo')}
 (function go(){
  if(typeof window.mcCarritoAbrir!=='function'||!window.Jumpseller){if(++k<60)setTimeout(go,150);else nativo();return}
  try{window.mcCarritoAbrir()}catch(e){nativo();return}
  abierto=h.classList.contains('mc-cart-abierto');
  new MutationObserver(function(){
   if(h.classList.contains('mc-cart-abierto'))abierto=true;
   else if(abierto){abierto=false;location.href='/cafes'}
  }).observe(h,{attributes:true,attributeFilter:['class']});
 })();
})();
</script>
<!-- FIN CARRITO PÁGINA 17 dic -->
