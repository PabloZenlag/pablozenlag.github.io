/* Zenteno Software — Modo kiosco (pantalla completa)
 *
 * - En la portada (script con data-ask) pregunta si el visitante quiere pantalla completa.
 * - "Aceptar": entra en pantalla completa y lo recuerda durante la visita.
 * - "No, gracias": la página sigue normal y no vuelve a preguntar en la visita.
 * - Los navegadores salen de pantalla completa al cambiar de página. Si el visitante
 *   aceptó, la página siguiente vuelve a pantalla completa con su primer toque o clic
 *   (los navegadores no permiten hacerlo sin una acción del usuario).
 * - Si el visitante sale a propósito (Esc, botón atrás del celular), se respeta y no se fuerza más.
 * - En navegadores sin soporte (por ejemplo Safari en iPhone) no se muestra nada.
 */
(function () {
  var KEY = 'zs-kiosk';
  var root = document.documentElement;
  var req = root.requestFullscreen || root.webkitRequestFullscreen;
  var enabled = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  if (!req || !enabled) return;

  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { sessionStorage.setItem(KEY, v); } catch (e) {} }
  function enter() { try { var p = req.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) {} }

  // Al seguir un enlace del sitio, la salida de pantalla completa no cuenta como "salir a propósito".
  var leaving = false;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && !a.target && a.getAttribute('href').charAt(0) !== '#') leaving = true;
  }, true);
  addEventListener('pagehide', function () { leaving = true; });

  function onChange() {
    if (!isFull() && !leaving && get() === 'yes') set('no');
  }
  document.addEventListener('fullscreenchange', onChange);
  document.addEventListener('webkitfullscreenchange', onChange);

  // Páginas siguientes: volver a pantalla completa con el primer toque.
  if (get() === 'yes' && !isFull()) {
    var once = function () {
      document.removeEventListener('pointerdown', once, true);
      document.removeEventListener('keydown', once, true);
      if (get() === 'yes' && !isFull()) enter();
    };
    document.addEventListener('pointerdown', once, true);
    document.addEventListener('keydown', once, true);
  }

  // Portada: preguntar.
  var me = document.currentScript;
  if (!me || !me.hasAttribute('data-ask') || get() !== null) return;

  var css = document.createElement('style');
  css.textContent =
    '.zk-back{position:fixed;inset:0;z-index:1000;background:rgba(6,7,5,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;animation:zkf .25s ease}' +
    '.zk{width:min(420px,100%);background:#171a12;color:#f1f3ea;border:1px solid #2f3524;border-radius:24px;padding:30px 26px 24px;text-align:center;box-shadow:0 30px 80px -20px rgba(0,0,0,.8);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;animation:zku .3s ease}' +
    '.zk-ic{width:64px;height:64px;margin:0 auto 16px;border-radius:18px;background:rgba(155,179,90,.15);display:grid;place-items:center}' +
    '.zk h2{margin:0 0 8px;font-size:23px;letter-spacing:-.02em}' +
    '.zk p{margin:0 0 24px;color:#a1a890;font-size:15px;line-height:1.5}' +
    '.zk-btns{display:flex;flex-direction:column;gap:10px}' +
    '.zk button{font:inherit;font-weight:800;font-size:16px;border-radius:999px;padding:14px 20px;cursor:pointer;border:1px solid transparent}' +
    '.zk .zk-yes{background:#9bb35a;color:#10140a}' +
    '.zk .zk-yes:hover{filter:brightness(1.1)}' +
    '.zk .zk-no{background:transparent;color:#f1f3ea;border-color:#3a412a}' +
    '.zk .zk-no:hover{border-color:#9bb35a}' +
    '@keyframes zkf{from{opacity:0}}@keyframes zku{from{opacity:0;transform:translateY(14px) scale(.98)}}';
  document.head.appendChild(css);

  var back = document.createElement('div');
  back.className = 'zk-back';
  back.innerHTML =
    '<div class="zk" role="dialog" aria-modal="true" aria-labelledby="zk-t">' +
      '<div class="zk-ic" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#9bb35a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></div>' +
      '<h2 id="zk-t">¿Ver en pantalla completa?</h2>' +
      '<p>Esta página puede mostrarse en pantalla completa para una mejor experiencia. Puedes salir cuando quieras con <b>Esc</b> o el botón atrás.</p>' +
      '<div class="zk-btns">' +
        '<button type="button" class="zk-yes">Aceptar</button>' +
        '<button type="button" class="zk-no">No, gracias</button>' +
      '</div>' +
    '</div>';

  function close() { back.remove(); }
  back.querySelector('.zk-yes').addEventListener('click', function () { set('yes'); enter(); close(); });
  back.querySelector('.zk-no').addEventListener('click', function () { set('no'); close(); });
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape' && back.isConnected) { set('no'); close(); document.removeEventListener('keydown', esc); }
  });

  function show() { document.body.appendChild(back); back.querySelector('.zk-yes').focus(); }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
