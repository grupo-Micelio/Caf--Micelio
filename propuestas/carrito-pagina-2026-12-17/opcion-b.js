/* CARRITO PÁGINA 17 dic · OPCIÓN B "El mismo carrito emergente" (propuesta).
   En /cart se oculta la página nativa y se abre el carrito emergente de la tienda
   (window.mcCarritoAbrir, publicado el 16-dic), que ya permite cambiar molienda y formato.
   Cerrar el carrito lleva a /cafes. */
(function(){
 if(!document.querySelector('main.cart-page'))return;
 document.documentElement.classList.add('mc-cpB');
 var k=0;(function go(){
  if(typeof window.mcCarritoAbrir!=='function'){if(++k<80)setTimeout(go,150);return}
  window.mcCarritoAbrir();
  var p=document.querySelector('.mc-cart');
  if(p){p.addEventListener('click',function(e){var c=e.target.closest('[data-mc-cerrar],.mc-cart__close,.mc-cart__x');if(c){e.preventDefault();e.stopPropagation();location.href='/cafes'}},true)}
 })();
})();
