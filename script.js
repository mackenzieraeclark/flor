// Minimal parallax: each photo drifts a little as it enters the viewport,
// settles into its Figma position at the middle of the screen, then drifts
// a little the other way as the visitor keeps scrolling.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const photos = [...document.querySelectorAll('img.abs')];
  const STRENGTH = 0.08; // share of the distance from the viewport centre
  const MAX = 48;        // furthest drift, in Figma px (scaled with the page)
  let ticking = false;

  function update() {
    ticking = false;
    const vh = window.innerHeight;
    const unit = document.querySelector('.page').clientWidth / 1280;
    for (const img of photos) {
      const r = img.getBoundingClientRect();
      const y = parseFloat(img.style.getPropertyValue('--py')) || 0;
      const centre = r.top - y + r.height / 2; // position without the current drift
      if (centre < -vh || centre > vh * 2) continue;
      const drift = Math.max(-MAX * unit, Math.min(MAX * unit, (centre - vh / 2) * STRENGTH));
      img.style.setProperty('--py', drift.toFixed(1) + 'px');
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
