# TeoStudio V62 — Full-site audit baseline

Audit date: 2026-12-30. Source snapshot: TeoStudio-V62.1-Phase1.zip, checked against the GitHub main branch using Git blob hashes for representative files.

## 27 primary HTML pages

- Entry/catalog: `intro.html`, `2.html`, `index.html`.
- Buyer account/monetization: `account.html`, `topup.html`, `earn.html`, `rent.html`, `rankings.html`.
- Tenant/seller: `share.html`, `tenant-detail.html`, `seller.html`, `tenant-admin.html`.
- Master administration/authoring: `admin.html`, `builder.html`, `ai-training.html`.
- Commerce/delivery: `detail.html`, `product-detail-view.html`, `download.html`, `free-key.html`, `free.html`, `shortlink.html`.
- Notes/policy: `note.html`, `terms.html`, `privacy.html`, `cookie-policy.html`, `refund-policy.html`, `privacy-request.html`.

V62.1 completes only the visual foundation and first phase for `/2` and `/`. It is not a full-site redesign. Account, seller, tenant-admin, master-admin, tenant storefront, transaction, utility and policy pages still need their own design pass and viewport verification.

## Checks performed

| Check | Result |
|---|---|
| `node scripts/test-v62-phase1.mjs` | PASS |
| `node scripts/test-v61-phaseA.mjs` | PASS |
| `node scripts/test-v61-shortlink-campaign.mjs` | PASS |
| `node scripts/check-feature-parity.mjs` | PASS |
| `node scripts/check-local-refs.mjs` | PASS — 82 HTML/CSS files |
| `node scripts/check-inline-js.mjs` | PASS — 7 inline scripts, 0 failures |
| `python3 scripts/test-v58.10-visual-system.py` | PASS |
| `python3 scripts/test-v59-experience.py` | PASS |
| `python3 scripts/test-v60-community-hub.py` | PASS |
| `node scripts/test-v60.3-phase0-performance.mjs` | PASS |
| `python3 scripts/test-v60.9-mobile-navigation.py` | PASS |
| `bash scripts/check-build.sh` | NOT COMPLETED within execution limit; it reached step 36/41. Do not report aggregate PASS. |
| `node scripts/check-design-rules.mjs` | FAIL — 2,026 pre-existing hard violations. |
| Browser screenshots / real-device visual review | NOT VERIFIED; headless Chromium did not finish. |
| Live production HTTP verification | NOT VERIFIED from this environment. |

## Existing design-system debt

`check-design-rules.mjs` reports 2,010 `!important` declarations, one blur value >=30px, 15 legacy purple/pink color occurrences, 49 `backdrop-filter` occurrences, 31 infinite-animation occurrences, zero `transition: all` occurrences, and 1,453 hard-coded hex-color occurrences.

These are present in the V62.1 baseline. They require a controlled cascade migration; blindly stripping `!important` or disabling assertions risks breaking page behavior.

## Full-site work still outstanding

1. Apply buyer shell only to eligible buyer/public pages; preserve independent Seller, Tenant Admin, and Master Admin navigation.
2. Complete account and wallet surfaces: orders, balance, memberships, security, top-up and history.
3. Complete tenant Share themes and Seller catalog/performance/payout navigation.
4. Redesign Tenant Admin and Master Admin against their real tab/panel IDs; preserve role gates, forms, confirmations and JS hooks.
5. Complete detail/download/free-key/shortlink/free flows without changing timers, entitlements or reward rules.
6. Complete Builder, Note, AI Training, policy pages, onboarding, shared dock, audio preferences and light/dark themes.
7. Remove measured legacy CSS debt while preserving cascade behavior and all test assertions.
8. Verify at 360, 390, 768, 980 (coarse/touch) and 1440px; run keyboard, reduced-motion, console and CSP checks.

## AI review entry point

`frontend/llms.txt` is the public AI orientation manifest. After it is deployed at the web root, the intended URL is `https://teostudio.top/llms.txt`. It contains public navigation and review constraints only; it does not grant access to authenticated/admin data.
