/* ===== 1) TAG CONTENTSQUARE =====
   Nel tuo snippet trovi un indirizzo tipo  t.contentsquare.net/uxa/abc123def.js
   Copia SOLO l'ID (abc123def) qui sotto. Se il tuo snippet ha un formato diverso,
   incollalo intero nel <head> di ogni pagina HTML e lascia l'ID com'è.          */
var CS_TAG_ID = '36bba82862cdc';

window._uxa = window._uxa || [];
var path = location.pathname.split('/').pop() || 'index.html';
var PAGE_TYPE = {'index.html':'home','':'home','category.html':'category','product.html':'product',
  'cart.html':'cart','checkout.html':'checkout','thanks.html':'confirmation'}[path] || 'other';

/* Test A/B sul banner home: A = banner non cliccabile, B = banner che porta alla categoria */
var AB = null;
try { AB = localStorage.getItem('ab_banner'); if(!AB){AB = Math.random()<.5?'A':'B'; localStorage.setItem('ab_banner',AB);} } catch(e){ AB='A'; }

/* Variabili personalizzate (prima che il tag si carichi): slot, nome, valore, scope (2=visita, 3=pagina) */
window._uxa.push(['setCustomVariable', 1, 'page_type', PAGE_TYPE, 3]);
window._uxa.push(['setCustomVariable', 2, 'ab_banner', AB, 2]);

if (CS_TAG_ID !== 'YOUR_TAG_ID') {
  var mt = document.createElement('script'); mt.async = true;
  mt.src = 'https://t.contentsquare.net/uxa/' + CS_TAG_ID + '.js';
  document.head.appendChild(mt);
}

/* ===== 2) Utility del sito demo ===== */
window.cart = []; try { window.cart = JSON.parse(localStorage.getItem('cart')||'[]'); } catch(e){}
function saveCart(){ try{ localStorage.setItem('cart', JSON.stringify(window.cart)); }catch(e){} }
function cartTotal(){ var s = window.cart.reduce(function(a,x){return a+x.p},0); return {sub:s, ship: s>=120||!s?0:7.9}; }
document.addEventListener('DOMContentLoaded', function(){
  document.querySelector('header').innerHTML =
   '<a href="index.html"><b>DemoShop</b></a><a href="category.html">Scarpe</a><a href="cart.html">Carrello ('+window.cart.length+')</a>';
});
