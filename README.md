# SMALL HELP Foundation – Website

A static, multi-page website for SMALL HELP, a children's support charity ("Small Help – Big Change"). It is built with plain HTML, CSS and vanilla JavaScript. There is no build step and no framework.

## Features

- Seven pages: Home, Activities, Donors, Donate, Donor Login, Founder, About
- Shared header and footer defined once in JavaScript
- Responsive layout with a mobile menu
- Language switcher (English, తెలుగు, हिंदी) that remembers the choice
- Donation form with quick-amount buttons and validation
- Donor login form with phone validation

Not connected yet (needs a backend): payments, OTP login, real donor lists, expense bills and the photo/video gallery. The pages show placeholders for these.

## Folder structure

```text
small-help/
├── index.html                 Home
├── pages/
│   ├── activities.html        How donations are used, bills, gallery, timeline
│   ├── donors.html            Top donors and all donors
│   ├── donate.html            Donation form
│   ├── login.html             Donor login (OTP UI)
│   ├── founder.html           Founder profile
│   └── about.html             Mission and vision
├── assets/
│   ├── css/
│   │   ├── main.css           Entry point, imports everything below
│   │   ├── variables.css      Colours, fonts, sizes (design tokens)
│   │   ├── base.css           Reset and element defaults
│   │   ├── layout.css         Header, nav, content wrapper, grids, footer
│   │   ├── components.css     Buttons, panels, list rows, stats, forms, toast
│   │   ├── responsive.css     All media queries
│   │   └── pages/             home.css, founder.css
│   ├── js/
│   │   ├── i18n.js            Translations and language switching
│   │   ├── navigation.js      Mobile menu behaviour
│   │   ├── main.js            Runs on every page
│   │   ├── components/        layout.js (header/footer), toast.js
│   │   └── pages/             donate.js, login.js
│   ├── images/                Put photos here (empty for now)
│   ├── icons/                 favicon.svg
│   └── fonts/                 Self-hosted fonts, if ever needed
└── README.md
```

## How the pieces fit

Every page has an empty `<div id="site-header">` and `<div id="site-footer">`. On load, `layout.js` replaces them with the shared header and footer. Each page's `<body>` carries two attributes:

- `data-page` is the page name, used to highlight the current menu link
- `data-root` is the path back to the project root (`""` for `index.html`, `"../"` for files in `pages/`)

Script load order (all use `defer`): `i18n.js`, `toast.js`, `layout.js`, `navigation.js`, `main.js`, then any page script.

Scripts are classic scripts, not ES modules, so the site works when you open the files directly. Modules are blocked on `file://` in most browsers.

## CSS architecture

Pages link only `assets/css/main.css`. It imports the other files in this order: variables, base, layout, components, page styles, responsive. Responsive stays last so its breakpoints win. Change the look in `variables.css`. Add page-only styles in `css/pages/`. Put new media queries in `responsive.css`. Component classes are named by purpose (`.panel`, `.list-row`, `.amount-chip`, `.toast`).

## JavaScript architecture

All code lives under one global namespace, `window.SmallHelp`, so nothing else leaks into the global scope.

- `i18n.js`: elements with `data-i="key"` are translated from a dictionary. Missing keys fall back to the English text in the HTML.
- `layout.js`: menu items and footer markup live here.
- `toast.js`: `SmallHelp.toast.show(el, text, isError)` and `.hide(el)` for inline form messages.
- `pages/donate.js`, `pages/login.js`: loaded only on their own page.

## Run locally

Open `index.html` in a browser. Or serve the folder, which is closer to real hosting:

```bash
cd small-help
python3 -m http.server 8000
# open http://localhost:8000
```

## Add a new page

1. Copy an existing page in `pages/` (for example `about.html`).
2. Change the `<title>`, description and `data-page` value, and write your content inside `<main>`.
3. Add an entry to `NAV_ITEMS` in `assets/js/components/layout.js`.
4. If it needs its own script or style, add `assets/js/pages/<name>.js` and `assets/css/pages/<name>.css`. Add a `<script defer>` tag in the page, and an `@import` line in `main.css`.

## Add new CSS or JavaScript

- New reusable UI piece: add it to `components.css` (or a new file imported from `main.css`).
- New colour or size: add a variable in `variables.css` and use `var(--name)`.
- New shared behaviour: add a file in `assets/js/` or `assets/js/components/`, then add its `<script defer>` tag on the pages that need it, before `main.js` if `main.js` should call it.
- New translated text: add `data-i="key"` in the HTML and the key in each language in `i18n.js`.

## Next steps

- Connect a payment gateway and a backend for donations, OTP login, donor lists and expenses.
- Add the founder's photo to `assets/images/` (see the comment in `founder.html`).
- Translate the remaining page text (currently navigation, hero, stats labels and footer are translated).
