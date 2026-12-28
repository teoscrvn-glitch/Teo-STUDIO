# TéoStudio V62 UI — Tiến độ Đợt 0 + Đợt 1

Ngày thực hiện: 2026-12-28

## Phạm vi hoàn thành

- **Đợt 0:** giải nén source/vendor pack; tích hợp font Be Vietnam Pro local; bổ sung Lucide symbols; ghi nhận third-party notices; lưu manifest đối chiếu DOM IDs và thứ tự script gốc cho `2.html` và `intro.html`; chạy baseline.
- **Đợt 1:** dựng shell dùng chung cho trang chủ thật `/2` và `intro.html`; bổ sung stylesheet bundle; tinh chỉnh navigation mobile 5 mục; cải thiện hero, thống kê, tìm kiếm, card và responsive; thêm hiệu ứng xuất hiện một lần cho home/intro bằng GSAP local; sửa link navigation từ `/#products` sang `/2#products` và điểm đến tìm kiếm `/2?focus=search`.
- Không thực hiện Đợt 2 trở đi.

## Giới hạn nguồn đầu vào

Prompt mô tả source V61.2.3, nhưng trong các file hiện có, source đầy đủ mới nhất tìm được là `TeoStudio-V61.1-Shortlink-UI-Fixes(1).zip`, thư mục gốc `teostudio-standard-v60.9/`, `VERSION.txt` ghi `v60.9-mobile-catalog-ticker-navigation`. Vì vậy ZIP bàn giao được xây dựng từ source gần nhất đang có, không thể xác nhận là V61.2.3. Không có metadata `.git` trong archive, nên không thể tạo branch hoặc cung cấp Git diff đáng tin cậy.

## File/nhóm file chính

### Bổ sung

- `frontend/assets/vendor/gsap/` — GSAP 3.15.1 từ vendor pack.
- `frontend/assets/vendor/driver/` — Driver.js 1.14.0 và các module checklist/hints từ vendor pack.
- `frontend/assets/vendor/auto-animate/` — AutoAnimate 0.11.0 từ vendor pack.
- `frontend/assets/fonts/` — Be Vietnam Pro WOFF2 và thông tin OFL.
- `frontend/assets/css/core-2-v62.css` — bundle trang `/2`.
- `frontend/assets/css/core-intro-v62.css` — bundle trang intro.
- `frontend/assets/css/page-2-v62.css`, `frontend/assets/css/page-intro-v62.css` — lớp style riêng cho hai trang.
- `frontend/assets/js/home-motion.js`, `frontend/assets/js/intro-motion.js` — hiệu ứng vào trang một lần, tôn trọng reduced-motion/Lite Mode.
- `scripts/build-v62-phase1.mjs`, `scripts/test-v62-phase1.mjs`.
- `docs/V62_VENDOR_THIRD_PARTY.md`, `docs/V62_PHASE1_PRESERVATION.json`.

### Sửa

- `frontend/2.html`: app shell buyer, brand text, hero, stat strip dùng các ID thống kê sẵn có, CTA chuyển Kho tài nguyên/Thuê Studio, search accessibility, preload font, script mới và GSAP local; giữ các DOM ID cũ và thứ tự tương đối của script legacy.
- `frontend/intro.html`: gộp CSS thành một bundle, thêm font preload và motion riêng; giữ các script legacy, bao gồm `teo-visual-system.js` và `teo-experience.js`.
- `frontend/assets/css/shell-v61.css`: bổ sung skin shell V62 và responsive home.
- `frontend/assets/js/shell-v61.js`: sửa đường dẫn tìm kiếm/tài nguyên; mobile bottom navigation 5 mục; cập nhật trạng thái active và nhãn phiên bản.
- `frontend/assets/css/style.css`, `frontend/assets/css/tokens.css`, `frontend/assets/icons.svg`: cập nhật font/màu dùng chung, local font-face và icon sprite bổ sung.
- Các script test/build hiện hữu có thêm nhánh nhận diện bundle V62 cho hai trang đã làm lại.

## Bảo toàn

