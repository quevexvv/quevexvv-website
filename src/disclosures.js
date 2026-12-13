// Keep <details> open throughout a collapse so WebKit continues to lay out the panel.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

function enhance(details) {
  const panel = details.querySelector('.case-panel');
  let animation;
  let opening;

  function finish() {
    details.open = opening;
    animation.cancel();
    animation = undefined;
  }

  details.querySelector('summary').addEventListener('click', event => {
    if (!motion.matches || event.defaultPrevented) return;
    if (animation) {
      event.preventDefault();
      opening = !opening;
      animation.reverse();
      return;
    }

    opening = !details.open;
    const frames = [
      { gridTemplateRows: '0fr', opacity: 0 },
      { gridTemplateRows: '1fr', opacity: 1 },
    ];
    animation = panel.animate(frames, {
      duration: opening ? 340 : 240,
      direction: opening ? 'normal' : 'reverse',
      easing: 'cubic-bezier(.25,.65,.35,1)',
      fill: 'both',
    });
    event.preventDefault();
    details.open = true;
    animation.onfinish = finish;
  });

  motion.addEventListener('change', () => {
    if (animation) finish();
  });
}

if (Element.prototype.animate && CSS.supports('grid-template-rows', '0fr') && motion.addEventListener) {
  document.querySelectorAll('.case').forEach(enhance);
}
