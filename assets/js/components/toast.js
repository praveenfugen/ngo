/* Inline status messages used by forms. */
(function (app) {
  'use strict';

  function show(element, text, isError) {
    if (!element) { return; }
    if (text) { element.textContent = text; }
    element.classList.toggle('is-error', Boolean(isError));
    element.classList.add('is-visible');
  }

  function hide(element) {
    if (element) { element.classList.remove('is-visible', 'is-error'); }
  }

  app.toast = { show: show, hide: hide };
})(window.SmallHelp = window.SmallHelp || {});
