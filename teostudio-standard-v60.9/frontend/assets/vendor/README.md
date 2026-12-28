# teo-vendor-pack: thư viện + font để self-host (CSP của TeoStudio chặn CDN)

Chép thư mục `frontend/` trong gói này đè/gộp vào `frontend/` của source. Không sửa file trong vendor.

| Thư viện | Bản | Giấy phép | Cách nạp | Biến toàn cục |
|---|---|---|---|---|
| GSAP core | 3.15.1 | GSAP Standard "no charge" | `<script src="/assets/vendor/gsap/gsap.min.js" defer>` | `window.gsap` |
| driver.js (tour) | 1.14.0 | MIT | `driver/driver.css` + `driver/driver.js.iife.js` | `window.driver.js.driver(cfg)` |
| driver.js hints | 1.14.0 | MIT | `driver/hints.css` + `driver/hints.iife.js` | `window.driverHints.hints(cfg)` |
| driver.js checklist | 1.14.0 | MIT | nạp driver.js trước, rồi `driver/checklist.css` + `driver/checklist.iife.js` | `window.driverChecklist.checklist(cfg)` |
| AutoAnimate | 0.11.0 | MIT | `auto-animate/auto-animate.iife.js` (mình build IIFE từ `index.mjs` bằng esbuild) | `window.autoAnimate(el)` |
| Be Vietnam Pro | upstream GitHub bettergui/BeVietnamPro | OFL 1.1 | `assets/fonts/fonts.css` | - |
| Icon bổ sung | lucide-static 1.96.0 | ISC | chép symbol từ `icons-extra.svg.txt` vào `assets/icons.svg` | - |

Lưu ý: đặt CSS của thư viện trong `assets/vendor/` (KHÔNG chép vào `assets/css/`) vì `check-design-rules.mjs` quét `assets/css` và cấm `!important`.

Thư mục `skills-reference/` ở gốc gói này chỉ để AI đọc tham khảo, KHÔNG chép vào source web.