- Không sửa `cloudflare/worker.js`, D1 schema/migrations, binding, secret, endpoint API, thanh toán, Turnstile hoặc Telegram.
- Không sửa `VERSION.txt`.
- Không thêm/xóa trang HTML; vẫn có 27 file `.html` trực tiếp trong `frontend/`.
- Không deploy, publish, push Git hoặc thay đổi production.
- Các script legacy của `/2` và `intro` được bảo toàn; kiểm thử giữ nguyên ID và thứ tự script.
- Không đưa ảnh tham chiếu chứa email, IP hoặc QR 2FA vào archive.

## Kiểm thử

| Kiểm tra | Kết quả |
|---|---|
| Baseline `bash scripts/check-build.sh` trước sửa | PASS 43/43 |
| Hậu kiểm `bash scripts/check-build.sh` | PASS 44/44 |
| `node scripts/check-feature-parity.mjs` | PASS |
| `node scripts/check-local-refs.mjs` | PASS — 82 HTML/CSS files |
| `node scripts/check-inline-js.mjs` | PASS — 7 scripts, 0 lỗi |
| `node scripts/sync-build-id.mjs --check` | PASS |
| `node scripts/test-v62-phase1.mjs` | PASS |
| `python3 scripts/test-v58.10-visual-system.py` | PASS |
| `python3 scripts/test-v59-experience.py` | PASS |
| `python3 scripts/test-v60-community-hub.py` | PASS |
| `node scripts/test-v60.3-phase0-performance.mjs` | PASS |
| `python3 scripts/test-v60.9-mobile-navigation.py` | PASS |
| `node scripts/test-v61-phaseA.mjs` | PASS |
| `node scripts/test-v61-shortlink-campaign.mjs` | PASS |
| XML parse `frontend/assets/icons.svg` | PASS |
| CSS audit riêng `page-2-v62.css`, `page-intro-v62.css` | PASS — không có `!important`, `transition: all`, blur ≥30px hoặc màu tím/hồng cũ |

### Kiểm tra còn tồn tại từ baseline

`node scripts/check-design-rules.mjs` FAIL trước khi sửa và vẫn FAIL sau khi sửa. Các số liệu hard violations không tăng so với baseline:

- `!important`: 2.010 (baseline 2.010)
- blur ≥30px: 1 (baseline 1)
- màu tím/hồng cũ: 15 (baseline 15)
- `transition: all`: 0
- backdrop-filter occurrences: 49 (baseline 49)
- infinite animation occurrences: 31 (baseline 31)
- hard-coded hex-color occurrences: 1.453 (baseline 1.453)

CSS files được checker quét: 47 (baseline 44). Hai bundle được tạo ra được checker loại khỏi thống kê source để tránh đếm nội dung trùng lần hai. Cần xử lý nợ kỹ thuật toàn repo ở các đợt sau; không dùng `!important` để lách.

`node scripts/test-no-raw-markup.mjs` không có trong source archive đầu vào nên không thể chạy. Bộ kiểm thử `check-build.sh` cũng báo rõ các tích hợp live Cloudflare D1, payment/provider callbacks, Telegram delivery và xác minh đa thiết bị không được kiểm tra bằng sandbox local.

## Kiểm tra trực quan

Đã khởi động static server và thử Chromium headless ở viewport mobile, nhưng tiến trình Chromium bị timeout trong sandbox; không tạo được ảnh screenshot. Vì vậy chưa xác nhận trực quan bằng browser automation, chưa kiểm thử thật trên Android/điện thoại. Không tuyên bố đã test thiết bị.

## Rủi ro và việc còn lại

1. Source đầu vào cũ hơn bản V61.2.3 được mô tả trong prompt; cần đối chiếu lại khi có archive V61.2.3 chính xác.
2. Strict design audit toàn repo còn 2.026 hard violations như baseline; các trang chưa thuộc Đợt 1 chưa được làm sạch.
3. Chưa làm màn chào, nhạc nền, guide/checklist, gộp dock, các trang chi tiết/tài khoản/admin và các đợt còn lại.
4. Cần mở preview trong trình duyệt thực để nghiệm thu giao diện và thao tác trước khi triển khai.

## Rollback

Giữ ZIP bàn giao này như một snapshot độc lập. Để rollback, dùng lại ZIP source trước khi áp dụng V62.1; không cần migration D1 vì đợt này không thay đổi schema/backend.

**Trạng thái:** Đợt 0 + Đợt 1 đã đóng gói; dừng tại đây, chờ yêu cầu tiếp theo.
