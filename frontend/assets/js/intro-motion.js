/* TeoStudio V62 intro entrance — short, one-shot, transform/opacity only. */
(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const lite = document.documentElement.dataset.perf === 'lite' || navigator.connection?.saveData === true;
  if (reduce || lite || !window.gsap) return;
  const root = document.querySelector('.teo-intro-page');
  if (!root) return;
  window.gsap.timeline({ defaults: { duration: 0.48, ease: 'power3.out' } })
    .from('.intro-kicker', { y: 10, autoAlpha: 0 })
    .from('.intro-title', { y: 18, autoAlpha: 0 }, '-=0.32')
    .from('.intro-sub', { y: 10, autoAlpha: 0 }, '-=0.3')
    .from('.intro-hero-buttons > *', { y: 8, autoAlpha: 0, stagger: 0.05 }, '-=0.25')
    .from('.art-window', { scale: 0.97, autoAlpha: 0 }, '-=0.3');
})();
