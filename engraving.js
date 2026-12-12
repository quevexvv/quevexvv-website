(() => {
  const hero = document.querySelector('.hero');
  const field = hero.querySelector('.object-field');
  const canvas = hero.querySelector('.engraving');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const palette = getComputedStyle(canvas);
  const copper = palette.getPropertyValue('--color-accent');
  const silver = palette.getPropertyValue('--color-subtle');
  const rest = { x: 0, y: 0 };
  let target = rest;
  let position = rest;
  let frame;
  let lastTime;
  let visible = false;

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    const { x, y } = position;
    field.style.setProperty('--plate-offset', `${x * 12}px ${y * 8}px`);
    ctx.clearRect(0, 0, w, h);
    const lightX = w * Math.max(0.16, 0.28 + x * 0.6);
    const lightY = h * (0.54 + y * 0.34);
    const light = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, w * 0.34);
    light.addColorStop(0, copper);
    light.addColorStop(1, 'transparent');
    ctx.lineWidth = Math.max(1, w / 920);

    // The fold recedes behind the plate. Its near edge travels furthest.
    ctx.beginPath();
    for (let i = 0; i < 36; i++) {
      const t = i / 35;
      const depth = 1 - t * 0.7;
      const shift = -x * depth * w * 0.075;
      const edge = (0.03 + t * 0.75 - y * depth * 0.055) * h;
      const fold = (0.55 + t * 0.54 - y * depth * 0.075) * h;
      ctx.moveTo(0, edge);
      ctx.bezierCurveTo(w * 0.25 + shift, edge - h * 0.19, w * 0.26 + shift, fold, w * 0.54 + shift, fold);
      ctx.bezierCurveTo(w * 0.76 + shift, fold, w * 0.74 + shift, edge - h * 0.17, w, edge - h * 0.13);
    }
    ctx.strokeStyle = silver;
    ctx.globalAlpha = 0.32;
    ctx.stroke();
    ctx.strokeStyle = light;
    ctx.globalAlpha = 0.72;
    ctx.stroke();
  }

  function tick(time) {
    const amount = 1 - Math.exp(-Math.max(0, time - lastTime) / 95);
    lastTime = time;
    const dx = target.x - position.x;
    const dy = target.y - position.y;
    if (Math.abs(dx) + Math.abs(dy) < 0.001) {
      position = target;
      frame = undefined;
    } else {
      position = { x: position.x + dx * amount, y: position.y + dy * amount };
      frame = requestAnimationFrame(tick);
    }
    draw();
  }

  function moveTo(point) {
    target = point;
    if (frame === undefined && visible && motion.matches && !document.hidden) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = undefined;
    target = position = rest;
    if (visible && !document.hidden) draw();
  }

  hero.addEventListener('pointermove', (event) => {
    if (!visible || !motion.matches || event.pointerType !== 'mouse') return;
    const bounds = hero.getBoundingClientRect();
    moveTo({
      x: (2 * (event.clientX - bounds.left)) / bounds.width - 1,
      y: (2 * (event.clientY - bounds.top)) / bounds.height - 1,
    });
  });
  hero.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') moveTo(rest);
  });
  // Keep the monogram in place during the crossfade between locales.
  window.addEventListener('pagereveal', (event) => {
    if (event.viewTransition) field.style.setProperty('--motion-intro', '0s');
  });
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', reset);
  motion.addEventListener('change', reset);
  // The canvas starts fully clipped while the engraving is revealed.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reset();
  }).observe(field);
  new ResizeObserver(([entry]) => {
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(entry.contentRect.width * scale);
    canvas.height = Math.round(entry.contentRect.height * scale);
    reset();
  }).observe(canvas);
})();
