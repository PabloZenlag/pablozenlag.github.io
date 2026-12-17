"use strict";
/* ===== CONFIGURACIÓN DE VENTA =====
   CHECKOUT: enlace de pago del producto (solo https://).
   PRICE:    precio que se muestra en el botón, por ejemplo "USD 17,99". Vacío = no se muestra. */
var CHECKOUT = "https://payhip.com/b/1ZcXO";
var PRICE = "";

var buy = document.getElementById("buy");
if (/^https:\/\//.test(CHECKOUT)) { buy.href = CHECKOUT; buy.rel = "noopener"; }
if (PRICE) { var p = document.getElementById("price"); p.textContent = "· " + PRICE; p.hidden = false; }
