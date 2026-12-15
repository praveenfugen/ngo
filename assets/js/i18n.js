/* Language support. Elements marked data-i="key" are translated by key.
   To translate more text: add data-i="myKey" in the HTML and a "myKey"
   entry under each language below. Missing keys fall back to the English text in the HTML. */
(function (app) {
  'use strict';

  var STORAGE_KEY = 'smallhelp-language';

  var translations = {
    en: {},
    te: {
      home: 'హోమ్',
      activitiesNav: 'కార్యకలాపాలు',
      donors: 'దాతలు',
      login: 'దాత లాగిన్',
      founder: 'వ్యవస్థాపకుడు',
      about: 'మా గురించి',
      donate: 'విరాళం',
      eyebrow: 'కలిసి మార్పు తీసుకురాగలం',
      heroLine1: 'చిన్న సాయం.',
      heroLine2: 'పెద్ద మార్పు.',
      heroText: 'ఒక చిన్న సహాయం పిల్లల భవిష్యత్తును ప్రకాశవంతం చేయగలదు. SMALL HELPలో చేరి, పిల్లలకు చదువు, ఆహారం, అవసరమైన వస్తువులు అందేలా సహాయపడండి.',
      donateNow: 'ఇప్పుడే విరాళం ఇవ్వండి',
      viewDonors: 'దాతలను చూడండి',
      statDonations: 'మొత్తం అందిన విరాళాలు',
      statSupporters: 'మద్దతుదారులు',
      statChildren: 'సహాయం పొందిన పిల్లలు',
      footerTagline: 'చిన్న సాయం – పెద్ద మార్పు.'
    },
    hi: {
      home: 'होम',
      activitiesNav: 'गतिविधियाँ',
      donors: 'दाता',
      login: 'दाता लॉगिन',
      founder: 'संस्थापक',
      about: 'हमारे बारे में',
      donate: 'दान करें',
      eyebrow: 'साथ मिलकर हम बदलाव ला सकते हैं',
      heroLine1: 'छोटी मदद.',
      heroLine2: 'बड़ा बदलाव.',
      heroText: 'थोड़ी-सी मदद किसी बच्चे का भविष्य रोशन कर सकती है। SMALL HELP से जुड़ें और बच्चों को शिक्षा, भोजन और ज़रूरी चीज़ें दिलाने में मदद करें।',
      donateNow: 'अभी दान करें',
      viewDonors: 'दाताओं को देखें',
      statDonations: 'कुल प्राप्त दान',
      statSupporters: 'समर्थक',
      statChildren: 'सहायता पाए बच्चे',
      footerTagline: 'छोटी मदद – बड़ा बदलाव.'
    }
  };

  var originals = new WeakMap();

  function readSaved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function save(language) {
    try { localStorage.setItem(STORAGE_KEY, language); } catch (e) { /* storage unavailable */ }
  }

  function apply(language) {
    if (!translations[language]) { language = 'en'; }
    var words = translations[language];

    document.querySelectorAll('[data-i]').forEach(function (element) {
      if (!originals.has(element)) { originals.set(element, element.textContent); }
      var key = element.getAttribute('data-i');
      element.textContent = words[key] || originals.get(element);
    });

    document.documentElement.lang = language;
  }

  function init() {
    var select = document.getElementById('language');
    var language = readSaved();
    if (!translations[language]) { language = 'en'; }

    if (select) {
      select.value = language;
      select.addEventListener('change', function () {
        save(select.value);
        apply(select.value);
      });
    }
    apply(language);
  }

  app.i18n = { init: init, apply: apply };
})(window.SmallHelp = window.SmallHelp || {});
