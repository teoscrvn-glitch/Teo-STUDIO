# TeoStudio V61.2 · Đợt 1 — Báo cáo sửa lỗi nóng

## Phạm vi
- Nguồn: `TeoStudio-V61.1-Shortlink-UI-Fixes.zip`; đặc tả: `PROMPT_V61_2_ADMIN_SHORTLINK_GPT.md`.
- Chỉ thực hiện Đợt 1 (L1–L4, L6); không đổi endpoint/API, D1, auth, thanh toán, Link4M/BumX, Turnstile hoặc Telegram.

## Đã chỉnh trong mã nguồn
- L1: preview theme debounce 150 ms; Free có khóa VIP, badge và CTA Nâng cấp tới `/rent.html`; Worker đã có chặn `VIP_REQUIRED` khi Free gửi `themeConfig`, giữ nguyên.
- L2: thêm `scripts/test-no-raw-markup.mjs` rà mẫu gán markup sai vào textContent/innerHTML.
- L3/L4: thay popup file giả lập fixed/z-index bằng native `<dialog>` + `showModal()`; backdrop, Escape, click nền, focus trap, focus trả về nút mở; ẩn community dock, launcher tài khoản và bottom nav trong lúc mở. Giữ hook class cũ và chỉ wrap mỗi handler create/edit một lần để tương thích V61.1.
- L4: thêm lưu nháp `sessionStorage` theo `draft:file:master|tenant:new|id`, debounce 400 ms; khôi phục khi mở lại; clear theo sự kiện lưu thành công.
- L6: CSS responsive chung cho modal, bảng cuộn ngang, KPI tự xuống dòng và vùng chạm tối thiểu 44 px; chưa hoàn tất audit mọi khối/trang ở đủ ba viewport.
- Không thêm thư viện ngoài; không đổi API/endpoint.

## Ma trận yêu cầu
| Mục | Trạng thái | Ghi chú |
|---|---|---|
| L1 Theme Free/VIP + preview | ĐÃ SỬA MÃ | Chưa kiểm D1/Worker live và browser |
| L2 Lộ markup | ĐÃ THÊM STATIC TEST | Chưa kiểm rendered text node bằng browser |
| L3 Vùng bị che | MỘT PHẦN | Native dialog top layer; chưa chạy elementFromPoint đủ trang |
| L4 Popup + nháp Master/Studio | ĐÃ SỬA MÃ | Chưa xác nhận browser/device thật |
| L5 Hiệu năng admin | CHƯA KIỂM | Chưa đo long task / bundle / request |
| L6 Responsive toàn trang | MỘT PHẦN | CSS chung; chưa duyệt tất cả trang/viewport |

## Kiểm thử
- `sh scripts/check-build.sh`: PASS — toàn bộ 43 bước build/check của repo, bao gồm regression shortlink.
- `node scripts/check-feature-parity.mjs`: PASS — đủ chức năng so với mốc.
- `node scripts/test-v61-shortlink-campaign.mjs`: PASS — shortlink regression + dialog top-layer + bản nháp + handler chỉ wrap một lần.
- `node scripts/test-no-raw-markup.mjs`: PASS — 18 tệp nguồn được rà mẫu tĩnh; không thay thế kiểm tra text node đã render.
- `node --check`: PASS — các JS vừa sửa và test script.
- `check-design-rules --strict` trên riêng CSS mới: PASS — không có `!important`, `transition: all`, blur quá lớn hoặc animation vô hạn; checker ghi nhận 18 màu hex cứng (cảnh báo, không phải hard-fail).
- Playwright screenshot 390×844 / 980 coarse / 1440: CHƯA KIỂM (headless browser trong môi trường này bị chặn truy cập localhost).
- Theme save thật, Worker Free 403, D1 migration, thanh toán thật, Safari/Mac: CHƯA KIỂM.

## Giả định và giới hạn
- Đóng form có thay đổi: OK giữ nháp và đóng; Hủy bỏ bản nháp và đóng theo lựa chọn rõ ràng. Đóng popup mặc định không xóa dữ liệu.
- Bản nháp không lưu giá trị `<input type=file>`; ảnh/media đã chuyển sang hidden field mới được khôi phục. Chọn bỏ bản nháp sẽ xóa cả khóa session mới và khóa nháp cũ của tenant.
- Master vẫn dùng `/api/admin/products`; Studio vẫn dùng `/api/tenant/products`.

## Triển khai / rollback
1. Sao lưu source đang chạy.
2. Chép các file trong ZIP vào đúng đường dẫn tương ứng.
3. Upload `frontend/assets/css/teo-v61-2-phase1.css`.
4. Không cần migration D1 cho Đợt 1; query cache của JS/CSS đã được cập nhật trên hai trang Admin.
5. Kiểm tạo file Master, Studio Free/VIP; đóng/mở form để xác nhận nháp.
6. Nếu có lỗi, khôi phục các file trong ZIP từ backup; không cần rollback DB.
