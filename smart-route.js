// =========================================================
// LỘ TRÌNH TỪ HOMESTAY + NHÚNG KHO 150+ HOẠT ĐỘNG VÀO "GỢI Ý THEO NGÀY"
// + SỬA LINK TIKTOK CHUẨN LAPTOP & ANDROID (smart-route.js v3)
// =========================================================

(() => {
  const LOCAL_HOMESTAY_KEY = "cx_hd_homestay_cache_v2";

  const TYPE_LABELS = {
    ALL: "Tất cả",
    eat: "🍽️ Ăn uống",
    cafe: "☕ Cà phê",
    view: "📸 Cảnh đẹp",
    play: "🎢 Trải nghiệm"
  };

  // Kho 150+ hoạt động thực tế chia rõ theo CUNG ĐƯỜNG ĐỊA LÝ & LOẠI HÌNH
  const ROUTE_CATALOG = {
    dalat: {
      id: "dalat",
      name: "Đà Lạt, Lâm Đồng",
      cityShort: "Đà Lạt, Lâm Đồng",
      cityMatch: ["đà lạt", "da lat", "lâm đồng", "lam dong"],
      zones: [
        { id: "center", name: "Trung tâm · Hồ Xuân Hương", axis: "center", lat: 11.9404, lng: 108.4583 },
        { id: "east", name: "Cung Đông · Trại Mát / Cầu Đất", axis: "east", lat: 11.9388, lng: 108.4970 },
        { id: "south", name: "Cung Nam · Hồ Tuyền Lâm / Prenn", axis: "south", lat: 11.8980, lng: 108.4360 },
        { id: "west", name: "Cung Tây · Tà Nung / Cam Ly / Vạn Thành", axis: "west", lat: 11.9465, lng: 108.3950 }
      ],
      items: [
        // Trung tâm (10)
        { id: "dl1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bánh căn Nhà Chung / Tăng Bạt Hổ", query: "Bánh căn Nhà Chung Đà Lạt", tip: "Đi trước 8h30 đỡ chờ bàn, chấm xíu mại nóng" },
        { id: "dl2", zone: "center", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh ướt lòng gà Trang / Long", query: "Bánh ướt lòng gà Long Đà Lạt", tip: "Đặc sản Đà Lạt ăn sáng hoặc xế chiều đều hợp" },
        { id: "dl3", zone: "center", slot: "Sáng", time: "09:30", type: "view", name: "Ga Đà Lạt & Trường Cao đẳng Sư phạm", query: "Ga Đà Lạt", tip: "Kiến trúc Pháp cổ, hai điểm cách nhau 5 phút" },
        { id: "dl4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Nem nướng Bà Hùng / Cơm niêu Như Ngọc", query: "Nem nướng Bà Hùng Đà Lạt", tip: "Ăn trưa gọn nhẹ ngay trung tâm" },
        { id: "dl5", zone: "center", slot: "Trưa", time: "12:30", type: "eat", name: "Tiệm cơm Hồi Đó / Cơm lam gà nướng", query: "Tiệm cơm Hồi Đó Đà Lạt", tip: "Cơm nhà ấm bụng kiểu Đà Lạt xưa" },
        { id: "dl6", zone: "center", slot: "Chiều", time: "15:00", type: "cafe", name: "Quán của Thời Thanh Xuân / Cà phê Tùng", query: "Quán của Thời Thanh Xuân Đà Lạt", tip: "Không gian bình yên, trà thơm và ngắm phố đồi" },
        { id: "dl7", zone: "center", slot: "Chiều", time: "16:30", type: "play", name: "Quảng trường Lâm Viên & Đạp vịt Hồ Xuân Hương", query: "Quảng trường Lâm Viên Đà Lạt", tip: "Đẹp nhất lúc hoàng hôn trời mát dịu" },
        { id: "dl8", zone: "center", slot: "Tối", time: "18:30", type: "eat", name: "Lẩu gà lá é Tao Ngộ (đường 3/4)", query: "Lẩu gà lá é Tao Ngộ Đà Lạt", tip: "Nồi nhỏ ~250k–300k đủ 2 người ăn no" },
        { id: "dl9", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Lẩu bò Quán Gỗ Ba Toa", query: "Lẩu bò Quán Gỗ Ba Toa Đà Lạt", tip: "Đi trước 18h30 để tránh xếp hàng cuối tuần" },
        { id: "dl10", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm Đà Lạt, Bánh tráng nướng & Sữa đậu nành", query: "Chợ đêm Đà Lạt", tip: "Nhớ hỏi giá trước khi ngồi ăn đồ nướng" },
        // Cung Đông (9)
        { id: "dl11", zone: "east", slot: "Sáng", time: "04:45", type: "view", name: "Săn mây Đồi chè Cầu Đất & Quạt gió", query: "Đồi chè Cầu Đất Đà Lạt", tip: "Xuất phát sớm 4h45, mang áo khoác dày & khăn" },
        { id: "dl12", zone: "east", slot: "Sáng", time: "08:00", type: "cafe", name: "Tiệm cà phê Bình Minh Ơi / Lời Của Gió", query: "Tiệm cà phê Bình Minh Ơi Đà Lạt", tip: "Cùng trục đường về từ Cầu Đất, nhiều góc chụp" },
        { id: "dl13", zone: "east", slot: "Sáng", time: "10:00", type: "view", name: "Chùa Linh Phước (Chùa Ve Chai) Trại Mát", query: "Chùa Linh Phước Đà Lạt", tip: "Kiến trúc khảm mảnh sành cực ấn tượng" },
        { id: "dl14", zone: "east", slot: "Trưa", time: "12:00", type: "eat", name: "Tiệm nướng / Cơm trưa khu Trại Mát – Hùng Vương", query: "Đường Hùng Vương Đà Lạt", tip: "Ăn trưa ngay trục Đông đỡ vòng về phố" },
        { id: "dl15", zone: "east", slot: "Chiều", time: "15:00", type: "cafe", name: "Tiệm cà phê Túi Mơ To & Vườn cúc họa mi", query: "Tiệm cà phê Túi Mơ To Đà Lạt", tip: "Ánh nắng chiều 15h–16h30 chụp cực trong" },
        { id: "dl16", zone: "east", slot: "Chiều", time: "16:15", type: "cafe", name: "Tiệm cà phê Cheo Veooo / Hoàng Hôn Chiều", query: "Cheo Veooo Đà Lạt", tip: "Ngắm nắng chiều lặn qua đồi thông" },
        { id: "dl17", zone: "east", slot: "Chiều", time: "17:15", type: "view", name: "Ngắm hoàng hôn Xóm Lèo (Trại Mát)", query: "Xóm Lèo Đà Lạt", tip: "Thung lũng nhà kính lên đèn siêu lãng mạn" },
        { id: "dl18", zone: "east", slot: "Tối", time: "19:00", type: "eat", name: "Tiệm nướng Xóm Lèo / Nướng trong rừng", query: "Tiệm nướng Xóm Lèo Đà Lạt", tip: "Ăn BBQ ngay cung Đông, ngắm đèn nhà kính" },
        { id: "dl19", zone: "east", slot: "Tối", time: "20:00", type: "play", name: "Đêm nhạc Acoustic (Mây Lang Thang / Lululola)", query: "Lululola Coffee Đà Lạt", tip: "Cần đặt vé trước nếu đi cuối tuần" },
        // Cung Nam (7)
        { id: "dl20", zone: "south", slot: "Sáng", time: "08:00", type: "view", name: "Thiền Viện Trúc Lâm & Cáp treo Đồi Robin", query: "Thiền Viện Trúc Lâm Đà Lạt", tip: "Rừng thông xanh mát, yên bình buổi sáng" },
        { id: "dl21", zone: "south", slot: "Sáng", time: "09:30", type: "play", name: "Chèo SUP / Chụp ảnh cầu gỗ Hồ Tuyền Lâm", query: "Hồ Tuyền Lâm Đà Lạt", tip: "Nước êm nhất từ 7h–10h sáng" },
        { id: "dl22", zone: "south", slot: "Trưa", time: "12:00", type: "eat", name: "Gà nướng cơm lam khu Hồ Tuyền Lâm", query: "Gà nướng cơm lam Hồ Tuyền Lâm Đà Lạt", tip: "Quán sân vườn mát mẻ ngay cạnh hồ" },
        { id: "dl23", zone: "south", slot: "Chiều", time: "14:00", type: "play", name: "Thác Datanla & Xe trượt thác Alpine Coaster", query: "Thác Datanla Đà Lạt", tip: "Máng trượt xuyên rừng thông dài nhất ĐNÁ" },
        { id: "dl24", zone: "south", slot: "Chiều", time: "15:30", type: "view", name: "Đường hầm Điêu Khắc & Hồ Vô Cực", query: "Đường hầm Điêu Khắc Đà Lạt", tip: "Nằm cuối hồ Tuyền Lâm, tiện đi chung cung Nam" },
        { id: "dl25", zone: "south", slot: "Chiều", time: "16:30", type: "cafe", name: "Cà phê Đợi Một Người / Bên Hồ Tuyền Lâm", query: "Đợi Một Người Cafe Đà Lạt", tip: "Ngôi nhà giữa hồ cực hợp cặp đôi" },
        { id: "dl26", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Nướng ngói / Lẩu khu đầu Đèo Prenn", query: "Đường 3 Tháng 4 Đà Lạt", tip: "Tiện đường từ cung Nam chạy ngược về trung tâm" },
        // Cung Tây (6)
        { id: "dl27", zone: "west", slot: "Sáng", time: "08:30", type: "play", name: "Nông trại Cún Puppy Farm & Hái dâu tây", query: "Puppy Farm Đà Lạt", tip: "Đi sáng cún chạy chơi sung sức, có trượt phao" },
        { id: "dl28", zone: "west", slot: "Trưa", time: "11:00", type: "play", name: "Mongo Land Đà Lạt (Trượt phao khô & Thảo nguyên)", query: "Mongo Land Đà Lạt", tip: "Rất nhiều góc chụp kiểu Mông Cổ + thú cưng" },
        { id: "dl29", zone: "west", slot: "Trưa", time: "12:30", type: "eat", name: "Cơm lam gà nướng trục đường Tà Nung", query: "Đường Tà Nung Đà Lạt", tip: "Ăn trưa ngay đèo Tà Nung khỏi quay lại phố" },
        { id: "dl30", zone: "west", slot: "Chiều", time: "14:00", type: "cafe", name: "Mê Linh Coffee Garden (View hồ đập Cam Ly)", query: "Mê Linh Coffee Garden Đà Lạt", tip: "View thung lũng cà phê rộng thoáng" },
        { id: "dl31", zone: "west", slot: "Chiều", time: "15:30", type: "view", name: "Chuồn Chuồn Bistro / Hoa Sơn Điền Trang", query: "Chuồn Chuồn Bistro Đà Lạt", tip: "Cùng trục Tà Nung, tháp Vọng Cảnh nhìn toàn đồi" },
        { id: "dl32", zone: "west", slot: "Chiều", time: "16:30", type: "view", name: "Fresh Garden / Làng hoa Vạn Thành", query: "Fresh Garden Đà Lạt", tip: "Gần trung tâm nhất trên đường về từ Tà Nung" }
      ]
    },

    nhatrang: {
      id: "nhatrang",
      name: "Nha Trang, Khánh Hòa",
      cityShort: "Nha Trang, Khánh Hòa",
      cityMatch: ["nha trang", "khánh hòa", "khanh hoa"],
      zones: [
        { id: "center", name: "Trung tâm · Trần Phú / Xương Huân", axis: "center", lat: 12.2388, lng: 109.1967 },
        { id: "north", name: "Hướng Bắc · Tháp Bà / Hòn Chồng / Đèo Lương Sơn", axis: "north", lat: 12.2654, lng: 109.1955 },
        { id: "south", name: "Hướng Nam · Cảng Vĩnh Trường / Đảo / Hòn Tre", axis: "south", lat: 12.2015, lng: 109.2145 }
      ],
      items: [
        // Trung tâm (8)
        { id: "nt1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Tắm biển Trần Phú & Ngắm bình minh Tháp Trầm Hương", query: "Tháp Trầm Hương Nha Trang", tip: "Nước trong và nắng dịu nhất sáng sớm" },
        { id: "nt2", zone: "center", slot: "Sáng", time: "08:00", type: "eat", name: "Bún cá Nguyên Loan / Năm Beo", query: "Bún cá Nguyên Loan Nha Trang", tip: "Quán lâu đời chuẩn vị nước dùng thanh" },
        { id: "nt3", zone: "center", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh căn mực 51 Tô Hiến Thành", query: "Bánh căn 51 Tô Hiến Thành Nha Trang", tip: "Mực tươi đổ nóng, chấm mắm xoài bằm" },
        { id: "nt4", zone: "center", slot: "Sáng", time: "09:30", type: "view", name: "Nhà thờ Đá (Nhà thờ Núi) & Chùa Long Sơn", query: "Nhà thờ Núi Nha Trang", tip: "Hai điểm nằm sát nhau ngay trung tâm" },
        { id: "nt5", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Nem nướng Đặng Văn Quyên / Cơm gà Hà", query: "Nem nướng Đặng Văn Quyên Nha Trang", tip: "Ăn trưa mát lạnh, ~60k–70k/người" },
        { id: "nt6", zone: "center", slot: "Chiều", time: "15:30", type: "cafe", name: "Sailing Club / Rainforest Coffee Nha Trang", query: "Rainforest Coffee Nha Trang", tip: "Ngồi chill tránh nắng trưa" },
        { id: "nt7", zone: "center", slot: "Chiều", time: "17:00", type: "play", name: "Chợ Đầm Nha Trang (mua mực rim, bánh xoài)", query: "Chợ Đầm Nha Trang", tip: "Mua đặc sản làm quà trước ngày về" },
        { id: "nt8", zone: "center", slot: "Tối", time: "19:30", type: "play", name: "Chợ đêm Nha Trang & Kem bơ / Chè", query: "Chợ đêm Nha Trang", tip: "Đi bộ hóng gió biển Trần Phú" },
        // Hướng Bắc (8)
        { id: "nt9", zone: "north", slot: "Sáng", time: "08:30", type: "view", name: "Tháp Bà Ponagar (Di tích Chăm cổ)", query: "Tháp Bà Ponagar Nha Trang", tip: "Đi sáng đỡ nắng gắt, vé 30k/người" },
        { id: "nt10", zone: "north", slot: "Sáng", time: "10:00", type: "cafe", name: "Hòn Chồng & Uống cà phê ngắm vịnh biển", query: "Hòn Chồng Nha Trang", tip: "Cách Ponagar chỉ 5 phút chạy xe" },
        { id: "nt11", zone: "north", slot: "Chiều", time: "14:00", type: "play", name: "Tắm bùn khoáng nóng I-Resort", query: "I-Resort Nha Trang", tip: "Bồn riêng 2 người cực thư giãn, nên đặt trước" },
        { id: "nt12", zone: "north", slot: "Chiều", time: "16:15", type: "view", name: "Bến du thuyền Ana Marina", query: "Ana Marina Nha Trang", tip: "Nhiều góc chụp châu Âu đón nắng xế" },
        { id: "nt13", zone: "north", slot: "Chiều", time: "17:00", type: "view", name: "Nhà hát Đó (Vega City)", query: "Nhà hát Đó Nha Trang", tip: "Kiến trúc hình chiếc đó cực nổi bật lúc hoàng hôn" },
        { id: "nt14", zone: "north", slot: "Chiều", time: "17:30", type: "view", name: "Chạy xe cung đường biển Đèo Lương Sơn", query: "Đèo Lương Sơn Nha Trang", tip: "Cung biển đẹp nhất phía Bắc, gió cực mát" },
        { id: "nt15", zone: "north", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Tháp Bà (Ốc Xuân Anh / Cô Liên)", query: "Hải sản Bờ Kè Tháp Bà Nha Trang", tip: "Tươi sống, nhớ hỏi giá trước khi cân" },
        { id: "nt16", zone: "north", slot: "Tối", time: "20:30", type: "cafe", name: "Cà phê view biển đường Phạm Văn Đồng", query: "Đường Phạm Văn Đồng Nha Trang", tip: "Thoáng mát và yên tĩnh hơn khu Trần Phú" },
        // Hướng Nam (6)
        { id: "nt17", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "VinWonders Nha Trang (Cáp treo vượt biển)", query: "VinWonders Nha Trang", tip: "Vé cả ngày 1.050k hoặc sau 16h 700k xem Tata Show" },
        { id: "nt18", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Tour 3 đảo Cano (Bãi Tranh – Làng Chài – Hòn Tằm)", query: "Cảng du lịch Vĩnh Trường Nha Trang", tip: "Tour ghép cano ~400k/người kèm ăn trưa" },
        { id: "nt19", zone: "south", slot: "Chiều", time: "14:30", type: "view", name: "Viện Hải Dương Học Nha Trang", query: "Viện Hải Dương Học Nha Trang", tip: "Ngay sát cảng cáp treo Vinpearl, vé 40k" },
        { id: "nt20", zone: "south", slot: "Chiều", time: "16:30", type: "view", name: "Ngắm biển Bãi Dài / Đèo Cù Hin", query: "Bãi Dài Cam Lâm Khánh Hòa", tip: "Cát trắng mịn, hợp kết hợp chiều ra sân bay" },
        { id: "nt21", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Hải sản Thanh Sương (Trần Phú Nam)", query: "Hải sản Thanh Sương Nha Trang", tip: "Quán nổi tiếng giá niêm yết rõ ràng" },
        { id: "nt22", zone: "south", slot: "Tối", time: "19:30", type: "play", name: "Vinpearl Harbour (dạo phố Âu & xem Stunt Show)", query: "Vinpearl Harbour Nha Trang", tip: "Có thể đi cáp treo sang dạo tối rất đẹp" }
      ]
    },

    vungtau: {
      id: "vungtau",
      name: "Vũng Tàu",
      cityShort: "Vũng Tàu",
      cityMatch: ["vũng tàu", "vung tau"],
      zones: [
        { id: "center", name: "Bãi Sau · Thùy Vân / Nghinh Phong", axis: "center", lat: 10.3358, lng: 107.0906 },
        { id: "north", name: "Bãi Trước · Hải Đăng / Bạch Dinh / Trần Phú", axis: "north", lat: 10.3455, lng: 107.0725 },
        { id: "east", name: "Chợ Xóm Lưới · Trung tâm ẩm thực", axis: "east", lat: 10.3405, lng: 107.0775 }
      ],
      items: [
        { id: "vt1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Tắm biển Bãi Sau & Ngắm bình minh", query: "Bãi Sau Vũng Tàu", tip: "Sáng sớm biển sạch và mát nhất" },
        { id: "vt2", zone: "center", slot: "Sáng", time: "08:00", type: "view", name: "Cổng trời Mũi Nghinh Phong & Đồi Con Heo", query: "Mũi Nghinh Phong Vũng Tàu", tip: "Chụp ảnh sáng đỡ ngược nắng" },
        { id: "vt3", zone: "center", slot: "Sáng", time: "09:15", type: "play", name: "Leo Tượng Chúa Kitô Vua (Núi Nhỏ)", query: "Tượng Chúa Kitô Vua Vũng Tàu", tip: "Mặc quần/váy qua gối để được lên vai tượng" },
        { id: "vt4", zone: "east", slot: "Trưa", time: "11:30", type: "eat", name: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", query: "Bánh khọt Gốc Vú Sữa Vũng Tàu", tip: "Đĩa 55k–70k, ăn nóng giòn rụm" },
        { id: "vt5", zone: "east", slot: "Trưa", time: "12:30", type: "eat", name: "Cơm niêu Hoa Sữa / Quán bánh canh ghẹ", query: "Bánh canh ghẹ Anh Vy Vũng Tàu", tip: "Ăn trưa đậm vị biển" },
        { id: "vt6", zone: "north", slot: "Chiều", time: "15:00", type: "play", name: "Ngọn Hải Đăng & Yaourt Cô Tiên + Trứng lòng đào", query: "Ngọn Hải Đăng Vũng Tàu", tip: "Đường cây bông gòn uốn lượn cực đẹp" },
        { id: "vt7", zone: "north", slot: "Chiều", time: "16:15", type: "view", name: "Bạch Dinh & Hẻm 107 Trần Phú", query: "Hẻm 107 Trần Phú Vũng Tàu", tip: "Góc sống ảo nhìn thẳng ra biển Bãi Trước" },
        { id: "vt8", zone: "north", slot: "Chiều", time: "17:00", type: "cafe", name: "Cà phê hoàng hôn (Soho / Nali Beach / Oasis Sea)", query: "Soho Coffee Vũng Tàu", tip: "Dọc đường Hạ Long – Trần Phú sát biển" },
        { id: "vt9", zone: "north", slot: "Chiều", time: "17:30", type: "play", name: "Cáp treo Hồ Mây Park (ngắm toàn cảnh trên núi)", query: "Hồ Mây Park Vũng Tàu", tip: "Nếu dư ngân sách (~400k/người)" },
        { id: "vt10", zone: "east", slot: "Tối", time: "19:00", type: "eat", name: "Lẩu cá đuối Hoàng Minh (Trương Công Định)", query: "Lẩu cá đuối Hoàng Minh Vũng Tàu", tip: "Nồi nhỏ ~220k–280k đủ 2 người" },
        { id: "vt11", zone: "east", slot: "Tối", time: "19:30", type: "eat", name: "Mua hải sản Chợ Xóm Lưới nhờ hấp nướng tại chỗ", query: "Chợ Xóm Lưới Vũng Tàu", tip: "Cực tươi và rẻ hơn ăn nhà hàng sát biển" },
        { id: "vt12", zone: "center", slot: "Tối", time: "21:00", type: "play", name: "Chợ đêm hải sản Vũng Tàu & Dạo Bãi Sau", query: "Chợ đêm Vũng Tàu", tip: "Hóng gió biển tối mát rượi" },
        { id: "vt13", zone: "east", slot: "Sáng", time: "09:00", type: "eat", name: "Mua bánh bông lan trứng muối Gốc Cột Điện", query: "Bông lan trứng muối Gốc Cột Điện Vũng Tàu", tip: "Mua ngay buổi sáng về làm quà" },
        { id: "vt14", zone: "north", slot: "Sáng", time: "08:30", type: "view", name: "Bến du thuyền Marina / Đồi Cừu Suối Nghệ", query: "Bến du thuyền Marina Vũng Tàu", tip: "Hợp ghép trên đường về TP.HCM" }
      ]
    },

    phanthiet: {
      id: "phanthiet",
      name: "Phan Thiết - Mũi Né",
      cityShort: "Phan Thiết, Bình Thuận",
      cityMatch: ["phan thiết", "phan thiet", "mũi né", "mui ne", "bình thuận"],
      zones: [
        { id: "center", name: "Dọc biển Mũi Né · Nguyễn Đình Chiểu", axis: "center", lat: 10.9515, lng: 108.2345 },
        { id: "east", name: "Hướng Đông · Đồi Cát Bay / Bàu Trắng", axis: "east", lat: 10.9508, lng: 108.2925 },
        { id: "west", name: "Trung tâm TP. Phan Thiết", axis: "west", lat: 10.9289, lng: 108.1021 }
      ],
      items: [
        { id: "pt1", zone: "east", slot: "Sáng", time: "04:45", type: "play", name: "Tour xe Jeep bình minh Bàu Trắng & Cung đường đôi", query: "Bàu Trắng Mũi Né", tip: "Thuê xe riêng ~550k/xe 2 người, chụp siêu đỉnh" },
        { id: "pt2", zone: "east", slot: "Sáng", time: "07:45", type: "view", name: "Làng Chài Mũi Né & Đồi Cát Đỏ (Đồi Cát Bay)", query: "Làng Chài Mũi Né", tip: "Nằm thẳng trên đường về từ Bàu Trắng" },
        { id: "pt3", zone: "center", slot: "Sáng", time: "09:30", type: "play", name: "Lội nước Suối Tiên Mũi Né", query: "Suối Tiên Mũi Né", tip: "Đi chân trần lội dòng suối đỏ mát rượi" },
        { id: "pt4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Lẩu thả Mũi Né (Sóc Nâu / Seahorse)", query: "Lẩu thả Mũi Né", tip: "Đặc sản cá mai tươi ăn kèm nước sốt đậu phộng" },
        { id: "pt5", zone: "center", slot: "Chiều", time: "15:30", type: "view", name: "Bãi đá Ông Địa & Tắm biển Mũi Né", query: "Bãi đá Ông Địa Phan Thiết", tip: "Nước trong, nhiều ván lướt sóng chụp đẹp" },
        { id: "pt6", zone: "center", slot: "Chiều", time: "16:30", type: "cafe", name: "Mango Beach / Hanna Beach ngắm hoàng hôn", query: "Mango Beach Mũi Né", tip: "Có vườn thú mini + góc sống ảo sát biển" },
        { id: "pt7", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Nguyễn Đình Chiểu (Mr. Crab / Bé Hiếu)", query: "Hải sản Bờ Kè Mũi Né", tip: "Ngồi ngay sát sóng biển, hỏi giá trước khi gọi" },
        { id: "pt8", zone: "center", slot: "Tối", time: "21:00", type: "cafe", name: "Dạo phố Tây Nguyễn Đình Chiểu / Beach Bar", query: "Đường Nguyễn Đình Chiểu Mũi Né", tip: "Không khí chill nhẹ nhàng buổi tối" },
        { id: "pt9", zone: "west", slot: "Sáng", time: "08:00", type: "eat", name: "Bánh căn Phan Thiết & Mì Quảng vịt", query: "Bánh căn Phan Thiết", tip: "Món sáng bình dân chuẩn vị địa phương" },
        { id: "pt10", zone: "west", slot: "Chiều", time: "15:00", type: "view", name: "Tháp Chăm Poshanu & Lâu đài Rượu Vang", query: "Tháp Poshanu Phan Thiết", tip: "Nằm giữa trung tâm Phan Thiết và Mũi Né" },
        { id: "pt11", zone: "west", slot: "Chiều", time: "16:30", type: "view", name: "Trường Dục Thanh & Bãi biển Đồi Dương", query: "Trường Dục Thanh Phan Thiết", tip: "Gần trung tâm TP. Phan Thiết" },
        { id: "pt12", zone: "west", slot: "Tối", time: "19:30", type: "eat", name: "Răng mực nướng Loan (Nguyễn Tất Thành)", query: "Răng mực Loan Phan Thiết", tip: "Ăn vặt tối nổi tiếng nhất Phan Thiết" }
      ]
    },

    phuquoc: {
      id: "phuquoc",
      name: "Phú Quốc, Kiên Giang",
      cityShort: "Phú Quốc, Kiên Giang",
      cityMatch: ["phú quốc", "phu quoc", "kiên giang"],
      zones: [
        { id: "center", name: "Trung tâm · Dương Đông", axis: "center", lat: 10.2170, lng: 103.9575 },
        { id: "south", name: "Nam Đảo · Sunset Town / Hòn Thơm / Bãi Khem", axis: "south", lat: 10.0065, lng: 104.0065 },
        { id: "north", name: "Bắc Đảo · Grand World / VinWonders / Rạch Vẹm", axis: "north", lat: 10.3265, lng: 103.8565 }
      ],
      items: [
        { id: "pq1", zone: "center", slot: "Sáng", time: "08:00", type: "eat", name: "Bún quậy Kiến Xây / Bún kèn Út Lượm", query: "Bún quậy Kiến Xây Phú Quốc", tip: "Tự pha nước chấm tắc ớt siêu cuốn" },
        { id: "pq2", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Gỏi cá trích Vườn Táo / Quán Ra Khơi", query: "Nhà hàng Vườn Táo Phú Quốc", tip: "Cuốn bánh tráng rau rừng đủ 2 người" },
        { id: "pq3", zone: "center", slot: "Chiều", time: "15:00", type: "view", name: "Làng chài Hàm Ninh (ăn ghẹ hấp tươi)", query: "Làng chài Hàm Ninh Phú Quốc", tip: "Ghẹ chắc thịt, chọn trực tiếp tại bè" },
        { id: "pq4", zone: "center", slot: "Chiều", time: "17:00", type: "cafe", name: "Ngắm hoàng hôn Ocsen Beach Bar / Chuồn Chuồn Bistro", query: "Ocsen Beach Bar Phú Quốc", tip: "Ghế lười trên cát đón mặt trời lặn" },
        { id: "pq5", zone: "center", slot: "Tối", time: "19:30", type: "play", name: "Chợ đêm Phú Quốc & Dinh Cậu", query: "Chợ đêm Phú Quốc", tip: "Thử đậu phộng Chou Chou, kem cuộn, ốc" },
        { id: "pq6", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Cáp treo Hòn Thơm & Công viên nước Aquatopia", query: "Cáp treo Hòn Thơm Phú Quốc", tip: "Cáp treo vượt biển dài nhất thế giới" },
        { id: "pq7", zone: "south", slot: "Sáng", time: "09:00", type: "play", name: "Tour Cano 4 đảo Nam Đảo & Lặn san hô", query: "Cảng An Thới Phú Quốc", tip: "Đi cano chụp flycam SUP cực đẹp" },
        { id: "pq8", zone: "south", slot: "Chiều", time: "15:30", type: "view", name: "Tắm biển Bãi Khem / Bãi Sao (cát trắng mịn)", query: "Bãi Khem Phú Quốc", tip: "Biển xanh ngọc, sóng cực êm" },
        { id: "pq9", zone: "south", slot: "Tối", time: "17:30", type: "view", name: "Thị trấn Hoàng Hôn (Sunset Town) & Cầu Hôn", query: "Sunset Town Phú Quốc", tip: "Chụp hoàng hôn Địa Trung Hải & xem pháo hoa" },
        { id: "pq10", zone: "south", slot: "Tối", time: "19:30", type: "eat", name: "Chợ đêm bên biển VUI-Fest Bazaar", query: "VUI-Fest Bazaar Phú Quốc", tip: "Ăn uống vui nhộn ngay tại Sunset Town" },
        { id: "pq11", zone: "north", slot: "Sáng", time: "09:00", type: "play", name: "Vinpearl Safari Phú Quốc (Vườn thú mở)", query: "Vinpearl Safari Phú Quốc", tip: "Đi sáng thú ra nhiều và đỡ nắng" },
        { id: "pq12", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Làng chài Rạch Vẹm (Hải sản bè & Sao biển)", query: "Làng chài Rạch Vẹm Phú Quốc", tip: "Không cầm sao biển lên khỏi mặt nước nhé" },
        { id: "pq13", zone: "north", slot: "Chiều", time: "13:30", type: "play", name: "VinWonders Phú Quốc & Thủy cung Cung điện Hải Vương", query: "VinWonders Phú Quốc", tip: "Rất rộng, hợp đi trọn buổi chiều" },
        { id: "pq14", zone: "north", slot: "Tối", time: "18:30", type: "play", name: "Grand World — Sông Venice & Show Nhạc nước", query: "Grand World Phú Quốc", tip: "Vào cửa miễn phí, show nhạc nước buổi tối" }
      ]
    },

    phuquy: {
      id: "phuquy",
      name: "Đảo Phú Quý",
      cityShort: "Đảo Phú Quý, Bình Thuận",
      cityMatch: ["phú quý", "phu quy"],
      zones: [
        { id: "center", name: "Đông & Nam đảo · Cảng / Dốc Phượt / Bãi Nhỏ", axis: "center", lat: 10.5175, lng: 108.9485 },
        { id: "north", name: "Tây & Bắc đảo · Quạt gió / Hồ Vô Cực / Làng bè", axis: "north", lat: 10.5385, lng: 108.9435 }
      ],
      items: [
        { id: "pqy1", zone: "center", slot: "Sáng", time: "06:00", type: "view", name: "Bình minh Dốc Phượt, Cột Cờ & Bãi Nhỏ – Gành Hang", query: "Bãi Nhỏ Gành Hang Phú Quý", tip: "Nước trong vắt thấy đáy, Hồ Vô Cực siêu đẹp" },
        { id: "pqy2", zone: "center", slot: "Sáng", time: "09:00", type: "play", name: "Tour Cano Hòn Tranh + Chèo SUP lặn ngắm san hô", query: "Hòn Tranh Phú Quý", tip: "Đi sáng biển êm, có chụp ảnh flycam SUP" },
        { id: "pqy3", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Hải sản Làng bè Làng Chài Phú Quý", query: "Làng bè hải sản Phú Quý", tip: "Cá mú, ốc nhảy, nhum tươi bắt tại bè" },
        { id: "pqy4", zone: "north", slot: "Chiều", time: "15:30", type: "view", name: "Chùa Linh Sơn & Đỉnh Cao Cát (Vách đá núi lửa)", query: "Núi Cao Cát Phú Quý", tip: "Ngắm trọn toàn cảnh đảo từ trên cao" },
        { id: "pqy5", zone: "north", slot: "Chiều", time: "16:30", type: "view", name: "Cánh đồng Điện Gió & Cây Cô Đơn Bờ Kè", query: "Cánh đồng điện gió Phú Quý", tip: "Gió mát, chụp hoàng hôn cực tình" },
        { id: "pqy6", zone: "north", slot: "Chiều", time: "17:15", type: "cafe", name: "Cà phê ngắm hoàng hôn bờ kè Lăng Cô", query: "Bờ kè Lăng Cô Phú Quý", tip: "Ngồi uống dừa tươi ngắm mặt trời lặn" },
        { id: "pqy7", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bò nóng Hòa Thướng / Ngọc Tình", query: "Bò nóng Hòa Thướng Phú Quý", tip: "Đặc sản số 1 đảo, bò tơ tươi mềm ngọt" },
        { id: "pqy8", zone: "center", slot: "Tối", time: "20:30", type: "eat", name: "Cháo nhum, Gỏi ốc giác & Trà sữa khu Cảng", query: "Cảng Phú Quý", tip: "Giá bình dân, đồ biển tươi rói" }
      ]
    },

    danang: {
      id: "danang",
      name: "Đà Nẵng - Hội An",
      cityShort: "Đà Nẵng",
      cityMatch: ["đà nẵng", "da nang", "hội an", "hoi an"],
      zones: [
        { id: "center", name: "Trung tâm · Biển Mỹ Khê / Cầu Rồng", axis: "center", lat: 16.0610, lng: 108.2275 },
        { id: "north", name: "Hướng Bắc · Bán đảo Sơn Trà / Đèo Hải Vân", axis: "north", lat: 16.1000, lng: 108.2775 },
        { id: "south", name: "Hướng Nam · Ngũ Hành Sơn / Phố cổ Hội An", axis: "south", lat: 15.8801, lng: 108.3380 },
        { id: "west", name: "Hướng Tây · Bà Nà Hills", axis: "west", lat: 15.9977, lng: 107.9881 }
      ],
      items: [
        { id: "dn1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Mì Quảng Bà Mua / Bún chả cá Bà Lữ", query: "Mì Quảng Bà Mua Đà Nẵng", tip: "Đậm đà chuẩn vị Đà Nẵng" },
        { id: "dn2", zone: "north", slot: "Sáng", time: "09:00", type: "view", name: "Bán đảo Sơn Trà, Chùa Linh Ứng & Đỉnh Bàn Cờ", query: "Chùa Linh Ứng Sơn Trà Đà Nẵng", tip: "Đi xe số nếu lên Đỉnh Bàn Cờ cho an toàn" },
        { id: "dn3", zone: "north", slot: "Chiều", time: "15:30", type: "view", name: "Chạy xe ngắm cung Đèo Hải Vân & Hải Vân Quan", query: "Hải Vân Quan Đà Nẵng", tip: "Cung đèo ven biển đẹp nhất Việt Nam" },
        { id: "dn4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Bánh tráng cuốn thịt heo Quán Trần", query: "Bánh tráng thịt heo Quán Trần Đà Nẵng", tip: "Mắm nêm thơm, ngay trung tâm sông Hàn" },
        { id: "dn5", zone: "center", slot: "Chiều", time: "16:00", type: "eat", name: "Kem bơ Cô Vân (Chợ Bắc Mỹ An) & Ốc hút", query: "Chợ Bắc Mỹ An Đà Nẵng", tip: "Kem bơ 20k–25k/ly siêu béo ngon" },
        { id: "dn6", zone: "center", slot: "Chiều", time: "17:00", type: "view", name: "Tắm biển Mỹ Khê & Hải sản đường Võ Nguyên Giáp", query: "Biển Mỹ Khê Đà Nẵng", tip: "Bãi cát dài mịn, nước sạch" },
        { id: "dn7", zone: "center", slot: "Tối", time: "20:30", type: "view", name: "Cầu Rồng phun lửa (T6–CN 21h) & Chợ đêm Sơn Trà", query: "Cầu Rồng Đà Nẵng", tip: "Đứng bờ Đông xem rõ và thoáng nhất" },
        { id: "dn8", zone: "south", slot: "Chiều", time: "14:00", type: "play", name: "Danh thắng Ngũ Hành Sơn (Động Huyền Không)", query: "Ngũ Hành Sơn Đà Nẵng", tip: "Tiện đường đi thẳng xuống Hội An" },
        { id: "dn9", zone: "south", slot: "Chiều", time: "15:45", type: "play", name: "Đi thuyền thúng Rừng Dừa Bảy Mẫu", query: "Rừng Dừa Bảy Mẫu Hội An", tip: "Xem múa thúng siêu vui (~150k/người)" },
        { id: "dn10", zone: "south", slot: "Tối", time: "17:30", type: "view", name: "Phố cổ Hội An, Nước Mót & Thả hoa đăng sông Hoài", query: "Phố cổ Hội An", tip: "Lên đèn từ 18h cực kỳ lung linh" },
        { id: "dn11", zone: "south", slot: "Tối", time: "19:00", type: "eat", name: "Cơm gà Bà Buội, Cao lầu & Bánh mì Phượng", query: "Cơm gà Bà Buội Hội An", tip: "Ăn tối trọn bộ đặc sản phố cổ" },
        { id: "dn12", zone: "west", slot: "Sáng", time: "08:00", type: "play", name: "Trọn ngày Bà Nà Hills & Cầu Vàng", query: "Bà Nà Hills Đà Nẵng", tip: "Đi sớm 7h30–8h tránh đông trên Cầu Vàng" }
      ]
    },

    quynhon: {
      id: "quynhon",
      name: "Quy Nhơn, Bình Định",
      cityShort: "Quy Nhơn, Bình Định",
      cityMatch: ["quy nhơn", "quy nhon", "bình định"],
      zones: [
        { id: "center", name: "Trung tâm · Biển Xuân Diệu / Ghềnh Ráng", axis: "center", lat: 13.7695, lng: 109.2237 },
        { id: "east", name: "Bán đảo Phương Mai · Kỳ Co / Eo Gió / Hòn Khô", axis: "east", lat: 13.8830, lng: 109.2950 }
      ],
      items: [
        { id: "qn1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bánh hỏi cháo lòng Mẫn / Bún chả cá Phượng Tèo", query: "Bún chả cá Phượng Tèo Quy Nhơn", tip: "Ăn sáng chuẩn vị đất Võ chỉ 35k–45k" },
        { id: "qn2", zone: "east", slot: "Sáng", time: "08:30", type: "play", name: "Kỳ Co + Cano lặn san hô Bãi Dứa + Ăn trưa hải sản", query: "Kỳ Co Quy Nhơn", tip: "Nước biển xanh như Maldives, đi tour ghép ~550k" },
        { id: "qn3", zone: "east", slot: "Chiều", time: "15:30", type: "view", name: "Eo Gió & Con đường đá xanh Nhơn Lý", query: "Eo Gió Quy Nhơn", tip: "Ngay sát Kỳ Co, nắng chiều 15h30 cực đẹp" },
        { id: "qn4", zone: "east", slot: "Chiều", time: "16:30", type: "view", name: "Làng chài Nhơn Hải & Đảo Hòn Khô", query: "Hòn Khô Quy Nhơn", tip: "Cầu gỗ ven vách đá & con đường giữa biển" },
        { id: "qn5", zone: "center", slot: "Chiều", time: "16:00", type: "view", name: "Ghềnh Ráng Tiên Sa, Bãi Trứng & Mộ Hàn Mặc Tử", query: "Ghềnh Ráng Quy Nhơn", tip: "Gần ngay trung tâm thành phố" },
        { id: "qn6", zone: "center", slot: "Chiều", time: "17:15", type: "cafe", name: "Surf Bar bên bãi biển Xuân Diệu", query: "Surf Bar Quy Nhơn", tip: "Ngồi ngay trên cát nghe sóng biển" },
        { id: "qn7", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bánh xèo tôm nhảy Gia Vỹ & Phố ốc Ngọc Hân", query: "Bánh xèo tôm nhảy Gia Vỹ Quy Nhơn", tip: "Ốc đồng giá ~30k–40k/đĩa cực hời" }
      ]
    },

    hue: {
      id: "hue",
      name: "Huế, Thừa Thiên Huế",
      cityShort: "Huế",
      cityMatch: ["huế", "hue"],
      zones: [
        { id: "center", name: "Trung tâm · Đại Nội / Sông Hương", axis: "center", lat: 16.4637, lng: 107.5909 },
        { id: "south", name: "Phía Tây Nam · Các Lăng Vua / Đồi Vọng Cảnh", axis: "south", lat: 16.4150, lng: 107.5650 },
        { id: "east", name: "Phía Đông · Đầm Chuồn / Phá Tam Giang", axis: "east", lat: 16.5120, lng: 107.6680 }
      ],
      items: [
        { id: "hu1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bún bò Huế Bà Tuyết / Cơm hến Cồn Hến", query: "Bún bò Huế Bà Tuyết", tip: "Đậm vị ruốc Huế, giá cực mềm" },
        { id: "hu2", zone: "center", slot: "Sáng", time: "08:30", type: "view", name: "Đại Nội Huế (Hoàng Thành)", query: "Đại Nội Huế", tip: "Nên mua tuyến 3 điểm (420k) nếu đi thêm 2 Lăng" },
        { id: "hu3", zone: "center", slot: "Trưa", time: "11:30", type: "cafe", name: "Cà phê muối 142 Đặng Thái Thân", query: "Cà phê muối 142 Đặng Thái Thân Huế", tip: "Béo thơm chính gốc Huế, chỉ ~20k/ly" },
        { id: "hu4", zone: "south", slot: "Chiều", time: "14:00", type: "view", name: "Lăng Tự Đức, Lăng Khải Định & Làng hương Thủy Xuân", query: "Làng hương Thủy Xuân Huế", tip: "Nằm cùng trục đường phía Nam" },
        { id: "hu5", zone: "south", slot: "Chiều", time: "16:45", type: "view", name: "Chùa Thiên Mụ & Đồi Vọng Cảnh ngắm hoàng hôn", query: "Chùa Thiên Mụ Huế", tip: "Hoàng hôn trên sông Hương cực thơ" },
        { id: "hu6", zone: "east", slot: "Chiều", time: "16:30", type: "eat", name: "Hoàng hôn Đầm Chuồn (Phá Tam Giang) & Bánh xèo cá kình", query: "Đầm Chuồn Huế", tip: "Hải sản tươi trên nhà chòi giữa đầm" },
        { id: "hu7", zone: "center", slot: "Tối", time: "19:30", type: "eat", name: "Bánh bèo nậm lọc Bà Đỏ, Chè Hẻm & Phố đi bộ", query: "Chè Hẻm Huế", tip: "Nhớ thử chè bột lọc heo quay" }
      ]
    },

    cantho: {
      id: "cantho",
      name: "Cần Thơ",
      cityShort: "Cần Thơ",
      cityMatch: ["cần thơ", "can tho"],
      zones: [
        { id: "center", name: "Ninh Kiều · Bến Ninh Kiều / Chợ nổi Cái Răng", axis: "center", lat: 10.0342, lng: 105.7882 },
        { id: "north", name: "Cồn Sơn · Bình Thủy / Nhà cổ", axis: "north", lat: 10.0775, lng: 105.7580 }
      ],
      items: [
        { id: "ct1", zone: "center", slot: "Sáng", time: "05:30", type: "play", name: "Đi ghe Chợ nổi Cái Răng & Ăn hủ tiếu lắc trên sông", query: "Chợ nổi Cái Răng Cần Thơ", tip: "Đi trước 6h30 chợ mới đông và đẹp nhất" },
        { id: "ct2", zone: "north", slot: "Sáng", time: "09:30", type: "play", name: "Du lịch cộng đồng Cồn Sơn (cá lóc bay & làm bánh dân gian)", query: "Cồn Sơn Cần Thơ", tip: "Vườn trái cây miệt vườn rất vui và mát" },
        { id: "ct3", zone: "north", slot: "Chiều", time: "14:30", type: "view", name: "Nhà cổ Bình Thủy & Thiền viện Trúc Lâm Phương Nam", query: "Nhà cổ Bình Thủy Cần Thơ", tip: "Kiến trúc Nam Bộ xưa cực đẹp" },
        { id: "ct4", zone: "center", slot: "Chiều", time: "16:30", type: "eat", name: "Bánh xèo 7 Tới / Bánh cống Cô Út", query: "Bánh xèo 7 Tới Cần Thơ", tip: "Củ hủ dừa giòn, rau vườn ngập bàn" },
        { id: "ct5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Vịt nấu chao Thành Giao / Lẩu mắm Dạ Lý", query: "Vịt nấu chao Thành Giao Cần Thơ", tip: "Đặc sản trứ danh Cần Thơ, đi sớm đỡ đợi" },
        { id: "ct6", zone: "center", slot: "Tối", time: "20:30", type: "view", name: "Cầu đi bộ Ninh Kiều & Chợ đêm Tây Đô", query: "Bến Ninh Kiều Cần Thơ", tip: "Hóng gió sông Hậu cực mát" }
      ]
    },

    tphcm: {
      id: "tphcm",
      name: "TP. Hồ Chí Minh (Hẹn hò)",
      cityShort: "TP. Hồ Chí Minh",
      cityMatch: ["hồ chí minh", "ho chi minh", "tphcm", "sài gòn", "sai gon"],
      zones: [
        { id: "center", name: "Trung tâm · P. Sài Gòn / Bến Thành", axis: "center", lat: 10.7769, lng: 106.7009 },
        { id: "west", name: "Khu Tây · Bình Tân / Chợ Lớn", axis: "west", lat: 10.7428, lng: 106.6126 },
        { id: "east", name: "Khu Đông · Thảo Điền / Thủ Thiêm", axis: "east", lat: 10.8038, lng: 106.7335 },
        { id: "south", name: "Khu Nam · Phú Mỹ Hưng / Hồ Bán Nguyệt", axis: "south", lat: 10.7289, lng: 106.7185 }
      ],
      items: [
        { id: "sg1", zone: "west", slot: "Chiều", time: "17:00", type: "eat", name: "Saizeriya / Ăn tối & Xem phim Aeon Mall Bình Tân", query: "Aeon Mall Bình Tân TP.HCM", tip: "Ngay sát nhà Bình Tân, tiện gửi xe & ăn chơi" },
        { id: "sg2", zone: "west", slot: "Tối", time: "18:30", type: "eat", name: "Dimsum Chợ Lớn / Phố ẩm thực Hồ Thị Kỷ", query: "Phố ẩm thực Hồ Thị Kỷ TP.HCM", tip: "Tiện hướng từ Bình Tân chạy vào trung tâm" },
        { id: "sg3", zone: "center", slot: "Chiều", time: "15:00", type: "view", name: "Bảo tàng Mỹ thuật TP.HCM / Dinh Độc Lập", query: "Bảo tàng Mỹ thuật TP.HCM", tip: "Rất nhiều góc chụp ảnh nghệ thuật mát mẻ" },
        { id: "sg4", zone: "center", slot: "Chiều", time: "16:30", type: "play", name: "Saigon Waterbus ngắm hoàng hôn sông Sài Gòn", query: "Bến Bạch Đằng Saigon Waterbus", tip: "30k khứ hồi, nhớ đặt vé online trước 1 ngày" },
        { id: "sg5", zone: "center", slot: "Tối", time: "18:30", type: "view", name: "Nhà thờ Đức Bà, Đường Sách & Phố đi bộ Nguyễn Huệ", query: "Phố đi bộ Nguyễn Huệ TP.HCM", tip: "Lung linh nhất dịp Noel & cuối tuần" },
        { id: "sg6", zone: "center", slot: "Tối", time: "20:00", type: "cafe", name: "Chung cư 42 Nguyễn Huệ / Cà phê rooftop trung tâm", query: "Chung cư 42 Nguyễn Huệ TP.HCM", tip: "Ngắm phố đi bộ lên đèn từ trên cao" },
        { id: "sg7", zone: "center", slot: "Tối", time: "20:30", type: "eat", name: "Phố ốc Vĩnh Khánh (Q.4 cũ)", query: "Phố ốc Vĩnh Khánh TP.HCM", tip: "Thiên đường ốc ngon cho buổi hẹn tối" },
        { id: "sg8", zone: "east", slot: "Chiều", time: "15:00", type: "play", name: "Workshop làm gốm / vẽ tranh cặp đôi Thảo Điền", query: "Workshop gốm Thảo Điền TP.HCM", tip: "Tự tay làm quà kỷ niệm mang về" },
        { id: "sg9", zone: "east", slot: "Chiều", time: "17:00", type: "cafe", name: "Cà phê chill sân vườn Thảo Điền", query: "Quán cà phê đẹp Thảo Điền TP.HCM", tip: "Nhiều quán decor xanh mát yên tĩnh" },
        { id: "sg10", zone: "east", slot: "Tối", time: "18:30", type: "view", name: "Công viên bờ sông Thủ Thiêm (Ngắm Landmark & Q1)", query: "Công viên bờ sông Sài Gòn Thủ Thiêm", tip: "Gió sông mát rượi, chụp ảnh cực đẹp" },
        { id: "sg11", zone: "south", slot: "Chiều", time: "17:30", type: "view", name: "Hồ Bán Nguyệt, Cầu Ánh Sao & Ăn tối Crescent Mall", query: "Cầu Ánh Sao Phú Mỹ Hưng TP.HCM", tip: "Rộng thoáng, yên tĩnh và ít kẹt xe" }
      ]
    }
  };

  const ROUTE_STATE = {
    destId: "dalat",
    activeZoneFilter: "ALL",
    activeTypeFilter: "ALL",
    homestayAddress: "",
    homestayZone: "center",
    homestayLat: null,
    homestayLng: null,
    coordSource: "zone",
    coordLabel: "",
    isGeocoding: false,
    selectedIds: [],
    targetTripId: "",
    isSaving: false,
    // Bộ lọc cho phần Kho hoạt động nhúng trực tiếp trong "Gợi ý theo ngày"
    inlineZone: "ALL",
    inlineType: "ALL",
    inlineAddedIds: new Set()
  };

  function esc(str) {
    if (typeof escapeHtml === "function") return escapeHtml(str);
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function toast(msg, type = "info") {
    if (typeof showToast === "function") showToast(msg, type);
  }

  function getCurrentCatalog(destId = ROUTE_STATE.destId) {
    return ROUTE_CATALOG[destId] || ROUTE_CATALOG.dalat;
  }

  function detectDestFromText(text) {
    const t = String(text || "").toLowerCase();
    if (t.includes("đà lạt") || t.includes("da lat")) return "dalat";
    if (t.includes("nha trang")) return "nhatrang";
    if (t.includes("vũng tàu") || t.includes("vung tau")) return "vungtau";
    if (t.includes("phan thiết") || t.includes("mũi né") || t.includes("mui ne")) return "phanthiet";
    if (t.includes("phú quốc") || t.includes("phu quoc")) return "phuquoc";
    if (t.includes("phú quý") || t.includes("phu quy")) return "phuquy";
    if (t.includes("đà nẵng") || t.includes("da nang") || t.includes("hội an") || t.includes("hoi an")) return "danang";
    if (t.includes("quy nhơn") || t.includes("quy nhon")) return "quynhon";
    if (t.includes("huế") || t.includes("hue")) return "hue";
    if (t.includes("cần thơ") || t.includes("can tho")) return "cantho";
    if (t.includes("hồ chí minh") || t.includes("tphcm") || t.includes("sài gòn") || t.includes("noel") || t.includes("neol")) return "tphcm";
    return "dalat";
  }

  // =========================================================
  // 1. MỞ TIKTOK ĐÚNG CHUẨN: LAPTOP MỞ THẲNG TIKTOK · ANDROID BẬT APP TIKTOK
  // =========================================================

  function openTikTokSmart(keyword) {
    const clean = String(keyword || "").trim();
    if (!clean) return;
    const encoded = encodeURIComponent(clean);
    const webUrl = `https://www.tiktok.com/search?q=${encoded}`;
    const ua = navigator.userAgent || "";
    const isAndroid = /android/i.test(ua);
    const isIOS = /iphone|ipad|ipod/i.test(ua);

    if (isAndroid) {
      // Copy sẵn từ khóa phòng khi phiên bản app TikTok mở ra trang chủ không tự điền search
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(clean).catch(() => {});
      }
      toast(`Đang mở app TikTok (đã copy sẵn "${clean}" để dán nhanh nếu cần)`, "info");
      // Android Intent trỏ thẳng vào gói TikTok Việt Nam/ĐNÁ (com.ss.android.ugc.trill), có fallback về web
      const intentUrl =
        `intent://www.tiktok.com/search?q=${encoded}` +
        `#Intent;scheme=https;package=com.ss.android.ugc.trill;` +
        `S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      window.location.href = intentUrl;
      return;
    }

    if (isIOS) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(clean).catch(() => {});
      }
      window.open(webUrl, "_blank", "noopener,noreferrer");
      toast(`Đang mở TikTok (đã copy sẵn từ khóa "${clean}")`, "info");
      return;
    }

    // Trên Laptop / Máy tính: mở thẳng TikTok, tuyệt đối không qua Google site:tiktok.com
    window.open(webUrl, "_blank", "noopener,noreferrer");
  }

  function hideHomestaySearchChips(root = document) {
    const links = root.querySelectorAll("a[href], button.explore-chip");
    links.forEach((el) => {
      if (el.closest("#sr-modal, #sr-inline-catalog, #places-list, #budget-list, #place-modal, #expense-modal")) return;
      const href = (el.getAttribute("href") || "").toLowerCase();
      const txt = (el.textContent || "").trim().toLowerCase();
      const isHomestaySearch =
        (txt.includes("homestay") && (txt.includes("tìm") || txt.includes("maps") || txt.includes("tiktok") || el.classList.contains("explore-chip"))) ||
        (href.includes("homestay") && (href.includes("google.com/maps") || href.includes("tiktok.com")));
      if (isHomestaySearch) el.style.setProperty("display", "none", "important");
    });
  }

  function installGlobalLinkPatcher() {
    if (window._smartRouteLinkPatchV3) return;
    window._smartRouteLinkPatchV3 = true;

    // Chỉ can thiệp link TikTok trên điện thoại để gọi Android Intent mở thẳng app; trên Laptop để TikTok chạy tự nhiên!
    document.addEventListener(
      "click",
      (e) => {
        const a = e.target && e.target.closest ? e.target.closest('a[href*="tiktok.com/search"]') : null;
        if (!a) return;
        const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent || "");
        if (!isMobile) return; // Laptop: cho nhảy thẳng link tiktok.com/search gốc!

        e.preventDefault();
        e.stopPropagation();
        try {
          const u = new URL(a.href);
          const q = u.searchParams.get("q") || u.searchParams.get("keyword") || a.textContent || "";
          openTikTokSmart(q);
        } catch (err) {
          openTikTokSmart(a.textContent || "review du lịch");
        }
      },
      true
    );

    let mutTimer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(mutTimer);
      mutTimer = setTimeout(() => {
        hideHomestaySearchChips(document);
        injectInlineCatalogIntoSuggestModal();
      }, 90);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    hideHomestaySearchChips(document);
  }

  // =========================================================
  // 2. KHÓA TỌA ĐỘ HOMESTAY CHỐNG LỆCH GPS TP.HCM
  // =========================================================

  function getActiveCoords(destId = ROUTE_STATE.destId) {
    if (
      destId === ROUTE_STATE.destId &&
      ROUTE_STATE.coordSource === "exact" &&
      typeof ROUTE_STATE.homestayLat === "number" &&
      typeof ROUTE_STATE.homestayLng === "number"
    ) {
      return { lat: ROUTE_STATE.homestayLat, lng: ROUTE_STATE.homestayLng, isExact: true };
    }
    const cat = getCurrentCatalog(destId);
    const z = cat.zones.find((x) => x.id === ROUTE_STATE.homestayZone) || cat.zones[0];
    return { lat: z.lat, lng: z.lng, isExact: false, zoneName: z.name };
  }

  function extractCoordsFromText(text) {
    const s = String(text || "").trim();
    if (!s) return null;
    for (const re of [/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/, /@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/, /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/]) {
      const m = s.match(re);
      if (m) {
        const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
        if (lat >= 8 && lat <= 24 && lng >= 102 && lng <= 110.5) return { lat, lng };
      }
    }
    return null;
  }

  function ensureCityInAddress(rawAddr, cat) {
    const clean = String(rawAddr || "").trim();
    if (!clean) return cat.cityShort;
    if (extractCoordsFromText(clean)) return clean;
    const lower = clean.toLowerCase();
    const hasCity = (cat.cityMatch || []).some((kw) => lower.includes(kw));
    return hasCity ? clean : `${clean}, ${cat.cityShort}`;
  }

  async function geocodeHomestayAddress() {
    const cat = getCurrentCatalog();
    const raw = (document.getElementById("sr-homestay-addr")?.value || "").trim();
    ROUTE_STATE.homestayAddress = raw;

    if (!raw) {
      ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
      ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";
      renderCoordStatus(); renderNearbySearchChips(); renderItemsGrid(); renderRouteStatusAndFooter();
      return;
    }

    const direct = extractCoordsFromText(raw);
    if (direct) {
      ROUTE_STATE.homestayLat = direct.lat; ROUTE_STATE.homestayLng = direct.lng;
      ROUTE_STATE.coordSource = "exact";
      ROUTE_STATE.coordLabel = `Tọa độ chính xác (${direct.lat.toFixed(4)}, ${direct.lng.toFixed(4)})`;
      renderCoordStatus(); renderNearbySearchChips(); renderItemsGrid(); renderRouteStatusAndFooter();
      toast("Đã khóa chính xác tọa độ Homestay! 📍", "success");
      return;
    }

    const fullQuery = ensureCityInAddress(raw, cat);
    const btn = document.getElementById("sr-geocode-btn");
    ROUTE_STATE.isGeocoding = true;
    if (btn) { btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang định vị...`; }

    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=vn&q=${encodeURIComponent(fullQuery)}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0 && data[0].lat && data[0].lon) {
        const lat = parseFloat(data[0].lat), lng = parseFloat(data[0].lon);
        const z0 = cat.zones[0];
        if (Math.hypot(lat - z0.lat, lng - z0.lng) <= 0.65) {
          ROUTE_STATE.homestayLat = lat; ROUTE_STATE.homestayLng = lng;
          ROUTE_STATE.coordSource = "exact";
          ROUTE_STATE.coordLabel = `Đã khóa tại ${cat.cityShort} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
          toast(`Đã khóa tọa độ Homestay tại ${cat.cityShort}! 📍`, "success");
        } else {
          ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null; ROUTE_STATE.coordSource = "zone";
          toast(`Chưa khớp số nhà lẻ — đã tự khóa theo khu vực ${cat.cityShort}.`, "info");
        }
      } else {
        ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null; ROUTE_STATE.coordSource = "zone";
        toast(`Đã khóa tọa độ khu vực ${cat.cityShort} (bạn có thể dán tọa độ từ Maps nếu muốn chính xác từng hẻm).`, "info");
      }
    } catch (err) {
      ROUTE_STATE.coordSource = "zone";
    } finally {
      ROUTE_STATE.isGeocoding = false;
      if (btn) { btn.disabled = false; btn.innerHTML = `<i class="fa-solid fa-crosshairs"></i> Khóa tọa độ`; }
      renderCoordStatus(); renderNearbySearchChips(); renderItemsGrid(); renderRouteStatusAndFooter();
    }
  }

  function buildLockedNearbyMapsUrl(categoryKeyword) {
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();
    const rawAddr = (ROUTE_STATE.homestayAddress || "").trim();
    const cleanQuery =
      rawAddr && !extractCoordsFromText(rawAddr)
        ? `${categoryKeyword} gần ${ensureCityInAddress(rawAddr, cat)}`
        : `${categoryKeyword} ${cat.cityShort}`;
    return `https://www.google.com/maps/search/${encodeURIComponent(cleanQuery)}/@${coords.lat.toFixed(5)},${coords.lng.toFixed(5)},15z`;
  }

  function buildHomestayPinUrl() {
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();
    const rawAddr = (ROUTE_STATE.homestayAddress || "").trim();
    if (coords.isExact) return `https://www.google.com/maps/search/?api=1&query=${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`;
    if (rawAddr) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ensureCityInAddress(rawAddr, cat))}`;
    return `https://www.google.com/maps/search/?api=1&query=${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`;
  }

  // =========================================================
  // 3. NHÚNG TRỰC TIẾP KHO HOẠT ĐỘNG MỞ RỘNG VÀO POPUP "GỢI Ý THEO NGÀY"
  // =========================================================

  function getSuggestContext() {
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const activeTrip =
      (typeof AppState !== "undefined" && AppState.selectedTripId
        ? trips.find((t) => t.id === AppState.selectedTripId)
        : null) || trips[0] || null;

    let destId = "dalat";
    if (typeof SuggestState !== "undefined" && SuggestState.selectedDestId && ROUTE_CATALOG[SuggestState.selectedDestId]) {
      destId = SuggestState.selectedDestId;
    } else if (activeTrip) {
      destId = detectDestFromText(`${activeTrip.destination || ""} ${activeTrip.name || ""}`);
    }

    let dateStr = activeTrip ? activeTrip.startDate || "" : "";
    let dayNum = 1;
    if (typeof SuggestState !== "undefined" && Array.isArray(SuggestState.dayPlans)) {
      const idx = Number(SuggestState.selectedDayIndex) || 0;
      dayNum = idx + 1;
      const plan = SuggestState.dayPlans[idx];
      if (plan && (plan.date || plan.dateStr)) {
        dateStr = plan.date || plan.dateStr;
      } else if (activeTrip && typeof getDateRange === "function" && activeTrip.startDate && activeTrip.endDate) {
        const range = getDateRange(activeTrip.startDate, activeTrip.endDate);
        if (range[idx]) dateStr = range[idx];
      }
    }

    return { trip: activeTrip, destId, dateStr, dayNum };
  }

  function findSuggestScrollHost() {
    let modal = document.getElementById("suggest-modal");
    if (!modal || modal.classList.contains("hidden")) {
      const openModals = document.querySelectorAll(".modal:not(.hidden)");
      modal = Array.from(openModals).find(
        (m) => m.id !== "sr-modal" && m.id !== "planner-modal" && (m.textContent || "").includes("Tìm quán mới trend")
      );
    }
    if (!modal) return null;

    // Ưu tiên tìm đúng khung cuộn chứa danh sách hoạt động bên trong popup "Gợi ý theo ngày"
    const candidates = modal.querySelectorAll("div");
    let bestScroll = null;
    for (const el of candidates) {
      if (el.closest("#sr-inline-catalog")) continue;
      const cs = window.getComputedStyle(el);
      if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && el.scrollHeight > 120) {
        if ((el.textContent || "").includes("Tìm quán mới trend") || el.querySelectorAll("button").length >= 2) {
          bestScroll = el;
        }
      }
    }
    return bestScroll || modal.querySelector(".modal-box") || modal;
  }

  function injectInlineCatalogIntoSuggestModal() {
    const host = findSuggestScrollHost();
    if (!host) return;

    const ctx = getSuggestContext();
    const sig = `${ctx.destId}|${ctx.dateStr}|${ROUTE_STATE.inlineZone}|${ROUTE_STATE.inlineType}`;
    let box = host.querySelector("#sr-inline-catalog");

    if (box && box.dataset.sig === sig) return;

    if (!box) {
      box = document.createElement("div");
      box.id = "sr-inline-catalog";
      box.className = "sr-inline-wrap";
      host.appendChild(box);
    }

    const cat = getCurrentCatalog(ctx.destId);
    if (ROUTE_STATE.inlineZone !== "ALL" && !cat.zones.some((z) => z.id === ROUTE_STATE.inlineZone)) {
      ROUTE_STATE.inlineZone = "ALL";
    }

    box.dataset.sig = `${ctx.destId}|${ctx.dateStr}|${ROUTE_STATE.inlineZone}|${ROUTE_STATE.inlineType}`;

    const zoneMap = {};
    cat.zones.forEach((z) => { zoneMap[z.id] = z.name; });

    const filtered = cat.items.filter((it) => {
      const okZ = ROUTE_STATE.inlineZone === "ALL" || it.zone === ROUTE_STATE.inlineZone;
      const okT = ROUTE_STATE.inlineType === "ALL" || it.type === ROUTE_STATE.inlineType;
      return okZ && okT;
    });

    const dateLabel = ctx.dateStr
      ? (typeof formatDateShortVN === "function" ? formatDateShortVN(ctx.dateStr) : ctx.dateStr)
      : "";

    box.innerHTML = `
      <div class="sr-inline-head">
        <div>
          <h4><i class="fa-solid fa-sparkles"></i> Kho hoạt động mở rộng tại ${esc(cat.name)} (${cat.items.length} điểm)</h4>
          <div class="sr-inline-sub">Bấm <strong>+ Thêm</strong> để đưa thẳng vào <strong>Ngày ${ctx.dayNum}${dateLabel ? ` (${esc(dateLabel)})` : ""}</strong> · Chọn cùng 1 cung đường để không phải chạy vòng 15–20 km.</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-sr-open-full="true">
          <i class="fa-solid fa-house-user"></i> Nhập Homestay &amp; Vẽ lộ trình
        </button>
      </div>

      <div class="sr-inline-filters">
        <div class="sr-zone-tabs" style="margin-bottom:6px;">
          <button type="button" class="sr-zone-btn ${ROUTE_STATE.inlineZone === "ALL" ? "active" : ""}" data-sr-izone="ALL">Tất cả cung (${cat.items.length})</button>
          ${cat.zones
            .map((z) => {
              const cnt = cat.items.filter((i) => i.zone === z.id).length;
              return `<button type="button" class="sr-zone-btn ${ROUTE_STATE.inlineZone === z.id ? "active" : ""}" data-sr-izone="${esc(z.id)}">${esc(z.name)} (${cnt})</button>`;
            })
            .join("")}
        </div>
        <div class="sr-zone-tabs" style="margin-bottom:0;">
          ${Object.entries(TYPE_LABELS)
            .map(
              ([k, lbl]) =>
                `<button type="button" class="sr-type-btn ${ROUTE_STATE.inlineType === k ? "active" : ""}" data-sr-itype="${k}">${lbl}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="sr-inline-grid">
        ${filtered
          .map((it) => {
            const addedKey = `${ctx.dateStr}|${it.id}`;
            const isAdded = ROUTE_STATE.inlineAddedIds.has(addedKey);
            const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.query)}`;
            return `
              <div class="sr-inline-card">
                <div class="sr-inline-card-top">
                  <div>
                    <div class="sr-item-tags" style="margin-bottom:4px;">
                      <span class="sr-tag-slot">${esc(it.time)} · ${esc(it.slot)}</span>
                      <span class="sr-tag-zone">${esc(zoneMap[it.zone] || "")}</span>
                    </div>
                    <div class="sr-item-name">${esc(it.name)}</div>
                  </div>
                  <button type="button" class="sr-add-one-btn ${isAdded ? "is-added" : ""}" data-sr-add-one="${esc(it.id)}" data-sr-dest="${esc(ctx.destId)}">
                    ${isAdded ? "✓ Đã thêm" : "+ Thêm"}
                  </button>
                </div>
                <div class="sr-item-tip">${esc(it.tip)}</div>
                <div class="sr-item-links">
                  <a class="sr-mini-btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">📍 Maps</a>
                  <button type="button" class="sr-mini-btn tiktok" data-sr-tiktok="${esc("review " + it.name + " " + cat.cityShort)}">🎬 TikTok</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    if (!box.dataset.eventsBound) {
      box.dataset.eventsBound = "1";
      box.addEventListener("click", async (e) => {
        if (e.target.closest("[data-sr-open-full]")) {
          openSmartRouteModal();
          return;
        }
        const zBtn = e.target.closest("[data-sr-izone]");
        if (zBtn) {
          ROUTE_STATE.inlineZone = zBtn.dataset.srIzone;
          injectInlineCatalogIntoSuggestModal();
          return;
        }
        const tBtn = e.target.closest("[data-sr-itype]");
        if (tBtn) {
          ROUTE_STATE.inlineType = tBtn.dataset.srItype;
          injectInlineCatalogIntoSuggestModal();
          return;
        }
        const ttBtn = e.target.closest("[data-sr-tiktok]");
        if (ttBtn) {
          e.preventDefault();
          openTikTokSmart(ttBtn.dataset.srTiktok);
          return;
        }
        const addBtn = e.target.closest("[data-sr-add-one]");
        if (addBtn) {
          await addSingleInlineActivity(addBtn.dataset.srAddOne, addBtn.dataset.srDest, addBtn);
        }
      });
    }
  }

  async function addSingleInlineActivity(itemId, destId, btnEl) {
    if (!navigator.onLine) { toast("Đang mất mạng, không thể thêm hoạt động.", "error"); return; }
    const ctx = getSuggestContext();
    if (!ctx.trip || !ctx.dateStr) {
      toast("Hãy chọn hoặc tạo 1 chuyến đi trước để thêm hoạt động nhé!", "error");
      return;
    }
    const cat = getCurrentCatalog(destId);
    const it = cat.items.find((x) => x.id === itemId);
    if (!it) return;

    btnEl.disabled = true;
    btnEl.textContent = "Đang thêm...";
    try {
      await db.collection("trips").doc(ctx.trip.id).collection("activities").add({
        date: ctx.dateStr,
        startTime: it.time,
        title: it.name,
        location: it.query,
        category: it.type === "eat" || it.type === "cafe" ? "food" : "sightseeing",
        note: it.tip,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      ROUTE_STATE.inlineAddedIds.add(`${ctx.dateStr}|${it.id}`);
      btnEl.classList.add("is-added");
      btnEl.textContent = "✓ Đã thêm";
      toast(`Đã thêm "${it.name}" vào Ngày ${ctx.dayNum}! 💙`, "success");
    } catch (err) {
      btnEl.textContent = "+ Thêm";
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi thêm hoạt động.", "error");
    } finally {
      btnEl.disabled = false;
    }
  }

  // =========================================================
  // 4. CSS & MODAL "LỘ TRÌNH TỪ HOMESTAY"
  // =========================================================

  function injectSmartRouteStyles() {
    if (document.getElementById("smart-route-v3-styles")) return;
    const style = document.createElement("style");
    style.id = "smart-route-v3-styles";
    style.textContent = `
      /* Khối Kho hoạt động mở rộng nhúng ngay trong popup "Gợi ý theo ngày" */
      .sr-inline-wrap {
        margin-top: 18px;
        padding: 15px 16px;
        border-radius: 16px;
        background: linear-gradient(180deg, #f2f8ff 0%, #ffffff 100%);
        border: 1.5px solid #bfe0ff;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .sr-inline-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .sr-inline-head h4 {
        margin: 0 0 3px;
        font-family: 'Quicksand', sans-serif;
        font-size: 1.02rem;
        color: #0f2f54;
      }

      .sr-inline-sub {
        font-size: 0.8rem;
        color: #466585;
        line-height: 1.4;
      }

      .sr-inline-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 9px;
      }

      .sr-inline-card {
        background: #ffffff;
        border: 1px solid #d6e9fc;
        border-radius: 12px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .sr-inline-card-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
      }

      .sr-add-one-btn {
        border: 1px solid #1d84ec;
        background: #edf6ff;
        color: #1462b8;
        border-radius: 999px;
        padding: 4px 10px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.76rem;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .sr-add-one-btn:hover { background: #1d84ec; color: #ffffff; }
      .sr-add-one-btn.is-added { background: #dcfce7; border-color: #86efac; color: #15803d; }

      .sr-type-btn {
        border: 1px solid #d5e7fa;
        background: #ffffff;
        color: #365778;
        border-radius: 999px;
        padding: 4px 10px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.76rem;
        font-weight: 800;
        cursor: pointer;
      }

      .sr-type-btn.active {
        background: #0f3d73;
        border-color: #0f3d73;
        color: #ffffff;
      }

      /* Modal Lộ trình từ Homestay */
      #sr-modal .modal-box.modal-xl {
        max-width: 900px; width: 96vw; padding: 18px 22px; max-height: 92vh;
        display: flex; flex-direction: column;
      }
      .sr-scroll { overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 14px; padding-right: 4px; }
      .sr-box { border: 1px solid #d5e8fc; border-radius: 14px; padding: 14px 16px; background: #ffffff; }
      .sr-homestay-box { background: linear-gradient(135deg, #edf6ff 0%, #f8fbff 100%); border: 1.5px solid #b9dbfb; }
      .sr-box-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
      .sr-box-head h4 { margin: 0; font-family: 'Quicksand', sans-serif; font-size: 1rem; color: #0f2f54; display: flex; align-items: center; gap: 7px; }
      .sr-row-2 { display: grid; grid-template-columns: 1.2fr 1.2fr; gap: 10px; }
      .sr-addr-row { display: flex; gap: 8px; align-items: stretch; }
      .sr-addr-row input { flex: 1; min-width: 0; }
      .sr-coord-pill { margin-top: 7px; display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 800; line-height: 1.35; }
      .sr-coord-pill.exact { background: #dcfce7; color: #15803d; }
      .sr-coord-pill.zone { background: #e0f2fe; color: #0369a1; }
      .sr-gps-tip { margin-top: 8px; font-size: 0.76rem; color: #475569; line-height: 1.45; background: rgba(255,255,255,0.75); padding: 7px 10px; border-radius: 9px; border: 1px solid #d7e8fb; }

      .sr-nearby-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed #c4dffb; }
      .sr-chip-link { display: inline-flex; align-items: center; gap: 5px; padding: 5px 11px; border-radius: 999px; background: #ffffff; border: 1px solid #b8dafc; color: #145da6; font-family: 'Nunito', sans-serif; font-size: 0.78rem; font-weight: 800; text-decoration: none; cursor: pointer; }
      .sr-chip-link:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .sr-chip-link.pin-first { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .sr-chip-link.pin-first:hover { background: #146cc7; }

      .sr-zone-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
      .sr-zone-btn { border: 1.5px solid #cfe4fa; background: #f8fbff; color: #1a4d80; border-radius: 999px; padding: 5px 11px; font-family: 'Nunito', sans-serif; font-size: 0.78rem; font-weight: 800; cursor: pointer; }
      .sr-zone-btn.active { background: linear-gradient(135deg, #1d84ec, #4aa5ff); border-color: #1d84ec; color: #ffffff; }

      .sr-warn-banner { padding: 10px 14px; border-radius: 12px; background: #fffbeb; border: 1.5px solid #fcd34d; color: #92400e; font-size: 0.83rem; line-height: 1.45; }
      .sr-ok-banner { padding: 10px 14px; border-radius: 12px; background: #ecfdf5; border: 1.5px solid #86efac; color: #065f46; font-size: 0.83rem; line-height: 1.45; }

      .sr-items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(255px, 1fr)); gap: 10px; }
      .sr-item-card { border: 1.5px solid #dcebfa; border-radius: 12px; padding: 10px 12px; background: #fafdff; display: flex; flex-direction: column; gap: 6px; }
      .sr-item-card.selected { border-color: #1d84ec; background: #edf6ff; box-shadow: 0 4px 12px rgba(29,132,236,0.14); }
      .sr-item-check { display: flex; align-items: flex-start; gap: 8px; cursor: pointer; flex: 1; }
      .sr-item-check input { margin-top: 3px; width: 16px; height: 16px; accent-color: #1d84ec; cursor: pointer; flex-shrink: 0; }
      .sr-item-name { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.9rem; color: #0f2f54; line-height: 1.3; }
      .sr-item-tags { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; font-size: 0.72rem; font-weight: 800; }
      .sr-tag-slot { padding: 2px 7px; border-radius: 999px; background: #e0f2fe; color: #0369a1; }
      .sr-tag-zone { padding: 2px 7px; border-radius: 999px; background: #f1f5f9; color: #475569; }
      .sr-item-tip { font-size: 0.77rem; color: #526f8c; line-height: 1.35; }
      .sr-item-links { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px; }

      .sr-mini-btn { border: 1px solid #c7e0fb; background: #ffffff; color: #165ca8; border-radius: 999px; padding: 3px 9px; font-family: 'Nunito', sans-serif; font-size: 0.73rem; font-weight: 800; text-decoration: none; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
      .sr-mini-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .sr-mini-btn.tiktok { color: #0f172a; border-color: #cbd5e1; }
      .sr-mini-btn.tiktok:hover { background: #0f172a; border-color: #0f172a; color: #ffffff; }

      .sr-footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 12px; padding-top: 12px; border-top: 1px solid #dcebfa; }
      .sr-footer-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .sr-footer select { padding: 7px 11px; border-radius: 999px; border: 1.5px solid #cde5fd; background: #fafdff; font-family: 'Nunito', sans-serif; font-size: 0.82rem; font-weight: 700; color: #123458; }

      @media (max-width: 720px) {
        #sr-modal .modal-box.modal-xl { padding: 14px; }
        .sr-row-2 { grid-template-columns: 1fr; }
        .sr-addr-row { flex-direction: column; }
        .sr-items-grid, .sr-inline-grid { grid-template-columns: 1fr; }
        .sr-footer { flex-direction: column; align-items: stretch; }
        .sr-footer-group { width: 100%; }
        .sr-footer-group .btn, .sr-footer-group select { flex: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  function injectSmartRouteModal() {
    if (document.getElementById("sr-modal")) return;

    const destOptions = Object.values(ROUTE_CATALOG)
      .map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`)
      .join("");

    const modal = document.createElement("div");
    modal.id = "sr-modal";
    modal.className = "modal hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-backdrop" data-close-sr="true"></div>
      <div class="modal-box modal-xl">
        <div class="modal-header">
          <h3><i class="fa-solid fa-route"></i> Lộ trình từ Homestay &amp; Kho hoạt động</h3>
          <button type="button" class="icon-btn" data-close-sr="true"><i class="fa-solid fa-xmark"></i></button>
        </div>

        <div class="sr-scroll">
          <div class="sr-box sr-homestay-box">
            <div class="sr-box-head">
              <h4><i class="fa-solid fa-house-user"></i> 1. Homestay đã đặt (khóa tọa độ, không bị lệch GPS TP.HCM)</h4>
              <button type="button" id="sr-save-homestay-btn" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-floppy-disk"></i> Lưu Homestay
              </button>
            </div>

            <div class="sr-row-2" style="margin-bottom:10px;">
              <div class="form-group">
                <label for="sr-dest-select">Điểm đến muốn lên lịch trước</label>
                <select id="sr-dest-select">${destOptions}</select>
              </div>
              <div class="form-group">
                <label for="sr-homestay-zone">Khu vực của Homestay (khóa vùng bản đồ)</label>
                <select id="sr-homestay-zone"></select>
              </div>
            </div>

            <div class="form-group">
              <label for="sr-homestay-addr">Địa chỉ Homestay, tọa độ (11.94..., 108.45...) hoặc link Maps máy tính</label>
              <div class="sr-addr-row">
                <input type="text" id="sr-homestay-addr" placeholder="VD: 20 Hùng Vương, P.10, Đà Lạt (hoặc dán tọa độ từ Google Maps)">
                <button type="button" id="sr-geocode-btn" class="btn btn-soft btn-sm">
                  <i class="fa-solid fa-crosshairs"></i> Khóa tọa độ
                </button>
              </div>
              <div id="sr-coord-status"></div>
            </div>

            <div id="sr-nearby-bar" class="sr-nearby-chips"></div>

            <div class="sr-gps-tip">
              <i class="fa-solid fa-lightbulb" style="color:#d97706;"></i>
              <strong>Mẹo tìm quán quanh Homestay từ xa trên điện thoại:</strong>
              Bấm nút xanh <strong>🏠 Ghim Homestay trên Maps</strong> trước để bản đồ bay thẳng tới đúng Homestay; sau đó bấm nút <em>Nhà hàng / Cà phê</em> ngay trong app Google Maps để xem toàn bộ quán kèm điểm sao!
            </div>
          </div>

          <div id="sr-route-status"></div>

          <div class="sr-box">
            <div class="sr-box-head">
              <h4><i class="fa-solid fa-compass"></i> 2. Chọn hoạt động &amp; quán ăn cùng cung đường</h4>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" id="sr-auto-cluster-btn" class="btn btn-soft btn-sm">
                  <i class="fa-solid fa-wand-magic-sparkles"></i> Tự gom 1 ngày gần Homestay
                </button>
                <button type="button" id="sr-clear-picks-btn" class="btn btn-soft btn-sm">Bỏ chọn</button>
              </div>
            </div>

            <div id="sr-zone-tabs" class="sr-zone-tabs"></div>
            <div id="sr-type-tabs" class="sr-zone-tabs"></div>
            <div id="sr-items-grid" class="sr-items-grid"></div>
          </div>
        </div>

        <div class="sr-footer">
          <div class="sr-footer-group">
            <a id="sr-open-route-maps" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">
              <i class="fa-solid fa-map-location-dot"></i> Vẽ lộ trình từ Homestay trên Maps
            </a>
          </div>
          <div class="sr-footer-group">
            <select id="sr-day-select" aria-label="Chọn ngày đẩy vào lịch trình"></select>
            <button type="button" id="sr-push-itin-btn" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-calendar-plus"></i> Đẩy vào Tab Lịch trình
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelectorAll("[data-close-sr]").forEach((el) => el.addEventListener("click", () => modal.classList.add("hidden")));

    document.getElementById("sr-dest-select").addEventListener("change", (e) => {
      ROUTE_STATE.destId = e.target.value;
      ROUTE_STATE.activeZoneFilter = "ALL";
      ROUTE_STATE.activeTypeFilter = "ALL";
      ROUTE_STATE.selectedIds = [];
      ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
      ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";
      const cat = ROUTE_CATALOG[ROUTE_STATE.destId];
      ROUTE_STATE.homestayZone = cat && cat.zones[0] ? cat.zones[0].id : "center";
      renderSmartRouteUI();
    });

    document.getElementById("sr-homestay-zone").addEventListener("change", (e) => {
      ROUTE_STATE.homestayZone = e.target.value;
      if (ROUTE_STATE.coordSource !== "exact") { renderCoordStatus(); renderNearbySearchChips(); }
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-homestay-addr").addEventListener("input", (e) => {
      ROUTE_STATE.homestayAddress = e.target.value;
      const direct = extractCoordsFromText(e.target.value);
      if (direct) {
        ROUTE_STATE.homestayLat = direct.lat; ROUTE_STATE.homestayLng = direct.lng;
        ROUTE_STATE.coordSource = "exact";
        ROUTE_STATE.coordLabel = `Tọa độ chính xác (${direct.lat.toFixed(4)}, ${direct.lng.toFixed(4)})`;
      } else {
        ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
        ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";
      }
      renderCoordStatus(); renderNearbySearchChips(); renderItemsGrid(); renderRouteStatusAndFooter();
    });

    document.getElementById("sr-geocode-btn").addEventListener("click", geocodeHomestayAddress);
    document.getElementById("sr-save-homestay-btn").addEventListener("click", saveHomestayToTrip);
    document.getElementById("sr-auto-cluster-btn").addEventListener("click", autoPickSameCorridor);
    document.getElementById("sr-clear-picks-btn").addEventListener("click", () => {
      ROUTE_STATE.selectedIds = []; renderItemsGrid(); renderRouteStatusAndFooter();
    });

    document.getElementById("sr-zone-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sr-zone]");
      if (!btn) return;
      ROUTE_STATE.activeZoneFilter = btn.dataset.srZone;
      renderZoneTabs(); renderItemsGrid();
    });

    document.getElementById("sr-type-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sr-type]");
      if (!btn) return;
      ROUTE_STATE.activeTypeFilter = btn.dataset.srType;
      renderZoneTabs(); renderItemsGrid();
    });

    document.getElementById("sr-items-grid").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-sr-pick]");
      if (!cb) return;
      const id = cb.dataset.srPick;
      if (cb.checked) { if (!ROUTE_STATE.selectedIds.includes(id)) ROUTE_STATE.selectedIds.push(id); }
      else { ROUTE_STATE.selectedIds = ROUTE_STATE.selectedIds.filter((x) => x !== id); }
      cb.closest(".sr-item-card")?.classList.toggle("selected", cb.checked);
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-items-grid").addEventListener("click", (e) => {
      const ttBtn = e.target.closest("[data-sr-tiktok]");
      if (ttBtn) { e.preventDefault(); openTikTokSmart(ttBtn.dataset.srTiktok); }
    });

    document.getElementById("sr-push-itin-btn").addEventListener("click", pushSelectedRouteToItinerary);
  }

  function renderCoordStatus() {
    const el = document.getElementById("sr-coord-status");
    if (!el) return;
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();
    el.innerHTML = coords.isExact
      ? `<span class="sr-coord-pill exact"><i class="fa-solid fa-circle-check"></i> ${esc(ROUTE_STATE.coordLabel || `Đã khóa tọa độ Homestay (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`)}</span>`
      : `<span class="sr-coord-pill zone"><i class="fa-solid fa-location-crosshairs"></i> Đang khóa khung bản đồ tại ${esc(cat.cityShort)} — ${esc(coords.zoneName || "")} (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})</span>`;
  }

  function renderNearbySearchChips() {
    const bar = document.getElementById("sr-nearby-bar");
    if (!bar) return;
    const cat = getCurrentCatalog();
    const searches = [
      { icon: "🍜", label: "Ăn sáng gần đây", kw: "quán ăn sáng" },
      { icon: "🍽️", label: "Quán ăn ngon", kw: "quán ăn ngon" },
      { icon: "☕", label: "Cà phê đẹp", kw: "quán cà phê" },
      { icon: "🛵", label: "Thuê xe máy", kw: "thuê xe máy" },
      { icon: "🍲", label: "Đặc sản ăn tối", kw: "nhà hàng đặc sản" }
    ];
    bar.innerHTML =
      `<span style="width:100%;font-size:0.78rem;font-weight:800;color:#14569e;"><i class="fa-solid fa-map-pin"></i> Mở Google Maps đã khóa khung tại <strong>${esc(cat.cityShort)}</strong>:</span>` +
      `<a class="sr-chip-link pin-first" href="${buildHomestayPinUrl()}" target="_blank" rel="noopener noreferrer">🏠 Ghim Homestay trên Maps</a>` +
      searches.map((it) => `<a class="sr-chip-link" href="${buildLockedNearbyMapsUrl(it.kw)}" target="_blank" rel="noopener noreferrer">${it.icon} ${esc(it.label)}</a>`).join("");
  }

  function renderZoneTabs() {
    const tabs = document.getElementById("sr-zone-tabs");
    const typeTabs = document.getElementById("sr-type-tabs");
    const zoneSel = document.getElementById("sr-homestay-zone");
    const cat = getCurrentCatalog();

    if (zoneSel) {
      zoneSel.innerHTML = cat.zones.map((z) => `<option value="${esc(z.id)}">${esc(z.name)}</option>`).join("");
      zoneSel.value = cat.zones.some((z) => z.id === ROUTE_STATE.homestayZone) ? ROUTE_STATE.homestayZone : cat.zones[0].id;
    }

    if (tabs) {
      tabs.innerHTML = [
        `<button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === "ALL" ? "active" : ""}" data-sr-zone="ALL">Tất cả (${cat.items.length})</button>`,
        ...cat.zones.map((z) => {
          const cnt = cat.items.filter((i) => i.zone === z.id).length;
          return `<button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === z.id ? "active" : ""}" data-sr-zone="${esc(z.id)}">${esc(z.name)} (${cnt})</button>`;
        })
      ].join("");
    }

    if (typeTabs) {
      typeTabs.innerHTML = Object.entries(TYPE_LABELS)
        .map(([k, lbl]) => `<button type="button" class="sr-type-btn ${ROUTE_STATE.activeTypeFilter === k ? "active" : ""}" data-sr-type="${k}">${lbl}</button>`)
        .join("");
    }
  }

  function getDirectionsOriginString() {
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();
    if (coords.isExact) return `${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`;
    const raw = (ROUTE_STATE.homestayAddress || "").trim();
    return raw ? ensureCityInAddress(raw, cat) : "";
  }

  function renderItemsGrid() {
    const grid = document.getElementById("sr-items-grid");
    if (!grid) return;
    const cat = getCurrentCatalog();
    const zoneMap = {};
    cat.zones.forEach((z) => { zoneMap[z.id] = z.name; });

    const list = cat.items.filter(
      (it) =>
        (ROUTE_STATE.activeZoneFilter === "ALL" || it.zone === ROUTE_STATE.activeZoneFilter) &&
        (ROUTE_STATE.activeTypeFilter === "ALL" || it.type === ROUTE_STATE.activeTypeFilter)
    );
    const originStr = getDirectionsOriginString();

    grid.innerHTML = list.map((it) => {
      const checked = ROUTE_STATE.selectedIds.includes(it.id);
      const mapsUrl = originStr
        ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originStr)}&destination=${encodeURIComponent(it.query)}&travelmode=driving`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.query)}`;
      return `
        <div class="sr-item-card ${checked ? "selected" : ""}">
          <div class="sr-item-top">
            <label class="sr-item-check">
              <input type="checkbox" data-sr-pick="${esc(it.id)}" ${checked ? "checked" : ""}>
              <span class="sr-item-name">${esc(it.name)}</span>
            </label>
          </div>
          <div class="sr-item-tags">
            <span class="sr-tag-slot">${esc(it.slot)} · ${esc(it.time)}</span>
            <span class="sr-tag-zone">${esc(zoneMap[it.zone] || "")}</span>
          </div>
          <div class="sr-item-tip">${esc(it.tip)}</div>
          <div class="sr-item-links">
            <a class="sr-mini-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">${originStr ? "📏 Đo km từ Homestay" : "📍 Xem trên Maps"}</a>
            <button type="button" class="sr-mini-btn tiktok" data-sr-tiktok="${esc("review " + it.name + " " + cat.cityShort)}">🎬 Review TikTok</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderRouteStatusAndFooter() {
    const statusBox = document.getElementById("sr-route-status");
    const routeBtn = document.getElementById("sr-open-route-maps");
    const pushBtn = document.getElementById("sr-push-itin-btn");
    const cat = getCurrentCatalog();

    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    picked.sort((a, b) => a.time.localeCompare(b.time));
    if (pushBtn) pushBtn.innerHTML = `<i class="fa-solid fa-calendar-plus"></i> Đẩy ${picked.length} điểm vào Lịch trình`;

    const zoneObjs = {};
    cat.zones.forEach((z) => { zoneObjs[z.id] = z; });
    const outerZones = [...new Set(picked.map((p) => p.zone).filter((zid) => zoneObjs[zid] && zoneObjs[zid].axis !== "center"))];

    if (statusBox) {
      if (picked.length === 0) statusBox.innerHTML = "";
      else if (outerZones.length >= 2) {
        statusBox.innerHTML = `<div class="sr-warn-banner"><strong>⚠️ Cảnh báo ngược cung đường (dễ chạy 15–30 km):</strong> Bạn đang gộp chung <strong>${esc(outerZones.map((z) => zoneObjs[z].name).join(" + "))}</strong> vào cùng 1 ngày. Nên tách cung đường kia sang ngày khác!</div>`;
      } else {
        statusBox.innerHTML = `<div class="sr-ok-banner"><strong>✅ Lộ trình gom cung đường hợp lý (${picked.length} điểm):</strong><br>${ROUTE_STATE.homestayAddress ? "🏠 Homestay ➔ " : ""}${esc(picked.map((p) => `${p.time} ${p.name}`).join(" ➔ "))}</div>`;
      }
    }

    if (routeBtn) {
      const originStr = getDirectionsOriginString();
      if (picked.length === 0) routeBtn.href = buildHomestayPinUrl();
      else {
        const stops = picked.map((p) => p.query).slice(0, 8);
        const startPoint = originStr || stops[0];
        const dest = originStr ? originStr : stops[stops.length - 1];
        const waypoints = originStr ? stops : stops.slice(1, -1);
        const wpParam = waypoints.length ? `&waypoints=${encodeURIComponent(waypoints.join("|"))}` : "";
        routeBtn.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(startPoint)}&destination=${encodeURIComponent(dest)}${wpParam}&travelmode=driving`;
      }
    }
  }

  function renderSmartRouteUI() {
    document.getElementById("sr-dest-select").value = ROUTE_STATE.destId;
    document.getElementById("sr-homestay-addr").value = ROUTE_STATE.homestayAddress || "";
    renderZoneTabs(); renderCoordStatus(); renderNearbySearchChips(); renderItemsGrid(); renderRouteStatusAndFooter();
  }

  function autoPickSameCorridor() {
    const cat = getCurrentCatalog();
    const targetZone = ROUTE_STATE.activeZoneFilter !== "ALL" ? ROUTE_STATE.activeZoneFilter : ROUTE_STATE.homestayZone || cat.zones[0].id;
    const poolSame = cat.items.filter((i) => i.zone === targetZone);
    const poolCenter = cat.items.filter((i) => i.zone === "center");
    const chosen = [];

    ["Sáng", "Trưa", "Chiều", "Tối"].forEach((sl) => {
      const hit = poolSame.find((i) => i.slot === sl && !chosen.includes(i.id)) ||
                  (targetZone !== "center" && sl === "Tối" ? poolCenter.find((i) => i.slot === sl) : null);
      if (hit) chosen.push(hit.id);
    });
    poolSame.forEach((i) => { if (chosen.length < 5 && !chosen.includes(i.id)) chosen.push(i.id); });

    ROUTE_STATE.selectedIds = chosen;
    renderItemsGrid(); renderRouteStatusAndFooter();
    toast(`Đã tự gom ${chosen.length} điểm mượt cùng cung đường (không chạy ngược hướng)! 💙`, "success");
  }

  async function saveHomestayToTrip() {
    const addr = (document.getElementById("sr-homestay-addr")?.value || "").trim();
    const zone = document.getElementById("sr-homestay-zone")?.value || "center";
    ROUTE_STATE.homestayAddress = addr;
    ROUTE_STATE.homestayZone = zone;
    if (addr && ROUTE_STATE.coordSource !== "exact") await geocodeHomestayAddress();

    const payload = {
      homestayAddress: ROUTE_STATE.homestayAddress,
      homestayZone: ROUTE_STATE.homestayZone,
      homestayLat: ROUTE_STATE.homestayLat,
      homestayLng: ROUTE_STATE.homestayLng,
      homestayCoordSource: ROUTE_STATE.coordSource
    };
    try {
      const cache = JSON.parse(localStorage.getItem(LOCAL_HOMESTAY_KEY) || "{}");
      cache[ROUTE_STATE.targetTripId || ROUTE_STATE.destId] = payload;
      localStorage.setItem(LOCAL_HOMESTAY_KEY, JSON.stringify(cache));
    } catch (e) {}

    if (ROUTE_STATE.targetTripId && typeof db !== "undefined" && db && navigator.onLine) {
      try {
        await db.collection("trips").doc(ROUTE_STATE.targetTripId).set(payload, { merge: true });
        toast("Đã lưu địa chỉ & tọa độ Homestay vào chuyến đi! 🏠", "success");
        return;
      } catch (err) {}
    }
    toast("Đã lưu địa chỉ & tọa độ Homestay!", "success");
  }

  function syncTripDaySelect() {
    const sel = document.getElementById("sr-day-select");
    if (!sel) return;
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const trip = trips.find((t) => t.id === ROUTE_STATE.targetTripId) || trips[0] || null;
    if (!trip) { sel.innerHTML = `<option value="">(Tạo chuyến đi trước để đẩy)</option>`; return; }
    ROUTE_STATE.targetTripId = trip.id;
    let dates = [trip.startDate];
    if (typeof getDateRange === "function" && trip.startDate && trip.endDate) dates = getDateRange(trip.startDate, trip.endDate);
    sel.innerHTML = dates
      .map((d, i) => `<option value="${esc(d)}">Ngày ${i + 1} (${esc(typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d)}) — ${esc(trip.name)}</option>`)
      .join("");
  }

  async function pushSelectedRouteToItinerary() {
    if (ROUTE_STATE.isSaving) return;
    if (!navigator.onLine) { toast("Đang mất mạng, không thể lưu lịch trình.", "error"); return; }
    const dateVal = document.getElementById("sr-day-select")?.value || "";
    if (!ROUTE_STATE.targetTripId || !dateVal) { toast("Hãy tạo ít nhất 1 chuyến đi ở Tab Lịch trình trước nhé!", "error"); return; }

    const cat = getCurrentCatalog();
    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    if (picked.length === 0) { toast("Hãy tick chọn ít nhất 1 hoạt động ở trên trước khi đẩy nhé!", "info"); return; }

    picked.sort((a, b) => a.time.localeCompare(b.time));
    const btn = document.getElementById("sr-push-itin-btn");
    ROUTE_STATE.isSaving = true;
    btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...`;
    try {
      const batch = db.batch();
      const colRef = db.collection("trips").doc(ROUTE_STATE.targetTripId).collection("activities");
      picked.forEach((it) => {
        batch.set(colRef.doc(), {
          date: dateVal, startTime: it.time, title: it.name, location: it.query,
          category: it.type === "eat" || it.type === "cafe" ? "food" : "sightseeing",
          note: it.tip,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();
      document.getElementById("sr-modal").classList.add("hidden");
      document.querySelector('.tab-btn[data-tab="itinerary"]')?.click();
      toast(`Đã thêm ${picked.length} hoạt động cùng cung đường vào lịch trình! 💙`, "success");
    } catch (err) {
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu lịch trình.", "error");
    } finally {
      ROUTE_STATE.isSaving = false; btn.disabled = false; renderRouteStatusAndFooter();
    }
  }

  function openSmartRouteModal() {
    injectSmartRouteModal();
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const activeTrip =
      (typeof AppState !== "undefined" && AppState.selectedTripId
        ? trips.find((t) => t.id === AppState.selectedTripId)
        : null) || trips[0] || null;

    ROUTE_STATE.homestayAddress = ""; ROUTE_STATE.homestayZone = "center";
    ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
    ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";

    if (activeTrip) {
      ROUTE_STATE.targetTripId = activeTrip.id;
      ROUTE_STATE.destId = detectDestFromText(`${activeTrip.destination || ""} ${activeTrip.name || ""}`);
      if (activeTrip.homestayAddress) ROUTE_STATE.homestayAddress = activeTrip.homestayAddress;
      if (activeTrip.homestayZone) ROUTE_STATE.homestayZone = activeTrip.homestayZone;
      if (typeof activeTrip.homestayLat === "number" && typeof activeTrip.homestayLng === "number") {
        ROUTE_STATE.homestayLat = activeTrip.homestayLat; ROUTE_STATE.homestayLng = activeTrip.homestayLng;
        ROUTE_STATE.coordSource = activeTrip.homestayCoordSource || "exact";
      }
    }

    if (!ROUTE_STATE.homestayAddress) {
      try {
        const cache = JSON.parse(localStorage.getItem(LOCAL_HOMESTAY_KEY) || "{}");
        const saved = cache[ROUTE_STATE.targetTripId || ROUTE_STATE.destId];
        if (saved) {
          ROUTE_STATE.homestayAddress = saved.homestayAddress || "";
          ROUTE_STATE.homestayZone = saved.homestayZone || "center";
          if (typeof saved.homestayLat === "number" && typeof saved.homestayLng === "number") {
            ROUTE_STATE.homestayLat = saved.homestayLat; ROUTE_STATE.homestayLng = saved.homestayLng;
            ROUTE_STATE.coordSource = saved.homestayCoordSource || "exact";
          }
        }
      } catch (e) {}
    }

    ROUTE_STATE.activeZoneFilter = "ALL";
    ROUTE_STATE.activeTypeFilter = "ALL";
    syncTripDaySelect();
    renderSmartRouteUI();
    document.getElementById("sr-modal").classList.remove("hidden");
  }

  function injectSmartRouteButtons() {
    const anchor =
      document.getElementById("open-itinerary-planner-btn") ||
      document.getElementById("open-suggest-itinerary-btn") ||
      document.getElementById("add-activity-btn");

    if (anchor && !document.getElementById("open-smart-route-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "open-smart-route-btn";
      btn.className = "btn btn-soft btn-sm";
      btn.innerHTML = `<i class="fa-solid fa-route"></i> Lộ trình từ Homestay`;
      btn.addEventListener("click", openSmartRouteModal);
      anchor.parentNode.insertBefore(btn, anchor);
    }

    const addPlaceBtn = document.getElementById("add-place-btn");
    if (addPlaceBtn && !document.getElementById("open-places-route-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "open-places-route-btn";
      btn.className = "btn btn-soft";
      btn.style.marginRight = "8px";
      btn.innerHTML = `<i class="fa-solid fa-route"></i> Quán quanh Homestay`;
      btn.addEventListener("click", openSmartRouteModal);
      addPlaceBtn.parentNode.insertBefore(btn, addPlaceBtn);
    }
  }

  if (typeof window.renderTripDetail === "function" && !window._smartRouteWrapped) {
    window._smartRouteWrapped = true;
    const _orig = window.renderTripDetail;
    window.renderTripDetail = function () { _orig(); injectSmartRouteButtons(); };
  }

  if (typeof window.renderSuggestModalContent === "function" && !window._smartSuggestWrapped) {
    window._smartSuggestWrapped = true;
    const _origSuggest = window.renderSuggestModalContent;
    window.renderSuggestModalContent = function () {
      _origSuggest();
      setTimeout(injectInlineCatalogIntoSuggestModal, 30);
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectSmartRouteStyles();
    installGlobalLinkPatcher();
    injectSmartRouteButtons();
    setTimeout(injectSmartRouteButtons, 600);
  });
})();
