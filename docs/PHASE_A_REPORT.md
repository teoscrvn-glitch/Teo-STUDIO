# TeoStudio V61 — Phase A Report

- Source: `TeoStudio-V61.0-Complete-Merged.zip` (`teostudio-standard-v60.9/`).
- Scope: foundation tokens, responsive shell, CSS request bundling, homepage and account page.
- No Worker/API/D1/auth/payment/withdrawal/SePay/card/Link4M/BumX/Telegram/AI-backend source was changed.

## Implemented

- Added desktop sidebar (240px), tablet icon rail (72px), and mobile bottom navigation (4 entries).
- Added device and OS hints using matchMedia and platform signals; Android Desktop-site mode uses physical screen width to select app-like layout.
- Added `/` and `Ctrl/⌘+K` shortcuts to focus the existing homepage search input.
- Updated shared tokens to the V61 dark palette, Arc Blue accent, 16px card radius, 56px topbar and 240px sidebar.
- Bundled the 7 existing homepage CSS sources and 14 existing account CSS sources in their original order. Both pages now request 2 stylesheets including `shell-v61.css`.
- Kept original page DOM hooks, search/filter/dialog/comment IDs, account mount and business controllers.
- Added `frontend/preview/components.html` and a reproducible CSS bundle builder.

## Verification

| Check | Result |
|---|---|
| `scripts/check-build.sh` | PASS — 42/42 steps |
| `check-feature-parity.mjs frontend` | PASS |
| `check-local-refs.mjs` | PASS — 71 HTML/CSS files |
| Phase A-specific static test | PASS |
| JS syntax (`device-v61.js`, `shell-v61.js`, build/test scripts) | PASS |
| CSS parser (tokens, shell, both generated bundles) | 0 parse errors |
| New `shell-v61.css` hard-rule scan | 0 `!important`, `transition: all`, or blur ≥30px |

## Existing design debt — not claimed as fixed

- The full legacy CSS source set still fails the design checker with 598 hard violations: 583 `!important` declarations and 15 legacy purple/pink values. These are existing CSS debt outside the two-page Phase A migration; no bulk deletion was performed.
- Backdrop/infinite/hex color warnings remain in legacy source styles and require page-by-page migration.

## Not verified

- Playwright screenshots and viewport visual comparison: blocked because Chromium returned `net::ERR_BLOCKED_BY_ADMINISTRATOR` even for the local `127.0.0.1` preview server.
- Real Android, iPhone/Safari, tablet, Windows PC or macOS rendering.
- LCP, INP, CLS, TBT, gzip network transfer and long-task measurements.
- Live Cloudflare D1, payment provider callbacks, SePay, card exchange, Link4M/BumX and Telegram delivery.

## Rollback

Restore `frontend/index.html`, `frontend/account.html`, `frontend/assets/css/tokens.css`, and generated bundle references from the pre-Phase-A archive. New files are additive; original CSS sources remain intact.
