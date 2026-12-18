---
description: Nâng cấp trọn vẹn một tab hoặc module theo đúng chuẩn Flagship Design System
---

# QUY TRÌNH NÂNG CẤP MODULE (/redesign-module)

1. Xác định chính xác module/tab mục tiêu và đọc toàn bộ tệp liên quan cùng `.agents/rules/`.
2. Trình bày bản thiết kế ngắn gọn (tối đa 5 gạch đầu dòng): thay đổi bố cục gì, gom CSS về đâu, xác nhận không làm thay đổi Firestore schema và bảo mật Host. Chờ người dùng duyệt nếu có thay đổi lớn về cấu trúc file.
3. Thi công sạch:
   - Viết toàn bộ CSS bằng Design Tokens trong thư mục `css/`.
   - Xóa bỏ khối `<style>` và luật `!important` thừa trong file JS của module đó.
   - Tối ưu hiển thị cả Desktop lẫn Mobile Bottom Sheet (nút chạm ≥ 44×44px).
   - Cập nhật tham số `?v=` trong `index.html`.
4. Chạy ngay quy trình `.agents/workflows/visual-qa.md` trước khi báo hoàn thành.
