import '../tokens.css';
import '../style.css';
import './engraving.js';
import './disclosures.js';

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
