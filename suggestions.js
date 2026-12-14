// =========================================================
// CẢI TIẾN: CHỌN TỈNH THÀNH & GỢI Ý LỊCH TRÌNH / ĐỊA ĐIỂM (suggestions.js)
// =========================================================

const VN_TRAVEL_GUIDES = [
  {
    id: "dalat",
    name: "Đà Lạt, Lâm Đồng",
    keywords: ["da lat", "dalat", "lam dong"],
    activities: [
      { time: "05:00", title: "Săn mây sáng sớm", location: "Đồi chè Cầu Đất, Đà Lạt", note: "Đi sớm trước 5h30, mang áo khoác ấm." },
      { time: "07:30", title: "Ăn sáng bánh ướt lòng gà", location: "Bánh ướt lòng gà Đà Lạt", note: "Món đặc sản nóng hổi hợp trời lạnh." },
      { time: "09:30", title: "Cà phê sáng ngắm đồi thông", location: "Túi Mơ To / Tiệm cà phê Bình Minh Ơi, Đà Lạt", note: "Chụp ảnh buổi sáng nắng trong đẹp nhất." },
      { time: "14:30", title: "Đạp vịt & dạo quanh hồ", location: "Hồ Xuân Hương, Đà Lạt", note: "Đi chiều mát rất chill, ghé ăn bánh tráng nướng." },
      { time: "16:30", title: "Ngắm hoàng hôn thung lũng đèn", location: "Xóm Lèo, Trại Mát, Đà Lạt", note: "Ngồi uống trà nóng xem đèn nhà lồng lên." },
      { time: "19:00", title: "Ăn lẩu gà lá é & dạo Chợ đêm", location: "Chợ đêm Đà Lạt", note: "Nhớ uống sữa đậu nành nóng và mua dâu." }
    ],
    places: [
      { category: "spot", name: "Đồi chè Cầu Đất (Săn mây)", price: 0, note: "Đi sớm 5h00 - 6h30 để săn mây đẹp." },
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
      { time: "07:30", title: "Ăn sáng bún cá sứa Nha Trang", location: "Bún cá Nha Trang", note: "Nước dùng thanh, chả cá thơm." },
      { time: "08:30", title: "Đi cáp treo & vui chơi VinWonders", location: "VinWonders Nha Trang (Vinpearl)", note: "Chơi nguyên ngày, nhớ ở lại xem Tata Show buổi tối." },
      { time: "08:30", title: "Đi tour 3 đảo lặn ngắm san hô", location: "Cảng Vĩnh Trường - Hòn Mun - Hòn Tằm", note: "Mang đồ bơi, kem chống nắng, túi chống nước." },
      { time: "15:00", title: "Tắm bùn khoáng nóng thư giãn", location: "I-Resort Nha Trang", note: "Rất đã sau khi đi biển về." },
      { time: "17:00", title: "Tham quan Tháp Bà & ngắm biển", location: "Tháp Bà Ponagar, Nha Trang", note: "Chụp ảnh kiến trúc Chăm cổ kính." },
      { time: "19:30", title: "Ăn nem nướng Ninh Hòa & hải sản", location: "Đường Trần Phú / Chợ đêm Nha Trang", note: "Dạo biển đêm mát rượi." }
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
      { time: "07:00", title: "Ăn sáng bánh khọt giòn rụm", location: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", note: "Đi sớm cuối tuần kẻo đông." },
      { time: "09:00", title: "Leo tượng Chúa Kitô & Hải đăng", location: "Ngọn Hải Đăng Vũng Tàu", note: "Đường lên hải đăng nhớ ăn yaourt cô Tiên & trứng lòng đào." },
      { time: "15:30", title: "Tắm biển Bãi Sau & check-in Mũi Nghinh Phong", location: "Mũi Nghinh Phong, Vũng Tàu", note: "Chụp ảnh Cổng Trời hướng ra biển." },
      { time: "17:00", title: "Ngắm hoàng hôn quán cà phê sát biển", location: "Đường Trần Phú, Bãi Dâu, Vũng Tàu", note: "Ngồi đón gió biển cực kỳ thư giãn." },
      { time: "19:30", title: "Ăn lẩu cá đuối & dạo chợ đêm hải sản", location: "Lẩu cá đuối Trương Công Định, Vũng Tàu", note: "Bắt buộc phải thử khi đi Vũng Tàu." }
    ],
    places: [
      { category: "spot", name: "Ngọn Hải Đăng & Yaourt Cô Tiên", price: 50000, note: "Góc nhìn toàn cảnh thành phố biển." },
      { category: "spot", name: "Mũi Nghinh Phong & Đồi Con Heo", price: 0, note: "Đẹp nhất lúc sáng sớm hoặc sau 16h." },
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
      { time: "08:00", title: "Ăn sáng bún quậy Kiến Xây", location: "Bún quậy Kiến Xây, Dương Đông", note: "Tự pha nước chấm tắc ớt cực cuốn." },
      { time: "09:00", title: "Đi cáp treo Hòn Thơm & tour Cano 3 đảo", location: "Ga Ánh Dương - Thị trấn Hoàng Hôn", note: "Cáp treo vượt biển dài nhất thế giới." },
      { time: "16:30", title: "Ngắm hoàng hôn Cầu Hôn & Thị trấn Hoàng Hôn", location: "Sunset Town, Phú Quốc", note: "Tối có show pháo hoa rất lãng mạn." },
      { time: "09:30", title: "Khám phá VinWonders / Safari Bắc Đảo", location: "Vinpearl Safari Phú Quốc", note: "Đi buổi sáng thú hoạt động nhiều và mát." },
      { time: "19:00", title: "Dạo Chợ đêm Phú Quốc & ăn gỏi cá trích", location: "Chợ đêm Dương Đông, Phú Quốc", note: "Thử kem cuộn, đậu phộng rang nhiều vị." }
    ],
    places: [
      { category: "spot", name: "Thị trấn Hoàng Hôn & Cầu Hôn (Kiss Bridge)", price: 100000, note: "Đi từ 16h30 để kịp hoàng hôn và pháo hoa." },
      { category: "spot", name: "Cáp treo Hòn Thơm & Công viên nước Aquatopia", price: 650000, note: "Có combo kèm buffet trưa rất tiện." },
      { category: "spot", name: "Bãi Sao / Bãi Khem", price: 0, note: "Cát trắng mịn, nước trong xanh." },
      { category: "food", name: "Bún quậy Kiến Xây & Gỏi cá trích", price: 150000, note: "Món đặc trưng chỉ Phú Quốc mới đúng vị." },
      { category: "food", name: "Làng chài Hàm Ninh (Ghẹ hấp)", price: 450000, note: "Ăn ghẹ tươi ngay nhà bè trên biển." }
    ]
  },
  {
    id: "danang",
    name: "Đà Nẵng",
    keywords: ["da nang", "danang"],
    activities: [
      { time: "06:00", title: "Tắm biển đón bình minh Mỹ Khê", location: "Bãi biển Mỹ Khê, Đà Nẵng", note: "Nước sạch, sóng êm buổi sáng." },
      { time: "08:00", title: "Tham quan Bà Nà Hills & Cầu Vàng", location: "Sun World Ba Na Hills, Đà Nẵng", note: "Đi sớm để chụp Cầu Vàng ít người." },
      { time: "15:30", title: "Chạy xe lên Bán đảo Sơn Trà & Chùa Linh Ứng", location: "Chùa Linh Ứng, Bán đảo Sơn Trà", note: "Chú ý đi xe số cho an toàn nếu lên đỉnh Bàn Cờ." },
      { time: "18:30", title: "Ăn mì Quảng & bánh tráng cuốn thịt heo", location: "Trung tâm Đà Nẵng", note: "Nhớ thử thêm kem bơ Chợ Bắc Mỹ An." },
      { time: "21:00", title: "Xem Cầu Rồng phun lửa & phun nước", location: "Cầu Rồng, Đà Nẵng", note: "Chỉ phun lúc 21h00 tối Thứ 6, Thứ 7 và Chủ Nhật." }
    ],
    places: [
      { category: "spot", name: "Bà Nà Hills & Cầu Vàng", price: 900000, note: "Nên dành trọn 1 ngày." },
      { category: "spot", name: "Bán đảo Sơn Trà & Chùa Linh Ứng", price: 0, note: "View biển từ trên cao cực đẹp." },
      { category: "spot", name: "Ngũ Hành Sơn", price: 40000, note: "Tiện đường đi từ Đà Nẵng sang Hội An." },
      { category: "food", name: "Mì Quảng & Bánh tráng cuốn thịt heo 2 đầu da", price: 150000, note: "Đặc sản Đà Nẵng dễ ăn." },
      { category: "food", name: "Chợ Cồn / Chợ Bắc Mỹ An (Kem bơ)", price: 60000, note: "Thiên đường ăn vặt giá sinh viên." }
    ]
  },
  {
    id: "hoian",
    name: "Hội An, Quảng Nam",
    keywords: ["hoi an", "quang nam"],
    activities: [
      { time: "08:30", title: "Đi thuyền thúng Rừng Dừa Bảy Mẫu", location: "Rừng Dừa Bảy Mẫu, Hội An", note: "Trải nghiệm múa thúng vui nhộn." },
      { time: "15:00", title: "Dạo Phố cổ & uống nước Mót thảo mộc", location: "Phố cổ Hội An", note: "Ngồi cà phê tầng thượng ngắm mái ngói vàng." },
      { time: "17:30", title: "Ăn cao lầu & bánh mì Phượng / Madam Khánh", location: "Phố cổ Hội An", note: "Ăn xong vừa kịp lúc phố lên đèn." },
      { time: "19:00", title: "Đi thuyền thả hoa đăng trên sông Hoài", location: "Sông Hoài, Hội An", note: "Rất lãng mạn cho hai đứa chụp ảnh." }
    ],
    places: [
      { category: "spot", name: "Phố cổ Hội An & Chùa Cầu", price: 80000, note: "Đẹp nhất từ 16h chiều đến tối." },
      { category: "spot", name: "Rừng Dừa Bảy Mẫu", price: 150000, note: "Đi sáng hoặc đầu giờ chiều cho mát." },
      { category: "food", name: "Cơm gà Bà Buội & Cao lầu Hội An", price: 120000, note: "Nên đi trước giờ cao điểm." },
      { category: "food", name: "Nước Mót & Bánh mì Hội An", price: 50000, note: "Vừa đi dạo vừa uống rất thanh mát." }
    ]
  },
  {
    id: "phanthiet",
    name: "Phan Thiết - Mũi Né, Bình Thuận",
    keywords: ["phan thiet", "mui ne", "binh thuan"],
    activities: [
      { time: "05:00", title: "Đi xe Jeep đón bình minh Bàu Trắng", location: "Đồi cát Bàu Trắng, Mũi Né", note: "Check-in cung đường đôi ven biển siêu đẹp." },
      { time: "08:30", title: "Lội bộ Suối Tiên & ngắm Làng Chài", location: "Suối Tiên, Mũi Né", note: "Đi chân trần lội suối nước mát rượi." },
      { time: "16:30", title: "Ngắm hoàng hôn quán chill ven biển", location: "Đường Nguyễn Đình Chiểu, Mũi Né", note: "Mango Beach hoặc các quán bar biển." },
      { time: "19:00", title: "Ăn bánh căn, bánh quai vạc & hải sản bờ kè", location: "Bờ kè Mũi Né / Trung tâm Phan Thiết", note: "Thử thêm răng mực nướng." }
    ],
    places: [
      { category: "spot", name: "Tour xe Jeep Bàu Trắng - Đồi Cát Bay", price: 550000, note: "Giá tính theo xe riêng (chọn khung 4h30 sáng hoặc 13h30 chiều)." },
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
      { time: "05:30", title: "Đón bình minh tại Dốc Phượt & Cột Cờ", location: "Dốc Phượt, Đảo Phú Quý", note: "Một bên là núi, một bên là biển xanh ngắt." },
      { time: "08:30", title: "Chèo SUP & lặn ngắm san hô Bãi Cạn", location: "Bãi Cạn / Hòn Tranh, Phú Quý", note: "Nước trong thấy đáy, nhớ mang đồ bơi." },
      { time: "14:30", title: "Check-in Gành Hang, Hồ Vô Cực & Cây Cô Đơn", location: "Gành Hang, Đảo Phú Quý", note: "Xem lịch thủy triều xuống để ra Hồ Vô Cực an toàn." },
      { time: "17:00", title: "Ngắm hoàng hôn Vịnh Triều Dương / Bờ kè Ngũ Phụng", location: "Vịnh Triều Dương, Phú Quý", note: "Gió biển cực mát." },
      { time: "19:00", title: "Ăn bò nóng Phú Quý & hải sản lồng bè", location: "Bò nóng Hòa Thướng / Làng bè Phú Quý", note: "Cua huỳnh đế và bò nóng là hai món đỉnh nhất đảo." }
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
      { time: "08:00", title: "Tắm biển Kỳ Co & check-in Eo Gió", location: "Kỳ Co - Eo Gió, Quy Nhơn", note: "Biển xanh như ngọc, nên đi buổi sáng trời nắng đẹp." },
      { time: "15:30", title: "Tham quan Ghềnh Ráng Tiên Sa & Bãi Đá Trứng", location: "Ghềnh Ráng, Quy Nhơn", note: "Ghé thăm đồi thi nhân Hàn Mặc Tử." },
      { time: "17:30", title: "Uống cà phê ngắm hoàng hôn Surf Bar", location: "Bãi biển Quy Nhơn", note: "Ngồi ngay trên bãi cát sát biển." },
      { time: "19:30", title: "Ăn bánh xèo tôm nhảy & bún chả cá", location: "Phố ẩm thực Ngô Văn Sở, Quy Nhơn", note: "Đồ ăn ngon mà giá cực kỳ dễ chịu." }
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
      { time: "07:30", title: "Ăn sáng bún bò Huế & cà phê muối", location: "Trung tâm TP Huế", note: "Cà phê muối chính gốc Huế cực kỳ béo thơm." },
      { time: "08:30", title: "Tham quan Đại Nội Huế", location: "Hoàng Thành Huế", note: "Rộng và nhiều góc chụp cổ trang, nên mang nón/dù." },
      { time: "14:30", title: "Thăm Chùa Thiên Mụ & Lăng Khải Định / Tự Đức", location: "Chùa Thiên Mụ, Huế", note: "Ghé ăn đậu hũ nóng trước cổng chùa." },
      { time: "17:00", title: "Ngắm hoàng hôn Đồi Vọng Cảnh / Phá Tam Giang", location: "Đồi Vọng Cảnh, Huế", note: "Khung cảnh sông Hương thơ mộng." },
      { time: "19:30", title: "Ăn bánh bèo nậm lọc, cơm hến & chè hẻm", location: "Chợ Đông Ba / Phố đi bộ Huế", note: "Thử chè bột lọc heo quay độc lạ." }
    ],
    places: [
      { category: "spot", name: "Đại Nội Huế & Các Lăng Vua", price: 200000, note: "Mua vé combo tuyến Đại Nội + Lăng sẽ tiết kiệm hơn." },
      { category: "spot", name: "Đồi Vọng Cảnh & Làng Hương Thủy Xuân", price: 0, note: "Chụp ảnh áo dài siêu hợp." },
      { category: "food", name: "Bún bò Huế & Cơm hến Cồn Hến", price: 70000, note: "Đậm vị Huế, giá rất rẻ." },
      { category: "food", name: "Cà phê muối Nguyễn Lương Bằng & Chè Hẻm", price: 50000, note: "Ghé uống buổi chiều thư thả." }
    ]
  },
  {
    id: "sapa",
    name: "Sa Pa, Lào Cai",
    keywords: ["sapa", "sa pa", "lao cai", "fansipan"],
    activities: [
      { time: "08:00", title: "Chinh phục đỉnh Fansipan bằng cáp treo", location: "Sun World Fansipan Legend, Sa Pa", note: "Trên đỉnh rất lạnh, mang áo giữ nhiệt." },
      { time: "14:30", title: "Dạo Bản Cát Cát chụp ảnh trang phục bản địa", location: "Bản Cát Cát, Sa Pa", note: "Đi giày thể thao vì nhiều bậc thang." },
      { time: "16:30", title: "Cà phê ngắm thung lũng Mường Hoa", location: "Bản Tả Van / Đèo Ô Quy Hồ", note: "Săn mây chiều và hoàng hôn núi rừng." },
      { time: "19:00", title: "Ăn lẩu cá hồi, cá tầm & đồ nướng Sa Pa", location: "Trung tâm Thị xã Sa Pa", note: "Thời tiết lạnh ăn lẩu và nướng là hết sảy." }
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
      { time: "08:00", title: "Đi đò khám phá danh thắng Tràng An", location: "Khu du lịch sinh thái Tràng An", note: "Đi sớm để nắng nhẹ và đỡ đông bến đò (mất khoảng 3 tiếng)." },
      { time: "12:30", title: "Ăn trưa thịt dê núi & cơm cháy Ninh Bình", location: "Nhà hàng dê núi khu Tràng An", note: "Đặc sản nổi tiếng nhất Ninh Bình." },
      { time: "15:30", title: "Leo 500 bậc đá Hang Múa ngắm toàn cảnh Tam Cốc", location: "Hang Múa, Ninh Bình", note: "Lên đỉnh tầm 16h30 đón hoàng hôn cực kỳ mãn nhãn." },
      { time: "19:00", title: "Dạo Phố cổ Hoa Lư lên đèn", location: "Phố cổ Hoa Lư, Ninh Bình", note: "Vào cửa miễn phí, chụp ảnh tháp Bạc sáng lung linh." }
    ],
    places: [
      { category: "spot", name: "Khu du lịch Tràng An (Đi đò tuyến 2 hoặc 3)", price: 250000, note: "Thiên nhiên non nước hữu tình." },
      { category: "spot", name: "Hang Múa (Đỉnh Ngọa Long)", price: 100000, note: "Mang nước suối và giày thể thao." },
      { category: "spot", name: "Chùa Bái Đính / Tuyệt Tịnh Cốc", price: 100000, note: "Không gian rộng lớn, yên tĩnh." },
      { category: "food", name: "Thịt dê tái chanh & Cơm cháy sốt dê", price: 350000, note: "Đủ món nướng, hấp, tái chanh." }
    ]
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    keywords: ["ha noi", "hanoi"],
    activities: [
      { time: "07:30", title: "Ăn phở bò & uống cà phê trứng Phố Cổ", location: "Cà phê Giảng / Phố Cổ Hà Nội", note: "Bắt đầu ngày mới chuẩn vị Hà Nội." },
      { time: "09:30", title: "Tham quan Lăng Bác & Văn Miếu Quốc Tử Giám", location: "Quảng trường Ba Đình, Hà Nội", note: "Mặc trang phục lịch sự khi vào Lăng Bác." },
      { time: "15:00", title: "Dạo Nhà Thờ Lớn, ăn cốm & chụp ảnh Hồ Gươm", location: "Hồ Hoàn Kiếm, Hà Nội", note: "Ghé ăn kem Tràng Tiền." },
      { time: "17:00", title: "Đạp xe ngắm hoàng hôn Hồ Tây", location: "Hồ Tây, Hà Nội", note: "Hoàng hôn Hồ Tây siêu lãng mạn." },
      { time: "19:30", title: "Foodtour Phố Cổ (Bún chả, Phở cuốn, Tạ Hiện)", location: "Phố cổ Hà Nội", note: "Cuối tuần có phố đi bộ quanh Hồ Gươm." }
    ],
    places: [
      { category: "spot", name: "Hồ Hoàn Kiếm, Nhà Thờ Lớn & Phố đường tàu", price: 0, note: "Tất cả đều nằm gần nhau, đi bộ rất tiện." },
      { category: "spot", name: "Hồ Tây & Chùa Trấn Quốc", price: 0, note: "Đẹp nhất khoảng 16h30 - 18h00." },
      { category: "food", name: "Bún chả & Phở bò Hà Nội", price: 100000, note: "Hương vị thanh ngọt đặc trưng." },
      { category: "food", name: "Cà phê trứng Giảng & Xôi xéo / Bánh tôm", price: 80000, note: "Ngồi nhâm nhi ở ngõ nhỏ Phố Cổ." }
    ]
  },
  {
    id: "cantho",
    name: "Cần Thơ",
    keywords: ["can tho", "mien tay"],
    activities: [
      { time: "05:30", title: "Đi thuyền Chợ nổi Cái Răng & ăn hủ tiếu trên sông", location: "Bến Ninh Kiều - Chợ nổi Cái Răng", note: "Đi sớm từ 5h30 sáng chợ mới đông vui." },
      { time: "09:30", title: "Tham quan Vườn trái cây & Lò hủ tiếu", location: "Cồn Sơn / Phong Điền, Cần Thơ", note: "Xem cá lóc bay, tự làm bánh dân gian." },
      { time: "16:30", title: "Dạo Bến Ninh Kiều & Cầu Đi Bộ", location: "Bến Ninh Kiều, Cần Thơ", note: "Gió sông Hậu mát rượi." },
      { time: "19:00", title: "Ăn bánh xèo miền Tây, lẩu mắm & dạo chợ đêm", location: "Chợ đêm Tây Đô, Cần Thơ", note: "Thử bánh cống và vịt nấu chao." }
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
      { time: "08:00", title: "Cà phê bệt Nhà Thờ Đức Bà & Bưu Điện TP", location: "Quận 1, TP. Hồ Chí Minh", note: "Dạo Đường Sách Nguyễn Văn Bình ngay bên cạnh." },
      { time: "10:30", title: "Tham quan Bảo tàng / Dinh Độc Lập", location: "Dinh Độc Lập, Quận 1", note: "Nhiều góc chụp ảnh cổ điển cực đẹp." },
      { time: "16:30", title: "Đi Waterbus ngắm hoàng hôn sông Sài Gòn", location: "Bến Bạch Đằng, Quận 1", note: "Vé chỉ 15k/lượt, nên đặt trước trên web." },
      { time: "19:00", title: "Ăn tối & dạo Phố đi bộ Nguyễn Huệ / Hồ Thị Kỷ", location: "Chợ đêm Hồ Thị Kỷ / Nguyễn Huệ", note: "Hồ Thị Kỷ là thiên đường ăn vặt buổi tối." }
    ],
    places: [
      { category: "spot", name: "Saigon Waterbus (Bến Bạch Đằng)", price: 30000, note: "Đi chuyến 16h30 - 17h00 ngắm hoàng hôn cực chill." },
      { category: "spot", name: "Đường Sách & Bảo tàng Mỹ Thuật TP.HCM", price: 30000, note: "Góc chụp ảnh nghệ thuật đẹp." },
      { category: "food", name: "Phố ẩm thực Hồ Thị Kỷ / Vĩnh Khánh", price: 200000, note: "Đủ món ốc, nướng, trà sữa." },
      { category: "food", name: "Cơm tấm / Hủ tiếu mực / Phở Sài Gòn", price: 120000, note: "Dễ ăn cho mọi khung giờ." }
    ]
  }
];

const SuggestState = {
  mode: "itinerary", // "itinerary" | "places"
  selectedDestId: "dalat"
};

// =========================================================
// 1. TIỆN ÍCH NHẬN DIỆN TỈNH THÀNH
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

// =========================================================
// 2. CHỌN TRỰC TIẾP TỈNH THÀNH TRONG FORM CHUYẾN ĐI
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

  // Khi người dùng tự gõ tay vào ô điểm đến, tự đồng bộ lại ô chọn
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
// 3. TẠO MODAL GỢI Ý & NÚT BẤM TRÊN GIAO DIỆN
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

      <div class="suggest-controls">
        <div class="form-group">
          <label for="suggest-dest-select">Chọn tỉnh thành / điểm đến</label>
          <select id="suggest-dest-select">${destOptions}</select>
        </div>

        <div class="form-group" id="suggest-target-group">
          <label for="suggest-target-select" id="suggest-target-label">Thêm vào ngày</label>
          <select id="suggest-target-select"></select>
        </div>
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
    renderSuggestModalContent();
  });

  document.getElementById("suggest-items-list").addEventListener("click", (e) => {
    const addActBtn = e.target.closest("[data-add-suggest-act]");
    if (addActBtn) {
      const idx = Number(addActBtn.dataset.addSuggestAct);
      handleAddSuggestedActivity(idx, addActBtn);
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
  suggestBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý lịch trình`;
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
// 4. MỞ MODAL & HIỂN THỊ DANH SÁCH GỢI Ý
// =========================================================

function openSuggestModal(mode) {
  SuggestState.mode = mode;
  const titleEl = document.getElementById("suggest-modal-title");
  const targetLabel = document.getElementById("suggest-target-label");
  const targetSelect = document.getElementById("suggest-target-select");
  const destSelect = document.getElementById("suggest-dest-select");

  let detectedGuide = null;

  if (mode === "itinerary") {
    const trip = (AppState.trips || []).find((t) => t.id === AppState.selectedTripId);
    if (!trip) {
      showToast("Hãy chọn một chuyến đi trước nhé!", "error");
      return;
    }

    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý lịch trình — ${escapeHtml(trip.name)}`;
    targetLabel.textContent = "Thêm hoạt động vào ngày";

    const days = getDateRange(trip.startDate, trip.endDate);
    const safeDays = days.length > 0 ? days : [trip.startDate];
    targetSelect.innerHTML = safeDays
      .map((d, idx) => `<option value="${d}">Ngày ${idx + 1} (${formatDateShortVN(d)})</option>`)
      .join("");

    if (AppState.selectedDayFilter && AppState.selectedDayFilter !== "ALL" && safeDays.includes(AppState.selectedDayFilter)) {
      targetSelect.value = AppState.selectedDayFilter;
    }

    detectedGuide = findGuideByDestination(trip.destination) || findGuideByDestination(trip.name);
  } else {
    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý quán ngon &amp; nơi đi chơi`;
    targetLabel.textContent = "Lưu thẻ vào";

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

  renderSuggestModalContent();
  openModal("suggest-modal");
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
    listEl.innerHTML = guide.activities
      .map(
        (act, idx) => `
          <div class="suggest-item">
            <div class="suggest-item-info">
              <div class="suggest-item-top">
                <span class="time-pill">${escapeHtml(act.time)}</span>
                <span class="suggest-item-title">${escapeHtml(act.title)}</span>
              </div>
              <div class="suggest-item-sub">
                <i class="fa-solid fa-location-dot"></i> ${escapeHtml(act.location)}
              </div>
              <div class="suggest-item-note">${escapeHtml(act.note)}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm suggest-add-btn" data-add-suggest-act="${idx}">
              <i class="fa-solid fa-plus"></i> Thêm
            </button>
          </div>
        `
      )
      .join("");
  } else {
    const catLabels = {
      rental: "Thuê xe",
      homestay: "Homestay",
      food: "Quán ăn",
      spot: "Địa điểm"
    };

    listEl.innerHTML = guide.places
      .map((p, idx) => {
        const priceText = p.price > 0 ? `${new Intl.NumberFormat("vi-VN").format(p.price)} ₫` : "Miễn phí / Tùy chọn";
        return `
          <div class="suggest-item">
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
            <button type="button" class="btn btn-primary btn-sm suggest-add-btn" data-add-suggest-place="${idx}">
              <i class="fa-solid fa-bookmark"></i> Lưu thẻ
            </button>
          </div>
        `;
      })
      .join("");
  }
}

// =========================================================
// 5. LƯU GỢI Ý VÀO FIRESTORE CHỈ VỚI 1 BẤM
// =========================================================

async function handleAddSuggestedActivity(idx, btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể thêm hoạt động lúc này.", "error");
    return;
  }
  if (!AppState.selectedTripId || !db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const act = guide.activities[idx];
  const dateStr = document.getElementById("suggest-target-select").value;
  if (!act || !dateStr) return;

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    await db
      .collection("trips")
      .doc(AppState.selectedTripId)
      .collection("activities")
      .add({
        date: dateStr,
        startTime: act.time,
        title: act.title,
        location: act.location,
        note: act.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

    btn.classList.remove("btn-primary");
    btn.classList.add("btn-soft");
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Đã thêm`;
    showToast(`Đã thêm "${act.title}" vào ngày ${formatDateShortVN(dateStr)}!`, "success");
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-plus"></i> Thêm`;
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
// 6. TỰ ĐỘNG GẮN VÀO GIAO DIỆN HIỆN CÓ (KHÔNG SỬA app.js)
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
