/* TeoStudio V62 homepage entrance — one-shot, compositor-only, no repeating timeline. */
(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const lite = document.documentElement.dataset.perf === 'lite' || navigator.connection?.saveData === true;
  const type = document.getElementById('heroType');
  if (type) {
    const message = 'Tài nguyên số · Công cụ sáng tạo · Studio riêng';
    if (reduce || lite || !('requestAnimationFrame' in window)) {
      type.textContent = message;
    } else {
      const chars = Array.from(message.normalize('NFC'));
      type.textContent = '';
      let i = 0;
      const resume = () => { if (!document.hidden) tick(); };
      const tick = () => {
        if (document.hidden) {
          document.addEventListener('visibilitychange', resume, { once: true });
          return;
        }
        type.textContent = chars.slice(0, i).join('');
        i += 1;
        if (i <= chars.length) window.setTimeout(tick, 22);
      };
      tick();
    }
  }
  if (reduce || lite || !window.gsap) return;
  const targets = ['.hero-avatar', '.hero-name', '.hero-subtitle', '.home-stat-strip > div', '.search-box'];
  if (!targets.some(selector => document.querySelector(selector))) return;
  window.gsap.timeline({ defaults: { duration: 0.42, ease: 'power3.out' } })
    .from('.hero-avatar', { scale: 0.92, autoAlpha: 0 })
    .from('.hero-name', { y: 9, autoAlpha: 0 }, '-=0.28')
    .from('.hero-subtitle', { y: 8, autoAlpha: 0 }, '-=0.27')
    .from('.home-stat-strip > div', { y: 7, autoAlpha: 0, stagger: 0.045 }, '-=0.22')
    .from('.search-box', { y: 7, autoAlpha: 0 }, '-=0.18');
})();
