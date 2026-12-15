/* Runs on every page: builds the shared layout, then wires navigation and language.
   Scripts are loaded with "defer", so the DOM is ready when this runs. */
(function (app) {
  'use strict';

  app.layout.render();
  app.navigation.init();
  app.i18n.init();
})(window.SmallHelp);
