# TeoStudio V61.2.3 — Tenant Theme Apply Fix

## Root cause
- Tenant Admin already submitted `themeConfig` to `PUT /api/tenant/settings` and Worker persisted it in `tenant_settings`.
- The public tenant Share renderer only changed CSS variables (palette/accent/radius/animation); `modern` did not switch the page's visual layout, so Save could succeed while the page looked almost unchanged.
- The settings form also exposed several legacy presets even though the requested UX is only Old/New.

## Changes
- Keep the existing API and D1 schema unchanged.
- Limit visible choices to `classic` (old) and `modern` (new); legacy saved values normalize to `classic` in the selector.
- Public Share now sets `body[data-tenant-theme="modern"]` for Modern and loads `tenant-share-modern.css` to apply a distinct TeoStudio-like layout to header, hero, sections, tag rail, file cards, buttons, community and footer.
- Classic remains the existing Share design.
- Save success now reloads settings and tells the owner that the theme applies to the public Share page (not the Admin UI), including the Studio Share URL.
- Modern preview is visually differentiated in the admin preview panel.

## Verification
- `node --check frontend/assets/js/tenant-admin-v604.js` — PASS
- `node --check frontend/assets/js/tenant-share.js` — PASS
- `node scripts/check-feature-parity.mjs` — PASS
- `node scripts/check-design-rules.mjs` — FAIL on pre-existing repository-wide violations (2010 `!important`, legacy palette warnings, etc.); new stylesheet's blur violation was corrected. No claim of full design-rule pass.
- Not tested against live Cloudflare Worker/D1 or a real VIP tenant account. Production deployment is required before checking the live Share page.

## Deploy
1. Deploy the included Worker/frontend bundle using the project's normal Cloudflare deployment process.
2. Clear/purge Cloudflare cache or use the updated query versions in `share.html`.
3. Sign in to a VIP Studio → Settings → Giao diện → choose Giao diện mới → Save.
4. Open the Studio's public Share link in a fresh tab; Admin UI itself intentionally remains unchanged.
5. Choose Giao diện cũ and save to restore the original Share appearance.

## Rollback
- Restore `frontend/share.html`, `frontend/assets/js/tenant-share.js`, `frontend/assets/js/tenant-admin-v604.js`, `frontend/tenant-admin.html` from the previous release and remove `frontend/assets/css/tenant-share-modern.css`.
- No database migration is required; `themeConfig` is additive existing tenant setting data.
