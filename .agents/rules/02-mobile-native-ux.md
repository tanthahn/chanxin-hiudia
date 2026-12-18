# RULE 02: CHUẨN TRẢI NGHIỆM MOBILE NHƯ APP NATIVE (POCO X8 PRO)

## 1. Khung chuẩn & Vùng chạm
- Thiết kế ưu tiên mobile-first với khung kiểm chuẩn **390×844** (và hỗ trợ màn hẹp từ 360px trở lên).
- Mọi nút bấm, ô chọn tab, checkbox và biểu tượng thao tác phải có vùng chạm tối thiểu **44×44px**.
- Tuyệt đối **0 thanh cuộn ngang thừa** (`overflow-x: hidden` trên khung chính; chỉ cho phép cuộn ngang có chủ đích ở dải chip ngày hoặc thẻ thời tiết).
- Luôn trừ vùng an toàn đáy màn hình bằng `env(safe-area-inset-bottom)` để tương thích thanh cử chỉ Android ở chế độ PWA `standalone`.

## 2. Modal & Bottom Sheet
- Trên Desktop (> 768px): hiển thị Modal căn giữa màn hình, tối ưu độ rộng theo nội dung.
- Trên Mobile (≤ 768px): tự động chuyển các modal thao tác chính (Thêm/Sửa hoạt động, Chi phí, Lộ trình từ Homestay, Chi tiết lịch trình) thành **Bottom Sheet** trượt từ cạnh dưới lên, bo tròn góc trên `20px`, có thanh nắm kéo (handle bar) và cụm nút hành động (Lưu/Đẩy) ghim cố định ở đáy.

## 3. Không gian thanh điều hướng & Nút nổi (Dynamic Pill)
- Thanh tab đáy trên mobile giữ tối đa 4–5 tab cân đối (icon trên, nhãn gọn dưới, không rớt dòng).
- Cụm trang trí (Hiệu ứng tuyết/biển/tết) và Trình phát nhạc YouTube phải thu gọn thành **Floating Dynamic Pill** tối giản, đặt cao hơn thanh tab đáy và tự giảm độ mờ khi người dùng đang cuộn nội dung; tuyệt đối không che nút Lưu, danh sách chi phí hoặc nội dung cuối trang.

## 4. Phản hồi & An toàn thao tác
- Chống xóa nhầm bằng **Undo Toast (5 giây)** cho hoạt động, khoản chi và địa điểm (hoặc hộp thoại xác nhận rõ ràng đối với xóa cả chuyến đi).
- Khi mở ở chế độ Đang đi chơi (ngày hiện tại thuộc `startDate..endDate`), ưu tiên đẩy thẻ hoạt động tiếp theo và nút chỉ đường Google Maps 1 chạm lên đầu màn hình.
