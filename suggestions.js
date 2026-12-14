// =========================================================
// CẢI TIẾN V2: GỢI Ý LỊCH TRÌNH THÔNG MINH THEO TỪNG NGÀY
// (Nhận diện T2-T6 vs T7-CN né đông, không trùng giữa các ngày)
// =========================================================

const SLOT_ORDER = ["morning", "noon", "afternoon", "evening"];
const SLOT_LABELS = {
  morning: "Sáng",
  noon: "Trưa",
  afternoon: "Chiều",
  evening: "Tối"
};

const WEEKDAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const WEEKDAY_FULL = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

const VN_TRAVEL_GUIDES = [
  {
    id: "dalat",
    name: "Đà Lạt, Lâm Đồng",
    keywords: ["da lat", "dalat", "lam dong"],
    activities: [
      { time: "05:00", slot: "morning", crowd: "high", title: "Săn mây sáng sớm Đồi chè Cầu Đất", location: "Đồi chè Cầu Đất, Đà Lạt", note: "Đi sớm trước 5h30 vừa kịp mây vừa ít người, mang áo khoác ấm." },
      { time: "07:30", slot: "morning", crowd: "medium", title: "Ăn sáng bánh ướt lòng gà & dạo trung tâm", location: "Bánh ướt lòng gà Long / Trang, Đà Lạt", note: "Món đặc sản nóng hổi hợp trời se lạnh." },
      { time: "08:30", slot: "morning", crowd: "low", title: "Cà phê ẩn mình hướng rừng thông Tà Nung", location: "Tuyến đèo Tà Nung / Xuân Thọ, Đà Lạt", note: "Rất thoáng và chill, cực hợp đi cuối tuần để né trung tâm đông." },

      { time: "11:30", slot: "noon", crowd: "high", title: "Tham quan Nông trại Cún & vườn hoa", location: "Puppy Farm, Cam Ly, Đà Lạt", note: "Đi ngày thường chụp ảnh thoải mái, không phải chen." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa cơm lam gà nướng đồi thông", location: "Gà nướng cơm lam khu Ankroet / Hùng Vương", note: "Gà nướng thơm lừng ăn kèm muối tiêu chanh." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa bánh căn & nghỉ ngơi nạp năng lượng", location: "Bánh căn Nhà Chung / Tăng Bạt Hổ", note: "Quán nhỏ ấm cúng, ăn xong về homestay nghỉ trưa." },

      { time: "14:30", slot: "afternoon", crowd: "low", title: "Chèo thuyền / dạo Hồ Tuyền Lâm & Thiền Viện", location: "Hồ Tuyền Lâm, Đà Lạt", note: "Không gian rộng và mát, cuối tuần vẫn rất dễ chịu." },
      { time: "15:00", slot: "afternoon", crowd: "high", title: "Check-in Ga Đà Lạt & đạp vịt Hồ Xuân Hương", location: "Ga Đà Lạt - Hồ Xuân Hương", note: "Góc chụp ảnh cổ điển, ghé ăn bánh tráng nướng ven hồ." },
      { time: "16:30", slot: "afternoon", crowd: "high", title: "Ngắm hoàng hôn thung lũng đèn Xóm Lèo", location: "Xóm Lèo, Trại Mát, Đà Lạt", note: "Ngồi uống trà nóng xem đèn nhà lồng lên cực lãng mạn." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Cà phê đồi thông đường Ankroet / Đồi Đa Phú", location: "Đồi Đa Phú, Phường 7, Đà Lạt", note: "Đường rộng thoáng, ít khách đoàn, ngắm chiều rất yên bình." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn lẩu gà lá é & dạo Chợ đêm Đà Lạt", location: "Lẩu gà lá é Tao Ngộ - Chợ đêm Đà Lạt", note: "Nhớ uống sữa đậu nành nóng và mua dâu tây." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Ăn lẩu bò Ba Toa & nghe nhạc Acoustic", location: "Khu Ba Toa / Phố Acoustic Đà Lạt", note: "Nên đi ăn trước 18h30 cho đỡ đợi bàn." },
      { time: "18:30", slot: "evening", crowd: "low", title: "Ăn BBQ nướng ngói ngoài trời không gian mở", location: "Các quán nướng view đồi Đà Lạt", note: "Ngồi bên bếp than ấm áp, thoáng đãng hơn khu chợ đêm." }
    ],
    places: [
      { category: "spot", name: "Đồi chè Cầu Đất (Săn mây)", price: 0, note: "Đi sớm 5h00 - 6h30 để săn mây đẹp." },
      { category: "spot", name: "Hồ Tuyền Lâm & Thiền Viện Trúc Lâm", price: 0, note: "Rộng rãi, thoáng mát, hợp đi cuối tuần." },
      { category: "spot", name: "Xóm Lèo Trại Mát (Ngắm hoàng hôn)", price: 0, note: "Góc ngắm hoàng hôn và đèn nhà lồng nổi tiếng." },
      { category: "food", name: "Lẩu gà lá é / Lẩu bò Ba Toa", price: 300000, note: "Nên đi sớm trước 18h30 để đỡ xếp hàng." },
      { category: "food", name: "Bánh căn & Bánh ướt lòng gà", price: 100000, note: "Ăn sáng hoặc ăn xế chiều." },
      { category: "homestay", name: "Homestay view đồi thông / trung tâm", price: 650000, note: "Chọn gần trung tâm để tiện đi chợ đêm." },
      { category: "rental", name: "Thuê xe máy tay ga đi dốc Đà Lạt", price: 150000, note: "Kiểm tra kỹ phanh trước khi nhận xe." }
    ]
  },
  {
    id: "nhatrang",
    name: "Nha Trang, Khánh Hòa",
    keywords: ["nha trang", "khanh hoa", "cam ranh"],
    activities: [
      { time: "08:00", slot: "morning", crowd: "high", title: "Đi cáp treo & vui chơi VinWonders Nha Trang", location: "VinWonders Nha Trang (Vinpearl)", note: "Chơi nguyên buổi, đi ngày thường đỡ xếp hàng trò chơi cảm giác mạnh." },
      { time: "07:30", slot: "morning", crowd: "high", title: "Ăn bún cá sứa & đi tour 3 đảo lặn san hô", location: "Cảng Vĩnh Trường - Hòn Mun - Hòn Tằm", note: "Mang đồ bơi, kem chống nắng, túi chống nước." },
      { time: "06:00", slot: "morning", crowd: "low", title: "Tắm biển đón bình minh & cà phê sát biển", location: "Bãi biển Phạm Văn Đồng / Bãi Dài", note: "Biển sáng sớm nước trong, vắng người, rất hợp cuối tuần." },

      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa bánh căn mực & nghỉ mát tại phòng", location: "Bánh căn mực trung tâm Nha Trang", note: "Bánh căn đổ nóng chấm nước mắm xoài bằm." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa cơm gà Nha Trang & uống nước mía", location: "Cơm gà Hà / Trâm Anh, Nha Trang", note: "Cơm dẻo thơm, gà ta chắc thịt." },
      { time: "12:30", slot: "noon", crowd: "medium", title: "Ăn trưa hải sản trên bè / khu vực đảo", location: "Làng Chài Vịnh Nha Trang / VinWonders", note: "Nạp năng lượng nghỉ trưa tránh nắng gắt." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Tắm bùn khoáng nóng thư giãn cơ thể", location: "I-Resort Nha Trang", note: "Ngâm bùn khoáng và suối nước nóng cực đã sau khi đi biển." },
      { time: "15:30", slot: "afternoon", crowd: "high", title: "Tham quan Viện Hải Dương Học & Tháp Bà Ponagar", location: "Tháp Bà Ponagar, Nha Trang", note: "Hai điểm nổi tiếng, nên đi sau 15h cho dịu nắng." },
      { time: "16:00", slot: "afternoon", crowd: "low", title: "Chạy xe đèo Lương Sơn ngắm biển & Hòn Chồng", location: "Đèo Lương Sơn - Hòn Chồng, Nha Trang", note: "Cung đường ven biển cực thoáng, ngắm hoàng hôn rất chill." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn nem nướng Ninh Hòa & dạo Chợ đêm", location: "Nem nướng Đặng Văn Quyên - Chợ đêm Trần Phú", note: "Đặc sản nhất định phải thử khi tới Nha Trang." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Ăn hải sản tươi sống khu Bờ Kè / Tháp Bà", location: "Đường Tháp Bà / Bờ Kè, Nha Trang", note: "Hỏi giá trước khi gọi, thử ốc hương và nhum nướng." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi lounge / cà phê ngắm biển đêm mát rượi", location: "Sailing Club / Quán dọc đường Trần Phú", note: "Không khí lãng mạn, ít ồn ào hơn khu chợ đêm." }
    ],
    places: [
      { category: "spot", name: "VinWonders Nha Trang (Đảo Hòn Tre)", price: 950000, note: "Đặt vé trước trên app để đỡ xếp hàng." },
      { category: "spot", name: "I-Resort Tắm bùn khoáng", price: 350000, note: "Có gói bùn khoáng riêng cho 2 người." },
      { category: "spot", name: "Tháp Bà Ponagar & Hòn Chồng", price: 30000, note: "Hai điểm gần nhau, tiện đi cùng một buổi." },
      { category: "food", name: "Nem nướng Ninh Hòa & Bún cá sứa", price: 120000, note: "Đặc sản nhất định phải thử ở Nha Trang." },
      { category: "food", name: "Quán hải sản khu Tháp Bà / Bờ Kè", price: 450000, note: "Hỏi giá trước khi gọi món." },
      { category: "rental", name: "Thuê xe máy giao tận khách sạn", price: 140000, note: "Đi dạo cung đường biển Phạm Văn Đồng rất đẹp." }
    ]
  },
  {
    id: "vungtau",
    name: "Vũng Tàu, Bà Rịa - Vũng Tàu",
    keywords: ["vung tau", "ba ria", "long hai", "ho tram"],
    activities: [
      { time: "06:30", slot: "morning", crowd: "high", title: "Ăn sáng bánh khọt sớm & tắm biển Bãi Sau", location: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", note: "Đi trước 7h30 không phải đợi bàn, biển sáng nước sạch." },
      { time: "08:00", slot: "morning", crowd: "high", title: "Leo Tượng Chúa Kitô & check-in Ngọn Hải Đăng", location: "Ngọn Hải Đăng Vũng Tàu", note: "Nhớ ghé ăn yaourt Cô Tiên và trứng lòng đào trên đường lên." },
      { time: "07:30", slot: "morning", crowd: "low", title: "Cà phê sáng ngắm biển yên tĩnh Bãi Dâu", location: "Đường Trần Phú, Bãi Dâu, Vũng Tàu", note: "Né khu Bãi Sau đông cuối tuần, gió biển cực mát." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa gỏi cá mai & hủ tiếu mực", location: "Vườn Xoài / Hủ tiếu mực Ông Già Cali", note: "Gỏi cá mai chua ngọt cuốn rau rừng rất bắt miệng." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn cơm niêu Vũng Tàu & nghỉ trưa tránh nắng", location: "Cơm niêu Hoa Sữa / Tập Tàng, Vũng Tàu", note: "Quán mát mẻ, đồ ăn chuẩn vị nhà làm." },
      { time: "11:30", slot: "noon", crowd: "high", title: "Mua hải sản tươi chế biến tại Chợ Xóm Lưới", location: "Chợ Xóm Lưới, Phường 2, Vũng Tàu", note: "Tự chọn tôm, cua, ốc rồi nhờ quán bên cạnh hấp/nướng." },

      { time: "15:30", slot: "afternoon", crowd: "high", title: "Check-in Mũi Nghinh Phong & Đồi Con Heo", location: "Mũi Nghinh Phong, Vũng Tàu", note: "Đi chiều mát ánh nắng đẹp, chụp ảnh Cổng Trời." },
      { time: "15:00", slot: "afternoon", crowd: "low", title: "Tham quan Bạch Dinh & Hòn Bà", location: "Bạch Dinh, Bãi Trước, Vũng Tàu", note: "Nhiều cây xanh mát rượi, ít đông đúc kể cả cuối tuần." },
      { time: "16:30", slot: "afternoon", crowd: "low", title: "Chạy cung đường biển Phước Hải ngắm hoàng hôn", location: "Bờ kè Phước Hải / Đèo Nước Ngọt", note: "Cách trung tâm ~30 phút chạy xe, cực thoáng và đẹp." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn lẩu cá đuối đặc sản Vũng Tàu", location: "Lẩu cá đuối Hoàng Minh / Trương Công Định", note: "Một nồi nhỏ đủ 2 người ăn no căng." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Mua bánh bông lan trứng muối & dạo Bãi Trước", location: "Gốc Cột Điện - Công viên Bãi Trước", note: "Đi dạo hóng gió biển nhẹ nhàng." },
      { time: "19:30", slot: "evening", crowd: "medium", title: "Ăn ốc đêm & hải sản khu Đồ Chiểu", location: "Ốc Tự Nhiên / Khu ẩm thực Đồ Chiểu", note: "Nhiều món ốc chế biến đậm đà." }
    ],
    places: [
      { category: "spot", name: "Ngọn Hải Đăng & Yaourt Cô Tiên", price: 50000, note: "Góc nhìn toàn cảnh thành phố biển." },
      { category: "spot", name: "Mũi Nghinh Phong & Đồi Con Heo", price: 0, note: "Đẹp nhất lúc sáng sớm hoặc sau 16h." },
      { category: "spot", name: "Bạch Dinh & Cung đường biển Bãi Dâu", price: 15000, note: "Yên tĩnh, nhiều bóng mát, hợp cuối tuần." },
      { category: "food", name: "Bánh khọt Vũng Tàu", price: 120000, note: "Ăn kèm rau sống và đu đủ bào." },
      { category: "food", name: "Lẩu cá đuối Trương Công Định", price: 250000, note: "Một nồi nhỏ đủ 2 người ăn no." },
      { category: "food", name: "Bánh bông lan trứng muối Gốc Cột Điện", price: 70000, note: "Mua làm quà mang về." },
      { category: "homestay", name: "Homestay / Căn hộ gần Bãi Sau", price: 600000, note: "Đặt sớm nếu đi thứ 7 - Chủ nhật." }
    ]
  },
  {
    id: "phuquoc",
    name: "Phú Quốc, Kiên Giang",
    keywords: ["phu quoc", "kien giang"],
    activities: [
      { time: "08:00", slot: "morning", crowd: "high", title: "Đi cáp treo Hòn Thơm & Công viên nước Aquatopia", location: "Ga Ánh Dương - Hòn Thơm, Phú Quốc", note: "Cáp treo vượt biển dài nhất thế giới, đi ngày thường vắng cabin." },
      { time: "08:30", slot: "morning", crowd: "high", title: "Khám phá Vinpearl Safari & Bắc Đảo", location: "Vinpearl Safari Phú Quốc", note: "Đi buổi sáng thú hoạt động nhiều và trời mát." },
      { time: "07:30", slot: "morning", crowd: "low", title: "Ăn bún quậy Kiến Xây & tắm biển Bãi Khem", location: "Bún quậy Kiến Xây - Bãi Khem", note: "Cát trắng mịn, nước trong, ngồi dưới hàng dừa rất chill." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn ghẹ hấp tươi tại Làng chài Hàm Ninh", location: "Làng chài Hàm Ninh, Phú Quốc", note: "Ăn ghẹ tươi ngay nhà bè lộng gió." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bún kèn Út Lượm & nghỉ trưa tránh nắng", location: "Dương Đông, Phú Quốc", note: "Món đặc sản nước cốt dừa lạ miệng chỉ Phú Quốc có." },
      { time: "12:30", slot: "noon", crowd: "medium", title: "Ăn buffet trưa tại đảo Hòn Thơm / Bắc Đảo", location: "Nhà hàng Mango Hòn Thơm / Grand World", note: "Tiện nghỉ chân giữa ngày chơi dài." },

      { time: "16:00", slot: "afternoon", crowd: "high", title: "Ngắm hoàng hôn Cầu Hôn & Thị trấn Hoàng Hôn", location: "Sunset Town, Nam Đảo, Phú Quốc", note: "Góc hoàng hôn đẹp nhất đảo, kiến trúc Địa Trung Hải." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Tham quan nhà thùng nước mắm, vườn tiêu & Suối Tranh", location: "Vườn tiêu & Suối Tranh, Phú Quốc", note: "Mát mẻ, ít xô bồ, tiện mua tiêu và nước mắm làm quà." },
      { time: "16:30", slot: "afternoon", crowd: "low", title: "Ngồi quán biển ngắm hoàng hôn Bãi Ông Lang", location: "Bãi Ông Lang, Phú Quốc", note: "Hoang sơ, yên tĩnh, hợp cuối tuần trốn đám đông." },

      { time: "19:30", slot: "evening", crowd: "high", title: "Dạo Chợ đêm Dương Đông & ăn gỏi cá trích", location: "Chợ đêm Phú Quốc", note: "Thử kem cuộn, đậu phộng rang đủ vị và gỏi cá trích." },
      { time: "20:00", slot: "evening", crowd: "medium", weekendSpecial: true, title: "Xem show Kiss of The Sea & pháo hoa đêm", location: "Sunset Town, Phú Quốc", note: "Khung cảnh pháo hoa bên biển siêu lãng mạn." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Ăn tối hải sản nướng ven biển yên tĩnh", location: "Quán hải sản khu Dương Tơ / Ông Lang", note: "Vừa ăn vừa nghe tiếng sóng vỗ." }
    ],
    places: [
      { category: "spot", name: "Thị trấn Hoàng Hôn & Cầu Hôn (Kiss Bridge)", price: 100000, note: "Đi từ 16h30 để kịp hoàng hôn và pháo hoa." },
      { category: "spot", name: "Cáp treo Hòn Thơm & Aquatopia", price: 650000, note: "Có combo kèm buffet trưa rất tiện." },
      { category: "spot", name: "Bãi Khem & Bãi Ông Lang", price: 0, note: "Cát trắng mịn, nước trong, ít xô bồ." },
      { category: "food", name: "Bún quậy Kiến Xây & Gỏi cá trích", price: 150000, note: "Món đặc trưng chỉ Phú Quốc mới đúng vị." },
      { category: "food", name: "Làng chài Hàm Ninh (Ghẹ hấp)", price: 450000, note: "Ăn ghẹ tươi ngay nhà bè trên biển." }
    ]
  },
  {
    id: "danang",
    name: "Đà Nẵng",
    keywords: ["da nang", "danang"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Đi Bà Nà Hills & check-in Cầu Vàng", location: "Sun World Ba Na Hills, Đà Nẵng", note: "Nên đi ngày thường và đi sớm để chụp Cầu Vàng ít người." },
      { time: "06:00", slot: "morning", crowd: "low", title: "Tắm biển đón bình minh Mỹ Khê & ăn mì Quảng", location: "Bãi biển Mỹ Khê, Đà Nẵng", note: "Sóng êm, không khí trong lành, ít đông sáng sớm." },
      { time: "08:30", slot: "morning", crowd: "low", title: "Chạy xe Bán đảo Sơn Trà & viếng Chùa Linh Ứng", location: "Chùa Linh Ứng, Bán đảo Sơn Trà", note: "Đường ven núi rộng thoáng, đi xe số cho an toàn." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa bánh tráng cuốn thịt heo 2 đầu da", location: "Quán Trần / Bà Mua, Đà Nẵng", note: "Mắm nêm đậm đà, rau sống tươi ngon." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa bún chả cá Đà Nẵng & nghỉ mát", location: "Bún chả cá Bà Lữ / Ông Tạ", note: "Nước dùng ngọt thanh, giá rất dễ chịu." },
      { time: "12:30", slot: "noon", crowd: "medium", title: "Ăn buffet trưa & chơi Fantasy Park trên Bà Nà", location: "Bà Nà Hills, Đà Nẵng", note: "Tiện nghỉ ngơi giữa ngày tham quan." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Tham quan Ngũ Hành Sơn & Làng đá Non Nước", location: "Danh thắng Ngũ Hành Sơn, Đà Nẵng", note: "Có thang máy lên động, cảnh núi non hùng vĩ." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Chạy đèo Hải Vân & cà phê ngắm vịnh Lăng Cô", location: "Đỉnh đèo Hải Vân, Đà Nẵng", note: "Cung đường đèo đẹp nhất Việt Nam, cực chill cho cặp đôi." },
      { time: "16:00", slot: "afternoon", crowd: "high", title: "Ăn vặt Chợ Cồn & kem bơ Chợ Bắc Mỹ An", location: "Chợ Bắc Mỹ An / Chợ Cồn, Đà Nẵng", note: "Thiên đường ăn vặt giá sinh viên." },

      { time: "20:30", slot: "evening", crowd: "high", weekendSpecial: true, title: "Xem Cầu Rồng phun lửa & phun nước (21h00)", location: "Cầu Rồng, Đà Nẵng", note: "Chỉ diễn ra 21h00 tối T6, T7, CN — đứng phía đầu rồng xem rõ nhất." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Ăn hải sản đường Võ Nguyên Giáp & dạo Cầu Tình Yêu", location: "Ven biển Mỹ Khê - Cầu Tình Yêu", note: "Hải sản tươi sống chọn ngay tại bể." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Du thuyền sông Hàn hoặc cà phê rooftop ngắm cầu", location: "Bến du thuyền Sông Hàn, Đà Nẵng", note: "Ngắm thành phố những cây cầu lên đèn cực thoáng." }
    ],
    places: [
      { category: "spot", name: "Bà Nà Hills & Cầu Vàng", price: 900000, note: "Nên đi ngày thường để đỡ xếp hàng cáp treo." },
      { category: "spot", name: "Bán đảo Sơn Trà & Chùa Linh Ứng", price: 0, note: "View biển từ trên cao cực đẹp." },
      { category: "spot", name: "Ngũ Hành Sơn & Đèo Hải Vân", price: 40000, note: "Hai hướng đi cảnh đẹp xuất sắc." },
      { category: "food", name: "Mì Quảng & Bánh tráng cuốn thịt heo", price: 150000, note: "Đặc sản Đà Nẵng dễ ăn." },
      { category: "food", name: "Chợ Cồn / Chợ Bắc Mỹ An (Kem bơ)", price: 60000, note: "Thiên đường ăn vặt giá sinh viên." }
    ]
  },
  {
    id: "hoian",
    name: "Hội An, Quảng Nam",
    keywords: ["hoi an", "quang nam"],
    activities: [
      { time: "07:00", slot: "morning", crowd: "low", title: "Dạo Phố cổ Hội An sáng sớm chụp ảnh vắng người", location: "Phố cổ Hội An", note: "Bí kíp né đông cuối tuần: trước 8h phố cực kỳ yên bình và nắng đẹp." },
      { time: "08:30", slot: "morning", crowd: "high", title: "Đi thuyền thúng Rừng Dừa Bảy Mẫu", location: "Rừng Dừa Bảy Mẫu, Cẩm Thanh, Hội An", note: "Trải nghiệm múa thúng vui nhộn, đi sáng sớm cho mát." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Đạp xe Làng rau Trà Quế & cà phê đồng lúa", location: "Làng rau Trà Quế - Cẩm Châu, Hội An", note: "Không khí làng quê xanh mướt, cực kỳ thư thái." },

      { time: "12:00", slot: "noon", crowd: "high", title: "Ăn trưa cơm gà Bà Buội & Cao lầu Hội An", location: "Phố cổ Hội An", note: "Nên đi trước 11h45 để không phải đứng đợi bàn." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn bánh mì Phượng / Madam Khánh & uống nước Mót", location: "Trung tâm Phố cổ Hội An", note: "Nhanh gọn, thơm ngon chuẩn vị." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa hải sản bình dị ven biển An Bàng", location: "Bãi biển An Bàng, Hội An", note: "Gió biển mát rượi, nghỉ trưa ngay ghế lười sát biển." },

      { time: "15:00", slot: "afternoon", crowd: "high", title: "Cà phê tầng thượng Faifo ngắm mái ngói cổ", location: "Đường Trần Phú, Phố cổ Hội An", note: "Góc sống ảo kinh điển nhìn toàn cảnh phố cổ." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Tự nặn gốm tại Làng gốm Thanh Hà", location: "Làng gốm Thanh Hà, Hội An", note: "Trải nghiệm dễ thương cho cặp đôi, ít khách hơn phố cổ." },
      { time: "16:00", slot: "afternoon", crowd: "low", title: "Tắm biển & ngắm hoàng hôn Biển An Bàng", location: "Biển An Bàng, Hội An", note: "Nhiều beach bar phong cách boho cực đẹp." },

      { time: "18:30", slot: "evening", crowd: "high", title: "Đi thuyền thả hoa đăng trên sông Hoài", location: "Bến sông Hoài, Hội An", note: "Đẹp lung linh khi đèn lồng lên sáng cả con phố." },
      { time: "19:30", slot: "evening", crowd: "medium", title: "Dạo Chợ đêm Nguyễn Hoàng & ăn chè bắp, bánh xoài", location: "Chợ đêm Hội An", note: "Thử thêm tào phớ và thịt xiên nướng." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Ăn tối nhà hàng sân vườn yên tĩnh khu Cẩm Châu", location: "Khu Cẩm Châu / Cẩm Nam, Hội An", note: "Không gian ấm cúng, tránh cảnh chen chúc tối cuối tuần." }
    ],
    places: [
      { category: "spot", name: "Phố cổ Hội An & Chùa Cầu", price: 80000, note: "Đẹp nhất lúc 7h sáng (vắng) và từ 17h30 chiều." },
      { category: "spot", name: "Rừng Dừa Bảy Mẫu", price: 150000, note: "Đi sáng hoặc đầu giờ chiều cho mát." },
      { category: "spot", name: "Biển An Bàng & Làng rau Trà Quế", price: 0, note: "Yên bình, cực hợp đạp xe cuối tuần." },
      { category: "food", name: "Cơm gà Bà Buội & Cao lầu Hội An", price: 120000, note: "Nên đi trước giờ cao điểm." },
      { category: "food", name: "Nước Mót & Bánh mì Hội An", price: 50000, note: "Vừa đi dạo vừa uống rất thanh mát." }
    ]
  },
  {
    id: "phanthiet",
    name: "Phan Thiết - Mũi Né, Bình Thuận",
    keywords: ["phan thiet", "mui ne", "binh thuan"],
    activities: [
      { time: "04:45", slot: "morning", crowd: "high", title: "Tour xe Jeep đón bình minh Bàu Trắng", location: "Đồi cát Bàu Trắng, Mũi Né", note: "Đi khung 4h45 trời mát, ánh sáng đẹp và tránh nắng gắt." },
      { time: "07:30", slot: "morning", crowd: "medium", title: "Ăn sáng bánh căn Phan Thiết & lội Suối Tiên", location: "Suối Tiên, Mũi Né", note: "Đi chân trần lội dòng suối cát đỏ mát rượi." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Tắm biển & cà phê sáng yên tĩnh Hòn Rơm", location: "Biển Hòn Rơm, Mũi Né", note: "Bãi tắm thoai thoải, ít đông khách." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa lẩu thả đặc sản Mũi Né", location: "Nhà hàng Seahorse / Sóc Nâu, Mũi Né", note: "Món đặc sản trình bày hình bông hoa cực đẹp mắt." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn gỏi cá mai & bánh quai vạc Phan Thiết", location: "Trung tâm TP Phan Thiết", note: "Gọn nhẹ, ngon đúng chuẩn địa phương." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Nghỉ trưa & bơi hồ bơi tại resort/homestay", location: "Khu đường Nguyễn Đình Chiểu, Mũi Né", note: "Tránh nắng gắt miền biển giữa trưa." },

      { time: "15:30", slot: "afternoon", crowd: "high", title: "Check-in Làng Chài Mũi Né & Đồi Cát Bay", location: "Đồi Cát Đỏ - Làng Chài Mũi Né", note: "Trượt cát vui nhộn, ngắm thuyền thúng đầy màu sắc." },
      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Tham quan Tháp Chăm Poshanu & Bãi đá Ông Địa", location: "Tháp Poshanu, Phan Thiết", note: "Tiện đường từ trung tâm Phan Thiết ra Mũi Né." },
      { time: "16:30", slot: "afternoon", crowd: "low", title: "Ngắm hoàng hôn quán chill sát biển", location: "Mango Beach / Hanna Beach / Chameleon, Mũi Né", note: "Ngồi ghế lười nghe nhạc đón hoàng hôn cực đỉnh." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn hải sản tươi sống khu Bờ Kè Mũi Né", location: "Bờ kè Nguyễn Đình Chiểu, Mũi Né", note: "Ngồi sát biển nghe sóng vỗ, chọn hải sản tại bể." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Ăn răng mực nướng & dạo phố Phan Thiết", location: "Đường Nguyễn Tất Thành, Phan Thiết", note: "Món ăn vặt trứ danh nhất định phải thử." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ăn tối BBQ nhẹ & đi dạo bờ biển đêm", location: "Bãi biển Mũi Né", note: "Không gian riêng tư, gió biển mát lạnh." }
    ],
    places: [
      { category: "spot", name: "Tour xe Jeep Bàu Trắng - Đồi Cát Bay", price: 550000, note: "Giá tính theo xe riêng (chọn khung 4h45 sáng cho mát)." },
      { category: "spot", name: "Suối Tiên & Làng Chài Mũi Né", price: 15000, note: "Nằm chung tuyến đường xe Jeep." },
      { category: "food", name: "Lẩu thả Mũi Né & Bánh căn Phan Thiết", price: 250000, note: "Đặc sản nổi tiếng vùng biển Bình Thuận." },
      { category: "food", name: "Răng mực nướng & Hải sản Bờ Kè", price: 300000, note: "Ngồi ngay sát biển nghe sóng vỗ." }
    ]
  },
  {
    id: "phuquy",
    name: "Đảo Phú Quý, Bình Thuận",
    keywords: ["phu quy", "dao phu quy"],
    activities: [
      { time: "05:30", slot: "morning", crowd: "low", title: "Đón bình minh tại Dốc Phượt & Cột Cờ", location: "Dốc Phượt, Đảo Phú Quý", note: "Một bên là núi, một bên là biển xanh ngắt, chụp ảnh siêu đẹp." },
      { time: "08:30", slot: "morning", crowd: "high", title: "Tour cano Hòn Tranh, chèo SUP & lặn san hô", location: "Bãi Cạn - Hòn Tranh, Phú Quý", note: "Nước trong thấy đáy, nên đi ngày thường để ít cano ghép." },
      { time: "07:30", slot: "morning", crowd: "low", title: "Ăn sáng bún bò đảo & check-in Cánh đồng quạt gió", location: "Phong điện Phú Quý", note: "Đường rộng thênh thang, không lo chen chúc." },

      { time: "12:00", slot: "noon", crowd: "high", title: "Ăn trưa hải sản tươi sống tại Làng bè", location: "Làng bè Làng Chài, Phú Quý", note: "Chọn cá mú, ốc nhảy, nhum biển tươi sống ngay dưới bè." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn cơm trưa gia đình & nghỉ mát tại homestay", location: "Trung tâm đảo Phú Quý", note: "Trưa trên đảo khá nắng, nghỉ ngơi nạp sức cho buổi chiều." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa gỏi ốc giác & cháo nhum", location: "Quán ăn ven cảng Phú Quý", note: "Đồ biển tươi rói, giá bình dân." },

      { time: "14:30", slot: "afternoon", crowd: "high", title: "Check-in Gành Hang, Hồ Vô Cực & Khe Sung Sướng", location: "Gành Hang, Đảo Phú Quý", note: "Xem giờ thủy triều rút để ra Hồ Vô Cực an toàn, mang giày bám tốt." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Chạy xe ghé Cây Cô Đơn, Chùa Linh Sơn & Núi Cao Cát", location: "Núi Cao Cát - Cây Cô Đơn, Phú Quý", note: "Ngắm toàn cảnh đảo từ trên cao, rất thoáng mát." },
      { time: "16:45", slot: "afternoon", crowd: "low", title: "Tắm biển & ngắm hoàng hôn Vịnh Triều Dương", location: "Vịnh Triều Dương, Phú Quý", note: "Bãi cát trắng mịn, nước trong và gió biển mát rượi." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn bò nóng Phú Quý trứ danh", location: "Bò nóng Hòa Thướng / Ngọc Tình, Phú Quý", note: "Thịt bò tơ mềm ngọt, gọi bò nướng và bò hấp gừng." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Thưởng thức cua huỳnh đế & hải sản nướng", location: "Quán hải sản khu Ngũ Phụng", note: "Nhớ đặt trước với chủ homestay hoặc quán nếu đi cuối tuần." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi cà phê hóng gió Bờ kè Ngũ Phụng", location: "Bờ kè Ngũ Phụng, Phú Quý", note: "Buổi tối ở đảo cực kỳ yên bình, ngắm sao rất rõ." }
    ],
    places: [
      { category: "spot", name: "Gành Hang & Hồ Vô Cực", price: 0, note: "Nên đi giày bám tốt vì nhiều đá." },
      { category: "spot", name: "Tour Cano ra Hòn Tranh & Lặn san hô", price: 250000, note: "Liên hệ chủ homestay đặt ghép tour rất tiện." },
      { category: "food", name: "Bò nóng Phú Quý (Hòa Thướng / Ngọc Tình)", price: 250000, note: "Thịt bò mềm ngọt, nướng hoặc hấp gừng đều ngon." },
      { category: "food", name: "Hải sản nhà bè Làng Chài", price: 400000, note: "Chọn hải sản tươi sống ngay dưới bè." },
      { category: "rental", name: "Thuê xe máy đi vòng quanh đảo", price: 120000, note: "Thường thuê trực tiếp tại homestay." }
    ]
  },
  {
    id: "quynhon",
    name: "Quy Nhơn, Bình Định",
    keywords: ["quy nhon", "binh dinh", "ky co", "eo gio"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Tắm biển Kỳ Co & check-in Eo Gió", location: "Kỳ Co - Eo Gió, Nhơn Lý, Quy Nhơn", note: "Biển xanh như ngọc, đi ngày thường hoặc thật sớm để chụp Eo Gió không vướng người." },
      { time: "08:00", slot: "morning", crowd: "medium", title: "Tour lặn san hô & con đường giữa biển Hòn Khô", location: "Đảo Hòn Khô, Nhơn Hải, Quy Nhơn", note: "Ít đông hơn Kỳ Co, san hô gần bờ rất đẹp." },
      { time: "07:00", slot: "morning", crowd: "low", title: "Ăn bánh hỏi cháo lòng & dạo Đồi cát Phương Mai", location: "Đồi cát Phương Mai, Quy Nhơn", note: "Đồi cát rộng mênh mông, sáng sớm cực kỳ thoáng mát." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa hải sản tươi tại Làng chài Nhơn Lý", location: "Làng chài Nhơn Lý, Quy Nhơn", note: "Cực tiện ăn ngay sau khi đi Kỳ Co về." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa bún chả cá Quy Nhơn & nghỉ mát", location: "Bún chả cá Phượng Tèo / Ngọc Liên", note: "Chả cá dai thơm, ăn kèm ớt rim đặc trưng Bình Định." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn gà chỉ vườn cây xanh mát", location: "Tuyến đường Quy Nhơn - Sông Cầu", note: "Không gian sân vườn rộng rãi, ăn xong nghỉ trưa rất đã." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Tham quan Ghềnh Ráng Tiên Sa & Bãi Đá Trứng", location: "Ghềnh Ráng, Quy Nhơn", note: "Ngay trong thành phố, đi xe máy chỉ 10 phút." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Check-in Tháp Đôi & Khu dã ngoại Trung Lương", location: "Khu dã ngoại Trung Lương, Bình Định", note: "Thung lũng hướng biển siêu chill, ít xô bồ cuối tuần." },
      { time: "17:00", slot: "afternoon", crowd: "high", title: "Uống cà phê ngắm hoàng hôn Surf Bar", location: "Bãi biển Xuân Diệu, Quy Nhơn", note: "Ngồi ngay trên bãi cát sát mép nước cực lãng mạn." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn bánh xèo tôm nhảy Gia Vỹ", location: "Bánh xèo tôm nhảy Gia Vỹ, Quy Nhơn", note: "Tôm tươi, vỏ bánh giòn rụm cuốn rau sống." },
      { time: "19:30", slot: "evening", crowd: "medium", title: "Foodtour phố ẩm thực Ngô Văn Sở & Chợ đêm", location: "Phố Ngô Văn Sở, Quy Nhơn", note: "Đủ món nem nướng, chè nhớ, bánh tráng kẹp giá siêu rẻ." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Ăn ốc bình dân đường Ngọc Hân Công Chúa & dạo biển", location: "Đường Ngọc Hân Công Chúa, Quy Nhơn", note: "Thiên đường ốc tươi giá sinh viên, ăn xong dạo biển Xuân Diệu." }
    ],
    places: [
      { category: "spot", name: "Biển Kỳ Co & Eo Gió", price: 250000, note: "Có combo cano + lặn san hô Hòn Khô." },
      { category: "spot", name: "Tháp Đôi & Ghềnh Ráng Tiên Sa", price: 20000, note: "Ngay trong thành phố, đi xe máy 10 phút." },
      { category: "food", name: "Bánh xèo tôm nhảy Gia Vỹ", price: 120000, note: "Tôm tươi, vỏ bánh giòn rụm." },
      { category: "food", name: "Bánh hỏi cháo lòng & Bún chả cá Quy Nhơn", price: 80000, note: "Bữa sáng chuẩn người Bình Định." }
    ]
  },
  {
    id: "hue",
    name: "Huế, Thừa Thiên Huế",
    keywords: ["hue", "thua thien hue", "co do"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Ăn bún bò Huế & tham quan Đại Nội", location: "Hoàng Thành Huế", note: "Đi sớm nắng dịu và đỡ đông khách đoàn, mang nón/dù." },
      { time: "08:00", slot: "morning", crowd: "medium", title: "Tham quan Lăng Khải Định & Lăng Tự Đức", location: "Lăng Khải Định - Lăng Tự Đức, Huế", note: "Kiến trúc tinh xảo, mua vé combo tuyến sẽ tiết kiệm hơn." },
      { time: "07:30", slot: "morning", crowd: "low", title: "Uống cà phê muối & dạo cầu gỗ lim sông Hương", location: "Cà phê muối Nguyễn Lương Bằng - Bờ sông Hương", note: "Buổi sáng ở Huế cực kỳ thong thả, rất hợp cuối tuần." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa cơm hến / bún hến Cồn Hến", location: "Cồn Hến, TP Huế", note: "Đậm vị Huế, ăn kèm nước luộc hến nóng hổi." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bánh khoái, nem lụi & nghỉ trưa", location: "Quán Hạnh / Tài Phú, Huế", note: "Nước lèo chấm nem lụi béo bùi khó quên." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn cơm niêu Huế chuẩn vị gia đình", location: "Cơm niêu Chạn / Không Gian Xưa, Huế", note: "Không gian cổ kính mát mẻ tránh nắng trưa." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Thăm Chùa Thiên Mụ & ăn đậu hũ nóng", location: "Chùa Thiên Mụ, Huế", note: "Nhớ ghé gánh đậu hũ gừng trước cổng chùa ngắm sông Hương." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Chụp ảnh Làng Hương Thủy Xuân & Đồi Vọng Cảnh", location: "Đồi Vọng Cảnh, Huế", note: "Góc nhìn khúc uốn sông Hương thơ mộng, ít chen chúc." },
      { time: "16:00", slot: "afternoon", crowd: "low", title: "Ngắm hoàng hôn Đầm Chuồn / Phá Tam Giang", location: "Đầm Chuồn, Phú Vang, Huế", note: "Mặt nước mênh mông phản chiếu hoàng hôn cực đỉnh, ăn bánh xèo cá kình." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn bánh bèo nậm lọc & chè Hẻm Huế", location: "Quán Bà Đỏ - Chè Hẻm Hùng Vương", note: "Nhất định thử chè bột lọc heo quay độc lạ." },
      { time: "19:30", slot: "evening", crowd: "medium", weekendSpecial: true, title: "Dạo Phố đi bộ Nguyễn Đình Chiểu & Cầu Trường Tiền", location: "Phố đi bộ sông Hương, Huế", note: "Cuối tuần sôi động với nhiều hoạt động biểu diễn đường phố." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi trà chanh / nghe ca Huế trên sông Hương", location: "Bến Tòa Khâm, Sông Hương, Huế", note: "Trải nghiệm rất riêng của cố đô về đêm." }
    ],
    places: [
      { category: "spot", name: "Đại Nội Huế & Các Lăng Vua", price: 200000, note: "Mua vé combo tuyến Đại Nội + Lăng sẽ tiết kiệm hơn." },
      { category: "spot", name: "Đồi Vọng Cảnh & Đầm Chuồn (Phá Tam Giang)", price: 0, note: "Rất thơ mộng và thoáng vào chiều cuối tuần." },
      { category: "food", name: "Bún bò Huế & Cơm hến Cồn Hến", price: 70000, note: "Đậm vị Huế, giá rất rẻ." },
      { category: "food", name: "Cà phê muối & Chè Hẻm Huế", price: 50000, note: "Ghé uống buổi chiều thư thả." }
    ]
  },
  {
    id: "sapa",
    name: "Sa Pa, Lào Cai",
    keywords: ["sapa", "sa pa", "lao cai", "fansipan"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Chinh phục đỉnh Fansipan bằng cáp treo", location: "Sun World Fansipan Legend, Sa Pa", note: "Nên đi ngày thường để đỡ xếp hàng ga cáp treo, mang áo giữ nhiệt." },
      { time: "08:00", slot: "morning", crowd: "high", title: "Dạo Bản Cát Cát chụp ảnh trang phục bản địa", location: "Bản Cát Cát, Sa Pa", note: "Đi giày thể thao vì nhiều bậc thang, sáng sớm vắng hơn chiều." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Trekking nhẹ & cà phê sáng tại Bản Tả Van", location: "Bản Tả Van, Thung lũng Mường Hoa", note: "Yên bình, không xô bồ như thị xã — cực hợp ngày cuối tuần." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa lẩu cá hồi / cá tầm tươi Sa Pa", location: "Trung tâm Thị xã Sa Pa", note: "Ăn kèm rau cải mèo ngọt lịm, hợp trời lạnh." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn cơm lam, thịt lợn bản nướng tại bản", location: "Quán ăn view ruộng bậc thang Tả Van / Lao Chải", note: "Ngồi ăn nhìn thẳng ra núi rừng rất đã." },
      { time: "12:30", slot: "noon", crowd: "medium", title: "Ăn buffet trưa tại nhà hàng Fansipan", location: "Sun World Fansipan Legend", note: "Tiện nghỉ ấm áp trước khi xuống núi." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Tham quan Thác Bạc & Cổng Trời Ô Quy Hồ", location: "Đèo Ô Quy Hồ, Sa Pa", note: "Ngắm hoàng hôn trên tứ đại đỉnh đèo Tây Bắc." },
      { time: "15:30", slot: "afternoon", crowd: "high", title: "Check-in Moana / Đồi chè Ô Long", location: "Moana Sapa", note: "Nhiều góc chụp ảnh mây núi ấn tượng." },
      { time: "16:00", slot: "afternoon", crowd: "low", title: "Cà phê săn mây chiều nhìn xuống Mường Hoa", location: "Viettrekking / Lá Dao Spa & Coffee", note: "Ngồi nhâm nhi trà gừng nóng ngắm tàu leo núi chạy qua." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn đồ nướng Sa Pa & dạo Nhà thờ Đá", location: "Quảng trường Nhà thờ Đá - Chợ đêm Sa Pa", note: "Thử thịt xiên cuốn cải mèo, trứng nướng, rượu táo mèo." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Tắm lá thuốc người Dao Đỏ thư giãn gân cốt", location: "Bản Tả Phìn / Lá Dao Spa", note: "Hết mỏi chân ngay sau ngày đi bộ nhiều." },
      { time: "19:30", slot: "evening", crowd: "medium", title: "Ăn lẩu gà đen & dạo Hồ Sa Pa trong sương", location: "Hồ Sa Pa, Thị xã Sa Pa", note: "Không gian lãng mạn trong màn sương lạnh." }
    ],
    places: [
      { category: "spot", name: "Đỉnh Fansipan & Tàu hỏa leo núi Mường Hoa", price: 850000, note: "Xem dự báo thời tiết để đi ngày trời quang mây." },
      { category: "spot", name: "Bản Cát Cát & Bản Tả Van", price: 150000, note: "Tả Van yên bình, nhiều quán cà phê view ruộng bậc thang." },
      { category: "food", name: "Lẩu cá hồi / cá tầm tươi Sa Pa", price: 450000, note: "Ăn kèm rau cải mèo cực ngọt." },
      { category: "food", name: "Thắng cố & Xiên nướng chợ đêm", price: 150000, note: "Trải nghiệm ẩm thực vùng cao." }
    ]
  },
  {
    id: "ninhbinh",
    name: "Ninh Bình",
    keywords: ["ninh binh", "trang an", "tam coc", "hang mua"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Đi đò khám phá danh thắng Tràng An", location: "Khu du lịch sinh thái Tràng An", note: "Mất khoảng 3 tiếng, đi ngày thường hoặc trước 8h để không đợi bến đò." },
      { time: "08:00", slot: "morning", crowd: "medium", title: "Đi thuyền ngắm sông núi Tam Cốc - Bích Động", location: "Bến thuyền Tam Cốc, Ninh Bình", note: "Cảnh đồng lúa hai bên dòng Ngô Đồng tuyệt đẹp." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Đạp xe đồng lúa & thăm Tuyệt Tịnh Cốc", location: "Động Am Tiên (Tuyệt Tịnh Cốc), Hoa Lư", note: "Hồ nước xanh ngọc bao quanh bởi núi đá, cuối tuần vẫn dễ thở." },

      { time: "12:00", slot: "noon", crowd: "high", title: "Ăn trưa thịt dê núi & cơm cháy Ninh Bình", location: "Nhà hàng dê núi khu Tràng An / Chính Thư", note: "Thử dê tái chanh, dê nướng tảng và cơm cháy chấm sốt." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bún chả quạt / miến lươn & nghỉ trưa", location: "Trung tâm TP Ninh Bình", note: "Món địa phương ngon bất ngờ, giá rất mềm." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa nhà hàng vườn gần khu Tam Cốc", location: "Khu vực Tam Cốc, Hoa Lư", note: "Thoáng mát, tiện nghỉ ngơi giữa ngày." },

      { time: "15:30", slot: "afternoon", crowd: "high", title: "Leo 500 bậc đá Hang Múa đón hoàng hôn", location: "Hang Múa, Ninh Bình", note: "Mang nước suối và giày thể thao, ngắm toàn cảnh Tam Cốc từ đỉnh Ngọa Long." },
      { time: "14:30", slot: "afternoon", crowd: "medium", title: "Tham quan quần thể Chùa Bái Đính", location: "Chùa Bái Đính, Gia Viễn, Ninh Bình", note: "Rất rộng, nên đi xe điện cho đỡ mệt." },
      { time: "15:00", slot: "afternoon", crowd: "low", title: "Ngồi thuyền Đầm Vân Long / Vườn chim Thung Nham", location: "Khu bảo tồn Đầm Vân Long, Ninh Bình", note: "Cực kỳ yên tĩnh và hoang sơ — lựa chọn số 1 để né đông cuối tuần." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Dạo Phố cổ Hoa Lư lên đèn & ăn vặt", location: "Phố cổ Hoa Lư, Ninh Bình", note: "Vào cửa miễn phí, chụp ảnh Tháp Bạc sáng lung linh." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Ăn tối lẩu dê nóng hổi tại trung tâm", location: "TP Ninh Bình", note: "Bữa tối ấm bụng sau một ngày leo núi, đi đò." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi cà phê sân vườn ngắm núi đá về đêm", location: "Khu homestay Tam Cốc / Tràng An", note: "Không gian đồng quê yên ả, nghe tiếng côn trùng." }
    ],
    places: [
      { category: "spot", name: "Khu du lịch Tràng An (Tuyến 2 hoặc 3)", price: 250000, note: "Thiên nhiên non nước hữu tình." },
      { category: "spot", name: "Hang Múa (Đỉnh Ngọa Long)", price: 100000, note: "Mang nước suối và giày thể thao." },
      { category: "spot", name: "Đầm Vân Long & Tuyệt Tịnh Cốc", price: 80000, note: "Yên bình, ít đông đúc dịp cuối tuần." },
      { category: "food", name: "Thịt dê tái chanh & Cơm cháy sốt dê", price: 350000, note: "Đủ món nướng, hấp, tái chanh." }
    ]
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    keywords: ["ha noi", "hanoi"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "high", title: "Ăn phở bò & uống cà phê trứng Phố Cổ", location: "Cà phê Giảng / Phố Cổ Hà Nội", note: "Bắt đầu ngày mới chuẩn vị Hà Nội." },
      { time: "08:00", slot: "morning", crowd: "high", title: "Tham quan Lăng Bác, Chùa Một Cột & Hoàng Thành", location: "Quảng trường Ba Đình, Hà Nội", note: "Mặc trang phục lịch sự, đi ngày thường đỡ xếp hàng lâu." },
      { time: "08:30", slot: "morning", crowd: "low", title: "Dạo đường Phan Đình Phùng & Văn Miếu Quốc Tử Giám", location: "Phố Phan Đình Phùng - Văn Miếu, Hà Nội", note: "Hàng cây cổ thụ mát rượi, chụp ảnh cực thơ." },

      { time: "12:00", slot: "noon", crowd: "high", title: "Ăn trưa bún chả Hà Nội / Chả cá Lã Vọng", location: "Bún chả Đắc Kim / Chả cá Thăng Long", note: "Hương vị đậm đà chuẩn đất Bắc." },
      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn phở cuốn Ngũ Xã & bánh tôm Hồ Tây", location: "Phố Ngũ Xã, Ba Đình, Hà Nội", note: "Dễ ăn, không bị ngán giữa trưa." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bún thang / bún đậu & nghỉ ở quán cà phê cổ", location: "Quận Hoàn Kiếm / Hai Bà Trưng", note: "Thong thả tránh giờ nắng trưa." },

      { time: "15:00", slot: "afternoon", crowd: "medium", title: "Dạo Nhà Thờ Lớn, ăn cốm & kem Tràng Tiền", location: "Nhà Thờ Lớn - Hồ Hoàn Kiếm, Hà Nội", note: "Uống trà chanh Nhà Thờ buổi chiều rất chill." },
      { time: "16:30", slot: "afternoon", crowd: "low", title: "Đạp xe & ngắm hoàng hôn quanh Hồ Tây", location: "Phố Trích Sài / Quảng An, Hồ Tây", note: "Hoàng hôn Hồ Tây siêu lãng mạn, gió lộng." },
      { time: "15:00", slot: "afternoon", crowd: "low", title: "Tham quan Bảo tàng Dân tộc học / Làng gốm Bát Tràng", location: "Bảo tàng Dân tộc học / Bát Tràng, Hà Nội", note: "Rộng rãi, thú vị và né được phố cổ đông cuối tuần." },

      { time: "19:30", slot: "evening", crowd: "high", weekendSpecial: true, title: "Dạo Phố đi bộ Hồ Gươm & Chợ đêm Phố Cổ", location: "Hồ Hoàn Kiếm, Hà Nội", note: "Chỉ mở tối T6, T7, CN — cực nhiều hoạt động văn nghệ." },
      { time: "19:00", slot: "evening", crowd: "medium", title: "Foodtour Phố Cổ (Nộm bò khô, ốc luộc, Tạ Hiện)", location: "Khu Phố Cổ, Hoàn Kiếm", note: "Đi ăn vặt từng món nhỏ cực vui." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi cà phê acoustic / quán ăn ấm cúng ven Hồ Tây", location: "Khu Quảng An / Nhật Chiêu, Hồ Tây", note: "Yên tĩnh, nhẹ nhàng cho buổi tối riêng tư." }
    ],
    places: [
      { category: "spot", name: "Hồ Hoàn Kiếm, Nhà Thờ Lớn & Phố Cổ", price: 0, note: "Tất cả đều nằm gần nhau, đi bộ rất tiện." },
      { category: "spot", name: "Hồ Tây & Chùa Trấn Quốc", price: 0, note: "Đẹp nhất khoảng 16h30 - 18h00." },
      { category: "food", name: "Bún chả & Phở bò Hà Nội", price: 100000, note: "Hương vị thanh ngọt đặc trưng." },
      { category: "food", name: "Cà phê trứng Giảng & Phở cuốn Ngũ Xã", price: 80000, note: "Ngồi nhâm nhi ở ngõ nhỏ Phố Cổ." }
    ]
  },
  {
    id: "cantho",
    name: "Cần Thơ",
    keywords: ["can tho", "mien tay"],
    activities: [
      { time: "05:30", slot: "morning", crowd: "high", title: "Đi thuyền Chợ nổi Cái Răng & ăn hủ tiếu trên sông", location: "Bến Ninh Kiều - Chợ nổi Cái Răng", note: "Đi từ 5h30 sáng chợ mới đông vui và mát trời." },
      { time: "08:30", slot: "morning", crowd: "medium", title: "Tham quan Vườn trái cây & xem cá lóc bay Cồn Sơn", location: "Cồn Sơn, Bình Thủy, Cần Thơ", note: "Tự làm bánh dân gian, ăn trái cây ngay tại vườn." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Thăm Nhà cổ Bình Thủy & Thiền Viện Trúc Lâm", location: "Nhà cổ Bình Thủy, Cần Thơ", note: "Không gian cổ kính rộng rãi, cực thoáng dịp cuối tuần." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa cá lóc nướng trui & bánh xèo miền Tây", location: "Bánh xèo 7 Tới / Vườn sinh thái Cần Thơ", note: "Cuốn cùng rổ rau rừng siêu nhiều loại." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn lẩu mắm / bún cá Cần Thơ & nghỉ trưa", location: "Lẩu mắm Dạ Lý, Cần Thơ", note: "Đậm đà hương vị miền Tây sông nước." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bánh tằm bì & nem nướng Cái Răng", location: "Trung tâm Ninh Kiều, Cần Thơ", note: "Nhẹ bụng, ngon rẻ bất ngờ." },

      { time: "15:00", slot: "afternoon", crowd: "low", title: "Thăm Lò hủ tiếu truyền thống & Vườn ca cao Mười Cương", location: "Vườn ca cao Mười Cương, Phong Điền", note: "Thử uống ca cao tươi và ăn pizza hủ tiếu độc đáo." },
      { time: "16:30", slot: "afternoon", crowd: "medium", title: "Dạo Bến Ninh Kiều & check-in Cầu Đi Bộ", location: "Bến Ninh Kiều, Cần Thơ", note: "Gió sông Hậu mát rượi lúc chiều tà." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Chèo xuồng len rạch dừa nước miệt vườn", location: "Khu du lịch sinh thái Phong Điền, Cần Thơ", note: "Rất mát và yên tĩnh, đậm chất miền Tây." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Ăn vịt nấu chao Thành Giao trứ danh", location: "Hẻm 1 Lý Tự Trọng, Ninh Kiều, Cần Thơ", note: "Đi sớm trước 19h kẻo hết bàn hoặc phải chờ." },
      { time: "19:30", slot: "evening", crowd: "medium", title: "Dạo Chợ đêm Tây Đô & ăn bánh cống, chè bưởi", location: "Chợ đêm Tây Đô, Cần Thơ", note: "Nhiều món ăn vặt miền Tây ngon bổ rẻ." },
      { time: "19:30", slot: "evening", crowd: "low", title: "Ngồi du thuyền ăn tối nghe đờn ca tài tử sông Hậu", location: "Bến Ninh Kiều, Cần Thơ", note: "Lãng mạn, thoáng gió sông về đêm." }
    ],
    places: [
      { category: "spot", name: "Chợ nổi Cái Răng", price: 150000, note: "Đặt tàu nhỏ đi riêng hoặc ghép ngay Bến Ninh Kiều." },
      { category: "spot", name: "Cồn Sơn (Vườn trái cây & Cá lóc bay)", price: 150000, note: "Trải nghiệm đậm chất miệt vườn." },
      { category: "food", name: "Vịt nấu chao Thành Giao & Lẩu mắm", price: 250000, note: "Món ngon trứ danh Cần Thơ." },
      { category: "food", name: "Bánh xèo củ hủ dừa & Bánh cống", price: 100000, note: "Ăn kèm rổ rau rừng siêu nhiều." }
    ]
  },
  {
    id: "tphcm",
    name: "TP. Hồ Chí Minh",
    keywords: ["ho chi minh", "sai gon", "saigon", "tphcm", "hcm"],
    activities: [
      { time: "07:30", slot: "morning", crowd: "medium", title: "Cà phê bệt Nhà Thờ Đức Bà, Bưu Điện & Đường Sách", location: "Quận 1, TP. Hồ Chí Minh", note: "Buổi sáng cuối tuần mát mẻ, dạo Đường Sách rất chill." },
      { time: "08:30", slot: "morning", crowd: "low", title: "Tham quan Dinh Độc Lập & Bảo tàng Mỹ Thuật", location: "Dinh Độc Lập - Bảo tàng Mỹ Thuật, Quận 1", note: "Kiến trúc đẹp, mát mẻ, không quá ồn ào." },
      { time: "08:00", slot: "morning", crowd: "low", title: "Ăn sáng Dimsum & khám phá khu Chợ Lớn", location: "Quận 5, TP. Hồ Chí Minh", note: "Ghé Chùa Bà Thiên Hậu, uống cà phê vợt đổi gió." },

      { time: "12:00", slot: "noon", crowd: "medium", title: "Ăn trưa cơm tấm sườn bì chả Sài Gòn", location: "Cơm tấm Ba Ghiền / Bãi Rác", note: "Đĩa cơm tấm chuẩn vị Sài Gòn." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn trưa & cà phê làm việc/nghỉ mát khu Thảo Điền", location: "Thảo Điền, TP. Thủ Đức", note: "Nhiều quán xinh xắn, không gian thoáng đãng." },
      { time: "12:00", slot: "noon", crowd: "low", title: "Ăn bánh mì chảo / bún thịt nướng & nghỉ trưa", location: "Quận 3 / Quận 1", note: "Gọn nhẹ, tránh nắng gắt giữa trưa." },

      { time: "16:00", slot: "afternoon", crowd: "high", title: "Đi Saigon Waterbus ngắm hoàng hôn sông Sài Gòn", location: "Bến Bạch Đằng, Quận 1", note: "Vé 15k/lượt, cuối tuần nên đặt vé online trước 1-2 ngày." },
      { time: "15:00", slot: "afternoon", crowd: "high", title: "Khám phá Chung cư cà phê 42 Nguyễn Huệ", location: "42 Nguyễn Huệ, Quận 1", note: "Nhiều tiệm cà phê và local brand đẹp." },
      { time: "15:30", slot: "afternoon", crowd: "low", title: "Dạo Công viên bờ sông Sài Gòn / Thảo Cầm Viên", location: "Công viên bờ sông Thủ Thiêm / Thảo Cầm Viên", note: "Cực rộng và nhiều cây xanh, đón gió chiều mát rượi." },

      { time: "19:00", slot: "evening", crowd: "high", title: "Phá đảo phố ẩm thực Hồ Thị Kỷ / phố ốc Vĩnh Khánh", location: "Chợ đêm Hồ Thị Kỷ, Quận 10", note: "Thiên đường ăn vặt đủ món nướng, ốc, trà sữa." },
      { time: "19:30", slot: "evening", crowd: "medium", weekendSpecial: true, title: "Dạo Phố đi bộ Nguyễn Huệ & lên rooftop ngắm thành phố", location: "Phố đi bộ Nguyễn Huệ, Quận 1", note: "Cuối tuần cấm xe rộng rãi, không khí rất náo nhiệt." },
      { time: "19:00", slot: "evening", crowd: "low", title: "Ăn tối ấm cúng & nghe nhạc acoustic Quận 3 / Phú Nhuận", location: "Quận 3 / Phú Nhuận", note: "Không gian riêng tư, tránh cảnh kẹt xe trung tâm." }
    ],
    places: [
      { category: "spot", name: "Saigon Waterbus (Bến Bạch Đằng)", price: 30000, note: "Đi chuyến 16h30 - 17h00 ngắm hoàng hôn cực chill." },
      { category: "spot", name: "Đường Sách & Bảo tàng Mỹ Thuật TP.HCM", price: 30000, note: "Góc chụp ảnh nghệ thuật đẹp." },
      { category: "food", name: "Phố ẩm thực Hồ Thị Kỷ / Vĩnh Khánh", price: 200000, note: "Đủ món ốc, nướng, trà sữa." },
      { category: "food", name: "Cơm tấm / Hủ tiếu mực / Dimsum Chợ Lớn", price: 120000, note: "Dễ ăn cho mọi khung giờ." }
    ]
  }
];

const SuggestState = {
  mode: "itinerary", // "itinerary" | "places"
  selectedDestId: "dalat",
  tripDays: [],
  selectedDayIndex: 0,
  dailyPlan: [], // [{ dateStr, dow, isWeekend, isFri, items: [...] }]
  shuffleSeed: 0
};

// =========================================================
// 1. TIỆN ÍCH NHẬN DIỆN TỈNH THÀNH & NGÀY TRONG TUẦN
// =========================================================

function normalizeVNText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function findGuideByDestination(destText) {
  const norm = normalizeVNText(destText);
  if (!norm) return null;
  return (
    VN_TRAVEL_GUIDES.find((g) => {
      if (normalizeVNText(g.name) === norm) return true;
      return g.keywords.some((kw) => norm.includes(kw));
    }) || null
  );
}

function getGuideById(id) {
  return VN_TRAVEL_GUIDES.find((g) => g.id === id) || VN_TRAVEL_GUIDES[0];
}

function isActivityAlreadyInTrip(title) {
  const normTarget = normalizeVNText(title);
  return (AppState.activities || []).some(
    (a) => normalizeVNText(a.title) === normTarget
  );
}

function isPlaceAlreadySaved(placeName, shortDest) {
  const normBase = normalizeVNText(placeName);
  const normFull = normalizeVNText(`${placeName} (${shortDest})`);
  if (typeof PlacesState === "undefined" || !PlacesState.places) return false;
  return PlacesState.places.some((p) => {
    const n = normalizeVNText(p.name);
    return n === normBase || n === normFull;
  });
}

// =========================================================
// 2. THUẬT TOÁN CHIA LỊCH THÔNG MINH THEO TỪNG NGÀY (KHÔNG TRÙNG)
// =========================================================

function buildSmartDailyPlan(guide, tripDays, shuffleSeed = 0) {
  const daysMeta = tripDays.map((dateStr, idx) => {
    const d = parseDateStr(dateStr);
    const dow = d ? d.getDay() : 1; // 0=CN, 6=T7
    return {
      dayIndex: idx,
      dateStr,
      dow,
      isWeekend: dow === 0 || dow === 6,
      isFri: dow === 5,
      items: []
    };
  });

  const pool = guide.activities.map((act, idx) => ({
    ...act,
    _idx: idx,
    _alreadyInTrip: isActivityAlreadyInTrip(act.title)
  }));

  const usedIdx = new Set();

  function scoreActivityForDay(act, day) {
    let score = 0;

    // Ưu tiên hoạt động chưa có trong lịch trình của chuyến
    if (act._alreadyInTrip) score -= 80;

    const isEarlyMorning = act.time && act.time < "07:15";

    if (day.isWeekend) {
      // Cuối tuần (T7, CN): ưu tiên sự kiện cuối tuần, điểm thoáng/ít đông hoặc đi rất sớm
      if (act.weekendSpecial) score += 65;
      if (act.crowd === "low") score += 40;
      else if (act.crowd === "medium") score += 15;
      else if (act.crowd === "high") score += isEarlyMorning ? 12 : -25;
    } else {
      // Ngày thường (T2-T6): tận dụng vắng để đi điểm hot
      if (act.weekendSpecial) {
        score += day.isFri && act.slot === "evening" ? 55 : -90;
      }
      if (act.crowd === "high") score += 40;
      else if (act.crowd === "medium") score += 15;
      else if (act.crowd === "low") score += 0;
    }

    // Xoay thứ tự mượt khi bấm "Đổi gợi ý"
    const rotated = (act._idx + shuffleSeed * 3 + day.dayIndex) % Math.max(1, pool.length);
    score += (pool.length - rotated) * 0.2;

    return score;
  }

  // Phân bổ từng khung giờ (Sáng -> Trưa -> Chiều -> Tối) để không ngày nào bị trùng
  SLOT_ORDER.forEach((slot) => {
    const slotCandidates = pool.filter((a) => a.slot === slot);

    // Ưu tiên chọn trước cho các ngày cuối tuần (lấy điểm né đông & sự kiện cuối tuần)
    // rồi đến ngày thường (lấy điểm hot), đảm bảo công bằng nếu có nhiều ngày
    const dayOrder = [...daysMeta].sort((a, b) => {
      if (a.isWeekend !== b.isWeekend) return a.isWeekend ? -1 : 1;
      return a.dayIndex - b.dayIndex;
    });

    dayOrder.forEach((day) => {
      const available = slotCandidates.filter((a) => !usedIdx.has(a._idx));
      if (available.length === 0) return;

      available.sort((a, b) => scoreActivityForDay(b, day) - scoreActivityForDay(a, day));
      const best = available[0];

      // Nếu là sự kiện chỉ có cuối tuần mà rơi vào T2-T5 thì bỏ qua, chọn món khác (nếu có)
      let chosen = best;
      if (chosen.weekendSpecial && !day.isWeekend && !(day.isFri && slot === "evening")) {
        const nonSpecial = available.find((a) => !a.weekendSpecial);
        if (nonSpecial) chosen = nonSpecial;
      }

      usedIdx.add(chosen._idx);
      day.items.push(chosen);
    });
  });

  // Nếu còn dư hoạt động chưa dùng (vd chuyến 4 ngày, địa điểm có 13 hoạt động),
  // ưu tiên lấp vào ngày đang có ít hoạt động nhất (vẫn giữ tuyệt đối không trùng!)
  const leftovers = pool.filter((a) => !usedIdx.has(a._idx));
  leftovers.forEach((act) => {
    const sortedDays = [...daysMeta].sort((a, b) => a.items.length - b.items.length);
    const targetDay = sortedDays.find((d) => {
      if (act.weekendSpecial && !d.isWeekend && !(d.isFri && act.slot === "evening")) return false;
      return !d.items.some((it) => it.slot === act.slot);
    });
    if (targetDay) {
      usedIdx.add(act._idx);
      targetDay.items.push(act);
    }
  });

  // Sắp xếp lại theo giờ trong từng ngày
  daysMeta.forEach((day) => {
    day.items.sort((a, b) => (a.time || "").localeCompare(b.time || ""));
  });

  return daysMeta;
}

function getCrowdBadgeHtml(act, dayInfo) {
  if (act.weekendSpecial) {
    return `<span class="crowd-pill special"><i class="fa-solid fa-star"></i> Chỉ có cuối tuần</span>`;
  }
  if (dayInfo.isWeekend) {
    if (act.crowd === "low") {
      return `<span class="crowd-pill low"><i class="fa-solid fa-leaf"></i> Thoáng · Né đông</span>`;
    }
    if (act.crowd === "high") {
      const tip = act.time < "07:15" ? "Đi sớm né đông" : "Cuối tuần đông · Đi sớm";
      return `<span class="crowd-pill warn"><i class="fa-solid fa-users"></i> ${tip}</span>`;
    }
    return `<span class="crowd-pill medium"><i class="fa-solid fa-circle-check"></i> Phù hợp cuối tuần</span>`;
  } else {
    if (act.crowd === "high") {
      return `<span class="crowd-pill hot"><i class="fa-solid fa-fire"></i> Điểm hot · Ngày thường vắng</span>`;
    }
    if (act.crowd === "low") {
      return `<span class="crowd-pill low"><i class="fa-solid fa-leaf"></i> Yên tĩnh · Chill</span>`;
    }
    return `<span class="crowd-pill medium"><i class="fa-solid fa-circle-check"></i> Vừa phải</span>`;
  }
}

// =========================================================
// 3. CHỌN TRỰC TIẾP TỈNH THÀNH TRONG FORM CHUYẾN ĐI
// =========================================================

function setupTripDestinationPicker() {
  const destInput = document.getElementById("trip-destination");
  if (!destInput || document.getElementById("trip-destination-preset")) return;

  const select = document.createElement("select");
  select.id = "trip-destination-preset";
  select.className = "dest-preset-select";
  select.setAttribute("aria-label", "Chọn nhanh tỉnh thành");

  select.innerHTML = [
    `<option value="">-- Chọn nhanh tỉnh thành / điểm du lịch --</option>`,
    ...VN_TRAVEL_GUIDES.map(
      (g) => `<option value="${escapeHtml(g.name)}">${escapeHtml(g.name)}</option>`
    ),
    `<option value="__OTHER__">Khác (tự nhập ở ô bên dưới)...</option>`
  ].join("");

  destInput.parentNode.insertBefore(select, destInput);

  select.addEventListener("change", () => {
    if (select.value === "__OTHER__") {
      destInput.value = "";
      destInput.focus();
    } else if (select.value) {
      destInput.value = select.value;
    }
  });

  destInput.addEventListener("input", () => {
    const matched = VN_TRAVEL_GUIDES.find((g) => g.name === destInput.value.trim());
    if (matched) {
      select.value = matched.name;
    } else if (destInput.value.trim() !== "") {
      select.value = "__OTHER__";
    } else {
      select.value = "";
    }
  });
}

function syncTripDestinationPickerValue() {
  const destInput = document.getElementById("trip-destination");
  const select = document.getElementById("trip-destination-preset");
  if (!destInput || !select) return;

  const val = destInput.value.trim();
  if (!val) {
    select.value = "";
    return;
  }
  const exact = VN_TRAVEL_GUIDES.find((g) => g.name === val);
  if (exact) {
    select.value = exact.name;
  } else {
    const fuzzy = findGuideByDestination(val);
    select.value = fuzzy && normalizeVNText(fuzzy.name) === normalizeVNText(val) ? fuzzy.name : "__OTHER__";
  }
}

// =========================================================
// 4. TẠO MODAL GỢI Ý & NÚT BẤM TRÊN GIAO DIỆN
// =========================================================

function injectSuggestModal() {
  if (document.getElementById("suggest-modal")) return;

  const modal = document.createElement("div");
  modal.id = "suggest-modal";
  modal.className = "modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  const destOptions = VN_TRAVEL_GUIDES.map(
    (g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`
  ).join("");

  modal.innerHTML = `
    <div class="modal-backdrop" data-close-suggest="true"></div>
    <div class="modal-box modal-lg">
      <div class="modal-header">
        <h3 id="suggest-modal-title"><i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý du lịch</h3>
        <button type="button" class="icon-btn" data-close-suggest="true">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="suggest-controls" id="suggest-controls-bar">
        <div class="form-group">
          <label for="suggest-dest-select">Chọn tỉnh thành / điểm đến</label>
          <select id="suggest-dest-select">${destOptions}</select>
        </div>

        <div class="form-group" id="suggest-target-group">
          <label for="suggest-target-select" id="suggest-target-label">Lưu thẻ vào</label>
          <select id="suggest-target-select"></select>
        </div>
      </div>

      <!-- Thanh chọn từng ngày (chỉ hiện ở chế độ Lịch trình) -->
      <div id="suggest-day-tabs-wrap" class="suggest-day-tabs-wrap hidden">
        <div id="suggest-day-tabs" class="suggest-day-tabs"></div>
        <div id="suggest-day-banner" class="suggest-day-banner"></div>
      </div>

      <div class="suggest-quick-explore">
        <span class="explore-label"><i class="fa-solid fa-magnifying-glass"></i> Tìm quán mới trend (mở nhanh):</span>
        <div id="suggest-external-links" class="explore-links"></div>
      </div>

      <div id="suggest-items-list" class="suggest-items-list"></div>

      <div class="modal-actions">
        <button type="button" class="btn btn-soft" data-close-suggest="true">Đóng</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-close-suggest]").forEach((el) => {
    el.addEventListener("click", () => closeModal("suggest-modal"));
  });

  document.getElementById("suggest-dest-select").addEventListener("change", (e) => {
    SuggestState.selectedDestId = e.target.value;
    SuggestState.shuffleSeed = 0;
    if (SuggestState.mode === "itinerary") {
      rebuildPlanAndRender();
    } else {
      renderSuggestModalContent();
    }
  });

  // Chọn tab Ngày 1 / Ngày 2 / Ngày 3...
  document.getElementById("suggest-day-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-suggest-day-idx]");
    if (!tab) return;
    SuggestState.selectedDayIndex = Number(tab.dataset.suggestDayIdx);
    renderSuggestModalContent();
  });

  // Nút Thêm cả ngày & Đổi gợi ý
  document.getElementById("suggest-day-banner").addEventListener("click", (e) => {
    if (e.target.closest("#suggest-add-all-day-btn")) {
      handleAddWholeDaySuggested(e.target.closest("#suggest-add-all-day-btn"));
      return;
    }
    if (e.target.closest("#suggest-shuffle-btn")) {
      SuggestState.shuffleSeed++;
      rebuildPlanAndRender();
      showToast("Đã xoay sang bộ gợi ý khác (vẫn không trùng giữa các ngày)!", "info");
    }
  });

  // Nút thêm từng hoạt động / lưu từng thẻ địa điểm
  document.getElementById("suggest-items-list").addEventListener("click", (e) => {
    const addActBtn = e.target.closest("[data-add-suggest-act-idx]");
    if (addActBtn) {
      const poolIdx = Number(addActBtn.dataset.addSuggestActIdx);
      handleAddSuggestedActivity(poolIdx, addActBtn);
      return;
    }

    const addPlaceBtn = e.target.closest("[data-add-suggest-place]");
    if (addPlaceBtn) {
      const idx = Number(addPlaceBtn.dataset.addSuggestPlace);
      handleAddSuggestedPlace(idx, addPlaceBtn);
    }
  });
}

function injectItinerarySuggestButton() {
  const addActBtn = document.getElementById("add-activity-btn");
  if (!addActBtn || document.getElementById("open-suggest-itinerary-btn")) return;

  const wrapper = document.createElement("div");
  wrapper.className = "timeline-action-group";
  addActBtn.parentNode.insertBefore(wrapper, addActBtn);

  const suggestBtn = document.createElement("button");
  suggestBtn.type = "button";
  suggestBtn.id = "open-suggest-itinerary-btn";
  suggestBtn.className = "btn btn-soft btn-sm";
  suggestBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý theo ngày`;
  suggestBtn.addEventListener("click", () => openSuggestModal("itinerary"));

  wrapper.appendChild(suggestBtn);
  wrapper.appendChild(addActBtn);
}

function injectPlacesSuggestButton() {
  const addPlaceBtn = document.getElementById("add-place-btn");
  if (!addPlaceBtn || document.getElementById("open-suggest-places-btn")) return;

  const suggestBtn = document.createElement("button");
  suggestBtn.type = "button";
  suggestBtn.id = "open-suggest-places-btn";
  suggestBtn.className = "btn btn-soft";
  suggestBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý ăn chơi`;
  suggestBtn.addEventListener("click", () => openSuggestModal("places"));

  addPlaceBtn.parentNode.insertBefore(suggestBtn, addPlaceBtn);
}

// =========================================================
// 5. MỞ MODAL & HIỂN THỊ GỢI Ý TỪNG NGÀY / ĐỊA ĐIỂM
// =========================================================

function openSuggestModal(mode) {
  SuggestState.mode = mode;
  SuggestState.shuffleSeed = 0;

  const titleEl = document.getElementById("suggest-modal-title");
  const targetGroup = document.getElementById("suggest-target-group");
  const controlsBar = document.getElementById("suggest-controls-bar");
  const targetSelect = document.getElementById("suggest-target-select");
  const destSelect = document.getElementById("suggest-dest-select");
  const dayTabsWrap = document.getElementById("suggest-day-tabs-wrap");

  let detectedGuide = null;

  if (mode === "itinerary") {
    const trip = (AppState.trips || []).find((t) => t.id === AppState.selectedTripId);
    if (!trip) {
      showToast("Hãy chọn một chuyến đi trước nhé!", "error");
      return;
    }

    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý từng ngày — ${escapeHtml(trip.name)}`;
    targetGroup.classList.add("hidden");
    controlsBar.classList.add("single-col");
    dayTabsWrap.classList.remove("hidden");

    const days = getDateRange(trip.startDate, trip.endDate);
    SuggestState.tripDays = days.length > 0 ? days : [trip.startDate];

    // Nếu đang lọc sẵn 1 ngày ở ngoài thì mở đúng tab ngày đó
    const matchIdx = SuggestState.tripDays.indexOf(AppState.selectedDayFilter);
    SuggestState.selectedDayIndex = matchIdx >= 0 ? matchIdx : 0;

    detectedGuide = findGuideByDestination(trip.destination) || findGuideByDestination(trip.name);
  } else {
    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý quán ngon &amp; nơi đi chơi`;
    targetGroup.classList.remove("hidden");
    controlsBar.classList.remove("single-col");
    dayTabsWrap.classList.add("hidden");

    const trips = AppState.trips || [];
    targetSelect.innerHTML = [
      `<option value="">Danh sách muốn đi (chưa gắn chuyến)</option>`,
      ...trips.map(
        (t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${formatDateShortVN(t.startDate)})</option>`
      )
    ].join("");

    if (
      typeof PlacesState !== "undefined" &&
      PlacesState.tripFilter &&
      PlacesState.tripFilter !== "ALL" &&
      PlacesState.tripFilter !== "WISHLIST"
    ) {
      targetSelect.value = PlacesState.tripFilter;
      const activeTrip = trips.find((t) => t.id === PlacesState.tripFilter);
      if (activeTrip) {
        detectedGuide = findGuideByDestination(activeTrip.destination) || findGuideByDestination(activeTrip.name);
      }
    } else if (AppState.selectedTripId) {
      const currentTrip = trips.find((t) => t.id === AppState.selectedTripId);
      if (currentTrip) {
        detectedGuide = findGuideByDestination(currentTrip.destination);
      }
    }
  }

  if (detectedGuide) {
    SuggestState.selectedDestId = detectedGuide.id;
  }
  destSelect.value = SuggestState.selectedDestId;

  if (mode === "itinerary") {
    rebuildPlanAndRender();
  } else {
    renderSuggestModalContent();
  }
  openModal("suggest-modal");
}

function rebuildPlanAndRender() {
  const guide = getGuideById(SuggestState.selectedDestId);
  SuggestState.dailyPlan = buildSmartDailyPlan(
    guide,
    SuggestState.tripDays,
    SuggestState.shuffleSeed
  );
  if (SuggestState.selectedDayIndex >= SuggestState.dailyPlan.length) {
    SuggestState.selectedDayIndex = 0;
  }
  renderSuggestModalContent();
}

function renderSuggestModalContent() {
  const guide = getGuideById(SuggestState.selectedDestId);
  const linksEl = document.getElementById("suggest-external-links");
  const listEl = document.getElementById("suggest-items-list");

  const shortName = guide.name.split(",")[0].trim();
  const mapsFoodUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("quán ăn ngon " + shortName)}`;
  const tiktokUrl = `https://www.tiktok.com/search?q=${encodeURIComponent("review ăn chơi " + shortName)}`;
  const mapsStayUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("homestay đẹp " + shortName)}`;

  linksEl.innerHTML = `
    <a href="${mapsFoodUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip">
      <i class="fa-solid fa-utensils"></i> Quán ngon trên Maps
    </a>
    <a href="${tiktokUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip tiktok">
      <i class="fa-brands fa-tiktok"></i> Review trên TikTok
    </a>
    <a href="${mapsStayUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip">
      <i class="fa-solid fa-house-chimney"></i> Homestay trên Maps
    </a>
  `;

  if (SuggestState.mode === "itinerary") {
    renderItineraryDaySuggest(guide);
  } else {
    renderPlacesSuggest(guide, shortName);
  }
}

function renderItineraryDaySuggest(guide) {
  const tabsEl = document.getElementById("suggest-day-tabs");
  const bannerEl = document.getElementById("suggest-day-banner");
  const listEl = document.getElementById("suggest-items-list");

  // Render các tab Ngày 1, Ngày 2, Ngày 3...
  tabsEl.innerHTML = SuggestState.dailyPlan
    .map((day, idx) => {
      const isActive = idx === SuggestState.selectedDayIndex ? "active" : "";
      const wkClass = day.isWeekend ? "is-weekend" : "is-weekday";
      const wkTag = day.isWeekend ? "Cuối tuần" : "Ngày thường";
      return `
        <button type="button" class="suggest-day-tab ${isActive} ${wkClass}" data-suggest-day-idx="${idx}">
          <span class="sdt-top">Ngày ${idx + 1} · ${WEEKDAY_SHORT[day.dow]} (${formatDateShortVN(day.dateStr)})</span>
          <span class="sdt-sub">${wkTag} · ${day.items.length} mục</span>
        </button>
      `;
    })
    .join("");

  const currentDay = SuggestState.dailyPlan[SuggestState.selectedDayIndex];
  if (!currentDay) {
    bannerEl.innerHTML = "";
    listEl.innerHTML = "";
    return;
  }

  const unaddedCount = currentDay.items.filter((it) => !isActivityAlreadyInTrip(it.title)).length;
  const dayReason = currentDay.isWeekend
    ? `<strong>${WEEKDAY_FULL[currentDay.dow]} (Cuối tuần — dễ đông):</strong> Đã ưu tiên điểm thoáng/chill hoặc đi sớm né đám đông, không trùng các ngày khác.`
    : `<strong>${WEEKDAY_FULL[currentDay.dow]} (Ngày thường — vắng hơn):</strong> Đã ưu tiên xếp các điểm hot dễ đông vào hôm nay để hai đứa đi thoải mái.`;

  bannerEl.innerHTML = `
    <div class="sdb-text">
      <i class="fa-solid ${currentDay.isWeekend ? "fa-leaf" : "fa-bolt"}"></i>
      <span>${dayReason}</span>
    </div>
    <div class="sdb-actions">
      <button type="button" id="suggest-shuffle-btn" class="btn btn-soft btn-sm" title="Xoay sang bộ gợi ý khác">
        <i class="fa-solid fa-shuffle"></i> Đổi gợi ý
      </button>
      ${
        currentDay.items.length > 0
          ? `<button type="button" id="suggest-add-all-day-btn" class="btn btn-primary btn-sm" ${unaddedCount === 0 ? "disabled" : ""}>
               <i class="fa-solid fa-layer-group"></i> ${unaddedCount === 0 ? "Đã thêm đủ ngày này" : `Thêm cả ngày (${unaddedCount})`}
             </button>`
          : ""
      }
    </div>
  `;

  if (currentDay.items.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state small">
        <p>Tất cả <strong>${guide.activities.length} hoạt động nổi bật</strong> của ${escapeHtml(guide.name)} đã được chia đều cho các ngày trước (không lặp lại).<br>Ngày này hai đứa có thể nghỉ ngơi tự do, mua quà hoặc bấm tìm quán mới trên Maps/TikTok ở trên nhé!</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = currentDay.items
    .map((act) => {
      const added = isActivityAlreadyInTrip(act.title);
      const slotLabel = SLOT_LABELS[act.slot] || "";
      return `
        <div class="suggest-item ${added ? "is-added" : ""}">
          <div class="suggest-item-info">
            <div class="suggest-item-top">
              <span class="time-pill">${escapeHtml(act.time)} · ${slotLabel}</span>
              ${getCrowdBadgeHtml(act, currentDay)}
            </div>
            <div class="suggest-item-title">${escapeHtml(act.title)}</div>
            <div class="suggest-item-sub">
              <i class="fa-solid fa-location-dot"></i> ${escapeHtml(act.location)}
            </div>
            <div class="suggest-item-note">${escapeHtml(act.note)}</div>
          </div>
          <button
            type="button"
            class="btn ${added ? "btn-soft" : "btn-primary"} btn-sm suggest-add-btn"
            data-add-suggest-act-idx="${act._idx}"
            ${added ? "disabled" : ""}
          >
            <i class="fa-solid ${added ? "fa-check" : "fa-plus"}"></i> ${added ? "Đã có trong lịch" : "Thêm"}
          </button>
        </div>
      `;
    })
    .join("");
}

function renderPlacesSuggest(guide, shortName) {
  const listEl = document.getElementById("suggest-items-list");
  const catLabels = {
    rental: "Thuê xe",
    homestay: "Homestay",
    food: "Quán ăn",
    spot: "Địa điểm"
  };

  listEl.innerHTML = guide.places
    .map((p, idx) => {
      const saved = isPlaceAlreadySaved(p.name, shortName);
      const priceText = p.price > 0 ? `${new Intl.NumberFormat("vi-VN").format(p.price)} ₫` : "Miễn phí / Tùy chọn";
      return `
        <div class="suggest-item ${saved ? "is-added" : ""}">
          <div class="suggest-item-info">
            <div class="suggest-item-top">
              <span class="badge badge-upcoming">${catLabels[p.category] || "Địa điểm"}</span>
              <span class="suggest-item-title">${escapeHtml(p.name)}</span>
            </div>
            <div class="suggest-item-sub">
              <i class="fa-solid fa-tag"></i> Tham khảo: ${priceText}
            </div>
            <div class="suggest-item-note">${escapeHtml(p.note)}</div>
          </div>
          <button
            type="button"
            class="btn ${saved ? "btn-soft" : "btn-primary"} btn-sm suggest-add-btn"
            data-add-suggest-place="${idx}"
            ${saved ? "disabled" : ""}
          >
            <i class="fa-solid ${saved ? "fa-check" : "fa-bookmark"}"></i> ${saved ? "Đã lưu" : "Lưu thẻ"}
          </button>
        </div>
      `;
    })
    .join("");
}

// =========================================================
// 6. LƯU 1 HOẠT ĐỘNG / THÊM TRỌN 1 NGÀY / LƯU THẺ ĐỊA ĐIỂM
// =========================================================

async function handleAddSuggestedActivity(poolIdx, btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể thêm hoạt động lúc này.", "error");
    return;
  }
  if (!AppState.selectedTripId || !db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const act = guide.activities[poolIdx];
  const currentDay = SuggestState.dailyPlan[SuggestState.selectedDayIndex];
  if (!act || !currentDay) return;

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    await db
      .collection("trips")
      .doc(AppState.selectedTripId)
      .collection("activities")
      .add({
        date: currentDay.dateStr,
        startTime: act.time,
        title: act.title,
        location: act.location,
        note: act.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

    btn.classList.remove("btn-primary");
    btn.classList.add("btn-soft");
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Đã có trong lịch`;
    showToast(`Đã thêm "${act.title}" vào Ngày ${SuggestState.selectedDayIndex + 1}!`, "success");
    setTimeout(() => renderSuggestModalContent(), 250);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-plus"></i> Thêm`;
    showToast(translateFirebaseError(err), "error");
  }
}

async function handleAddWholeDaySuggested(btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể thêm lịch trình lúc này.", "error");
    return;
  }
  if (!AppState.selectedTripId || !db) return;

  const currentDay = SuggestState.dailyPlan[SuggestState.selectedDayIndex];
  if (!currentDay) return;

  const toAdd = currentDay.items.filter((act) => !isActivityAlreadyInTrip(act.title));
  if (toAdd.length === 0) {
    showToast("Các hoạt động gợi ý ngày này đã có đủ trong lịch rồi!", "info");
    return;
  }

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang thêm...`;

  try {
    const colRef = db.collection("trips").doc(AppState.selectedTripId).collection("activities");
    const batch = db.batch();
    toAdd.forEach((act) => {
      const docRef = colRef.doc();
      batch.set(docRef, {
        date: currentDay.dateStr,
        startTime: act.time,
        title: act.title,
        location: act.location,
        note: act.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    });
    await batch.commit();

    showToast(`Đã thêm trọn ${toAdd.length} hoạt động cho Ngày ${SuggestState.selectedDayIndex + 1}! 🌊`, "success");
    setTimeout(() => renderSuggestModalContent(), 250);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-layer-group"></i> Thêm cả ngày`;
    showToast(translateFirebaseError(err), "error");
  }
}

async function handleAddSuggestedPlace(idx, btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu địa điểm lúc này.", "error");
    return;
  }
  if (!db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const p = guide.places[idx];
  const targetTripId = document.getElementById("suggest-target-select").value || "";
  if (!p) return;

  const shortName = guide.name.split(",")[0].trim();
  const autoMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + " " + shortName)}`;

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    await db.collection("places").add({
      tripId: targetTripId,
      category: p.category,
      status: "watching",
      name: `${p.name} (${shortName})`,
      price: Number(p.price) || 0,
      phone: "",
      rating: 0,
      imageUrl: "",
      mapsUrl: autoMapsUrl,
      reviewUrl: "",
      note: p.note,
      reviewNote: "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    btn.classList.remove("btn-primary");
    btn.classList.add("btn-soft");
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Đã lưu`;
    showToast(`Đã lưu "${p.name}" vào tab Địa điểm!`, "success");
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-bookmark"></i> Lưu thẻ`;
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 7. TỰ ĐỘNG GẮN VÀO GIAO DIỆN HIỆN CÓ (KHÔNG SỬA app.js)
// =========================================================

if (typeof window.renderTripDetail === "function" && !window._suggestDetailWrapped) {
  window._suggestDetailWrapped = true;
  const _origRenderTripDetail = window.renderTripDetail;
  window.renderTripDetail = function () {
    _origRenderTripDetail();
    injectItinerarySuggestButton();
  };
}

if (typeof window.openTripModal === "function" && !window._suggestTripModalWrapped) {
  window._suggestTripModalWrapped = true;
  const _origOpenTripModal = window.openTripModal;
  window.openTripModal = function (trip = null, prefillDate = "") {
    _origOpenTripModal(trip, prefillDate);
    syncTripDestinationPickerValue();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  setupTripDestinationPicker();
  injectSuggestModal();
  injectPlacesSuggestButton();
  injectItinerarySuggestButton();
});
