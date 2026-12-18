---
description: Nghiệm thu bắt buộc trên trình duyệt trước khi Commit và Push lên GitHub
---

# QUY TRÌNH NGHIỆM THU TRƯỚC KHI PUSH (/visual-qa)

Chạy kiểm tra thực tế trên trình duyệt tích hợp và xác nhận ĐẠT 100% các mục sau:
1. **Console & Mạng:** 0 lỗi JavaScript, 0 lỗi tải file 404, không bị chặn request tới Firebase / Open-Meteo.
2. **Hiển thị 4 chiều:** Kiểm tra Desktop Sáng/Tối (1440×900) và Mobile Sáng/Tối (390×844) — không tràn ngang, không cắt dấu tiếng Việt, nút nổi không che thanh tab đáy, biểu đồ Chart.js đọc rõ chữ ở cả 2 chế độ.
3. **HTML & Chức năng:** Không có thẻ `<a>` lồng nhau; thêm/sửa hoạt động có link Maps hoạt động chuẩn; đổi ngày trong Tra giá tự cập nhật link Skyscanner/Booking/Vexere/Maps.
4. **Bảo mật Host:** Khi chưa nhập Host Passcode, tab Gửi thư (`#tab-emails` và nút tab) ẩn tuyệt đối ở cả DOM lẫn giao diện.
5. **Báo cáo ngắn gọn:** Liệt kê danh sách file đã sửa, các mục đã qua kiểm định và nhắc người dùng kiểm tra trong thẻ `Review Changes` để bấm **Commit & Push**.
