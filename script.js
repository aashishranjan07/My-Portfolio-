const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
  theme.setAttribute('aria-pressed', String(dark));
});
const form = document.querySelector('#contactForm');
const email = document.querySelector('#email');
const status = document.querySelector('#status');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!email.value.trim() || !email.validity.valid) {
    status.textContent = 'Please enter a valid email address.';
    email.setAttribute('aria-invalid', 'true');
    email.focus();
    return;
  }
  email.removeAttribute('aria-invalid');
  if (!form.checkValidity()) {
    status.textContent = 'Please complete all fields.';
    form.reportValidity();
    return;
  }
  status.textContent = 'Validation successful! This demo does not send emails.';
});
const topButton = document.querySelector('#top');
function updateTopButton() { topButton.hidden = window.scrollY < 250; }
window.addEventListener('scroll', updateTopButton, {passive:true});
updateTopButton();
topButton.addEventListener('click', () => window.scrollTo({top:0}));
