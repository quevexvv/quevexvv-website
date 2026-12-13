import '../tokens.css';
import '../style.css';
import './engraving.js';
import './disclosures.js';

// Normalize old bookmarks without another request or a new history entry.
if (location.protocol !== 'file:' && location.pathname.endsWith('.html')) {
  const canonical = document.querySelector('link[rel="canonical"]');
  const { pathname } = new URL(canonical.href);
  history.replaceState(history.state, '', pathname + location.search + location.hash);
}

const menu = document.querySelector('.menu-toggle');
const header = menu.closest('header');
const expanded = () => menu.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
setMenu(false);
menu.hidden = !CSS.supports('selector(:has(*))');
menu.addEventListener('click', () => setMenu(!expanded()));
header.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) {
    setMenu(false);
    menu.focus();
  }
});
