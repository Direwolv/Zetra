// Lightweight, dependency-free form validation for newsletter + contact forms
import { qs, qsa } from '../utils/helpers.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showMessage(form, text, state) {
  let msg = qs('.form-msg', form);
  if (!msg) {
    msg = document.createElement('p');
    msg.className = 'form-msg';
    form.appendChild(msg);
  }
  msg.textContent = text;
  msg.dataset.state = state;
}

export function initFormValidation() {
  qsa('form[data-validate]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const requiredFields = qsa('[required]', form);
      const missing = requiredFields.filter((f) => !f.value.trim());
      if (missing.length) {
        showMessage(form, 'Please fill in all required fields.', 'error');
        missing[0].focus();
        return;
      }

      const emailField = qs('input[type="email"]', form);
      if (emailField && !EMAIL_RE.test(emailField.value.trim())) {
        showMessage(form, 'Please enter a valid email address.', 'error');
        emailField.focus();
        return;
      }

      // No backend yet — simulate a successful submission locally.
      showMessage(form, 'Thanks — we\u2019ll be in touch shortly.', 'success');
      form.reset();
    });
  });
}
