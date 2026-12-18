# RULE 03: KIẾN TRÚC MÃ NGUỒN SẠCH (NO HACKS, NO BUILD STEP)

## 1. Tổ chức tệp tĩnh chuẩn GitHub Pages
- Toàn bộ mã nguồn phải chạy trực tiếp trên GitHub Pages mà không cần biên dịch (`npm`, `vite`, `webpack`).
- Cấu trúc đích rõ ràng:
  - `css/`: Toàn bộ giao diện (`tokens.css`, `base.css`, `components.css`, `layout.css`, `mobile-sheets.css`).
  - `core/`: Hạ tầng dùng chung (`event-bus.js`, `store.js`, `firebase-service.js`, `utils.js`).
  - `data/`: Nguồn dữ liệu hợp nhất (`destinations-db.js` cho đủ 15 tỉnh).
  - `modules/`: Các tính năng độc lập (`itinerary`, `budget`, `places`, `discovery`, `smart-route`, `trip-pro`, `price-sync`, `emails`, `decorations`).

## 2. Các hành vi bị CẤM tuyệt đối
- **Cấm nhúng CSS vào file JS:** Không dùng `document.createElement("style")` bơm CSS rải rác trong JS và không dùng `!important` để vá đè Dark Mode.
- **Cấm monkey-patching hàm toàn cục:** Không ghi đè chồng `window.renderTripDetail` hay `window.renderTripsList`; mọi giao tiếp giữa các module đi qua `EventBus` và `Store`.
- **Cấm vá DOM bằng `MutationObserver` và `setTimeout` mù:** Module nào sở hữu vùng giao diện nào thì render trực tiếp và sạch sẽ từ đầu.
- **Cấm lồng thẻ `<a>` trong `<a>`:** Mọi link Google Maps trên Timeline phải là một thẻ `<a>` duy nhất chuẩn HTML.
- **Cấm nhân bản listener Firestore:** Mỗi collection (`trips`, `activities`, `expenses`, `places`) chỉ mở đúng 1 `onSnapshot` duy nhất tại tầng `core/firebase-service.js`.

## 3. Ràng buộc an toàn & Hiệu năng
- Giữ nguyên toàn bộ đường dẫn/tên trường Firestore hiện tại để dữ liệu cũ hoạt động 100% không cần di cư thủ công.
- Mọi dữ liệu người dùng nhập phải được thoát HTML (`escapeHtml`) trước khi đưa vào `innerHTML`, mọi URL ngoài phải đi qua kiểm tra giao thức an toàn (`http/https`).
- Mỗi lần thay đổi bất kỳ tệp CSS/JS nào, bắt buộc cập nhật tham số `?v=` tương ứng trong `index.html` và danh sách tài nguyên trong `sw.js`.
