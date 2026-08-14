/* Fast Tax demo — ledger animado + drawer del panel adversarial. Vanilla JS, sin dependencias. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- ledger: las filas se "asientan" una a una al entrar en viewport --- */
  var settleEls = document.querySelectorAll('.settle');
  if (settleEls.length) {
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var counters = new Map();
      settleEls.forEach(function (el) {
        var group = el.closest('.ledger') || el.parentElement || document.body;
        var n = counters.get(group) || 0;
        el.style.setProperty('--delay', (n * 110) + 'ms');
        counters.set(group, n + 1);
        el.classList.add('will-settle');
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('settled');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
      settleEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* --- drawer panel adversarial --- */
  var toggle = document.getElementById('adv-toggle');
  var drawer = document.getElementById('adv-drawer');
  var backdrop = document.getElementById('adv-backdrop');
  var closeBtn = document.getElementById('adv-close');

  if (toggle && drawer && backdrop && closeBtn) {
    var open = function () {
      drawer.hidden = false;
      backdrop.hidden = false;
      // forzar reflow para que la transición corra tras quitar hidden
      void drawer.offsetWidth;
      drawer.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
      document.addEventListener('keydown', onKey);
    };
    var close = function () {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', onKey);
      var finish = function () {
        drawer.hidden = true;
        backdrop.hidden = true;
        toggle.focus();
      };
      if (reduceMotion) { finish(); }
      else { setTimeout(finish, 300); }
    };
    var onKey = function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        // trap simple: mantener el foco dentro del drawer
        var focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    toggle.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
  }
})();
