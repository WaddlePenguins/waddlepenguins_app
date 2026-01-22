const ALLOWED_DOMAIN = 'waddlepenguins.tk';
const URL = 'https://waddlepenguins.tk/launcher/';

function redirect() {
  window.location.replace(URL);
}

window.addEventListener('DOMContentLoaded', () => {
  const url = window.location.href;

  if (!url.includes(ALLOWED_DOMAIN)) {
    redirect();
  }
});
