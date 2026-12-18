# HỒ SƠ CHỦ QUẢN DỰ ÁN: CHUYỆN CỦA CHÂN XÌN VÀ HỈU DÌA (FLAGSHIP v2.0)

## 1. Thông tin sản phẩm
- **Website:** https://tanthahn.github.io/chanxin-hiudia/ (GitHub Pages: `tanthahn/chanxin-hiudia`).
- **Người dùng:** 2 người (Chân Xìn & Hỉu Dìa), xuất phát mặc định từ TP.HCM (Quận Bình Tân / Bến xe Miền Tây), ngân sách tối ưu mục tiêu ≤ 6.000.000đ / 2 người.
- **Thiết bị chính:** Laptop và điện thoại Android (Poco X8 Pro — màn hình AMOLED, khung chuẩn mobile 390×844).
- **Nền tảng kỹ thuật:** 100% web tĩnh trên GitHub Pages (KHÔNG dùng npm/webpack/React build step). Sử dụng HTML/CSS/ES Modules chuẩn trình duyệt + Firebase Compat SDK 10.14.1 (Auth + Firestore) + Chart.js 4.4.7 + Font Awesome 6.7.2 + Open-Meteo API.

## 2. Bản đồ hiện trạng (17 file gốc)
- **Lõi:** `index.html`, `style.css`, `config.js`, `app.js` (v2), `budget.js`, `places.js`.
- **Dữ liệu & Lập kế hoạch:** `travel-data-1.js`, `travel-data-2.js`, `suggestions.js` (v4), `planner-data.js`, `budget-planner.js`.
- **Tiện ích mở rộng:** `smart-route.js` (v5 — 15 tỉnh ~225 điểm), `discovery-hub.js` (v3 — 12 lịch trình mẫu), `trip-pro.js` (v3 — thời tiết Open-Meteo, vẽ lộ trình theo giờ, Checklist, Vé đặt chỗ, Dark Mode), `price-sync.js` (v3 — tra giá trực tiếp theo ngày lịch trình trên Skyscanner/Booking/Vexere/Maps, xuất `window.PriceCatalogAPI`), `emails.js` (v8 — tab Gửi thư ẩn cho Host), `decorations.js` (v4 — hiệu ứng canvas + nhạc YouTube).
- **Ghi chú:** `albums.js` hiện chưa tạo (không phải lỗi thiếu file).

## 3. Ràng buộc bất biến (TUYỆT ĐỐI KHÔNG PHÁ VỠ)
1. **Bảo toàn 100% Firestore Schema:** Không đổi tên hay làm hỏng cấu trúc các collection/doc đang chạy: `trips`, `trips/{id}/activities`, `expenses`, `places`, `settings/emailConfig`, `settings/priceCatalog`, `settings/discoverySaved`, `settings/musicPlaylist`, `sentEmails`.
2. **Bảo mật khu vực Host (`emails.js`):**
   - Tab `emails` phải ẩn tuyệt đối với người thường (chỉ mở bằng 5 chạm vào logo hoặc `Ctrl+Shift+E`; đổi mật khẩu chính bằng `Ctrl+Shift+P`).
   - Giữ nguyên xác thực Passcode Host (SHA-256), chặn phím Enter tự gửi form, bắt buộc hộp thoại xác nhận 2 bước trước khi gọi Google Apps Script.
   - Tuyệt đối không ghi mật khẩu hay `SECRET_TOKEN` vào mã nguồn công khai.
3. **Thẩm mỹ & Chất lượng:** Luôn tuân thủ tuyệt đối 3 tệp luật trong `.agents/rules/` và kiểm duyệt bằng `.agents/workflows/visual-qa.md` trước khi bàn giao.
4. **Chống kẹt cache:** Luôn tăng tham số `?v=` trong `index.html` mỗi khi sửa CSS/JS.
5. **Phong cách báo cáo:** Ngắn gọn, đi thẳng vào kết quả đã làm và cách kiểm tra. Trung thực 100% về giới hạn kỹ thuật (CORS, không có API miễn phí...).

## 4. Lộ trình 5 Cột mốc Đại tu Flagship v2.0
- **Cột mốc 1 — Lõi Logic & Hợp nhất dữ liệu:** Tách tầng `core/` (EventBus, Reactive Store, Firebase Service, Utils); hợp nhất 5 nguồn dữ liệu tỉnh thành thành 1 nguồn duy nhất `data/destinations-db.js` (đủ 15 tỉnh); đồng bộ đơn giá `price-sync` ↔ `budget-planner`.
- **Cột mốc 2 — Design System Flagship:** Gỡ toàn bộ `<style>` nhúng trong JS về `css/` (`tokens.css`, `base.css`, `components.css`, `layout.css`, `mobile-sheets.css`); nâng cấp Ocean Blue Light & Midnight AMOLED Dark, đồng bộ biểu đồ Chart.js, thêm Skeleton Loading.
- **Cột mốc 3 — Đại tu UX & Tính năng cao cấp:** Editorial Trip Hero + Live Travel Companion (tự nhận diện chuyến đang đi); gộp 2 luồng thêm/sửa hoạt động thành 1; gom công cụ thành Action Hub gọn gàng; xuất lịch trình gửi Zalo / in PDF kiểu Boarding Pass; Bottom Sheet cho modal trên mobile; Dynamic Pill cho nhạc/hiệu ứng; Undo Toast 5 giây chống xóa nhầm.
- **Cột mốc 4 — Đóng gói App Mobile (PWA) & Offline-First:** `manifest.json`, bộ icon PNG (192×192, 512×512, maskable), `sw.js` (Network-First cho HTML/CSS/JS, không chặn API Firebase/Open-Meteo/YouTube/Apps Script), bật `db.enablePersistence({ synchronizeTabs: true })` an toàn, nút cài đặt App trên Chrome Android.
- **Cột mốc 5 — Kiểm định đa chiều & Dọn rác:** Nghiệm thu 4 chế độ (Desktop/Mobile × Sáng/Tối), 0 lỗi Console, 0 lỗi 404, 0 thẻ `<a>` lồng nhau, xóa code chết và tăng `?v=`.
