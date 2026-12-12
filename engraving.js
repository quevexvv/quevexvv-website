(() => {
  const hero = document.querySelector('.hero');
  const canvas = hero.querySelector('.engraving');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const palette = getComputedStyle(canvas);
  const copper = palette.getPropertyValue('--color-accent');
  const silver = palette.getPropertyValue('--color-subtle');
  const rest = { x: 0.26, y: 0.55 };
  let target = rest;
  let position = rest;
  let frame;
  let lastTime;
  let visible = false;
  let backdrop;

  // Keep the engraving out of the dark gaps between the metal plates.
  // The outline is measured in a 500 x 500 view of the square artwork.
  const cut = hero.querySelector('#cut');
  function backgroundShape() {
    if (!canvas.dataset.outline) return;
    const silhouette = new Path2D(canvas.dataset.outline);
    const bounds = canvas.getBoundingClientRect();
    const metal = hero.querySelector('.metal').getBoundingClientRect();
    const size = Math.min(metal.width, metal.height);
    const scale = canvas.width / bounds.width;
    const left = metal.left - bounds.left + (metal.width - size) / 2;
    const top = metal.top - bounds.top + (metal.height - size) / 2;
    const path = new Path2D();
    path.rect(0, 0, canvas.width, canvas.height);
    path.addPath(
      silhouette,
      new DOMMatrix()
        .scale(scale)
        .translate(left, top)
        .scale(size / 500),
    );
    return path;
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    const { x, y } = position;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (backdrop && !cut.checked) ctx.clip(backdrop, 'evenodd');
    const light = ctx.createRadialGradient(w * x, h * y, 0, w * x, h * y, w * 0.32);
    light.addColorStop(0, copper);
    light.addColorStop(1, 'transparent');
    ctx.lineWidth = Math.max(1, w / 920);

    // Each line is a parallel slice of the same folded surface.
    for (let i = 0; i < 36; i++) {
      const t = i / 35;
      const edge = (0.03 + t * 0.75) * h;
      const fold = (0.55 + t * 0.54) * h;
      const bend = (x - 0.5) * (1 - t) * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, edge);
      ctx.bezierCurveTo(w * 0.26, edge - h * y * 0.34, w * (0.29 + bend), fold, w * 0.54, fold);
      ctx.bezierCurveTo(w * (0.77 + bend), fold, w * 0.74, edge - h * (1 - y) * 0.38, w, edge - h * 0.13);
      ctx.strokeStyle = silver;
      ctx.globalAlpha = 0.25;
      ctx.stroke();
      ctx.strokeStyle = light;
      ctx.globalAlpha = 0.65;
      ctx.stroke();
    }
    ctx.restore();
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
    if (!motion.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    moveTo({
      x: 0.09 + (0.82 * (event.clientX - bounds.left)) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    });
  });
  hero.addEventListener('pointerleave', () => moveTo(rest));
  hero.querySelector('.modes').addEventListener('change', draw);
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', reset);
  motion.addEventListener('change', reset);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reset();
  }).observe(canvas);
  new ResizeObserver(([entry]) => {
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(entry.contentRect.width * scale);
    canvas.height = Math.round(entry.contentRect.height * scale);
    backdrop = backgroundShape();
    reset();
  }).observe(canvas);
})();
