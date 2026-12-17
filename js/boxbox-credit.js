/* BoxBox Incorporative credit. Drop <boxbox-credit></boxbox-credit> anywhere; load this file once. */
(function () {
  if (typeof window === 'undefined' || !window.customElements || customElements.get('boxbox-credit')) return;

  var O = '#FF6A3D', G = '#2A2A2E', C = '#F4F1EA';
  var WA = 'https://wa.me/923018880917';
  var MAIL = 'mailto:mansoor@boxbox.shop';
  var IG = 'https://www.instagram.com/boxboxincorporative/';
  var SITE = 'https://boxbox-incorporative.vercel.app';

  function mark(size, line) {
    return '<svg width="' + size + '" height="' + Math.round(size * 86 / 76) + '" viewBox="22 17 76 86" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<g stroke="' + line + '" stroke-width="6"><polygon points="60,20 94.6,40 60,60 25.4,40"/><polygon points="25.4,40 60,60 60,100 25.4,80"/><polygon points="60,60 94.6,40 94.6,80 60,100"/></g>' +
      '<g stroke="' + O + '" stroke-width="6"><polyline points="69.53,66.5 74.72,71.5 69.53,82.5"/><line x1="78.19" y1="77.5" x2="86.85" y2="72.5"/></g></svg>';
  }

  var CSS =
    ':host{display:inline-block!important;width:auto!important;max-width:100%;font:500 12px/1.2 ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;color:inherit;letter-spacing:.02em}' +
    '.cr{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:6px 2px;color:inherit;font:inherit;opacity:.85;transition:opacity .2s}' +
    '.cr:hover{opacity:1}.cr:focus-visible{outline:2px solid ' + O + ';outline-offset:3px;border-radius:4px}' +
    '.cur{display:inline-block;width:.5em;height:1.05em;background:' + O + ';margin-left:1px;vertical-align:-.15em;animation:bk 1.1s steps(1) infinite}' +
    '@keyframes bk{50%{opacity:0}}' +
    '.ov{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(10,10,12,.55)}' +
    '.ov.on{display:flex}' +
    '.card{position:relative;width:100%;max-width:360px;box-sizing:border-box;background:' + G + ';color:' + C + ';border-radius:18px;padding:24px 22px 14px;text-align:left;font:500 13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:0;animation:up .25s ease-out}' +
    '@keyframes up{from{transform:translateY(8px);opacity:0}}' +
    '.x{all:unset;cursor:pointer;position:absolute;top:10px;right:10px;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;color:#b9b5ab;font-size:20px;line-height:1}' +
    '.x:hover{background:#3a3a40;color:' + C + '}.x:focus-visible{outline:2px solid ' + O + '}' +
    '.lock{display:flex;align-items:center;gap:12px}' +
    '.wm{font:700 24px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.wm .cur{width:11px;height:22px;vertical-align:-3px;margin-left:3px}' +
    '.sub{font:400 10px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:4px;color:#9a978f;margin-top:7px}' +
    '.line{margin:16px 0 14px;color:#c9c5ba;font:400 14px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    'a.row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid #3c3c42;color:' + C + ';text-decoration:none;min-height:20px}' +
    'a.row span:first-child{color:#9a978f}a.row:hover span:last-child{color:' + O + '}' +
    'a.row:focus-visible{outline:2px solid ' + O + ';outline-offset:2px;border-radius:4px}' +
    '.op{font:700 12px/1.3 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:3px;color:' + O + ';margin:0 0 4px;min-height:1.3em}' +
    '.opx{font:400 11px/1.3 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:1px;color:#9a978f;margin:0 0 18px;min-height:1.3em}' +
    '.tc{display:inline-block;width:.55em;height:1em;background:' + O + ';vertical-align:-.12em;margin-left:1px}' +
    '.hide{visibility:hidden}.lock{transition:opacity .3s}.lock.off{opacity:0}' +
    '@media (prefers-reduced-motion:reduce){.cur{animation:none}.card{animation:none}}';

  class BoxboxCredit extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var r = this.attachShadow({ mode: 'open' });
      r.innerHTML = '<style>' + CSS + '</style>' +
        '<button class="cr" type="button" aria-haspopup="dialog" aria-label="Powered by BoxBox Incorporative">' + mark(14, 'currentColor') +
        '<span>&gt; powered by boxbox</span><span class="cur" aria-hidden="true"></span></button>' +
        '<div class="ov" part="overlay"><div class="card" role="dialog" aria-modal="true" aria-label="BoxBox Incorporative">' +
        '<button class="x" type="button" aria-label="Close">&times;</button>' +
        '<p class="op" data-t>OPERATION: H.I.R.E.</p><p class="opx" data-t>Hand It Right to the Experts</p>' +
        '<div class="lock">' + mark(40, C) + '<div><div class="wm"><span data-t>boxbox</span><span class="cur" aria-hidden="true"></span></div><div class="sub" data-t>INCORPORATIVE</div></div></div>' +
        '<p class="line" data-t>Websites, apps and ERP systems for businesses that want things to just work.</p>' +
        '<a class="row" href="' + WA + '" target="_blank" rel="noopener"><span data-t>WhatsApp</span><span data-t>+92 301 8880917</span></a>' +
        '<a class="row" href="' + MAIL + '"><span data-t>Email</span><span data-t>mansoor@boxbox.shop</span></a>' +
        '<a class="row" href="' + IG + '" target="_blank" rel="noopener"><span data-t>Instagram</span><span data-t>@boxboxincorporative</span></a>' +
        '<a class="row" href="' + SITE + '" target="_blank" rel="noopener"><span data-t>Website</span><span data-t>See our work \u2192</span></a>' +
        '</div></div>';
      var btn = r.querySelector('.cr'), ov = r.querySelector('.ov'), x = r.querySelector('.x');
      // The card lives in its own layer at the end of <body>, so no footer, transform or stacking context can trap it.
      var layer = document.createElement('div');
      layer.setAttribute('data-boxbox-credit-layer', '');
      var lr = layer.attachShadow({ mode: 'open' });
      lr.innerHTML = '<style>' + CSS + '</style>';
      lr.appendChild(ov);
      this._layer = layer;
      var parts = [].slice.call(lr.querySelectorAll('[data-t]'));
      parts.forEach(function (el) { el._t = el.textContent; });
      var lock = lr.querySelector('.lock'), wmc = lr.querySelector('.wm .cur'), timer = null, tc = document.createElement('span');
      tc.className = 'tc'; tc.setAttribute('aria-hidden', 'true');
      function setT(el, n, cur) {
        el.textContent = '';
        el.appendChild(document.createTextNode(el._t.slice(0, n)));
        if (cur) el.appendChild(tc);
        var rest = document.createElement('span'); rest.className = 'hide'; rest.textContent = el._t.slice(n);
        el.appendChild(rest);
      }
      function showAll() {
        clearTimeout(timer); parts.forEach(function (el) { el.textContent = el._t; });
        lock.classList.remove('off'); wmc.style.visibility = ''; if (tc.parentNode) tc.parentNode.removeChild(tc);
      }
      function typeIn() {
        if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return showAll();
        parts.forEach(function (el) { setT(el, 0); });
        lock.classList.add('off'); wmc.style.visibility = 'hidden';
        var i = 0, c = 0;
        (function step() {
          if (i >= parts.length) { if (tc.parentNode) tc.parentNode.removeChild(tc); return; }
          var el = parts[i], full = el._t;
          if (c === 0 && el.closest('.lock')) lock.classList.remove('off');
          c++; setT(el, c, true);
          var fast = el.closest('a.row') || el.classList.contains('line');
          var d = fast ? 9 : 32;
          if (full.charAt(c - 1) === '.' && !fast) d = 120;
          if (c >= full.length) { if (el.parentNode.classList.contains('wm')) wmc.style.visibility = ''; i++; c = 0; d = fast ? 40 : 220; }
          timer = setTimeout(step, d);
        })();
      }
      lr.querySelector('.card').addEventListener('click', function (e) { if (tc.parentNode && !e.target.closest('a,button')) showAll(); });
      function close() { showAll(); ov.classList.remove('on'); document.removeEventListener('keydown', esc, true); btn.focus(); }
      function esc(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }
      btn.addEventListener('click', function () {
        if (!layer.isConnected) document.body.appendChild(layer);
        ov.classList.add('on'); document.addEventListener('keydown', esc, true); x.focus(); typeIn();
      });
      x.addEventListener('click', close);
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    }
  }
  BoxboxCredit.prototype.disconnectedCallback = function () {
    if (this._layer && this._layer.isConnected) this._layer.remove();
  };
  customElements.define('boxbox-credit', BoxboxCredit);
})();
