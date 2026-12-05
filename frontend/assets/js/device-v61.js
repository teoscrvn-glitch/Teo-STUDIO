/* TeoStudio V61 device classification: layout hint only, never gates features. */
(() => {
  const html = document.documentElement;
  const platform = String(navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  const ua = String(navigator.userAgent || '').toLowerCase();
  const os = /android/.test(platform + ' ' + ua) ? 'android' : /iphone|ipad|ipod/.test(ua) ? 'ios' : /mac/.test(platform) ? 'mac' : /win/.test(platform) ? 'win' : /linux/.test(platform) ? 'linux' : 'other';
  const update = () => {
    const isCoarse = matchMedia('(pointer: coarse)').matches;
    const mobile = isCoarse && innerWidth <= 1024 && ((os === 'android' && screen.width <= 768) || innerWidth < 768);
    const tab = isCoarse && !mobile && innerWidth >= 768 && innerWidth < 1200;
    html.dataset.device = mobile ? 'mobile' : tab ? 'tablet' : 'desktop';
    html.dataset.os = os;
  };
  update();
  ['(pointer: coarse)', '(hover: hover)'].forEach(q => matchMedia(q).addEventListener?.('change', update));
  addEventListener('resize', update, { passive: true });
})();
