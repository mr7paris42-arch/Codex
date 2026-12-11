const home = document.querySelector('#home');
const message = document.querySelector('#message');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const transitionDuration = reduceMotion ? 0 : 1400;
let currentPage = location.hash === '#message' ? 'message' : 'home';
let transitionTimer = null;

function transitionTo(nextScreen, previousScreen, animate = true) {
  if (transitionTimer !== null) window.clearTimeout(transitionTimer);
  nextScreen.hidden = false;
  nextScreen.classList.remove('is-entering', 'is-leaving', 'is-ready');
  previousScreen.classList.remove('is-entering', 'is-leaving', 'is-ready');

  if (!animate || transitionDuration === 0) {
    previousScreen.hidden = true;
    return;
  }

  nextScreen.classList.add('is-entering');
  previousScreen.classList.add('is-leaving');
  transitionTimer = window.setTimeout(() => {
    previousScreen.hidden = true;
    previousScreen.classList.remove('is-leaving');
    nextScreen.classList.remove('is-entering');
    nextScreen.classList.add('is-ready');
    transitionTimer = null;
  }, transitionDuration);

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showMessage(updateHistory = true, animate = true) {
  if (currentPage === 'message') return;
  if (updateHistory) history.pushState({ page: 'message' }, '', '#message');
  currentPage = 'message';
  transitionTo(message, home, animate);
}

function showHome(updateHistory = true, animate = true) {
  if (currentPage === 'home') return;
  if (updateHistory && location.hash) history.pushState({ page: 'home' }, '', location.pathname + location.search);
  currentPage = 'home';
  transitionTo(home, message, animate);
}

document.querySelector('[data-open-message]').addEventListener('click', () => showMessage());
document.querySelector('[data-back-home]').addEventListener('click', () => showHome());
window.addEventListener('popstate', () => {
  if (location.hash === '#message') showMessage(false);
  else showHome(false);
});

if (location.hash === '#message') {
  home.hidden = true;
  message.hidden = false;
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const depthFields = [...document.querySelectorAll('.depth-field')];

if (!reduceMotion && finePointer && depthFields.length) {
  const resetParallax = () => {
    depthFields.forEach((field) => {
      field.style.setProperty('--parallax-x', '0px');
      field.style.setProperty('--parallax-y', '0px');
    });
  };

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    depthFields.forEach((field, index) => {
      const depth = (index % 3 + 1) * 3;
      field.style.setProperty('--parallax-x', `${(-x * depth).toFixed(1)}px`);
      field.style.setProperty('--parallax-y', `${(-y * depth).toFixed(1)}px`);
    });
  }, { passive: true });

  window.addEventListener('pointerleave', resetParallax, { passive: true });
  window.addEventListener('blur', resetParallax);
}

