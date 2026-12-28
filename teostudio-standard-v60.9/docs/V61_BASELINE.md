# TeoStudio V61 — Baseline audit (Đợt 0)

- Ngày kiểm tra: 2026-12-06
- Nguồn: `TeoStudio-V61.0-Complete-Merged.zip`
- Thư mục gốc: `teostudio-standard-v60.9/`
- Phạm vi: kiểm kê và kiểm thử tĩnh; **không chỉnh sửa giao diện, HTML, CSS, JS nghiệp vụ, Worker, D1 hoặc cấu hình deploy**.

## 1. Tính toàn vẹn nguồn

- `unzip -t`: PASS, không phát hiện lỗi CRC trong archive.
- Đã tìm thấy `scripts/check-feature-parity.mjs`, `scripts/feature-baseline.json`, `scripts/check-design-rules.mjs`, `scripts/check-local-refs.mjs` và `scripts/check-build.sh`.
- Có sẵn nền tảng thiết kế `tokens.css`, `components.css`, `motion.css`, `motion.js` và các report redesign cũ. Không dựng lại các phần này từ đầu.

## 2. Quy mô mã nguồn

| Hạng mục | Kết quả |
|---|---:|
| Trang HTML trong `frontend/` | 26 |
| CSS trong `frontend/assets/css/` | 40 |
| JS trong `frontend/assets/js/` | 46 |
| CSS được `check-design-rules.mjs` quét | 39 (loại bundle `detail-foundation.css` được sinh từ nguồn) |

## 3. Baseline thiết kế và tải tài nguyên

| Trang | CSS refs | JS refs | Tổng byte CSS nguồn* | Tổng byte JS nguồn* |
|---|---:|---:|---:|---:|
| `index.html` | 7 | 11 | 93,751 | 188,874 |
| `detail.html` | 3 | 9 | 50,232 | 172,476 |
| `account.html` | 14 | 10 | 172,100 | 133,758 |
| `seller.html` | 11 | 9 | 164,777 | 59,775 |
| `tenant-admin.html` | 17 | 14 | 241,398 | 276,918 |
| `admin.html` | 15 | 18 | 223,652 | 199,586 |
| `share.html` | 15 | 11 | 183,852 | 171,721 |

\* Là tổng kích thước file local chưa gzip theo các `src`/`href` được tham chiếu, không phải số byte truyền qua mạng; không phản ánh cache, nén hoặc request thực tế. Số stylesheet tham chiếu vượt mục tiêu tối đa 3 file ở 6/7 trang được kiểm kê; `detail.html` hiện đạt 3.

### Luật CSS

Kết quả từ checker chính thức hiện có:

| Luật | Số vi phạm/cảnh báo | Trạng thái |
|---|---:|---|
| `!important` | 583 | FAIL (luật cứng) |
| Màu tím/hồng legacy | 15 | FAIL (luật cứng) |
| `transition: all` | 0 | PASS |
| Blur từ 30px | 0 | PASS |
| `backdrop-filter` | 45 | Cảnh báo; cần rà theo từng trang và tắt trên coarse/mobile |
| Animation có `infinite` | 28 | Cảnh báo; cần xác minh `data-live` và dừng khi ngoài viewport/tab ẩn |
| Màu hex viết cứng | 1,209 | Cảnh báo; token CSS được loại khỏi luật này |

Ghi chú: một lượt đếm thô không loại comment/bundle sinh ra cho kết quả 587 `!important`; con số 583 ở bảng trên là kết quả theo đúng phạm vi và cách xử lý comment của `check-design-rules.mjs`. Không dùng con số thô để thay kết quả checker.

## 4. Kết quả kiểm thử

| Kiểm tra | Kết quả |
|---|---|
| `bash scripts/check-build.sh` | PASS — tiến trình hoàn tất, exit code 0, đủ 41 bước theo script |
| `node scripts/check-feature-parity.mjs frontend` | PASS — không phát hiện thiếu IDs/forms/fields/handlers trong baseline checker |
| `node scripts/check-local-refs.mjs` | PASS — 67 HTML/CSS files được quét, không có local reference thiếu |
| `node scripts/check-design-rules.mjs frontend/assets/css` | FAIL — 598 vi phạm luật cứng cộng gộp (583 `!important` + 15 màu tím/hồng) |
| JavaScript syntax | PASS trong `check-build.sh` |

**Giới hạn của feature parity:** checker so IDs, forms, fields, handlers và script references với `feature-baseline.json`; nó không chứng minh live API, thanh toán, phân quyền hoặc thao tác người dùng đầu-cuối.

## 5. Đo trình duyệt và thiết bị

- **CHƯA ĐO:** LCP, INP, CLS, TBT, long tasks, node DOM thực tế, số animation đồng thời và dung lượng gzip thực tế.
- Đã thử mở trang local qua Chromium/Playwright để chụp baseline; môi trường trả `net::ERR_BLOCKED_BY_ADMINISTRATOR` ngay cả với `127.0.0.1`. Vì vậy không có ảnh Playwright đáng tin cậy được đưa vào báo cáo.
- **CHƯA KIỂM:** Android thật, iPhone/Safari, tablet, Windows PC và MacBook.
- `check-build.sh` có các bài static/helper/SQLite mô phỏng; nó không kiểm thử live Cloudflare D1, callback thanh toán/provider, gửi Telegram hoặc phiên đăng nhập production.

## 6. Kết luận và thứ tự triển khai

1. Bảo toàn nguyên trạng mã nghiệp vụ. Baseline feature parity hiện PASS; phải chạy lại sau từng đợt.
2. Giữ `tokens.css`, `components.css`, `motion.css`, `motion.js` làm nền; không tạo thêm bộ token/song song khác.
3. Migrate từng trang, ưu tiên `index.html` và `account.html` theo Đợt A; sau mỗi trang mới gỡ CSS legacy mà trang đó không còn dùng.
4. Xử lý `!important` theo cascade/layer có kiểm soát; không xóa hàng loạt bằng thay thế regex.
5. Không báo hiệu năng đã đạt trước khi có trình duyệt hoạt động và số đo trước/sau.

## 7. Trạng thái Đợt 0

- [x] Kiểm tra archive.
- [x] Xác định baseline feature checker.
- [x] Chạy build/regression checker.
- [x] Chạy local-reference checker.
- [x] Đo CSS/JS references cho 7 trang chính.
- [x] Chạy design-rule checker và lưu FAIL baseline.
- [ ] Screenshot 6 viewport × các trang chính — CHƯA KIỂM do trình duyệt bị chặn.
- [ ] LCP/INP/CLS/TBT — CHƯA ĐO.

Đợt 0 không thay đổi mã chạy của website. Những hạng mục chưa đo được phải được thực hiện trong môi trường browser/device thích hợp; không được tự ghi PASS thay thế.
