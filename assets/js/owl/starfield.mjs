/**
 * A slow drifting starfield on a canvas. Pauses when off-screen or when the tab is hidden.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{reduced: boolean}} opts
 * @returns {{stop(): void, setReduced(r: boolean): void}}
 */
export function startStarfield(canvas, { reduced }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { stop() {}, setReduced() {} };
  const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4;
  const count = lowEnd ? 60 : 150;
  let isReduced = reduced;
  let onScreen = true;
  let raf = 0;
  let last = 0;
  let w = 0;
  let h = 0;
  let stars = [];

  const seed = () => {
    stars = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + depth * 1.2,
        speed: 2 + depth * 10,
        alpha: 0.35 + depth * 0.6,
        phase: Math.random() * Math.PI * 2,
        rate: 0.4 + Math.random() * 1.2,
      };
    });
  };

  const draw = (t, dt) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      if (!isReduced) {
        s.x -= s.speed * dt;
        if (s.x < -2) s.x = w + 2;
      }
      const twinkle = isReduced ? 1 : 0.7 + 0.3 * Math.sin(t / 1000 * s.rate + s.phase);
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = s.r > 1.2 ? '#7df9ff' : '#eafcff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;   // not laid out yet; the observer calls again when it is
    w = rect.width;
    h = rect.height;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    draw(0, 0);
  };

  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    draw(now, dt);
    raf = requestAnimationFrame(frame);
  };

  const update = () => {
    const shouldRun = onScreen && !document.hidden && !isReduced;
    if (shouldRun && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (!shouldRun && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      draw(0, 0);
    }
  };

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
        update();
      })
    : null;
  observer?.observe(canvas);
  const onVisibility = () => update();
  document.addEventListener('visibilitychange', onVisibility);
  // The canvas can change size without the window doing so (fonts load, `svh` units shift, layout moves), and a
  // buffer left at the old size is stretched, which makes the stars huge. Follow the canvas itself.
  const sizeObserver = 'ResizeObserver' in window ? new ResizeObserver(() => resize()) : null;
  sizeObserver?.observe(canvas);
  if (!sizeObserver) window.addEventListener('resize', resize);
  resize();
  update();

  return {
    stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      observer?.disconnect();
      sizeObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    },
    setReduced(r) {
      isReduced = r;
      update();
      draw(0, 0);
    },
  };
}
