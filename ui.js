/* Uplands brand kit ui.js (v1.3.1) — behaviour for the v1.3 menu, workspace switch and privacy switch in brand.css.
 * Load once at the end of <body>:
 *   <script src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/ui.js?v=1.3.1"></script>
 *   <script>UL.init({ app: 'myapp' });</script>   // app = short key so each app remembers its own settings
 * Then, whenever the page changes: UL.setActive(id)   (id = the data-ul-view of the menu item)
 * Counts:  UL.setCounts({ staff: 3, 'st-new': 5 })     (menu items with data-ul-count="key", groups and switch buttons add up their items)
 * Switch:  UL.setWs('students')   and   UL.onWs = function (ws) { … }   (optional)
 * Stores only: menu shrink, workspace and privacy on/off, in this browser (localStorage). No personal data. No network calls. */
(function () {
  'use strict';
  var KEY = 'ul', store = {
    get: function (k) { try { return localStorage.getItem(KEY + '.' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(KEY + '.' + k, v); } catch (e) { /* private mode: ignore */ } }
  };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var UL = window.UL = { onWs: null, ws: null };

  /* Open only the group holding the current page; fold the others. */
  function foldAll(activeGroup) {
    $$('[data-ul-fold]').forEach(function (b) {
      var g = b.getAttribute('data-ul-fold'), items = document.querySelector('[data-ul-group="' + g + '"]');
      var open = g === activeGroup;
      b.classList.toggle('is-folded', !open);
      b.classList.toggle('has-active', g === activeGroup);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (items) items.classList.toggle('is-folded', !open);
    });
  }

  UL.setActive = function (view) {
    var group = null;
    $$('[data-ul-view]').forEach(function (b) {
      var on = b.getAttribute('data-ul-view') === view;
      b.classList.toggle('is-active', on);
      if (on) { b.setAttribute('aria-current', 'page'); var p = b.closest('[data-ul-group]'); group = p ? p.getAttribute('data-ul-group') : null; }
      else b.removeAttribute('aria-current');
    });
    foldAll(group);
    document.body.classList.remove('ul-nav-open');
    var t = document.querySelector('[data-ul-navopen]'); if (t) t.setAttribute('aria-expanded', 'false');
  };

  UL.setCounts = function (counts) {
    var sums = {}, wsSums = {};
    $$('[data-ul-count]').forEach(function (el) {
      var n = Number(counts[el.getAttribute('data-ul-count')]) || 0;
      el.textContent = n ? String(n) : '';
      var item = el.closest('[data-ul-group]'), g = item ? item.getAttribute('data-ul-group') : null;
      if (g) sums[g] = (sums[g] || 0) + n;
      var w = el.closest('[data-ul-ws]'); w = w ? w.getAttribute('data-ul-ws') : null;
      if (w) wsSums[w] = (wsSums[w] || 0) + n;
    });
    $$('[data-ul-fold]').forEach(function (b) {
      var c = b.querySelector('.ul-nav-sec__count'); if (c) { var n = sums[b.getAttribute('data-ul-fold')] || 0; c.textContent = n ? String(n) : ''; }
    });
    $$('[data-ul-wsbtn]').forEach(function (b) {
      var c = b.querySelector('.ul-ws__count'); if (c) { var n = wsSums[b.getAttribute('data-ul-wsbtn')] || 0; c.textContent = n ? String(n) : ''; }
    });
  };

  UL.setWs = function (ws) {
    UL.ws = ws; store.set('ws', ws);
    $$('[data-ul-wsbtn]').forEach(function (b) { var on = b.getAttribute('data-ul-wsbtn') === ws; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $$('[data-ul-ws]').forEach(function (el) { el.classList.toggle('ul-ws-off', el.getAttribute('data-ul-ws') !== ws); });
    document.body.setAttribute('data-ul-current-ws', ws);   // not data-ul-ws, or body itself would be hidden
    if (typeof UL.onWs === 'function') UL.onWs(ws);
  };

  function setPrivacy(on) {
    document.documentElement.classList.toggle('ul-privacy', on);
    store.set('privacy', on ? '1' : '0');
    $$('[data-ul-privacy]').forEach(function (i) { i.checked = on; });
  }

  UL.init = function (opts) {
    opts = opts || {};
    KEY = 'ul.' + (opts.app || 'app');
    document.body.classList.add('ul-ui');   // turns on the 1.3 menu rules in brand.css; apps without ui.js are left alone
    setPrivacy(store.get('privacy') === '1');
    if (store.get('mini') === '1') document.body.classList.add('ul-side-mini');
    document.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-ul-fold],[data-ul-shrink],[data-ul-navopen],[data-ul-wsbtn]');
      if (!t) return;
      if (t.hasAttribute('data-ul-fold')) {
        var g = t.getAttribute('data-ul-fold'), items = document.querySelector('[data-ul-group="' + g + '"]');
        var fold = !t.classList.contains('is-folded');
        t.classList.toggle('is-folded', fold); t.setAttribute('aria-expanded', fold ? 'false' : 'true');
        if (items) items.classList.toggle('is-folded', fold);
      } else if (t.hasAttribute('data-ul-shrink')) {
        var mini = document.body.classList.toggle('ul-side-mini'); store.set('mini', mini ? '1' : '0');
      } else if (t.hasAttribute('data-ul-navopen')) {
        var open = document.body.classList.toggle('ul-nav-open'); t.setAttribute('aria-expanded', open ? 'true' : 'false');
      } else if (t.hasAttribute('data-ul-wsbtn')) {
        UL.setWs(t.getAttribute('data-ul-wsbtn'));
      }
    });
    document.addEventListener('change', function (ev) { if (ev.target.hasAttribute && ev.target.hasAttribute('data-ul-privacy')) setPrivacy(ev.target.checked); });
    var first = $$('[data-ul-wsbtn]')[0];
    if (first) {
      var has = function (w) { return w && document.querySelector('[data-ul-wsbtn="' + w + '"]'); }, saved = store.get('ws');
      UL.setWs(has(saved) ? saved : has(opts.ws) ? opts.ws : first.getAttribute('data-ul-wsbtn'));   // ignore a saved side whose button no longer exists
    }
    if (opts.view) UL.setActive(opts.view);
  };
})();
