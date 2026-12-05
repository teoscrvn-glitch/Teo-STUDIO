# V61 Phase A — Responsive shell and design foundation

- Add `shell-v61.js`, `device-v61.js` and `shell-v61.css` for Home/Account.
- Add CSS bundles for Home and Account, preserving source stylesheet order.
- Update tokens to V61 surface/text/Arc Blue values and shared layout dimensions.
- Add component preview and Phase A static verification.
- Preserve existing page hooks and application controllers; no Worker/API/D1/payment logic changed.
- Full regression result: `scripts/check-build.sh` PASS (42/42).
- Browser screenshots/device measurements remain CHƯA KIỂM due to local Chromium access restrictions.
- Legacy design checker remains FAIL: 598 hard violations (583 `!important`, 15 legacy purple/pink); these are documented debt, not hidden or mass-deleted.
