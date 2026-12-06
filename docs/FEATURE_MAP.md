# Feature Map — V60.5 Step 2

This map documents what stayed in place and where the redesigned presentation is applied. The supplied Parity Kit checker verifies the baseline identifiers, forms, fields and handlers; it does not prove live API/provider behavior.

| Existing capability | Existing contract retained | Step 2 presentation |
|---|---|---|
| Product/detail route | `detail.html`, `product-detail-view.html`, query IDs/canonical URL | New single-column page skin, max-width 720px |
| Main thumbnail + gallery/media viewer | Existing `main-v604.js`/`main.js` rendering hooks and `data-teo-media-viewer` markup | 16:9 media stage, cover fit, compact controls |
| Price/mode metadata | Existing product metadata and `sale_mode` values | Compact badge/metadata line |
| Free download / unlock flow | Existing Free action markup, `trackOutbound`, download route and Worker checks | Full-width secondary CTA; two-column Buy/Free when both exist |
| Paid purchase | `data-teo-wallet-buy`, product ID/title/price, `#mainPurchaseBox` mount and `account.js` | Arc Blue primary button; commerce stylesheet retained |
| Seller referral action | Existing `.seller-detail-invite` and Seller target | Compact amber/ghost action |
| Share URL / copy / native share | `#detailShareUrl`, `#copyDetailShareUrl`, `#nativeShareDetailUrl`, `#detailShareStatus` and existing listeners | Compact share section |
| Description / warning / tutorial | Existing `.detail-description`, `.rule-box`, `.tag-tutorial-video` | Divider-based sections |
| SVG sizing | Existing SVG sprite references and `.i` class | Base layer fixes default SVG to 1.25em and `.i` to 20px |

## Migrated routes

- `detail.html`
- `product-detail-view.html`

## Files and page CSS budget

- `detail.html`: 3 CSS assets — /assets/css/detail-foundation.css?v=60.5, /assets/css/membership-commerce.css?v=60.5, /assets/css/page-detail.css?v=60.5
  - Legacy patch refs: none
- `product-detail-view.html`: 3 CSS assets — /assets/css/detail-foundation.css?v=60.5, /assets/css/membership-commerce.css?v=60.5, /assets/css/page-detail.css?v=60.5
  - Legacy patch refs: none

The two migrated pages now load a generated foundation bundle, the existing commerce stylesheet, and the page-specific stylesheet (3 CSS references total). The global SVG sizing rules are included in the generated foundation bundle for these two pages; other pages load `global-ui.css` directly.

## Integrity guarantees

- The Parity Kit feature checker passes against `feature-baseline.json`.
- Existing DOM IDs, forms, form fields, and event handlers were not rewritten in the two migrated page documents or their business-logic scripts.
- No Worker routes, D1 schema/data, authentication, payment, Link4M/BumX, SePay, or Telegram logic was intentionally changed. Worker `BUILD_VERSION` changes only to identify the frontend release.

## TeoStudio V61 — Phase A (Shell + nền giao diện)

### Routes migrated

- `frontend/index.html` — public catalog home
- `frontend/account.html` — unified account page

### Presentation changes

| Capability / hook | Contract retained | Phase A presentation |
|---|---|---|
| Home page navigation | Existing header links, `#menuBtn`, `#drawer`, `#drawerBackdrop`, `#drawerClose` | 240px desktop sidebar; 72px tablet rail; 4-item mobile bottom navigation |
| Home catalog search | `#searchInput`, `#tagRail`, `#subTagRail`, existing search/filter handlers | Sidebar search action and `/` / `Ctrl/⌘+K` focus the existing search field |
| Home catalog and dialogs | Existing IDs for `#productGrid`, notice, donate, notification, comment and toast components | Existing page content is retained; shell changes only its navigation/layout layer |
| Account hub | `#teoAccountMount`, `account.js`, account token/session and tab query handling | Shared desktop/tablet/mobile shell; account page CSS sequence is bundled without dropping its source styles |
| Device adaptation | No feature is hidden based on detected OS | `data-device` and `data-os` are layout hints; touch/Android desktop-site layouts retain all links |
| Motion/accessibility | Existing `motion.js`, reduced-motion and performance guard remain wired | Shell uses short transform/opacity transitions, visible focus treatment and safe-area spacing |

### CSS request budget

- `index.html`: 7 original stylesheets bundled in order into `core-home-v61.css`, plus `shell-v61.css` — 2 stylesheet requests.
- `account.html`: 14 original stylesheets bundled in order into `core-account-v61.css`, plus `shell-v61.css` — 2 stylesheet requests.
- Generated bundles are built by `scripts/build-v61-phaseA-css.mjs`; original source stylesheets remain in place for rollback and later migrations.
- `detail-foundation.css` was regenerated from its existing sources after the shared token values changed.

### Integrity and remaining work

- Existing DOM hooks, `account.js`, `main-v604.js`, configuration, and their API contracts remain in place.
- No Worker, D1 schema/migration, auth/session, payment, SePay, card exchange, Link4M/BumX, Telegram, or AI backend code was changed in Phase A.
- `check-feature-parity.mjs` passes; browser/device and live-backend behavior are not proven by that static checker.


## V61.2 Phase 1 · UI fixes
- Native top-layer file editor dialog cho Master và Studio; session draft theo form key, debounce 400 ms.
- Studio theme: Free lock + CTA Nâng cấp; preview VIP cập nhật 150 ms.
- Shared responsive CSS và static raw-markup regression checker.
- Browser/device matrix chưa xác nhận; xem `docs/V61_2_REPORT.md`.
