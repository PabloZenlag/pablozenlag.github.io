"use strict";
  /* ===== CONFIGURACIÓN DE VENTA =====
     CHECKOUT: pega aquí el enlace de pago de tu producto (Gumroad, Lemon Squeezy, etc.).
     PRICE:    el precio que se muestra en el botón, por ejemplo "$4.990". Déjalo vacío para no mostrarlo. */
  var CHECKOUT = "https://payhip.com/b/1ZcXO";  // Solo enlaces https:// de la plataforma de pago
  var PRICE = "";

  var btns=[document.getElementById('buy')].concat([].slice.call(document.querySelectorAll('[data-buy]')));
  var modal=document.getElementById('soon');
  if(PRICE){var p=document.getElementById('price');p.textContent=PRICE;p.hidden=false;}
  btns.forEach(function(b){
    if(/^https:\/\//.test(CHECKOUT)){b.href=CHECKOUT;b.rel="noopener";}
    else{b.addEventListener('click',function(e){e.preventDefault();modal.classList.add('show');});}
  });
  modal.addEventListener('click',function(e){if(e.target===modal||e.target.tagName==='BUTTON')modal.classList.remove('show');});
