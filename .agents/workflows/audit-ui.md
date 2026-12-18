---
description: Khảo sát và chấm điểm toàn bộ giao diện hiện tại trên Desktop và Mobile (Sáng & Tối)
---

# QUY TRÌNH KIỂM TOÁN GIAO DIỆN (/audit-ui)

1. Đọc kỹ `GEMINI.md` và toàn bộ 3 tệp trong `.agents/rules/`.
2. Mở ứng dụng trên trình duyệt tích hợp ở đủ 4 cấu hình:
   - Desktop Sáng (1440×900)
   - Desktop Tối (1440×900)
   - Mobile Sáng (390×844)
   - Mobile Tối (390×844)
3. Quét lần lượt 4 tab công khai (Lịch trình, Chi phí, Địa điểm, Khám phá) và các modal chính.
4. Lập báo cáo ngắn gọn chia 3 nhóm:
   - **Lỗi nghiêm trọng:** Lỗi Console, tràn ngang trên mobile, nút bị che khuất, tương phản chữ kém, lộ tab Gửi thư khi chưa mở khóa Host.
   - **Điểm cần nâng cấp thẩm mỹ:** Khu vực chật chội, CSS trùng lặp, phân cấp chữ chưa rõ.
   - **Đề xuất thứ tự sửa** theo từng module để người dùng duyệt trước khi chỉnh code.
