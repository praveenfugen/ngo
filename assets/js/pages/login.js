/* Login page: phone validation. OTP sending needs a backend (not connected yet). */
(function (app) {
  'use strict';

  var form = document.getElementById('loginForm');
  if (!form) { return; }

  var phoneInput = document.getElementById('loginPhone');
  var message = document.getElementById('loginMessage');

  phoneInput.addEventListener('input', function () {
    phoneInput.value = phoneInput.value.replace(/\D/g, '');
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!/^[0-9]{10}$/.test(phoneInput.value)) {
      app.toast.show(message, 'Please enter a valid 10-digit mobile number.', true);
      phoneInput.focus();
      return;
    }

    app.toast.show(message, 'OTP authentication is not connected yet.', false);
  });
})(window.SmallHelp);
