/* Shared header and footer. Edit the menu or footer here once and every page updates.
   Each page sets <body data-page="..." data-root="..."> so links resolve correctly. */
(function (app) {
  'use strict';

  var NAV_ITEMS = [
    { page: 'home',       key: 'home',          label: 'Home',        href: 'index.html' },
    { page: 'activities', key: 'activitiesNav', label: 'Activities',  href: 'pages/activities.html' },
    { page: 'donors',     key: 'donors',        label: 'Donors',      href: 'pages/donors.html' },
    { page: 'login',      key: 'login',         label: 'Donor Login', href: 'pages/login.html' },
    { page: 'founder',    key: 'founder',       label: 'Founder',     href: 'pages/founder.html' },
    { page: 'about',      key: 'about',         label: 'About',       href: 'pages/about.html' },
    { page: 'donate',     key: 'donate',        label: 'Donate',      href: 'pages/donate.html', cta: true }
  ];

  function headerHtml(root, current) {
    var links = NAV_ITEMS.map(function (item) {
      var classes = item.cta ? ' class="btn btn--small"' : '';
      var active = item.page === current ? ' aria-current="page"' : '';
      return '<a href="' + root + item.href + '" data-i="' + item.key + '"' + classes + active + '>' +
        item.label + '</a>';
    }).join('');

    return '' +
      '<header class="site-header" id="siteHeader">' +
        '<div class="nav">' +
          '<a class="brand" href="' + root + 'index.html">' +
            '<span class="logo" aria-hidden="true">💚</span>SMALL HELP' +
          '</a>' +
          '<nav class="site-nav" id="siteNav" aria-label="Main navigation">' + links + '</nav>' +
          '<div class="nav-tools">' +
            '<select id="language" aria-label="Language">' +
              '<option value="en">English</option>' +
              '<option value="te">తెలుగు</option>' +
              '<option value="hi">हिंदी</option>' +
            '</select>' +
            '<button class="nav-toggle" id="navToggle" type="button" ' +
              'aria-expanded="false" aria-controls="siteNav" aria-label="Menu">' +
              '<span></span><span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  function footerHtml() {
    return '' +
      '<footer class="site-footer">' +
        '<strong>SMALL HELP</strong>' +
        '<p data-i="footerTagline">Small Help – Big Change.</p>' +
        '<p>Helping Children · Supporting Education · Sharing Hope</p>' +
        '<p>© SMALL HELP Foundation</p>' +
      '</footer>';
  }

  function render() {
    var root = document.body.dataset.root || '';
    var current = document.body.dataset.page || '';
    var header = document.getElementById('site-header');
    var footer = document.getElementById('site-footer');

    if (header) { header.outerHTML = headerHtml(root, current); }
    if (footer) { footer.outerHTML = footerHtml(); }
  }

  app.layout = { render: render };
})(window.SmallHelp = window.SmallHelp || {});
