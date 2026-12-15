/* Mobile menu behaviour. */
(function (app) {
  'use strict';

  function init() {
    var header = document.getElementById('siteHeader');
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');
    if (!header || !toggle || !nav) { return; }

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setOpen(false); }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { setOpen(false); }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) { setOpen(false); }
    });
  }

  app.navigation = { init: init };
})(window.SmallHelp = window.SmallHelp || {});
