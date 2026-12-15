/* Donate page: amount shortcuts and form validation. */
(function (app) {
  'use strict';

  var form = document.getElementById('donationForm');
  if (!form) { return; }

  var nameInput = document.getElementById('donorName');
  var phoneInput = document.getElementById('donorPhone');
  var amountInput = document.getElementById('customAmount');
  var message = document.getElementById('donationMessage');
  var chips = form.querySelectorAll('.amount-chip');

  function highlightChip(value) {
    chips.forEach(function (chip) {
      chip.classList.toggle('active', chip.dataset.amount === String(value));
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      amountInput.value = chip.dataset.amount;
      highlightChip(chip.dataset.amount);
      app.toast.hide(message);
    });
  });

  amountInput.addEventListener('input', function () {
    highlightChip(amountInput.value);
  });

  phoneInput.addEventListener('input', function () {
    phoneInput.value = phoneInput.value.replace(/\D/g, '');
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();
    if (!name) {
      app.toast.show(message, 'Please enter your full name.', true);
      nameInput.focus();
      return;
    }

    if (!/^[0-9]{10}$/.test(phoneInput.value)) {
      app.toast.show(message, 'Please enter a valid 10-digit mobile number.', true);
      phoneInput.focus();
      return;
    }

    var amount = Number(amountInput.value);
    if (!(amount >= 1)) {
      app.toast.show(message, 'Please enter a valid donation amount.', true);
      amountInput.focus();
      return;
    }

    app.toast.show(
      message,
      'Thank you ' + name + '! Donation amount: ₹' + amount + '. Payment gateway is not connected yet.',
      false
    );
  });
})(window.SmallHelp);
