# V61.2.2 — Mobile drawer visibility fix

- Giữ nguyên giao diện, màu sắc, kích thước và cấu trúc menu hiện có.
- Trên trang chủ mobile, drawer và backdrop bị ẩn hoàn toàn khi chưa có trạng thái `.open`.
- Chỉ hiện drawer khi người dùng bấm nút `#menuBtn`.
- Khi đóng menu, bấm nút X, bấm nền tối hoặc chọn liên kết trong menu, drawer đóng và `aria-expanded` được cập nhật.
- Khi khởi tạo trang, chủ động xóa trạng thái mở còn sót để tránh sidebar che nội dung.
- Không thay đổi menu desktop, seller drawer, admin, logic tài khoản, thanh toán hoặc API.
