# RULE 01: HỆ THỐNG THIẾT KẾ FLAGSHIP (REFINED OCEAN LUXURY)

## 1. Triết lý thẩm mỹ
- Giữ trọn linh hồn tông xanh biển **Ocean Blue** ấm áp của sản phẩm gốc, nhưng nâng lên chuẩn cao cấp, tinh giản và sắc nét kiểu Apple Weather / Airbnb / Flighty.
- Tiết chế emoji trang trí thừa trong tiêu đề và nút bấm; dùng icon Font Awesome đồng nhất nét mảnh/tròn.
- Thay thế viền nét đứt rườm rà bằng viền liền mảnh (`1px solid var(--border-subtle)`), khoảng thở thoáng và đổ bóng mềm đa tầng.

## 2. Hệ biến màu bắt buộc (Design Tokens)
- Mọi màu nền, chữ, viền, đổ bóng phải khai báo tập trung trong `css/tokens.css` (dưới `:root` và `html.dark-mode`).
- **Light Mode (Ocean Day):** Nền trang xanh kem cực nhạt (`#F4F8FC`), bề mặt thẻ trắng sạch (`#FFFFFF`), điểm nhấn xanh biển sâu (`#176FD0` – `#2B8CEE`), chữ chính xanh than đậm (`#0F2440`).
- **Dark Mode (Midnight AMOLED — tối ưu cho Poco X8 Pro):** Nền chính `#07111F`, bề mặt thẻ `#0F1D32`, bề mặt nổi `#162945`, viền mảnh `rgba(148, 197, 255, 0.14)`, chữ chính `#F0F6FF`, chữ phụ `#9FB6D4`, nhấn `#60A5FA`.
- Độ tương phản chữ bắt buộc đạt tối thiểu chuẩn WCAG AA (≥ 4.5:1 cho văn bản thường).

## 3. Typography & Trạng thái
- Tiêu đề dùng `Quicksand` (700), nội dung dùng `Nunito` (600–800); kích thước chữ phân cấp rõ ràng, không bị cắt dấu tiếng Việt (`line-height` tiêu đề ≥ 1.3, nội dung ≥ 1.5).
- Biểu đồ `Chart.js` phải tự cập nhật màu chữ, lưới trục và tooltip ngay khi chuyển Sáng/Tối.
- Mọi thao tác chờ dữ liệu (tải trips, thời tiết) phải hiển thị Skeleton Loading thay vì màn hình trống hoặc chữ nhấp nháy.
- Tôn trọng `@media (prefers-reduced-motion: reduce)` cho mọi chuyển động.
