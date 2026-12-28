import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (p) => fs.readFileSync(p, 'utf8');
const front = 'frontend';
const keep = JSON.parse(read('docs/V62_PHASE1_PRESERVATION.json'));

for (const page of ['2.html', 'intro.html']) {
  const html = read(`${front}/${page}`);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
  const missing = keep[page].ids.filter((id) => !ids.includes(id));
  assert.deepEqual(missing, [], `${page}: existing DOM IDs removed: ${missing.join(', ')}`);
  const oldScripts = keep[page].scripts;
  const currentScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)].map((m) => m[1]);
  let cursor = -1;
  for (const src of oldScripts) {
    const next = currentScripts.indexOf(src, cursor + 1);
    assert.ok(next > cursor, `${page}: original script order/reference changed: ${src}`);
    cursor = next;
  }
  const cssRefs = [...html.matchAll(/<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']([^"']+\.css[^"']*)["'])[^>]*>/g)];
  assert.equal(cssRefs.length, 1, `${page}: expected one bundled stylesheet link, found ${cssRefs.length}`);
}

const home = read(`${front}/2.html`);
const intro = read(`${front}/intro.html`);
const homeCss = read(`${front}/assets/css/core-2-v62.css`);
const introCss = read(`${front}/assets/css/core-intro-v62.css`);
assert.match(home, /data-role="buyer"\s+data-shell="buyer"/);
assert.match(home, /id="statFiles"/);
assert.match(home, /id="statViews"/);
assert.match(home, /id="statTags"/);
assert.match(home, /id="heroType"/);
assert.match(home, /core-2-v62\.css\?v=62\.0/);
assert.match(intro, /core-intro-v62\.css\?v=62\.0/);
assert.match(homeCss, /BEGIN shell-v61\.css/);
assert.match(homeCss, /BEGIN catalog-mobile-v609\.css/);
assert.match(homeCss, /BEGIN page-2-v62\.css/);
assert.match(introCss, /BEGIN intro\.css/);
assert.match(introCss, /BEGIN page-intro-v62\.css/);
assert.match(home, /device-v61\.js\?v=60\.9/);
assert.match(home, /shell-v61\.js\?v=60\.9/);
assert.match(home, /gsap\.min\.js\?v=3\.15\.1/);
assert.match(intro, /gsap\.min\.js\?v=3\.15\.1/);
assert.ok(fs.existsSync(`${front}/assets/fonts/BeVietnamPro-Regular.woff2`));
assert.ok(read(`${front}/assets/css/tokens.css`).includes('@font-face{font-family:"Be Vietnam Pro"'));
assert.ok(read(`${front}/assets/icons.svg`).includes('<symbol id="music"'));
assert.ok(!read(`${front}/assets/css/style.css`).includes('fonts.googleapis.com'));
assert.ok(!read(`${front}/assets/css/style.css`).includes('@import url('));
assert.ok(!read(`${front}/assets/js/shell-v61.js`).includes("'/#products'"));
assert.ok(read(`${front}/assets/js/shell-v61.js`).includes("'/2?focus=search'"));
assert.ok(read(`${front}/assets/js/shell-v61.js`).includes("'/topup.html'"));

const pages = fs.readdirSync(front).filter((f) => f.endsWith('.html'));
assert.equal(pages.length, 27, 'V62 Phase 1 must preserve all 27 HTML pages');
console.log('PASS V62 Phase 1: vendor assets, local fonts/icons, 2.html + intro bundles, five-item shell navigation, original DOM IDs/scripts and 27-page count.');
