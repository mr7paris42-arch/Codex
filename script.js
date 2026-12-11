const home = document.querySelector('#home');
const message = document.querySelector('#message');

function showMessage(updateHistory = true) {
  home.hidden = true;
  message.hidden = false;
  if (updateHistory) history.pushState({ page: 'message' }, '', '#message');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showHome(updateHistory = true) {
  message.hidden = true;
  home.hidden = false;
  if (updateHistory && location.hash) history.pushState({ page: 'home' }, '', location.pathname + location.search);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.querySelector('[data-open-message]').addEventListener('click', () => showMessage());
document.querySelector('[data-back-home]').addEventListener('click', () => showHome());
window.addEventListener('popstate', () => location.hash === '#message' ? showMessage(false) : showHome(false));
if (location.hash === '#message') showMessage(false);
