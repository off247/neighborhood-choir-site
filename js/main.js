// The Neighborhood Choir — shared site behavior (high-contrast toggle,
// join form submission, newsletter signup feedback).

(function () {
  'use strict';

  var HC_KEY = 'tnc-high-contrast';

  function applyContrast(on) {
    document.body.classList.toggle('hc-mode', on);
    var btn = document.querySelector('.contrast-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? 'Standard contrast' : 'High contrast';
    }
  }

  function initContrastToggle() {
    var on = localStorage.getItem(HC_KEY) === '1';
    applyContrast(on);
    var btn = document.querySelector('.contrast-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = !document.body.classList.contains('hc-mode');
      localStorage.setItem(HC_KEY, next ? '1' : '0');
      applyContrast(next);
    });
  }

  // Join page form: posts to Formspree via fetch so we can show the
  // same inline "got it" confirmation the design specified, without a
  // full page reload. Falls back to a normal form POST if JS fails.
  function initJoinForm() {
    var form = document.getElementById('join-form');
    if (!form) return;
    var formCard = document.getElementById('join-form-card');
    var confirmation = document.getElementById('join-confirmation');
    var errorEl = form.querySelector('.form-error');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (errorEl) errorEl.classList.remove('visible');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

      var data = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            var firstName = (data.get('firstName') || '').toString().trim();
            var nameSpan = document.getElementById('join-confirmation-name');
            if (nameSpan) nameSpan.textContent = firstName || 'neighbor';
            if (formCard) formCard.hidden = true;
            if (confirmation) confirmation.hidden = false;
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            throw new Error('Submission failed');
          }
        })
        .catch(function () {
          if (errorEl) errorEl.classList.add('visible');
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Send it'; }
        });
    });

    var again = document.getElementById('join-again');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        if (confirmation) confirmation.hidden = true;
        if (formCard) formCard.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Footer newsletter signup: posts to the Email Octopus hosted-form
  // endpoint in a hidden iframe so the visitor stays on the page, then
  // swaps in a thank-you message. Email Octopus's hosted form always
  // responds with an HTML page rather than JSON, so we can't read the
  // result — we optimistically confirm on submit, same as their own
  // embed snippet does.
  function initNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;
    var note = form.querySelector('.footer-note');

    form.addEventListener('submit', function () {
      if (note) {
        note.textContent = "Thanks — check your inbox to confirm.";
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initContrastToggle();
    initJoinForm();
    initNewsletterForm();
  });
})();
