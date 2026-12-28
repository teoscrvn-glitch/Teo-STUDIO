/* TeoStudio V61 device classification: layout hint only, never gates features. */
(() => {
  const html = document.documentElement;
  const platform = String(navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  const ua = String(navigator.userAgent || '').toLowerCase();
  const detectedOs = /android/.test(platform + ' ' + ua) ? 'android' : /iphone|ipad|ipod/.test(ua) ? 'ios' : /mac/.test(platform) ? 'mac' : /win/.test(platform) ? 'win' : /linux/.test(platform) ? 'linux' : 'other';
  const update = () => {
    const isCoarse = matchMedia('(pointer: coarse)').matches || Number(navigator.maxTouchPoints || 0) >= 2;
    const physicalAndroid = detectedOs === 'android' || (/linux/.test(platform + ' ' + ua) && Number(navigator.maxTouchPoints || 0) >= 2 && screen.width <= 900 && devicePixelRatio >= 1.5);
    const os = physicalAndroid ? 'android' : detectedOs;
    const androidPhoneLike = physicalAndroid && innerWidth <= 1024 && (screen.width <= 900 || (screen.height > screen.width * 1.3 && devicePixelRatio >= 1.5));
    const mobile = isCoarse && innerWidth <= 1024 && (androidPhoneLike || innerWidth < 768);
    const tab = isCoarse && !mobile && innerWidth >= 768 && innerWidth < 1200;
    html.dataset.device = mobile ? 'mobile' : tab ? 'tablet' : 'desktop';
    html.dataset.os = os;
  };
  update();
  ['(pointer: coarse)', '(hover: hover)'].forEach(q => matchMedia(q).addEventListener?.('change', update));
  addEventListener('resize', update, { passive: true });
})();
