// =========================================================
// KHO TUYẾN ĐƯỜNG ĐA DẠNG & LỘ TRÌNH TỪ HOMESTAY (smart-route.js v5)
// - Sửa dứt điểm lỗi lệch ID loại trừ (#places-grid, #expenses-list) tránh ẩn nhầm thẻ lưu
// - Mở rộng đủ 15 tỉnh du lịch (~225 điểm) — bổ sung Sa Pa & Hà Nội đồng bộ toàn web
// - Đọc trực tiếp AppState.activities để đánh dấu "✓ Đã có ở Ngày X" tức thì, giảm lượt đọc Firestore
// - Phủ đầy đủ Dark Mode cho toàn bộ nút lọc cung đường, nút Maps/TikTok & thanh cảnh báo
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

  // 15 điểm đến du lịch · ~225 điểm thực tế gom theo CUNG ĐƯỜNG ĐỊA LÝ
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
        { id: "west", name: "Cung Tây · Tà Nung / Cam Ly", axis: "west", lat: 11.9465, lng: 108.3950 },
        { id: "north", name: "Cung Bắc · Langbiang / Suối Vàng", axis: "north", lat: 12.0185, lng: 108.4310 }
      ],
      items: [
        { id: "dl1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Bánh căn Nhà Chung / Tăng Bạt Hổ", query: "Bánh căn Nhà Chung Đà Lạt", tip: "Đi trước 8h30 đỡ chờ bàn, chấm xíu mại nóng" },
        { id: "dl2", zone: "center", slot: "Sáng", time: "07:45", type: "eat", name: "Bánh mì xíu mại Hoàng Diệu", query: "Bánh mì xíu mại Hoàng Diệu Đà Lạt", tip: "Bữa sáng nóng hổi vừa xuống xe đêm" },
        { id: "dl3", zone: "center", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh ướt lòng gà Long / Trang", query: "Bánh ướt lòng gà Long Đà Lạt", tip: "Đặc sản Đà Lạt dễ ăn sáng hoặc xế chiều" },
        { id: "dl4", zone: "center", slot: "Sáng", time: "09:30", type: "view", name: "Ga Đà Lạt & Trường Cao đẳng Sư phạm", query: "Ga Đà Lạt", tip: "Kiến trúc Pháp cổ, hai điểm cách nhau 5 phút" },
        { id: "dl5", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Tiệm cơm Hồi Đó / Cơm niêu Như Ngọc", query: "Tiệm cơm Hồi Đó Đà Lạt", tip: "Cơm nhà ấm bụng kiểu Đà Lạt xưa" },
        { id: "dl6", zone: "center", slot: "Chiều", time: "15:00", type: "cafe", name: "Quán của Thời Thanh Xuân / Cà phê Tùng", query: "Quán của Thời Thanh Xuân Đà Lạt", tip: "Không gian yên bình, trà thơm ngắm phố đồi" },
        { id: "dl7", zone: "center", slot: "Chiều", time: "16:45", type: "play", name: "Quảng trường Lâm Viên & Đạp vịt Hồ Xuân Hương", query: "Quảng trường Lâm Viên Đà Lạt", tip: "Mát dịu nhất lúc hoàng hôn" },
        { id: "dl8", zone: "center", slot: "Tối", time: "18:30", type: "eat", name: "Lẩu gà lá é Tao Ngộ / Lẩu bò Ba Toa", query: "Lẩu gà lá é Tao Ngộ Đà Lạt", tip: "Đi trước 18h30 để đỡ xếp hàng cuối tuần" },
        { id: "dl9", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm Đà Lạt & Sữa đậu nành nóng", query: "Chợ đêm Đà Lạt", tip: "Hỏi giá trước khi ngồi ăn đồ nướng" },
        { id: "dl10", zone: "east", slot: "Sáng", time: "04:45", type: "view", name: "Săn mây Đồi chè Cầu Đất & Đồi quạt gió", query: "Đồi chè Cầu Đất Đà Lạt", tip: "Xuất phát sớm 4h45, mang áo khoác dày & khăn" },
        { id: "dl11", zone: "east", slot: "Sáng", time: "08:00", type: "cafe", name: "Tiệm cà phê Bình Minh Ơi / Lời Của Gió", query: "Tiệm cà phê Bình Minh Ơi Đà Lạt", tip: "Cùng trục đường về từ Cầu Đất, nắng sớm rất đẹp" },
        { id: "dl12", zone: "east", slot: "Sáng", time: "10:00", type: "view", name: "Chùa Linh Phước (Chùa Ve Chai) Trại Mát", query: "Chùa Linh Phước Đà Lạt", tip: "Kiến trúc khảm mảnh sành ấn tượng" },
        { id: "dl13", zone: "east", slot: "Trưa", time: "12:00", type: "eat", name: "Cơm lam gà nướng trục Hùng Vương – Trại Mát", query: "Đường Hùng Vương Đà Lạt", tip: "Ăn trưa ngay trục Đông đỡ vòng về trung tâm" },
        { id: "dl14", zone: "east", slot: "Chiều", time: "15:00", type: "cafe", name: "Tiệm cà phê Túi Mơ To & Vườn cúc họa mi", query: "Tiệm cà phê Túi Mơ To Đà Lạt", tip: "Nắng chiều 15h–16h30 chụp ảnh cực trong" },
        { id: "dl15", zone: "east", slot: "Chiều", time: "16:15", type: "cafe", name: "Tiệm cà phê Cheo Veooo / Hoàng Hôn Chiều", query: "Cheo Veooo Đà Lạt", tip: "Ngắm nắng chiều xuyên đồi thông" },
        { id: "dl16", zone: "east", slot: "Chiều", time: "17:15", type: "view", name: "Ngắm hoàng hôn Xóm Lèo (Trại Mát)", query: "Xóm Lèo Đà Lạt", tip: "Thung lũng nhà kính lên đèn siêu lãng mạn" },
        { id: "dl17", zone: "east", slot: "Tối", time: "18:45", type: "eat", name: "Tiệm nướng Xóm Lèo / Nướng trong rừng", query: "Tiệm nướng Xóm Lèo Đà Lạt", tip: "Ăn BBQ ngay cung Đông khỏi chạy xa" },
        { id: "dl18", zone: "south", slot: "Sáng", time: "08:00", type: "view", name: "Thiền Viện Trúc Lâm & Cáp treo Đồi Robin", query: "Thiền Viện Trúc Lâm Đà Lạt", tip: "Rừng thông xanh mát, yên tĩnh buổi sáng" },
        { id: "dl19", zone: "south", slot: "Sáng", time: "09:30", type: "play", name: "Chèo SUP / Chụp ảnh cầu gỗ Hồ Tuyền Lâm", query: "Hồ Tuyền Lâm Đà Lạt", tip: "Nước êm nhất 7h–10h sáng" },
        { id: "dl20", zone: "south", slot: "Trưa", time: "12:00", type: "eat", name: "Gà nướng cơm lam khu Hồ Tuyền Lâm", query: "Gà nướng cơm lam Hồ Tuyền Lâm Đà Lạt", tip: "Quán sân vườn mát mẻ ngay cạnh hồ" },
        { id: "dl21", zone: "south", slot: "Chiều", time: "14:00", type: "play", name: "Thác Datanla & Xe trượt thác Alpine Coaster", query: "Thác Datanla Đà Lạt", tip: "Máng trượt xuyên rừng thông dài nhất ĐNÁ" },
        { id: "dl22", zone: "south", slot: "Chiều", time: "15:30", type: "view", name: "Đường hầm Điêu Khắc & Hồ Vô Cực", query: "Đường hầm Điêu Khắc Đà Lạt", tip: "Cuối hồ Tuyền Lâm, đi chung trục cung Nam" },
        { id: "dl23", zone: "south", slot: "Chiều", time: "16:30", type: "cafe", name: "Cà phê Đợi Một Người / Bên Hồ Tuyền Lâm", query: "Đợi Một Người Cafe Đà Lạt", tip: "Ngôi nhà giữa hồ cực hợp cặp đôi" },
        { id: "dl24", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Lẩu / Nướng ngói khu đầu Đèo Prenn (đường 3/4)", query: "Đường 3 Tháng 4 Đà Lạt", tip: "Tiện đường về từ cung Nam" },
        { id: "dl25", zone: "west", slot: "Sáng", time: "08:30", type: "play", name: "Nông trại Cún Puppy Farm & Hái dâu tây", query: "Puppy Farm Đà Lạt", tip: "Đi sáng cún sung sức, có đường trượt phao" },
        { id: "dl26", zone: "west", slot: "Trưa", time: "11:00", type: "play", name: "Mongo Land Đà Lạt (Trượt phao & Thảo nguyên)", query: "Mongo Land Đà Lạt", tip: "Nhiều góc chụp Mông Cổ & thú cưng" },
        { id: "dl27", zone: "west", slot: "Chiều", time: "14:00", type: "cafe", name: "Mê Linh Coffee Garden (Đèo Tà Nung)", query: "Mê Linh Coffee Garden Đà Lạt", tip: "View hồ đập Cam Ly & đồi cà phê rộng" },
        { id: "dl28", zone: "west", slot: "Chiều", time: "15:30", type: "view", name: "Chuồn Chuồn Bistro / Hoa Sơn Điền Trang", query: "Chuồn Chuồn Bistro Đà Lạt", tip: "Cùng trục Tà Nung, tháp Vọng Cảnh đẹp" },
        { id: "dl29", zone: "west", slot: "Chiều", time: "16:45", type: "view", name: "Fresh Garden / Làng hoa Vạn Thành", query: "Fresh Garden Đà Lạt", tip: "Tiện ghé trên đường chạy về trung tâm" },
        { id: "dl30", zone: "north", slot: "Sáng", time: "07:30", type: "view", name: "Hồ Suối Vàng & Cây Thông Cô Đơn", query: "Hồ Suối Vàng Đà Lạt", tip: "Hợp đi sớm đón sương trên mặt hồ" },
        { id: "dl31", zone: "north", slot: "Sáng", time: "09:30", type: "play", name: "Núi Langbiang (Xe Jeep lên đỉnh Radar)", query: "Khu du lịch Langbiang Đà Lạt", tip: "Nhìn trọn toàn cảnh cao nguyên Lâm Viên" },
        { id: "dl32", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Cơm lam gà nướng Lạc Dương (chân Langbiang)", query: "Cơm lam gà nướng Langbiang Đà Lạt", tip: "Đậm vị núi rừng, giá mềm hơn trung tâm" },
        { id: "dl33", zone: "north", slot: "Chiều", time: "14:30", type: "view", name: "Làng Cù Lần / Ma Rừng Lữ Quán", query: "Làng Cù Lần Đà Lạt", tip: "Thung lũng rừng thông yên tĩnh phía Bắc" },
        { id: "dl34", zone: "north", slot: "Chiều", time: "16:30", type: "cafe", name: "Vườn Yên / Quán cà phê khu Xô Viết Nghệ Tĩnh", query: "Vườn Yên Đà Lạt", tip: "Tiện đường về từ hướng Langbiang" }
      ]
    },

    hue: {
      id: "hue",
      name: "Huế, Thừa Thiên Huế",
      cityShort: "Huế",
      cityMatch: ["huế", "hue"],
      zones: [
        { id: "center", name: "Trung tâm · Đại Nội / Sông Hương", axis: "center", lat: 16.4637, lng: 107.5909 },
        { id: "south", name: "Phía Tây Nam · Lăng Vua / Thủy Xuân", axis: "south", lat: 16.4150, lng: 107.5650 },
        { id: "east", name: "Phía Đông · Đầm Chuồn / Biển Thuận An", axis: "east", lat: 16.5120, lng: 107.6680 },
        { id: "west", name: "Phía Tây · Chùa Thiên Mụ / Đồi Vọng Cảnh", axis: "west", lat: 16.4530, lng: 107.5450 }
      ],
      items: [
        { id: "hu1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Bún bò Huế Bà Tuyết / Mệ Kéo", query: "Bún bò Huế Bà Tuyết", tip: "Đậm vị ruốc Huế, nên đi sớm trước 8h30" },
        { id: "hu2", zone: "center", slot: "Sáng", time: "08:30", type: "view", name: "Đại Nội Huế (Hoàng Thành & Điện Kiến Trung)", query: "Đại Nội Huế", tip: "Mua vé tuyến Đại Nội + 2 Lăng tiết kiệm hơn mua lẻ" },
        { id: "hu3", zone: "center", slot: "Trưa", time: "11:30", type: "cafe", name: "Cà phê muối 142 Đặng Thái Thân", query: "Cà phê muối 142 Đặng Thái Thân Huế", tip: "Béo thơm chính gốc Huế, ngay sát cửa Đại Nội" },
        { id: "hu4", zone: "center", slot: "Trưa", time: "12:15", type: "eat", name: "Cơm hến Hoa Đông / Quán cơm âm phủ", query: "Cơm hến Hoa Đông Huế", tip: "Đặc sản bình dân chuẩn vị, giá rất mềm" },
        { id: "hu5", zone: "center", slot: "Chiều", time: "15:00", type: "view", name: "Trường Quốc Học Huế & Cung An Định", query: "Cung An Định Huế", tip: "Kiến trúc cung điện Âu – Á chụp ảnh cực đẹp" },
        { id: "hu6", zone: "center", slot: "Chiều", time: "17:00", type: "view", name: "Cầu gỗ Lim, Cầu Trường Tiền & Chợ Đông Ba", query: "Cầu gỗ Lim Huế", tip: "Đi bộ dọc sông Hương gió cực mát" },
        { id: "hu7", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bánh bèo nậm lọc Bà Đỏ / Bánh khoái Lạc Thiện", query: "Bánh bèo Bà Đỏ Huế", tip: "Gọi mẹt tổng hợp để thử đủ các loại bánh Huế" },
        { id: "hu8", zone: "center", slot: "Tối", time: "20:30", type: "eat", name: "Chè Hẻm (Hùng Vương) & Phố đi bộ Nguyễn Đình Chiểu", query: "Chè Hẻm Huế", tip: "Nhớ thử chè bột lọc heo quay đặc trưng" },
        { id: "hu9", zone: "south", slot: "Sáng", time: "08:00", type: "view", name: "Làng hương Thủy Xuân (Check-in áo dài)", query: "Làng hương Thủy Xuân Huế", tip: "Đi sáng nắng đẹp, có chỗ cho thuê áo dài" },
        { id: "hu10", zone: "south", slot: "Sáng", time: "09:15", type: "view", name: "Lăng Tự Đức (Khiêm Lăng)", query: "Lăng Tự Đức Huế", tip: "Ngay sát Làng hương, hồ sen & rừng thông rất thơ" },
        { id: "hu11", zone: "south", slot: "Sáng", time: "10:45", type: "view", name: "Lăng Khải Định (Ứng Lăng)", query: "Lăng Khải Định Huế", tip: "Kiến trúc khảm sành sứ tinh xảo bậc nhất" },
        { id: "hu12", zone: "south", slot: "Trưa", time: "12:30", type: "eat", name: "Cơm niêu / Bánh ép Thuận An khu phía Nam", query: "Lăng Khải Định Huế", tip: "Nghỉ trưa tránh nắng rồi đi tiếp chiều" },
        { id: "hu13", zone: "south", slot: "Chiều", time: "15:00", type: "view", name: "Đồi Thiên An & Công viên Hồ Thủy Tiên", query: "Đồi Thiên An Huế", tip: "Rừng thông giống Đà Lạt thu nhỏ ngay gần Lăng Khải Định" },
        { id: "hu14", zone: "west", slot: "Chiều", time: "15:00", type: "view", name: "Nhà vườn An Hiên & Chùa Thiên Mụ", query: "Chùa Thiên Mụ Huế", tip: "Biểu tượng xứ Huế nằm bên bờ Bắc sông Hương" },
        { id: "hu15", zone: "west", slot: "Chiều", time: "16:45", type: "view", name: "Đồi Vọng Cảnh ngắm hoàng hôn sông Hương", query: "Đồi Vọng Cảnh Huế", tip: "Góc nhìn khúc uốn sông Hương đẹp nhất Huế" },
        { id: "hu16", zone: "west", slot: "Chiều", time: "17:30", type: "cafe", name: "Cà phê ven sông đường Lê Lợi / Kim Long", query: "Chùa Thiên Mụ Huế", tip: "Ăn thêm bánh ướt thịt nướng Huyền Anh ở Kim Long" },
        { id: "hu17", zone: "east", slot: "Chiều", time: "14:30", type: "view", name: "Rừng ngập mặn Rú Chá (Phá Tam Giang)", query: "Rú Chá Huế", tip: "Con đường bê tông xuyên rừng cây ngập mặn rất lạ" },
        { id: "hu18", zone: "east", slot: "Chiều", time: "16:00", type: "view", name: "Bãi biển Thuận An / Làng bích họa Ngư Mỹ Thạnh", query: "Biển Thuận An Huế", tip: "Gần đầm phá, gió biển cực thoáng" },
        { id: "hu19", zone: "east", slot: "Chiều", time: "16:45", type: "eat", name: "Hoàng hôn Đầm Chuồn & Bánh xèo cá kình nhà chòi", query: "Đầm Chuồn Huế", tip: "Ngồi nhà chòi giữa mặt đầm ăn hải sản tươi cực rẻ" },
        { id: "hu20", zone: "east", slot: "Tối", time: "19:30", type: "eat", name: "Hải sản cầu Hai / Bánh ép Gia Di trên đường về", query: "Bánh ép Gia Di Huế", tip: "Tiện đường từ phá Tam Giang chạy về trung tâm" }
      ]
    },

    nhatrang: {
      id: "nhatrang",
      name: "Nha Trang, Khánh Hòa",
      cityShort: "Nha Trang, Khánh Hòa",
      cityMatch: ["nha trang", "khánh hòa", "khanh hoa"],
      zones: [
        { id: "center", name: "Trung tâm · Trần Phú / Xương Huân", axis: "center", lat: 12.2388, lng: 109.1967 },
        { id: "north", name: "Hướng Bắc · Tháp Bà / Hòn Chồng / Lương Sơn", axis: "north", lat: 12.2654, lng: 109.1955 },
        { id: "south", name: "Hướng Nam · Cảng Đảo / Hòn Tre / Bãi Dài", axis: "south", lat: 12.2015, lng: 109.2145 }
      ],
      items: [
        { id: "nt1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Tắm biển Trần Phú & Bình minh Tháp Trầm Hương", query: "Tháp Trầm Hương Nha Trang", tip: "Nước trong và nắng dịu nhất sáng sớm" },
        { id: "nt2", zone: "center", slot: "Sáng", time: "07:45", type: "eat", name: "Bún cá Nguyên Loan / Năm Beo", query: "Bún cá Nguyên Loan Nha Trang", tip: "Quán lâu đời chuẩn vị nước dùng thanh" },
        { id: "nt3", zone: "center", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh căn mực 51 Tô Hiến Thành", query: "Bánh căn 51 Tô Hiến Thành Nha Trang", tip: "Mực tươi đổ nóng, chấm mắm xoài bằm" },
        { id: "nt4", zone: "center", slot: "Sáng", time: "09:30", type: "view", name: "Nhà thờ Đá (Nhà thờ Núi) & Chùa Long Sơn", query: "Nhà thờ Núi Nha Trang", tip: "Hai điểm sát nhau ngay trung tâm" },
        { id: "nt5", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Nem nướng Đặng Văn Quyên / Cơm gà Hà", query: "Nem nướng Đặng Văn Quyên Nha Trang", tip: "Ăn trưa mát lạnh, giá mềm" },
        { id: "nt6", zone: "center", slot: "Chiều", time: "15:30", type: "cafe", name: "Sailing Club / Rainforest Coffee Nha Trang", query: "Rainforest Coffee Nha Trang", tip: "Nghỉ chân tránh nắng trưa" },
        { id: "nt7", zone: "center", slot: "Chiều", time: "17:00", type: "play", name: "Chợ Đầm Nha Trang (mua mực rim, bánh xoài)", query: "Chợ Đầm Nha Trang", tip: "Mua đặc sản làm quà trước ngày về" },
        { id: "nt8", zone: "center", slot: "Tối", time: "19:30", type: "play", name: "Chợ đêm Nha Trang & Bò nướng Lạc Cảnh", query: "Bò nướng Lạc Cảnh Nha Trang", tip: "Bò nướng gia truyền nổi tiếng lâu đời" },
        { id: "nt9", zone: "north", slot: "Sáng", time: "08:30", type: "view", name: "Tháp Bà Ponagar (Di tích Chăm cổ)", query: "Tháp Bà Ponagar Nha Trang", tip: "Đi sáng đỡ nắng gắt khi leo bậc thang" },
        { id: "nt10", zone: "north", slot: "Sáng", time: "10:00", type: "cafe", name: "Hòn Chồng & Uống cà phê ngắm vịnh biển", query: "Hòn Chồng Nha Trang", tip: "Cách Ponagar chỉ 5 phút chạy xe" },
        { id: "nt11", zone: "north", slot: "Chiều", time: "14:00", type: "play", name: "Tắm bùn khoáng nóng I-Resort", query: "I-Resort Nha Trang", tip: "Bồn riêng 2 người cực thư giãn, nên đặt trước" },
        { id: "nt12", zone: "north", slot: "Chiều", time: "16:15", type: "view", name: "Bến du thuyền Ana Marina", query: "Ana Marina Nha Trang", tip: "Nhiều góc chụp châu Âu đón nắng xế" },
        { id: "nt13", zone: "north", slot: "Chiều", time: "17:00", type: "view", name: "Nhà hát Đó (Vega City)", query: "Nhà hát Đó Nha Trang", tip: "Kiến trúc hình chiếc đó nổi bật lúc hoàng hôn" },
        { id: "nt14", zone: "north", slot: "Chiều", time: "17:30", type: "view", name: "Chạy xe cung đường biển Đèo Lương Sơn", query: "Đèo Lương Sơn Nha Trang", tip: "Cung biển đẹp nhất phía Bắc Nha Trang" },
        { id: "nt15", zone: "north", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Tháp Bà (Ốc Xuân Anh / Cô Liên)", query: "Hải sản Bờ Kè Tháp Bà Nha Trang", tip: "Tươi sống, hỏi giá trước khi cân" },
        { id: "nt16", zone: "north", slot: "Tối", time: "20:30", type: "cafe", name: "Cà phê view biển đường Phạm Văn Đồng", query: "Đường Phạm Văn Đồng Nha Trang", tip: "Thoáng mát và yên tĩnh hơn khu Trần Phú" },
        { id: "nt17", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "VinWonders Nha Trang (Cáp treo vượt biển)", query: "VinWonders Nha Trang", tip: "Vé cả ngày hoặc sau 16h xem Tata Show" },
        { id: "nt18", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Tour Cano 3 đảo (Bãi Tranh – Làng Chài – Hòn Tằm)", query: "Cảng du lịch Vĩnh Trường Nha Trang", tip: "Cano ghép đón tận cảng kèm ăn trưa" },
        { id: "nt19", zone: "south", slot: "Chiều", time: "14:30", type: "view", name: "Viện Hải Dương Học Nha Trang", query: "Viện Hải Dương Học Nha Trang", tip: "Ngay sát cảng cáp treo Vinpearl" },
        { id: "nt20", zone: "south", slot: "Chiều", time: "16:30", type: "view", name: "Ngắm biển Bãi Dài / Đèo Cù Hin", query: "Bãi Dài Cam Lâm Khánh Hòa", tip: "Cát trắng mịn, hợp chiều đi sân bay Cam Ranh" },
        { id: "nt21", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Hải sản Thanh Sương (Trần Phú Nam)", query: "Hải sản Thanh Sương Nha Trang", tip: "Giá niêm yết rõ ràng, rất đông khách địa phương" },
        { id: "nt22", zone: "south", slot: "Tối", time: "19:30", type: "play", name: "Vinpearl Harbour (dạo phố Âu & Stunt Show)", query: "Vinpearl Harbour Nha Trang", tip: "Đi cáp treo sang dạo tối rất đẹp" }
      ]
    },

    danang: {
      id: "danang",
      name: "Đà Nẵng - Hội An",
      cityShort: "Đà Nẵng",
      cityMatch: ["đà nẵng", "da nang", "hội an", "hoi an"],
      zones: [
        { id: "center", name: "Trung tâm · Mỹ Khê / Cầu Rồng", axis: "center", lat: 16.0610, lng: 108.2275 },
        { id: "north", name: "Hướng Bắc · Sơn Trà / Đèo Hải Vân", axis: "north", lat: 16.1000, lng: 108.2775 },
        { id: "south", name: "Hướng Nam · Ngũ Hành Sơn / Hội An", axis: "south", lat: 15.8801, lng: 108.3380 },
        { id: "west", name: "Hướng Tây · Bà Nà / Suối Thần Tài", axis: "west", lat: 15.9977, lng: 107.9881 }
      ],
      items: [
        { id: "dn1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Mì Quảng Bà Mua / Bún chả cá Bà Lữ", query: "Mì Quảng Bà Mua Đà Nẵng", tip: "Đậm đà chuẩn vị Đà Nẵng" },
        { id: "dn2", zone: "center", slot: "Trưa", time: "11:30", type: "eat", name: "Bánh tráng cuốn thịt heo Quán Trần", query: "Bánh tráng thịt heo Quán Trần Đà Nẵng", tip: "Mắm nêm thơm, ngay trung tâm sông Hàn" },
        { id: "dn3", zone: "center", slot: "Chiều", time: "15:00", type: "eat", name: "Chợ Cồn (Thiên đường ăn vặt miền Trung)", query: "Chợ Cồn Đà Nẵng", tip: "Bánh bèo, bánh xèo, ốc hút, chè sầu chỉ 15–30k" },
        { id: "dn4", zone: "center", slot: "Chiều", time: "16:15", type: "eat", name: "Kem bơ Cô Vân (Chợ Bắc Mỹ An)", query: "Chợ Bắc Mỹ An Đà Nẵng", tip: "Kem bơ béo ngậy, tiện đường ra biển Mỹ Khê" },
        { id: "dn5", zone: "center", slot: "Chiều", time: "17:00", type: "view", name: "Tắm biển Mỹ Khê & Công viên Biển Đông", query: "Biển Mỹ Khê Đà Nẵng", tip: "Bãi cát dài mịn, sóng êm" },
        { id: "dn6", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bé Mặn / Năm Đảnh", query: "Hải sản Năm Đảnh Đà Nẵng", tip: "Năm Đảnh trong hẻm nhưng giá siêu mềm" },
        { id: "dn7", zone: "center", slot: "Tối", time: "20:45", type: "view", name: "Cầu Rồng phun lửa (T6–CN 21h) & Chợ đêm Sơn Trà", query: "Cầu Rồng Đà Nẵng", tip: "Đứng bờ Đông xem rồng phun lửa rõ nhất" },
        { id: "dn8", zone: "north", slot: "Sáng", time: "08:30", type: "view", name: "Chùa Linh Ứng (Bãi Bụt) & Bãi Đá Đen Sơn Trà", query: "Chùa Linh Ứng Sơn Trà Đà Nẵng", tip: "View trọn bãi biển Đà Nẵng từ trên cao" },
        { id: "dn9", zone: "north", slot: "Sáng", time: "10:15", type: "view", name: "Đỉnh Bàn Cờ & Cây Đa Ngàn Năm", query: "Đỉnh Bàn Cờ Đà Nẵng", tip: "Chạy xe số lên đèo cho an toàn (cấm xe tay ga)" },
        { id: "dn10", zone: "north", slot: "Chiều", time: "14:30", type: "cafe", name: "Sơn Trà Marina (Góc Địa Trung Hải sát biển)", query: "Sơn Trà Marina Đà Nẵng", tip: "Tone xanh trắng cực hợp chụp ảnh chiều" },
        { id: "dn11", zone: "north", slot: "Chiều", time: "16:00", type: "view", name: "Cung đường Đèo Hải Vân & Hải Vân Quan", query: "Hải Vân Quan Đà Nẵng", tip: "Cung đèo ven biển đẹp nhất miền Trung" },
        { id: "dn12", zone: "south", slot: "Chiều", time: "14:00", type: "play", name: "Danh thắng Ngũ Hành Sơn (Động Huyền Không)", query: "Ngũ Hành Sơn Đà Nẵng", tip: "Nằm thẳng trên đường từ Đà Nẵng vào Hội An" },
        { id: "dn13", zone: "south", slot: "Chiều", time: "15:45", type: "play", name: "Đi thuyền thúng Rừng Dừa Bảy Mẫu", query: "Rừng Dừa Bảy Mẫu Hội An", tip: "Xem múa thúng vui nhộn ~45 phút" },
        { id: "dn14", zone: "south", slot: "Chiều", time: "17:00", type: "cafe", name: "Cafe sân thượng Faifo & Nước Mót Hội An", query: "Faifo Coffee Hội An", tip: "Ngắm mái ngói vàng cổ kính lúc hoàng hôn" },
        { id: "dn15", zone: "south", slot: "Tối", time: "18:30", type: "view", name: "Phố cổ Hội An, Chùa Cầu & Thả hoa đăng sông Hoài", query: "Phố cổ Hội An", tip: "Lên đèn từ 18h lung linh nhất" },
        { id: "dn16", zone: "south", slot: "Tối", time: "19:30", type: "eat", name: "Cơm gà Bà Buội, Cao lầu & Bánh mì Phượng", query: "Cơm gà Bà Buội Hội An", tip: "Trọn bộ đặc sản phố cổ" },
        { id: "dn17", zone: "south", slot: "Sáng", time: "07:00", type: "view", name: "Tắm biển An Bàng / Cửa Đại buổi sáng", query: "Biển An Bàng Hội An", tip: "Nếu ngủ lại 1 đêm ở Hội An rất đáng đi" },
        { id: "dn18", zone: "west", slot: "Sáng", time: "07:45", type: "play", name: "Trọn ngày Bà Nà Hills & Cầu Vàng", query: "Bà Nà Hills Đà Nẵng", tip: "Đi chuyến cáp sớm nhất để chụp Cầu Vàng vắng người" },
        { id: "dn19", zone: "west", slot: "Sáng", time: "09:00", type: "play", name: "Công viên Suối khoáng nóng Núi Thần Tài", query: "Suối khoáng nóng Núi Thần Tài Đà Nẵng", tip: "Lựa chọn thay thế Bà Nà nếu thích tắm khoáng thư giãn" },
        { id: "dn20", zone: "west", slot: "Chiều", time: "15:00", type: "view", name: "Khu du lịch Hòa Phú Thành (Trượt thác phao)", query: "Hòa Phú Thành Đà Nẵng", tip: "Hợp cặp đôi thích cảm giác mạnh, gần Núi Thần Tài" }
      ]
    },

    quynhon: {
      id: "quynhon",
      name: "Quy Nhơn, Bình Định",
      cityShort: "Quy Nhơn, Bình Định",
      cityMatch: ["quy nhơn", "quy nhon", "bình định"],
      zones: [
        { id: "center", name: "Trung tâm · Xuân Diệu / Ghềnh Ráng", axis: "center", lat: 13.7695, lng: 109.2237 },
        { id: "east", name: "Bán đảo Phương Mai · Kỳ Co / Eo Gió / Hòn Khô", axis: "east", lat: 13.8830, lng: 109.2950 },
        { id: "south", name: "Phía Nam · Bãi Xép / Cù Lao Xanh / Ghềnh Đá", axis: "south", lat: 13.7020, lng: 109.2160 }
      ],
      items: [
        { id: "qn1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Bánh hỏi cháo lòng Mẫn / Bún chả cá Phượng Tèo", query: "Bún chả cá Phượng Tèo Quy Nhơn", tip: "Ăn sáng chuẩn vị đất Võ chỉ 35k–45k" },
        { id: "qn2", zone: "center", slot: "Sáng", time: "08:30", type: "view", name: "Tháp Đôi Quy Nhơn (Kiến trúc Chăm Pa)", query: "Tháp Đôi Quy Nhơn", tip: "Nằm ngay trong thành phố, tiện đi buổi sáng" },
        { id: "qn3", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Cơm nhà 1989 / Gà chỉ Quy Nhơn", query: "Cơm nhà 1989 Quy Nhơn", tip: "Không gian cổ, đồ ăn hợp khẩu vị miền Nam" },
        { id: "qn4", zone: "center", slot: "Chiều", time: "15:30", type: "view", name: "Ghềnh Ráng Tiên Sa, Bãi Trứng & Mộ Hàn Mặc Tử", query: "Ghềnh Ráng Quy Nhơn", tip: "Rất gần trung tâm thành phố" },
        { id: "qn5", zone: "center", slot: "Chiều", time: "17:15", type: "cafe", name: "Surf Bar bên bãi biển Xuân Diệu", query: "Surf Bar Quy Nhơn", tip: "Ngồi ngay trên bãi cát nghe sóng biển" },
        { id: "qn6", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bánh xèo tôm nhảy Gia Vỹ", query: "Bánh xèo tôm nhảy Gia Vỹ Quy Nhơn", tip: "Bánh giòn rụm, tôm đất tươi ngọt" },
        { id: "qn7", zone: "center", slot: "Tối", time: "20:15", type: "eat", name: "Phố ốc Ngọc Hân Công Chúa & Chợ đêm Quy Nhơn", query: "Đường Ngọc Hân Công Chúa Quy Nhơn", tip: "Thiên đường ốc tươi giá chỉ 30k–40k/đĩa" },
        { id: "qn8", zone: "east", slot: "Sáng", time: "08:00", type: "play", name: "Kỳ Co + Cano lặn san hô Bãi Dứa + Ăn trưa hải sản", query: "Kỳ Co Quy Nhơn", tip: "Biển xanh hai màu cực đẹp vào buổi sáng" },
        { id: "qn9", zone: "east", slot: "Chiều", time: "14:45", type: "view", name: "Tịnh xá Ngọc Hòa (Tượng Phật đôi) & Làng chài Nhơn Lý", query: "Làng chài Nhơn Lý Quy Nhơn", tip: "Con đường đá xanh bích họa ngay sát Eo Gió" },
        { id: "qn10", zone: "east", slot: "Chiều", time: "15:30", type: "view", name: "Eo Gió Quy Nhơn", query: "Eo Gió Quy Nhơn", tip: "Đón nắng chiều 15h30–17h chụp ảnh đẹp nhất" },
        { id: "qn11", zone: "east", slot: "Chiều", time: "16:30", type: "play", name: "Đảo Hòn Khô (Cầu gỗ ven đá & Con đường giữa biển)", query: "Hòn Khô Quy Nhơn", tip: "Cano từ Nhơn Hải ra đảo chỉ 10 phút" },
        { id: "qn12", zone: "east", slot: "Chiều", time: "17:15", type: "view", name: "Đồi cát Phương Mai & Cầu Thị Nại", query: "Đồi cát Phương Mai Quy Nhơn", tip: "Tiện ghé trên đường chạy xe về thành phố" },
        { id: "qn13", zone: "south", slot: "Sáng", time: "08:00", type: "play", name: "Tour Cano đảo Cù Lao Xanh (Hòn ngọc biển Đông)", query: "Bến Hàm Tử Quy Nhơn", tip: "Nước trong vắt, hải đăng cổ & bãi đá Thảo Nguyên" },
        { id: "qn14", zone: "south", slot: "Chiều", time: "15:00", type: "view", name: "Trung tâm Khám phá Khoa học (ExploraScience)", query: "Trung tâm Khám phá Khoa học Quy Nhơn", tip: "Rất độc đáo, có phòng chiếu vũ trụ cực thú vị" },
        { id: "qn15", zone: "south", slot: "Chiều", time: "16:30", type: "cafe", name: "Làng chài Bãi Xép & Cà phê view biển", query: "Bãi Xép Quy Nhơn", tip: "Bãi biển yên bình phía Nam Quy Nhơn" },
        { id: "qn16", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Hải sản Làng chài Bãi Xép / Đường Hoàng Văn Thụ", query: "Bãi Xép Quy Nhơn", tip: "Đồ biển tươi sống vừa cập bến" }
      ]
    },

    phuquoc: {
      id: "phuquoc",
      name: "Phú Quốc, Kiên Giang",
      cityShort: "Phú Quốc, Kiên Giang",
      cityMatch: ["phú quốc", "phu quoc", "kiên giang"],
      zones: [
        { id: "center", name: "Trung tâm · Dương Đông / Hàm Ninh", axis: "center", lat: 10.2170, lng: 103.9575 },
        { id: "south", name: "Nam Đảo · Sunset Town / Hòn Thơm / Bãi Khem", axis: "south", lat: 10.0065, lng: 104.0065 },
        { id: "north", name: "Bắc Đảo · Grand World / VinWonders / Rạch Vẹm", axis: "north", lat: 10.3265, lng: 103.8565 }
      ],
      items: [
        { id: "pq1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bún quậy Kiến Xây / Bún kèn Út Lượm", query: "Bún quậy Kiến Xây Phú Quốc", tip: "Tự pha nước chấm tắc ớt cực cuốn" },
        { id: "pq2", zone: "center", slot: "Sáng", time: "09:30", type: "view", name: "Vườn tiêu & Cơ sở nước mắm / Suối Tranh", query: "Suối Tranh Phú Quốc", tip: "Tiện đường sang Hàm Ninh" },
        { id: "pq3", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Làng chài Hàm Ninh (Ăn ghẹ hấp tươi trên bè)", query: "Làng chài Hàm Ninh Phú Quốc", tip: "Ghẹ chắc thịt, chọn trực tiếp tại bè" },
        { id: "pq4", zone: "center", slot: "Chiều", time: "16:30", type: "cafe", name: "Chuồn Chuồn Bistro / Ocsen Beach Bar ngắm hoàng hôn", query: "Ocsen Beach Bar Phú Quốc", tip: "Ghế lười trên cát ngắm mặt trời lặn" },
        { id: "pq5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Gỏi cá trích Vườn Táo / Quán Ra Khơi", query: "Nhà hàng Vườn Táo Phú Quốc", tip: "Đặc sản số 1 Phú Quốc cuốn rau rừng" },
        { id: "pq6", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm Phú Quốc & Dinh Cậu", query: "Chợ đêm Phú Quốc", tip: "Ăn đậu phộng Chou Chou, kem cuộn, ốc" },
        { id: "pq7", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Cáp treo Hòn Thơm & Công viên nước Aquatopia", query: "Cáp treo Hòn Thơm Phú Quốc", tip: "Cáp treo vượt biển dài nhất thế giới" },
        { id: "pq8", zone: "south", slot: "Sáng", time: "09:00", type: "play", name: "Tour Cano 4 đảo Nam Đảo & Lặn san hô", query: "Cảng An Thới Phú Quốc", tip: "Có chụp ảnh flycam SUP cực đẹp" },
        { id: "pq9", zone: "south", slot: "Trưa", time: "12:00", type: "view", name: "Chùa Hộ Quốc (Thiền viện Trúc Lâm view biển)", query: "Chùa Hộ Quốc Phú Quốc", tip: "Lưng tựa núi mặt hướng biển siêu thoáng" },
        { id: "pq10", zone: "south", slot: "Chiều", time: "15:30", type: "view", name: "Tắm biển Bãi Khem / Bãi Sao (cát trắng mịn)", query: "Bãi Khem Phú Quốc", tip: "Nước xanh ngọc, gần ga cáp treo" },
        { id: "pq11", zone: "south", slot: "Tối", time: "17:30", type: "view", name: "Thị trấn Hoàng Hôn (Sunset Town) & Cầu Hôn", query: "Sunset Town Phú Quốc", tip: "Hoàng hôn Địa Trung Hải & pháo hoa tối" },
        { id: "pq12", zone: "south", slot: "Tối", time: "19:30", type: "eat", name: "Chợ đêm bên biển VUI-Fest Bazaar", query: "VUI-Fest Bazaar Phú Quốc", tip: "Ăn uống vui nhộn ngay tại Sunset Town" },
        { id: "pq13", zone: "north", slot: "Sáng", time: "08:45", type: "play", name: "Vinpearl Safari Phú Quốc (Vườn thú bán hoang dã)", query: "Vinpearl Safari Phú Quốc", tip: "Đi sáng thú ra nhiều và đỡ nắng" },
        { id: "pq14", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Làng chài Rạch Vẹm (Hải sản bè & Sao biển)", query: "Làng chài Rạch Vẹm Phú Quốc", tip: "Không cầm sao biển lên khỏi mặt nước" },
        { id: "pq15", zone: "north", slot: "Chiều", time: "14:00", type: "play", name: "VinWonders Phú Quốc & Thủy cung Hải Vương", query: "VinWonders Phú Quốc", tip: "Rất rộng, hợp đi trọn buổi chiều" },
        { id: "pq16", zone: "north", slot: "Chiều", time: "16:30", type: "view", name: "Mũi Gành Dầu (Ngắm biên giới biển Campuchia)", query: "Mũi Gành Dầu Phú Quốc", tip: "Yên bình, hải sản địa phương giá mềm" },
        { id: "pq17", zone: "north", slot: "Tối", time: "18:30", type: "play", name: "Grand World — Sông Venice & Show Nhạc nước", query: "Grand World Phú Quốc", tip: "Vào cửa miễn phí, đi thuyền gondola buổi chiều" },
        { id: "pq18", zone: "north", slot: "Tối", time: "20:00", type: "eat", name: "Chợ đêm Grand World Phú Quốc", query: "Grand World Phú Quốc", tip: "Tiện ăn tối sau khi xem nhạc nước" }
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
        { id: "west", name: "TP. Phan Thiết & Tiến Thành (NovaWorld)", axis: "west", lat: 10.9289, lng: 108.1021 }
      ],
      items: [
        { id: "pt1", zone: "east", slot: "Sáng", time: "04:45", type: "play", name: "Tour xe Jeep bình minh Bàu Trắng & Cung đường đôi", query: "Bàu Trắng Mũi Né", tip: "Đi sớm 4h45 đón bình minh & đỡ nóng cát" },
        { id: "pt2", zone: "east", slot: "Sáng", time: "07:30", type: "view", name: "Làng Chài Mũi Né & Đồi Cát Đỏ", query: "Làng Chài Mũi Né", tip: "Nằm thẳng trên đường về từ Bàu Trắng" },
        { id: "pt3", zone: "east", slot: "Sáng", time: "09:00", type: "view", name: "Hòn Rơm & Cung đường ven biển DT716", query: "Hòn Rơm Mũi Né", tip: "Biển hoang sơ sóng nhẹ, ít đông" },
        { id: "pt4", zone: "center", slot: "Sáng", time: "09:30", type: "play", name: "Lội nước Suối Tiên Mũi Né", query: "Suối Tiên Mũi Né", tip: "Đi chân trần lội dòng suối cát đỏ mát rượi" },
        { id: "pt5", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Lẩu thả Mũi Né (Sóc Nâu / Seahorse)", query: "Lẩu thả Mũi Né", tip: "Đặc sản cá mai tươi ăn kèm sốt đậu phộng" },
        { id: "pt6", zone: "center", slot: "Chiều", time: "15:15", type: "view", name: "Bãi đá Ông Địa & Tắm biển Mũi Né", query: "Bãi đá Ông Địa Phan Thiết", tip: "Nhiều ván lướt sóng chụp ảnh cực đẹp" },
        { id: "pt7", zone: "center", slot: "Chiều", time: "16:30", type: "cafe", name: "Mango Beach / Hanna Beach / Chameleon ngắm hoàng hôn", query: "Mango Beach Mũi Né", tip: "Góc sống ảo phong cách Âu sát biển" },
        { id: "pt8", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Nguyễn Đình Chiểu (Mr. Crab / Bé Hiếu)", query: "Hải sản Bờ Kè Mũi Né", tip: "Ngồi ngay sát sóng biển, hỏi giá trước khi gọi" },
        { id: "pt9", zone: "center", slot: "Tối", time: "21:00", type: "cafe", name: "Dạo phố Tây Nguyễn Đình Chiểu / Beach Bar", query: "Đường Nguyễn Đình Chiểu Mũi Né", tip: "Không khí chill buổi tối" },
        { id: "pt10", zone: "west", slot: "Sáng", time: "08:00", type: "eat", name: "Bánh căn Phan Thiết & Mì Quảng vịt", query: "Bánh căn Phan Thiết", tip: "Món sáng địa phương giá mềm" },
        { id: "pt11", zone: "west", slot: "Chiều", time: "14:30", type: "view", name: "Tháp Chăm Poshanu & Lâu đài Rượu Vang", query: "Tháp Poshanu Phan Thiết", tip: "Nằm giữa TP. Phan Thiết và Mũi Né" },
        { id: "pt12", zone: "west", slot: "Chiều", time: "16:00", type: "play", name: "Bãi biển Bikini Beach (NovaWorld) & Hải đăng Kê Gà", query: "Bikini Beach NovaWorld Phan Thiết", tip: "Nhiều tượng check-in lớn đón hoàng hôn" },
        { id: "pt13", zone: "west", slot: "Chiều", time: "16:30", type: "view", name: "Trường Dục Thanh & Bãi biển Đồi Dương", query: "Trường Dục Thanh Phan Thiết", tip: "Ngay trung tâm TP. Phan Thiết" },
        { id: "pt14", zone: "west", slot: "Tối", time: "19:00", type: "eat", name: "Răng mực nướng Loan (Nguyễn Tất Thành)", query: "Răng mực Loan Phan Thiết", tip: "Đặc sản ăn vặt tối trứ danh" },
        { id: "pt15", zone: "west", slot: "Tối", time: "20:00", type: "eat", name: "Bánh tráng cuốn dẻo & Lẩu cá bớp Phan Thiết", query: "Lẩu cá bớp Phan Thiết", tip: "Rất hợp ăn tối trước khi về TP.HCM" }
      ]
    },

    vungtau: {
      id: "vungtau",
      name: "Vũng Tàu",
      cityShort: "Vũng Tàu",
      cityMatch: ["vũng tàu", "vung tau", "long hải", "hồ tràm"],
      zones: [
        { id: "center", name: "Bãi Sau · Thùy Vân / Nghinh Phong", axis: "center", lat: 10.3358, lng: 107.0906 },
        { id: "north", name: "Bãi Trước · Hải Đăng / Bạch Dinh / Trần Phú", axis: "north", lat: 10.3455, lng: 107.0725 },
        { id: "east", name: "Trung tâm Ẩm thực · Xóm Lưới / Hồ Tràm", axis: "east", lat: 10.3405, lng: 107.0775 }
      ],
      items: [
        { id: "vt1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Tắm biển Bãi Sau & Ngắm bình minh", query: "Bãi Sau Vũng Tàu", tip: "Sáng sớm biển sạch và mát nhất" },
        { id: "vt2", zone: "center", slot: "Sáng", time: "08:00", type: "view", name: "Cổng trời Mũi Nghinh Phong & Đồi Con Heo", query: "Mũi Nghinh Phong Vũng Tàu", tip: "Chụp ảnh sáng đỡ ngược nắng" },
        { id: "vt3", zone: "center", slot: "Sáng", time: "09:15", type: "play", name: "Leo Tượng Chúa Kitô Vua (Núi Nhỏ)", query: "Tượng Chúa Kitô Vua Vũng Tàu", tip: "Mặc quần/váy qua gối để được lên vai tượng" },
        { id: "vt4", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm hải sản Vũng Tàu & Dạo Thùy Vân", query: "Chợ đêm Vũng Tàu", tip: "Hóng gió biển tối mát rượi" },
        { id: "vt5", zone: "north", slot: "Sáng", time: "08:30", type: "view", name: "Bến du thuyền Marina / Đồi Cừu Suối Nghệ", query: "Bến du thuyền Marina Vũng Tàu", tip: "Tiện ghép trên đường đi hoặc về TP.HCM" },
        { id: "vt6", zone: "north", slot: "Chiều", time: "15:00", type: "play", name: "Ngọn Hải Đăng & Yaourt Cô Tiên + Trứng lòng đào", query: "Ngọn Hải Đăng Vũng Tàu", tip: "Đường cây bông gòn uốn lượn cực đẹp" },
        { id: "vt7", zone: "north", slot: "Chiều", time: "16:15", type: "view", name: "Bạch Dinh & Hẻm 107 Trần Phú", query: "Hẻm 107 Trần Phú Vũng Tàu", tip: "Góc sống ảo nhìn thẳng ra biển Bãi Trước" },
        { id: "vt8", zone: "north", slot: "Chiều", time: "17:00", type: "cafe", name: "Cà phê hoàng hôn (Soho / Nali Beach / Oasis Sea)", query: "Soho Coffee Vũng Tàu", tip: "Dọc đường Hạ Long – Trần Phú sát biển" },
        { id: "vt9", zone: "north", slot: "Chiều", time: "17:30", type: "play", name: "Cáp treo Hồ Mây Park (Núi Lớn)", query: "Hồ Mây Park Vũng Tàu", tip: "Ngắm toàn cảnh thành phố biển từ trên cao" },
        { id: "vt10", zone: "east", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh bông lan trứng muối Gốc Cột Điện", query: "Bông lan trứng muối Gốc Cột Điện Vũng Tàu", tip: "Mua buổi sáng bánh nóng mềm về làm quà" },
        { id: "vt11", zone: "east", slot: "Trưa", time: "11:00", type: "eat", name: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", query: "Bánh khọt Gốc Vú Sữa Vũng Tàu", tip: "Đi sớm tầm 11h đỡ phải xếp hàng" },
        { id: "vt12", zone: "east", slot: "Trưa", time: "12:15", type: "eat", name: "Bánh canh ghẹ Anh Vy / Cơm niêu Hoa Sữa", query: "Bánh canh ghẹ Anh Vy Vũng Tàu", tip: "Ăn trưa đậm vị biển" },
        { id: "vt13", zone: "east", slot: "Tối", time: "18:45", type: "eat", name: "Lẩu cá đuối Hoàng Minh (Trương Công Định)", query: "Lẩu cá đuối Hoàng Minh Vũng Tàu", tip: "Nồi nhỏ ~220k–280k đủ 2 người" },
        { id: "vt14", zone: "east", slot: "Tối", time: "19:30", type: "eat", name: "Mua hải sản Chợ Xóm Lưới nhờ hấp nướng tại chỗ", query: "Chợ Xóm Lưới Vũng Tàu", tip: "Cực tươi và rẻ hơn ăn nhà hàng sát biển" },
        { id: "vt15", zone: "east", slot: "Chiều", time: "15:30", type: "view", name: "Cầu ngắm biển Hamptons Pier (Hồ Tràm)", query: "Hamptons Pier Hồ Tràm", tip: "Nếu muốn chạy thêm cung biển Long Hải – Hồ Tràm" }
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
        { id: "pqy1", zone: "center", slot: "Sáng", time: "05:45", type: "view", name: "Đón bình minh Vịnh Triều Dương & Cột Cờ Chủ Quyền", query: "Vịnh Triều Dương Phú Quý", tip: "Bãi cát trắng dài và yên bình nhất đảo" },
        { id: "pqy2", zone: "center", slot: "Sáng", time: "07:00", type: "view", name: "Dốc Phượt & Bãi Nhỏ – Gành Hang – Hồ Vô Cực", query: "Bãi Nhỏ Gành Hang Phú Quý", tip: "Nước trong vắt thấy đáy, đi giày bám tốt" },
        { id: "pqy3", zone: "center", slot: "Sáng", time: "09:00", type: "play", name: "Tour Cano Hòn Tranh + Chèo SUP lặn ngắm san hô", query: "Hòn Tranh Phú Quý", tip: "Đi sáng biển êm, có hỗ trợ chụp ảnh SUP" },
        { id: "pqy4", zone: "center", slot: "Chiều", time: "15:30", type: "view", name: "Hải đăng Phú Quý (Núi Cấm) & Chùa Linh Bửu", query: "Hải đăng Phú Quý", tip: "Ngắm toàn cảnh cảng và biển xanh từ đỉnh núi" },
        { id: "pqy5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bò nóng Hòa Thướng / Ngọc Tình", query: "Bò nóng Hòa Thướng Phú Quý", tip: "Đặc sản số 1 của đảo, thịt bò mềm ngọt" },
        { id: "pqy6", zone: "center", slot: "Tối", time: "20:30", type: "eat", name: "Cháo nhum, Gỏi ốc giác & Trà sữa khu Cảng", query: "Cảng Phú Quý", tip: "Giá bình dân, đồ biển tươi rói" },
        { id: "pqy7", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Hải sản Làng bè Làng Chài Phú Quý", query: "Làng bè hải sản Phú Quý", tip: "Cá mú, ốc nhảy, cua mặt trăng bắt tại bè" },
        { id: "pqy8", zone: "north", slot: "Chiều", time: "15:00", type: "view", name: "Chùa Linh Sơn & Đỉnh Cao Cát (Vách đá núi lửa)", query: "Núi Cao Cát Phú Quý", tip: "Vách đá bào mòn cực độc đáo" },
        { id: "pqy9", zone: "north", slot: "Chiều", time: "16:15", type: "view", name: "Cánh đồng Điện Gió & Mộ Thầy (Đấu trường La Mã)", query: "Cánh đồng điện gió Phú Quý", tip: "Gió mát, góc chụp đẹp như trời Âu" },
        { id: "pqy10", zone: "north", slot: "Chiều", time: "17:00", type: "view", name: "Cây Cô Đơn & Bờ kè Ngũ Phụng", query: "Cây Cô Đơn Phú Quý", tip: "Điểm check-in nổi tiếng nhất đảo lúc chiều tà" },
        { id: "pqy11", zone: "north", slot: "Chiều", time: "17:30", type: "cafe", name: "Uống dừa ngắm hoàng hôn Bờ kè Lăng Cô", query: "Bờ kè Lăng Cô Phú Quý", tip: "Đón mặt trời lặn xuống biển siêu tình" }
      ]
    },

    cantho: {
      id: "cantho",
      name: "Cần Thơ",
      cityShort: "Cần Thơ",
      cityMatch: ["cần thơ", "can tho"],
      zones: [
        { id: "center", name: "Ninh Kiều · Bến Ninh Kiều / Chợ nổi Cái Răng", axis: "center", lat: 10.0342, lng: 105.7882 },
        { id: "north", name: "Bình Thủy · Cồn Sơn / Nhà cổ", axis: "north", lat: 10.0775, lng: 105.7580 },
        { id: "west", name: "Phong Điền · Vườn trái cây / Thiền viện", axis: "west", lat: 10.0040, lng: 105.6890 }
      ],
      items: [
        { id: "ct1", zone: "center", slot: "Sáng", time: "05:30", type: "play", name: "Đi ghe Chợ nổi Cái Răng & Hủ tiếu lắc trên sông", query: "Chợ nổi Cái Răng Cần Thơ", tip: "Đi trước 6h30 chợ mới tấp nập ghe trái cây" },
        { id: "ct2", zone: "center", slot: "Sáng", time: "08:00", type: "view", name: "Lò hủ tiếu truyền thống (Chín Của / Sáu Hoài)", query: "Lò hủ tiếu Sáu Hoài Cần Thơ", tip: "Thử món pizza hủ tiếu chiên giòn ngay gần chợ nổi" },
        { id: "ct3", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Nem nướng Thanh Vân (Đại lộ Hòa Bình)", query: "Nem nướng Thanh Vân Cần Thơ", tip: "Quán lâu đời nổi tiếng nhất Ninh Kiều" },
        { id: "ct4", zone: "center", slot: "Chiều", time: "16:30", type: "eat", name: "Bánh cống Cô Út & Bánh tằm bì", query: "Bánh cống Cô Út Cần Thơ", tip: "Món xế chiều nóng giòn chuẩn miền Tây" },
        { id: "ct5", zone: "center", slot: "Tối", time: "18:45", type: "eat", name: "Vịt nấu chao Thành Giao / Lẩu mắm Dạ Lý", query: "Vịt nấu chao Thành Giao Cần Thơ", tip: "Đi sớm trước 19h đỡ đợi bàn" },
        { id: "ct6", zone: "center", slot: "Tối", time: "20:30", type: "view", name: "Cầu đi bộ Ninh Kiều, Chợ đêm Tây Đô & Du thuyền sông Hậu", query: "Bến Ninh Kiều Cần Thơ", tip: "Hóng gió sông Hậu buổi tối mát rượi" },
        { id: "ct7", zone: "north", slot: "Sáng", time: "09:00", type: "play", name: "Du lịch cộng đồng Cồn Sơn (Cá lóc bay & Làm bánh)", query: "Cồn Sơn Cần Thơ", tip: "Bến đò Cô Bắc qua Cồn Sơn chỉ 5 phút" },
        { id: "ct8", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Ăn trưa miệt vườn cá nướng trui trên Cồn Sơn", query: "Cồn Sơn Cần Thơ", tip: "Gọi sẵn trước khi đi dạo vườn để khỏi đợi" },
        { id: "ct9", zone: "north", slot: "Chiều", time: "14:30", type: "view", name: "Nhà cổ Bình Thủy (Kiến trúc Nam Bộ 150 năm)", query: "Nhà cổ Bình Thủy Cần Thơ", tip: "Nằm gần bến đò Cồn Sơn rất tiện ghép" },
        { id: "ct10", zone: "north", slot: "Chiều", time: "16:00", type: "eat", name: "Bánh xèo 7 Tới (Cái Sơn Hàng Bàng)", query: "Bánh xèo 7 Tới Cần Thơ", tip: "Bánh xèo củ hủ dừa rau vườn ngập bàn" },
        { id: "ct11", zone: "west", slot: "Sáng", time: "09:00", type: "view", name: "Thiền viện Trúc Lâm Phương Nam", query: "Thiền viện Trúc Lâm Phương Nam Cần Thơ", tip: "Thiền viện lớn và kiến trúc đẹp nhất miền Tây" },
        { id: "ct12", zone: "west", slot: "Sáng", time: "10:30", type: "play", name: "Vườn ca cao Mười Cương (Thưởng thức socola thủ công)", query: "Vườn ca cao Mười Cương Cần Thơ", tip: "Trải nghiệm rất thú vị & yên tĩnh" },
        { id: "ct13", zone: "west", slot: "Trưa", time: "12:30", type: "play", name: "Khu du lịch sinh thái Mỹ Khánh / Vườn trái cây Chín Hồng", query: "Làng du lịch Mỹ Khánh Cần Thơ", tip: "Hái trái cây tại vườn, ăn đặc sản đồng quê" },
        { id: "ct14", zone: "west", slot: "Chiều", time: "15:30", type: "cafe", name: "Cà phê sinh thái miệt vườn Phong Điền", query: "Phong Điền Cần Thơ", tip: "Không gian xanh mát trước khi về lại trung tâm" }
      ]
    },

    phuyen: {
      id: "phuyen",
      name: "Phú Yên (Tuy Hòa)",
      cityShort: "Tuy Hòa, Phú Yên",
      cityMatch: ["phú yên", "phu yen", "tuy hòa", "tuy hoa"],
      zones: [
        { id: "center", name: "Trung tâm · Tuy Hòa / Tháp Nghinh Phong", axis: "center", lat: 13.0955, lng: 109.3209 },
        { id: "north", name: "Tuyến Bắc · Ghềnh Đá Đĩa / Bãi Xép / Đầm Ô Loan", axis: "north", lat: 13.3520, lng: 109.2930 },
        { id: "south", name: "Tuyến Nam · Mũi Điện / Vịnh Vũng Rô / Hòn Nưa", axis: "south", lat: 12.8980, lng: 109.4570 }
      ],
      items: [
        { id: "py1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Bánh hỏi lòng heo Hòa Đa / Bánh canh hẹ Thành Tâm", query: "Bánh canh hẹ Thành Tâm Tuy Hòa", tip: "Đặc sản Phú Yên giá chỉ 25k–35k" },
        { id: "py2", zone: "center", slot: "Trưa", time: "11:30", type: "eat", name: "Cơm gà Tuyết Nhung (Lê Thánh Tôn)", query: "Cơm gà Tuyết Nhung Tuy Hòa", tip: "Cơm gà xé hành tím chua ngọt cực cuốn" },
        { id: "py3", zone: "center", slot: "Chiều", time: "16:30", type: "view", name: "Tháp Nhạn & Quảng trường Tháp Nghinh Phong", query: "Tháp Nghinh Phong Tuy Hòa", tip: "Check-in Tháp Nghinh Phong lúc hoàng hôn & lên đèn" },
        { id: "py4", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Mắt cá ngừ đại dương Bà Tám & Chè 3k Đồng Khởi", query: "Quán Bà Tám Tuy Hòa Phú Yên", tip: "Món đặc sản nhất định phải thử ở Phú Yên" },
        { id: "py5", zone: "north", slot: "Sáng", time: "08:00", type: "view", name: "Bãi Xép – Ghềnh Ông (Hoa vàng trên cỏ xanh)", query: "Bãi Xép Phú Yên", tip: "Nắng sáng chụp đồi cỏ sát biển xanh rực" },
        { id: "py6", zone: "north", slot: "Sáng", time: "09:30", type: "view", name: "Hòn Yến (Check-in san hô cạn ngày nước rút)", query: "Hòn Yến Phú Yên", tip: "Đẹp nhất vào ngày mùng 1 & 15 âm lịch chiều nước rút" },
        { id: "py7", zone: "north", slot: "Trưa", time: "11:30", type: "eat", name: "Sò huyết Đầm Ô Loan (Quán Tuấn / Thúy Kiều)", query: "Đầm Ô Loan Phú Yên", tip: "Sò huyết mập ngọt, hàu nướng mỡ hành cực rẻ" },
        { id: "py8", zone: "north", slot: "Chiều", time: "14:00", type: "view", name: "Nhà thờ Mằng Lăng (Nhà thờ cổ nhất Phú Yên)", query: "Nhà thờ Mằng Lăng Phú Yên", tip: "Nơi lưu giữ cuốn sách chữ Quốc ngữ đầu tiên" },
        { id: "py9", zone: "north", slot: "Chiều", time: "15:30", type: "view", name: "Ghềnh Đá Đĩa & Hải đăng Gành Đèn", query: "Ghềnh Đá Đĩa Phú Yên", tip: "Kỳ quan đá bazan hình lục giác độc nhất Việt Nam" },
        { id: "py10", zone: "south", slot: "Sáng", time: "04:45", type: "view", name: "Đón bình minh sớm nhất tại Hải đăng Mũi Điện & Bãi Môn", query: "Mũi Điện Phú Yên", tip: "Đi sớm đón bình minh, tắm biển Bãi Môn trong vắt" },
        { id: "py11", zone: "south", slot: "Sáng", time: "09:00", type: "play", name: "Cano ra Đảo Hòn Nưa (Lặn san hô & Tắm biển hoang sơ)", query: "Vịnh Vũng Rô Phú Yên", tip: "Nước trong như ngọc, có thể ghép tour ăn trưa trên bè" },
        { id: "py12", zone: "south", slot: "Trưa", time: "12:00", type: "eat", name: "Hải sản nhà bè Vịnh Vũng Rô", query: "Vịnh Vũng Rô Phú Yên", tip: "Tôm hùm baby, cá bớp nướng cực tươi" },
        { id: "py13", zone: "south", slot: "Chiều", time: "15:00", type: "view", name: "Cung đường Đèo Cả & Di tích Tàu Không Số", query: "Vịnh Vũng Rô Phú Yên", tip: "Góc nhìn toàn vịnh xanh ngắt từ đèo" },
        { id: "py14", zone: "south", slot: "Chiều", time: "16:30", type: "view", name: "Núi Đá Bia / Bãi Gốc trên đường về Tuy Hòa", query: "Bãi Gốc Phú Yên", tip: "Bãi biển vắng rất hợp ngắm chiều" }
      ]
    },

    ninhbinh: {
      id: "ninhbinh",
      name: "Ninh Bình",
      cityShort: "Ninh Bình",
      cityMatch: ["ninh bình", "ninh binh", "tràng an", "tam cốc"],
      zones: [
        { id: "center", name: "Tuyến Tràng An · Hang Múa / Hoa Lư / Phố cổ", axis: "center", lat: 20.2506, lng: 105.9150 },
        { id: "south", name: "Tuyến Tam Cốc · Bích Động / Thung Nham / Bái Đính", axis: "south", lat: 20.2155, lng: 105.9320 }
      ],
      items: [
        { id: "nb1", zone: "center", slot: "Sáng", time: "07:30", type: "play", name: "Đi thuyền Danh thắng Tràng An (Tuyến 2 hoặc Tuyến 3)", query: "Khu du lịch sinh thái Tràng An Ninh Bình", tip: "Đi sớm 7h30–8h tránh nắng và đỡ kẹt thuyền" },
        { id: "nb2", zone: "center", slot: "Trưa", time: "11:30", type: "eat", name: "Đặc sản Dê núi & Cơm cháy Ninh Bình (Chính Thư / Hoàng Giang)", query: "Nhà hàng Chính Thư Ninh Bình", tip: "Thử dê tái chanh, dê nướng tảng & cơm cháy sốt" },
        { id: "nb3", zone: "center", slot: "Chiều", time: "14:00", type: "view", name: "Cố đô Hoa Lư & Tuyệt Tịnh Cốc (Động Am Tiên)", query: "Động Am Tiên Ninh Bình", tip: "Hồ nước xanh ngọc bao quanh vách đá vôi" },
        { id: "nb4", zone: "center", slot: "Chiều", time: "16:15", type: "play", name: "Leo đỉnh Hang Múa (500 bậc đá ngắm hoàng hôn Tam Cốc)", query: "Hang Múa Ninh Bình", tip: "Mang giày thể thao & nước suối, view hoàng hôn cực đỉnh" },
        { id: "nb5", zone: "center", slot: "Tối", time: "19:30", type: "view", name: "Phố cổ Hoa Lư (Ngắm tháp Tứ Ân lên đèn & Ăn vặt)", query: "Phố cổ Hoa Lư Ninh Bình", tip: "Miễn phí vào cổng, có đi thuyền ngắm đèn trên hồ" },
        { id: "nb6", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Miến lươn Bà Phấn & Bún mọc Tố Như", query: "Miến lươn Bà Phấn Ninh Bình", tip: "Quán sáng lâu đời ngay trung tâm thành phố" },
        { id: "nb7", zone: "south", slot: "Sáng", time: "08:00", type: "play", name: "Đi thuyền Tam Cốc (Đẹp nhất mùa lúa chín tháng 5–6)", query: "Bến thuyền Tam Cốc Ninh Bình", tip: "Dọc hai bên sông Ngô Đồng cực nên thơ" },
        { id: "nb8", zone: "south", slot: "Sáng", time: "10:15", type: "view", name: "Chùa Bích Động (Cầu đá & Cổng chùa cổ)", query: "Chùa Bích Động Ninh Bình", tip: "Gần bến Tam Cốc, đạp xe vào cực chill" },
        { id: "nb9", zone: "south", slot: "Chiều", time: "14:30", type: "view", name: "Khu du lịch sinh thái Thung Nham (Vườn chim lúc 17h)", query: "Thung Nham Ninh Bình", tip: "17h đàn cò trắng bay về đậu kín đồi rất đẹp" },
        { id: "nb10", zone: "south", slot: "Sáng", time: "08:30", type: "view", name: "Chùa Bái Đính (Quần thể chùa lớn nhất ĐNÁ)", query: "Chùa Bái Đính Ninh Bình", tip: "Nên mua vé xe điện vì khuôn viên rất rộng" },
        { id: "nb11", zone: "south", slot: "Chiều", time: "15:00", type: "cafe", name: "Đạp xe xuyên cánh đồng & Cà phê khu Tam Cốc", query: "Tam Cốc Ninh Bình", tip: "Nhịp sống chậm rãi, rất nhiều quán cafe đẹp" },
        { id: "nb12", zone: "south", slot: "Tối", time: "19:00", type: "eat", name: "Ẩm thực phố Tây Tam Cốc / Ốc núi Ninh Bình", query: "Tam Cốc Ninh Bình", tip: "Không khí ấm cúng buổi tối" }
      ]
    },

    mangden: {
      id: "mangden",
      name: "Măng Đen (Kon Tum)",
      cityShort: "Măng Đen, Kon Tum",
      cityMatch: ["măng đen", "mang den", "kon tum"],
      zones: [
        { id: "center", name: "Trung tâm · Rừng thông / Thác Pa Sỹ / Hồ Đắk Ke", axis: "center", lat: 14.5960, lng: 108.2930 },
        { id: "east", name: "Khu 37 Hộ · Săn mây / Vườn cam / Cafe đồi", axis: "east", lat: 14.5780, lng: 108.3320 }
      ],
      items: [
        { id: "md1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bánh canh cá lóc A Kay / Phở khô 2 tô", query: "Bánh canh cá lóc A Kay Măng Đen", tip: "Nóng hổi cực hợp thời tiết se lạnh buổi sáng" },
        { id: "md2", zone: "center", slot: "Sáng", time: "08:45", type: "view", name: "Đức Mẹ Măng Đen & Chùa Khánh Lâm", query: "Chùa Khánh Lâm Măng Đen", tip: "Không gian linh thiêng giữa rừng thông nguyên sinh" },
        { id: "md3", zone: "center", slot: "Sáng", time: "10:15", type: "view", name: "Thác Pa Sỹ & Làng văn hóa Kon Bring", query: "Thác Pa Sỹ Măng Đen", tip: "Đi bộ bậc thang dưới tán rừng mát rượi" },
        { id: "md4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Gà nướng cơm lam Cô Sinh (Đặc sản số 1 Măng Đen)", query: "Gà nướng cơm lam Cô Sinh Măng Đen", tip: "Nên gọi đặt gà trước 30 phút để khỏi đợi nướng" },
        { id: "md5", zone: "center", slot: "Chiều", time: "15:30", type: "view", name: "Hồ Đắk Ke & Con đường thông Măng Đen", query: "Hồ Đắk Ke Măng Đen", tip: "Chụp ảnh rừng thông vắng người siêu yên bình" },
        { id: "md6", zone: "center", slot: "Tối", time: "18:30", type: "eat", name: "Lẩu xuyên tiêu Măng Đen Lữ Quán / Lẩu gà hầm sâm", query: "Măng Đen Lữ Quán", tip: "Trời tối lạnh ~15–18°C ăn lẩu cay ấm người" },
        { id: "md7", zone: "east", slot: "Sáng", time: "05:15", type: "view", name: "Săn mây Đường Trần Nhân Tông / Đỉnh Ngọc Lễ", query: "Đường Trần Nhân Tông Măng Đen", tip: "Biển mây ngay sát thị trấn, đi rất gần" },
        { id: "md8", zone: "east", slot: "Sáng", time: "08:00", type: "cafe", name: "Tiệm cà phê Xanh Yên / Rosie Garden (Khu 37 Hộ)", query: "Khu 37 Hộ Măng Đen", tip: "Cà phê rang xay giữa vườn rừng cực chill" },
        { id: "md9", zone: "east", slot: "Chiều", time: "14:30", type: "play", name: "Tham quan vườn dâu, vườn cam & Farm nông nghiệp sạch", query: "Khu 37 Hộ Măng Đen", tip: "Tự hái trái cây tươi theo mùa" },
        { id: "md10", zone: "east", slot: "Chiều", time: "16:30", type: "cafe", name: "Glamprose / Cafe ngắm hoàng hôn thung lũng", query: "Glamprose Măng Đen", tip: "Ánh nắng chiều xuyên rừng cực đẹp" }
      ]
    },

    sapa: {
      id: "sapa",
      name: "Sa Pa, Lào Cai",
      cityShort: "Sa Pa, Lào Cai",
      cityMatch: ["sa pa", "sapa", "lào cai", "lao cai", "fansipan"],
      zones: [
        { id: "center", name: "Trung tâm · Nhà thờ Đá / Sun Plaza / Fansipan", axis: "center", lat: 22.3364, lng: 103.8438 },
        { id: "south", name: "Thung lũng Mường Hoa · Cát Cát / Tả Van / Lao Chải", axis: "south", lat: 22.3030, lng: 103.8920 },
        { id: "west", name: "Hướng Tây · Thác Bạc / Đèo Ô Quy Hồ", axis: "west", lat: 22.3530, lng: 103.7710 }
      ],
      items: [
        { id: "sp1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Cốn sủi Ông Há & Phở nóng trung tâm Sa Pa", query: "Cốn sủi Ông Há Sa Pa", tip: "Ấm bụng ngay buổi sáng se lạnh" },
        { id: "sp2", zone: "center", slot: "Sáng", time: "08:00", type: "play", name: "Sun Plaza → Tàu Mường Hoa → Cáp treo Đỉnh Fansipan", query: "Sun World Fansipan Legend Sa Pa", tip: "Mang áo giữ nhiệt, đi sáng sớm đỡ xếp hàng" },
        { id: "sp3", zone: "center", slot: "Chiều", time: "15:00", type: "cafe", name: "Viettrekking Coffee / Coong Cafe ngắm tàu leo núi", query: "Viettrekking Coffee Sa Pa", tip: "Góc ngắm thung lũng mây nổi tiếng nhất Sa Pa" },
        { id: "sp4", zone: "center", slot: "Chiều", time: "16:30", type: "view", name: "Hồ Sa Pa & Quảng trường Nhà thờ Đá", query: "Nhà thờ Đá Sa Pa", tip: "Ngay trung tâm, dễ đi bộ dạo mát" },
        { id: "sp5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Lẩu cá hồi / Lẩu gà đen & Đồ nướng Chợ đêm Sa Pa", query: "Chợ đêm Sa Pa", tip: "Ăn kèm rau cải mèo và hạt dẻ nóng" },
        { id: "sp6", zone: "south", slot: "Sáng", time: "08:30", type: "view", name: "Bản Cát Cát & Suối Tiên Sa", query: "Bản Cát Cát Sa Pa", tip: "Đi sáng đỡ đông khách đoàn, mang giày bám tốt" },
        { id: "sp7", zone: "south", slot: "Trưa", time: "11:30", type: "eat", name: "Cơm bản nướng view ruộng bậc thang Lao Chải – Tả Van", query: "Bản Tả Van Sa Pa", tip: "Không gian yên bình nhìn thẳng ra thung lũng" },
        { id: "sp8", zone: "south", slot: "Chiều", time: "14:30", type: "cafe", name: "Dạo Bản Tả Van & Cà phê Sailing / Lá Dao view ruộng", query: "Lá Dao Spa Tả Van Sa Pa", tip: "Cực thoáng dịp cuối tuần, tránh xô bồ trung tâm" },
        { id: "sp9", zone: "south", slot: "Chiều", time: "16:30", type: "play", name: "Tắm lá thuốc người Dao Đỏ hồi sức", query: "Lá Dao Spa Tả Van Sa Pa", tip: "Ngâm bồn gỗ lá thuốc nóng hổi hết mỏi chân" },
        { id: "sp10", zone: "west", slot: "Sáng", time: "08:30", type: "view", name: "Thác Bạc & Thác Tình Yêu", query: "Thác Bạc Sa Pa", tip: "Nằm thẳng trên tuyến đường lên đỉnh đèo" },
        { id: "sp11", zone: "west", slot: "Chiều", time: "15:30", type: "view", name: "Cổng Trời Ô Quy Hồ & Cầu Kính Rồng Mây", query: "Đèo Ô Quy Hồ Sa Pa", tip: "Tứ đại đỉnh đèo, săn mây hoàng hôn cực đẹp" },
        { id: "sp12", zone: "west", slot: "Chiều", time: "17:00", type: "cafe", name: "Cà phê đỉnh đèo & Ăn trứng nướng, cơm lam nóng", query: "Cổng Trời Ô Quy Hồ Sa Pa", tip: "Gió lạnh trên đỉnh đèo ăn đồ nướng cực đã" }
      ]
    },

    hanoi: {
      id: "hanoi",
      name: "Hà Nội",
      cityShort: "Hà Nội",
      cityMatch: ["hà nội", "ha noi", "hoàn kiếm", "hồ tây"],
      zones: [
        { id: "center", name: "Hoàn Kiếm · Phố Cổ / Hồ Gươm", axis: "center", lat: 21.0285, lng: 105.8542 },
        { id: "west", name: "Ba Đình – Hồ Tây · Lăng Bác / Văn Miếu / Hoàng hôn Hồ Tây", axis: "west", lat: 21.0450, lng: 105.8240 },
        { id: "east", name: "Long Biên – Gia Lâm · Làng gốm Bát Tràng", axis: "east", lat: 20.9775, lng: 105.9150 }
      ],
      items: [
        { id: "hn1", zone: "center", slot: "Sáng", time: "07:00", type: "eat", name: "Phở Bát Đàn / Phở Thìn Lò Đúc", query: "Phở Bát Đàn Hà Nội", tip: "Đi sớm trước 8h đỡ xếp hàng" },
        { id: "hn2", zone: "center", slot: "Sáng", time: "08:30", type: "cafe", name: "Cà phê trứng Giảng (Nguyễn Hữu Huân)", query: "Cà phê Giảng Hà Nội", tip: "Nên thử bản nóng cho đúng vị truyền thống" },
        { id: "hn3", zone: "center", slot: "Trưa", time: "11:45", type: "eat", name: "Bún chả Đắc Kim / Hàng Quạt", query: "Bún chả Hàng Quạt Hà Nội", tip: "Thịt nướng than thơm lừng ngay trong ngõ Phố Cổ" },
        { id: "hn4", zone: "center", slot: "Chiều", time: "15:30", type: "view", name: "Nhà Thờ Lớn, Kem Tràng Tiền & Vòng quanh Hồ Gươm", query: "Hồ Hoàn Kiếm Hà Nội", tip: "Uống trà chanh Nhà Thờ & ăn cốm làng Vòng" },
        { id: "hn5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Chả cá Lã Vọng / Bún đậu & Foodtour Phố Cổ", query: "Chả cá Thăng Long Hà Nội", tip: "Dạo Phố đi bộ Hồ Gươm mở tối T6–CN" },
        { id: "hn6", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm Hàng Đào – Đồng Xuân & Phố Tạ Hiện", query: "Phố Tạ Hiện Hà Nội", tip: "Ăn nộm bò khô, chè bốn mùa, bánh rán nóng" },
        { id: "hn7", zone: "west", slot: "Sáng", time: "07:30", type: "view", name: "Viếng Lăng Bác, Chùa Một Cột & Hoàng Thành Thăng Long", query: "Lăng Chủ tịch Hồ Chí Minh Hà Nội", tip: "Mặc trang phục lịch sự qua đầu gối, có tay" },
        { id: "hn8", zone: "west", slot: "Trưa", time: "11:30", type: "eat", name: "Phở cuốn Ngũ Xã / Bánh tôm Hồ Tây", query: "Phố Ngũ Xã Hà Nội", tip: "Ngay sát hồ Trúc Bạch rất thoáng" },
        { id: "hn9", zone: "west", slot: "Chiều", time: "14:00", type: "view", name: "Văn Miếu Quốc Tử Giám & Phố Phan Đình Phùng", query: "Văn Miếu Quốc Tử Giám Hà Nội", tip: "Hàng cây sấu cổ thụ chụp ảnh siêu thơ" },
        { id: "hn10", zone: "west", slot: "Chiều", time: "16:30", type: "view", name: "Chùa Trấn Quốc & Đạp xe đón hoàng hôn Hồ Tây", query: "Chùa Trấn Quốc Hà Nội", tip: "Dọc đường Trích Sài – Quảng An gió lộng cực chill" },
        { id: "hn11", zone: "west", slot: "Tối", time: "19:30", type: "cafe", name: "Ăn tối & Cà phê acoustic ven Hồ Tây", query: "Đường Quảng An Hồ Tây Hà Nội", tip: "Yên tĩnh hơn hẳn khu Hoàn Kiếm cuối tuần" },
        { id: "hn12", zone: "east", slot: "Sáng", time: "08:30", type: "play", name: "Làng gốm Bát Tràng (Tự nặn gốm & Bảo tàng Gốm)", query: "Làng gốm Bát Tràng Hà Nội", tip: "Hoạt động cặp đôi cực vui, hợp cuối tuần" },
        { id: "hn13", zone: "east", slot: "Trưa", time: "12:00", type: "eat", name: "Ăn đặc sản Canh măng mực Bát Tràng / Bún chả", query: "Chợ gốm Bát Tràng Hà Nội", tip: "Quán ngay gần chợ gốm" },
        { id: "hn14", zone: "east", slot: "Chiều", time: "15:00", type: "view", name: "Cầu Long Biên ngắm sông Hồng lúc nắng xế", query: "Cầu Long Biên Hà Nội", tip: "Tiện ghé trên đường từ Gia Lâm về Phố Cổ" }
      ]
    }
  };

  const ROUTE_STATE = {
    activeModalTab: "routes",
    destId: "dalat",
    activeZoneFilter: "ALL",
    activeTypeFilter: "ALL",
    hideScheduledOtherDays: false,
    homestayAddress: "",
    homestayZone: "center",
    homestayLat: null,
    homestayLng: null,
    coordSource: "zone",
    coordLabel: "",
    isGeocoding: false,
    selectedIds: [],
    targetTripId: "",
    targetDateVal: "",
    existingActs: [],
    isSaving: false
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
    if (t.includes("vũng tàu") || t.includes("vung tau") || t.includes("hồ tràm")) return "vungtau";
    if (t.includes("phan thiết") || t.includes("mũi né") || t.includes("mui ne")) return "phanthiet";
    if (t.includes("phú quốc") || t.includes("phu quoc")) return "phuquoc";
    if (t.includes("phú quý") || t.includes("phu quy")) return "phuquy";
    if (t.includes("đà nẵng") || t.includes("da nang") || t.includes("hội an") || t.includes("hoi an")) return "danang";
    if (t.includes("quy nhơn") || t.includes("quy nhon")) return "quynhon";
    if (t.includes("huế") || t.includes("hue")) return "hue";
    if (t.includes("cần thơ") || t.includes("can tho")) return "cantho";
    if (t.includes("phú yên") || t.includes("phu yen") || t.includes("tuy hòa")) return "phuyen";
    if (t.includes("ninh bình") || t.includes("ninh binh") || t.includes("tràng an")) return "ninhbinh";
    if (t.includes("măng đen") || t.includes("mang den") || t.includes("kon tum")) return "mangden";
    if (t.includes("sa pa") || t.includes("sapa") || t.includes("fansipan")) return "sapa";
    if (t.includes("hà nội") || t.includes("ha noi") || t.includes("hồ gươm")) return "hanoi";
    return "dalat";
  }

  // =========================================================
  // 1. MỞ TIKTOK CHUẨN + ẨN NÚT HOMESTAY THỪA (ĐÚNG ID THẬT)
  // =========================================================

  function openTikTokSmart(keyword) {
    const clean = String(keyword || "").trim();
    if (!clean) return;
    const encoded = encodeURIComponent(clean);
    const webUrl = `https://www.tiktok.com/search?q=${encoded}`;
    if (/android/i.test(navigator.userAgent || "")) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(clean).catch(() => {});
      toast(`Đang mở app TikTok (đã copy sẵn "${clean}")`, "info");
      window.location.href = `intent://www.tiktok.com/search?q=${encoded}#Intent;scheme=https;package=com.ss.android.ugc.trill;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      return;
    }
    window.open(webUrl, "_blank", "noopener,noreferrer");
  }

  function hideHomestaySearchChips(root = document) {
    const links = root.querySelectorAll("a[href], button.explore-chip");
    links.forEach((el) => {
      if (
        el.closest(
          "#sr-modal, #places-grid, #expenses-list, #tab-places, #tab-budget, #tab-discover, #tab-emails, #place-modal, #expense-modal, #tp-companion-box"
        )
      ) {
        return;
      }
      const href = (el.getAttribute("href") || "").toLowerCase();
      const txt = (el.textContent || "").trim().toLowerCase();
      const isHomestaySearch =
        (txt.includes("homestay") && (txt.includes("tìm") || txt.includes("maps") || txt.includes("tiktok") || el.classList.contains("explore-chip"))) ||
        (href.includes("homestay") && (href.includes("google.com/maps") || href.includes("tiktok.com")));
      if (isHomestaySearch) el.style.setProperty("display", "none", "important");
    });
  }

  function injectCompactShortcutInSuggestModal() {
    document.getElementById("sr-inline-catalog")?.remove();

    let modal = document.getElementById("suggest-modal");
    if (!modal || modal.classList.contains("hidden")) return;
    if (modal.querySelector("#sr-suggest-shortcut")) return;

    const footerTarget = modal.querySelector(".modal-box") || modal;
    const bar = document.createElement("div");
    bar.id = "sr-suggest-shortcut";
    bar.className = "sr-shortcut-bar";
    bar.innerHTML = `
      <span>🗺️ Muốn chọn thêm nhiều điểm hơn theo từng cung đường (không trùng giữa các ngày)?</span>
      <button type="button" class="btn btn-primary btn-sm" id="sr-jump-from-suggest">
        Mở Kho tuyến đường &amp; Homestay →
      </button>
    `;

    const closeActions = footerTarget.querySelector(".modal-actions");
    if (closeActions && closeActions.parentNode) closeActions.parentNode.insertBefore(bar, closeActions);
    else footerTarget.appendChild(bar);

    bar.querySelector("#sr-jump-from-suggest")?.addEventListener("click", () => {
      let presetDate = "";
      if (typeof SuggestState !== "undefined" && Array.isArray(SuggestState.dayPlans)) {
        const idx = Number(SuggestState.selectedDayIndex) || 0;
        const p = SuggestState.dayPlans[idx];
        if (p && (p.dateStr || p.date)) presetDate = p.dateStr || p.date;
      }
      modal.classList.add("hidden");
      openSmartRouteModal(presetDate);
    });
  }

  function installGlobalLinkPatcher() {
    if (window._smartRouteLinkPatchV5) return;
    window._smartRouteLinkPatchV5 = true;

    document.addEventListener(
      "click",
      (e) => {
        const a = e.target && e.target.closest ? e.target.closest('a[href*="tiktok.com/search"]') : null;
        if (!a) return;
        if (!/android|iphone|ipad|ipod/i.test(navigator.userAgent || "")) return;
        e.preventDefault();
        e.stopPropagation();
        try {
          const u = new URL(a.href);
          openTikTokSmart(u.searchParams.get("q") || u.searchParams.get("keyword") || a.textContent || "");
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
        injectCompactShortcutInSuggestModal();
      }, 100);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    hideHomestaySearchChips(document);
  }

  // =========================================================
  // 2. TỌA ĐỘ HOMESTAY CHỐNG LỆCH GPS TP.HCM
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
    return (cat.cityMatch || []).some((kw) => lower.includes(kw)) ? clean : `${clean}, ${cat.cityShort}`;
  }

  function getDirectionsOriginString() {
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();
    if (coords.isExact) return `${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`;
    const raw = (ROUTE_STATE.homestayAddress || "").trim();
    return raw ? ensureCityInAddress(raw, cat) : "";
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

  async function geocodeHomestayAddress() {
    const cat = getCurrentCatalog();
    const raw = (document.getElementById("sr-homestay-addr")?.value || "").trim();
    ROUTE_STATE.homestayAddress = raw;

    if (!raw) {
      ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
      ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";
      renderSmartRouteUI();
      return;
    }

    const direct = extractCoordsFromText(raw);
    if (direct) {
      ROUTE_STATE.homestayLat = direct.lat; ROUTE_STATE.homestayLng = direct.lng;
      ROUTE_STATE.coordSource = "exact";
      ROUTE_STATE.coordLabel = `Tọa độ chính xác (${direct.lat.toFixed(4)}, ${direct.lng.toFixed(4)})`;
      renderSmartRouteUI();
      toast("Đã khóa chính xác tọa độ Homestay! 📍", "success");
      return;
    }

    const fullQuery = ensureCityInAddress(raw, cat);
    const btn = document.getElementById("sr-geocode-btn");
    ROUTE_STATE.isGeocoding = true;
    if (btn) { btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang dò...`; }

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
          toast(`Chưa khớp số nhà lẻ — đã khóa theo khu vực ${cat.cityShort}.`, "info");
        }
      } else {
        ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null; ROUTE_STATE.coordSource = "zone";
        toast(`Đã khóa tọa độ khu vực ${cat.cityShort} (bạn có thể dán tọa độ từ Maps nếu muốn chuẩn từng hẻm).`, "info");
      }
    } catch (err) {
      ROUTE_STATE.coordSource = "zone";
    } finally {
      ROUTE_STATE.isGeocoding = false;
      if (btn) { btn.disabled = false; btn.innerHTML = `<i class="fa-solid fa-crosshairs"></i> Khóa tọa độ`; }
      renderSmartRouteUI();
    }
  }

  // =========================================================
  // 3. CSS & GIAO DIỆN 2 TAB SẠCH GỌN (ĐẦY ĐỦ DARK MODE)
  // =========================================================

  function injectSmartRouteStyles() {
    if (document.getElementById("smart-route-v5-styles")) return;
    const style = document.createElement("style");
    style.id = "smart-route-v5-styles";
    style.textContent = `
      .sr-shortcut-bar {
        margin-top: 12px; padding: 10px 14px; border-radius: 12px;
        background: #edf6ff; border: 1.5px dashed #8bc3fb;
        display: flex; align-items: center; justify-content: space-between;
        gap: 10px; flex-wrap: wrap; font-size: 0.82rem; font-weight: 700; color: #134a87;
      }

      #sr-modal .modal-box.modal-xl {
        max-width: 920px; width: 96vw; max-height: 92vh; padding: 16px 20px;
        display: flex; flex-direction: column; gap: 10px;
      }

      .sr-top-strip {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        flex-wrap: wrap; padding: 9px 13px; border-radius: 12px;
        background: #f2f8ff; border: 1px solid #cce3fb;
      }
      .sr-top-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; flex: 1; min-width: 200px; }
      .sr-top-left select {
        padding: 6px 10px; border-radius: 9px; border: 1.5px solid #bdddfd; background: #ffffff;
        font-family: 'Nunito', sans-serif; font-size: 0.82rem; font-weight: 800; color: #0f2f54;
      }
      .sr-home-summary { font-size: 0.8rem; font-weight: 700; color: #1a4b80; display: inline-flex; align-items: center; gap: 6px; }

      .sr-mode-tabs {
        display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
        background: #edf5fd; padding: 4px; border-radius: 12px; border: 1px solid #d2e6fa;
      }
      .sr-mode-btn {
        border: none; background: transparent; color: #466585; font-family: 'Nunito', sans-serif;
        font-size: 0.84rem; font-weight: 800; padding: 8px 10px; border-radius: 9px; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      }
      .sr-mode-btn.active {
        background: linear-gradient(135deg, #1d84ec, #48a7ff); color: #ffffff;
        box-shadow: 0 3px 10px rgba(29, 132, 236, 0.22);
      }

      .sr-body-scroll { display: block; overflow-y: auto; flex: 1 1 auto; min-height: 0; padding-right: 4px; }
      .sr-toolbar-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
      .sr-zone-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }

      .sr-zone-btn {
        border: 1.5px solid #cfe4fa; background: #f8fbff; color: #1a4d80; border-radius: 999px;
        padding: 5px 11px; font-family: 'Nunito', sans-serif; font-size: 0.78rem; font-weight: 800; cursor: pointer;
      }
      .sr-zone-btn.active { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }

      .sr-type-btn {
        border: 1px solid #d5e7fa; background: #ffffff; color: #365778; border-radius: 999px;
        padding: 4px 10px; font-family: 'Nunito', sans-serif; font-size: 0.75rem; font-weight: 800; cursor: pointer;
      }
      .sr-type-btn.active { background: #0f3d73; border-color: #0f3d73; color: #ffffff; }

      .sr-warn-banner {
        margin-bottom: 10px; padding: 9px 13px; border-radius: 11px;
        background: #fffbeb; border: 1.5px solid #fcd34d; color: #92400e; font-size: 0.81rem; line-height: 1.45;
      }
      .sr-ok-banner {
        margin-bottom: 10px; padding: 9px 13px; border-radius: 11px;
        background: #ecfdf5; border: 1.5px solid #86efac; color: #065f46; font-size: 0.81rem; line-height: 1.45;
      }

      .sr-items-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
      .sr-item-card {
        border: 1.5px solid #dcebfa; border-radius: 12px; padding: 10px 12px;
        background: #ffffff; display: flex; flex-direction: column; gap: 5px;
      }
      .sr-item-card.selected { border-color: #1d84ec; background: #eef6ff; box-shadow: 0 3px 10px rgba(29, 132, 236, 0.13); }
      .sr-item-card.already-scheduled { opacity: 0.78; background: #f8fafc; }

      .sr-item-check { display: flex; align-items: flex-start; gap: 8px; cursor: pointer; }
      .sr-item-check input { margin-top: 3px; width: 16px; height: 16px; accent-color: #1d84ec; flex-shrink: 0; }
      .sr-item-name { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.9rem; color: #0f2f54; line-height: 1.3; }
      .sr-item-tags { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; font-size: 0.71rem; font-weight: 800; }
      .sr-tag-slot { padding: 2px 7px; border-radius: 999px; background: #e0f2fe; color: #0369a1; }
      .sr-tag-zone { padding: 2px 7px; border-radius: 999px; background: #f1f5f9; color: #475569; }
      .sr-tag-used { padding: 2px 7px; border-radius: 999px; background: #dcfce7; color: #15803d; }
      .sr-item-tip { font-size: 0.76rem; color: #54718e; line-height: 1.35; }
      .sr-item-links { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px; }

      .sr-mini-btn {
        border: 1px solid #c7e0fb; background: #ffffff; color: #165ca8; border-radius: 999px;
        padding: 3px 9px; font-family: 'Nunito', sans-serif; font-size: 0.72rem; font-weight: 800;
        text-decoration: none; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
      }
      .sr-mini-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }
      .sr-mini-btn.tiktok { color: #0f172a; border-color: #cbd5e1; }
      .sr-mini-btn.tiktok:hover { background: #0f172a; border-color: #0f172a; color: #fff; }

      .sr-home-panel {
        display: flex; flex-direction: column; gap: 12px; padding: 14px 16px;
        border-radius: 14px; background: #f6faff; border: 1px solid #d2e6fa;
      }
      .sr-addr-row { display: flex; gap: 8px; align-items: stretch; }
      .sr-addr-row input { flex: 1; min-width: 0; }

      .sr-coord-pill {
        margin-top: 6px; display: inline-flex; align-items: center; gap: 6px;
        padding: 4px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 800;
      }
      .sr-coord-pill.exact { background: #dcfce7; color: #15803d; }
      .sr-coord-pill.zone { background: #e0f2fe; color: #0369a1; }

      .sr-nearby-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 8px; }
      .sr-nearby-card {
        display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 11px;
        background: #ffffff; border: 1.5px solid #cde4fb; color: #124882;
        font-family: 'Nunito', sans-serif; font-size: 0.81rem; font-weight: 800; text-decoration: none;
      }
      .sr-nearby-card:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .sr-nearby-card.pin-primary { background: linear-gradient(135deg, #1d84ec, #48a7ff); border-color: #1d84ec; color: #ffffff; }

      .sr-footer {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        flex-wrap: wrap; padding-top: 10px; border-top: 1px solid #d6e9fc; flex-shrink: 0;
      }
      .sr-footer-group { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .sr-footer select {
        padding: 7px 11px; border-radius: 999px; border: 1.5px solid #cde5fd; background: #fafdff;
        font-family: 'Nunito', sans-serif; font-size: 0.81rem; font-weight: 700; color: #123458;
      }

      @media (max-width: 720px) {
        #sr-modal .modal-box.modal-xl { padding: 12px; }
        .sr-items-grid { grid-template-columns: 1fr; }
        .sr-addr-row { flex-direction: column; }
        .sr-footer { flex-direction: column; align-items: stretch; }
        .sr-footer-group { width: 100%; }
        .sr-footer-group .btn, .sr-footer-group select { flex: 1; }
      }

      /* Dark Mode trọn bộ cho smart-route */
      html.dark-mode .sr-top-strip, html.dark-mode .sr-home-panel, html.dark-mode .sr-mode-tabs, html.dark-mode .sr-shortcut-bar {
        background: #182b47 !important; border-color: #29466e !important; color: #dbeafe !important;
      }
      html.dark-mode .sr-mode-btn:not(.active) { color: #94b2d4 !important; }
      html.dark-mode .sr-item-card, html.dark-mode .sr-nearby-card:not(.pin-primary) {
        background: #132238 !important; border-color: #243b5e !important; color: #e2eeff !important;
      }
      html.dark-mode .sr-item-card.selected { background: #1b365d !important; border-color: #60a5fa !important; }
      html.dark-mode .sr-item-card.already-scheduled { background: #0f1c30 !important; }
      html.dark-mode .sr-item-name, html.dark-mode .sr-home-summary, html.dark-mode .sr-home-panel strong { color: #f0f7ff !important; }
      html.dark-mode .sr-item-tip { color: #a6bdd6 !important; }
      html.dark-mode .sr-zone-btn:not(.active), html.dark-mode .sr-type-btn:not(.active), html.dark-mode .sr-mini-btn {
        background: #1b3152 !important; border-color: #2e4d78 !important; color: #dbeafe !important;
      }
      html.dark-mode .sr-tag-zone { background: #203759 !important; color: #cbd5e1 !important; }
      html.dark-mode .sr-tag-slot { background: #14365c !important; color: #7dd3fc !important; }
      html.dark-mode .sr-warn-banner { background: #2b2314 !important; border-color: #78531b !important; color: #fde68a !important; }
      html.dark-mode .sr-ok-banner { background: #102a22 !important; border-color: #1f6b50 !important; color: #a7f3d0 !important; }
    `;
    document.head.appendChild(style);
  }

  function injectSmartRouteModal() {
    if (document.getElementById("sr-modal")) return;

    const destOptions = Object.values(ROUTE_CATALOG)
      .map((d) => `<option value="${esc(d.id)}">${esc(d.name)} (${d.items.length} điểm)</option>`)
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
          <h3><i class="fa-solid fa-route"></i> Kho tuyến đường &amp; Lộ trình từ Homestay</h3>
          <button type="button" class="icon-btn" data-close-sr="true"><i class="fa-solid fa-xmark"></i></button>
        </div>

        <div class="sr-top-strip">
          <div class="sr-top-left">
            <select id="sr-dest-select" aria-label="Chọn điểm đến">${destOptions}</select>
            <span id="sr-home-summary" class="sr-home-summary"></span>
          </div>
          <button type="button" id="sr-quick-home-btn" class="btn btn-soft btn-sm">
            🏠 Sửa Homestay
          </button>
        </div>

        <div class="sr-mode-tabs" role="tablist">
          <button type="button" class="sr-mode-btn active" data-sr-tab="routes">
            🗺️ 1. Chọn tuyến &amp; Hoạt động
          </button>
          <button type="button" class="sr-mode-btn" data-sr-tab="homestay">
            🏠 2. Cài Homestay &amp; Tìm quán gần
          </button>
        </div>

        <div id="sr-body-scroll" class="sr-body-scroll"></div>

        <div class="sr-footer">
          <div class="sr-footer-group">
            <a id="sr-open-route-maps" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">
              <i class="fa-solid fa-map-location-dot"></i> Vẽ đường trên Maps
            </a>
          </div>
          <div class="sr-footer-group">
            <select id="sr-day-select" aria-label="Chọn ngày đẩy vào lịch trình"></select>
            <button type="button" id="sr-push-itin-btn" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-calendar-plus"></i> Đẩy vào Lịch trình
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

    document.getElementById("sr-quick-home-btn").addEventListener("click", () => {
      ROUTE_STATE.activeModalTab = ROUTE_STATE.activeModalTab === "homestay" ? "routes" : "homestay";
      renderSmartRouteUI();
    });

    modal.querySelectorAll("[data-sr-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ROUTE_STATE.activeModalTab = btn.dataset.srTab;
        renderSmartRouteUI();
      });
    });

    document.getElementById("sr-day-select").addEventListener("change", (e) => {
      ROUTE_STATE.targetDateVal = e.target.value;
      renderSmartRouteUI();
    });

    document.getElementById("sr-push-itin-btn").addEventListener("click", pushSelectedRouteToItinerary);

    const body = document.getElementById("sr-body-scroll");
    body.addEventListener("click", (e) => {
      const zBtn = e.target.closest("[data-sr-zone]");
      if (zBtn) { ROUTE_STATE.activeZoneFilter = zBtn.dataset.srZone; renderSmartRouteUI(); return; }

      const tBtn = e.target.closest("[data-sr-type]");
      if (tBtn) { ROUTE_STATE.activeTypeFilter = tBtn.dataset.srType; renderSmartRouteUI(); return; }

      if (e.target.closest("#sr-auto-cluster-btn")) { autoPickSameCorridor(); return; }
      if (e.target.closest("#sr-clear-picks-btn")) { ROUTE_STATE.selectedIds = []; renderSmartRouteUI(); return; }
      if (e.target.closest("#sr-geocode-btn")) { geocodeHomestayAddress(); return; }
      if (e.target.closest("#sr-save-homestay-btn")) { saveHomestayToTrip(); return; }

      const ttBtn = e.target.closest("[data-sr-tiktok]");
      if (ttBtn) { e.preventDefault(); openTikTokSmart(ttBtn.dataset.srTiktok); }
    });

    body.addEventListener("change", (e) => {
      if (e.target && e.target.id === "sr-hide-used-cb") {
        ROUTE_STATE.hideScheduledOtherDays = e.target.checked;
        renderSmartRouteUI();
        return;
      }
      if (e.target && e.target.id === "sr-homestay-zone") {
        ROUTE_STATE.homestayZone = e.target.value;
        renderSmartRouteUI();
        return;
      }
      const cb = e.target.closest("[data-sr-pick]");
      if (cb) {
        const id = cb.dataset.srPick;
        if (cb.checked) { if (!ROUTE_STATE.selectedIds.includes(id)) ROUTE_STATE.selectedIds.push(id); }
        else { ROUTE_STATE.selectedIds = ROUTE_STATE.selectedIds.filter((x) => x !== id); }
        cb.closest(".sr-item-card")?.classList.toggle("selected", cb.checked);
        renderFooterAndBanner();
      }
    });

    body.addEventListener("input", (e) => {
      if (e.target && e.target.id === "sr-homestay-addr") {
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
        renderTopStrip();
        renderFooterAndBanner();
      }
    });
  }

  // =========================================================
  // 4. VẼ NỘI DUNG 2 TAB & ĐÁNH DẤU CHỐNG TRÙNG NGÀY
  // =========================================================

  function getTripDatesList() {
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const trip = trips.find((t) => t.id === ROUTE_STATE.targetTripId) || trips[0] || null;
    if (!trip) return [];
    if (typeof getDateRange === "function" && trip.startDate && trip.endDate) return getDateRange(trip.startDate, trip.endDate);
    return [trip.startDate || new Date().toISOString().slice(0, 10)];
  }

  function findScheduledDayLabel(item) {
    if (!ROUTE_STATE.existingActs.length) return "";
    const dates = getTripDatesList();
    const itemNameL = item.name.toLowerCase();
    const itemQueryL = item.query.toLowerCase();

    const hit = ROUTE_STATE.existingActs.find((a) => {
      const t = String(a.title || "").toLowerCase();
      const l = String(a.location || "").toLowerCase();
      return t === itemNameL || l === itemQueryL || (t.length > 6 && itemNameL.includes(t)) || (l.length > 6 && itemQueryL.includes(l));
    });

    if (!hit) return "";
    const dIdx = dates.indexOf(hit.date);
    return dIdx >= 0 ? `Ngày ${dIdx + 1}` : "Đã có";
  }

  function renderTopStrip() {
    const destEl = document.getElementById("sr-dest-select");
    const homeEl = document.getElementById("sr-home-summary");
    const quickBtn = document.getElementById("sr-quick-home-btn");
    const cat = getCurrentCatalog();
    const coords = getActiveCoords();

    if (destEl) destEl.value = ROUTE_STATE.destId;
    if (homeEl) {
      const addrShort = ROUTE_STATE.homestayAddress
        ? ROUTE_STATE.homestayAddress.slice(0, 32) + (ROUTE_STATE.homestayAddress.length > 32 ? "…" : "")
        : `Chưa nhập Homestay (khóa vùng ${coords.zoneName || cat.cityShort})`;
      homeEl.innerHTML = `${coords.isExact ? "🎯" : "🏠"} ${esc(addrShort)}`;
    }
    if (quickBtn) {
      quickBtn.textContent = ROUTE_STATE.activeModalTab === "homestay" ? "← Quay lại chọn tuyến" : "🏠 Sửa Homestay";
    }

    document.querySelectorAll("[data-sr-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.srTab === ROUTE_STATE.activeModalTab);
    });
  }

  function renderFooterAndBanner() {
    const bannerEl = document.getElementById("sr-live-banner");
    const routeBtn = document.getElementById("sr-open-route-maps");
    const pushBtn = document.getElementById("sr-push-itin-btn");
    const cat = getCurrentCatalog();

    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    picked.sort((a, b) => a.time.localeCompare(b.time));

    if (pushBtn) pushBtn.innerHTML = `<i class="fa-solid fa-calendar-plus"></i> Đẩy ${picked.length} điểm vào Lịch trình`;

    const zoneObjs = {};
    cat.zones.forEach((z) => { zoneObjs[z.id] = z; });
    const outerZones = [...new Set(picked.map((p) => p.zone).filter((zid) => zoneObjs[zid] && zoneObjs[zid].axis !== "center"))];

    if (bannerEl) {
      if (picked.length === 0) {
        bannerEl.innerHTML = "";
      } else if (outerZones.length >= 2) {
        bannerEl.innerHTML = `<div class="sr-warn-banner"><strong>⚠️ Cảnh báo ngược hướng (dễ chạy 15–30km):</strong> Đang gộp <strong>${esc(outerZones.map((z) => zoneObjs[z].name).join(" + "))}</strong> trong cùng 1 ngày — nên tách cung kia sang ngày khác!</div>`;
      } else {
        bannerEl.innerHTML = `<div class="sr-ok-banner"><strong>✅ Lộ trình mượt theo giờ (${picked.length} điểm):</strong> ${ROUTE_STATE.homestayAddress ? "🏠 Homestay ➔ " : ""}${esc(picked.map((p) => `${p.time} ${p.name}`).join(" ➔ "))}</div>`;
      }
    }

    if (routeBtn) {
      const originStr = getDirectionsOriginString();
      if (picked.length === 0) {
        routeBtn.href = buildHomestayPinUrl();
        routeBtn.innerHTML = `<i class="fa-solid fa-map-pin"></i> Ghim Homestay trên Maps`;
      } else {
        const stops = picked.map((p) => p.query).slice(0, 9);
        const startPoint = originStr || stops[0];
        const dest = originStr ? originStr : stops[stops.length - 1];
        const waypoints = originStr ? stops : stops.slice(1, -1);
        const wpParam = waypoints.length ? `&waypoints=${encodeURIComponent(waypoints.join("|"))}` : "";
        routeBtn.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(startPoint)}&destination=${encodeURIComponent(dest)}${wpParam}&travelmode=driving`;
        routeBtn.innerHTML = `<i class="fa-solid fa-map-location-dot"></i> Vẽ đường ${picked.length} điểm trên Maps`;
      }
    }
  }

  function renderSmartRouteUI() {
    renderTopStrip();
    const body = document.getElementById("sr-body-scroll");
    if (!body) return;
    const cat = getCurrentCatalog();

    if (ROUTE_STATE.activeModalTab === "homestay") {
      const coords = getActiveCoords();
      const searches = [
        { icon: "🍜", label: "Ăn sáng gần Homestay", kw: "quán ăn sáng" },
        { icon: "🍽️", label: "Quán ăn ngon gần đây", kw: "quán ăn ngon" },
        { icon: "☕", label: "Cà phê đẹp gần đây", kw: "quán cà phê" },
        { icon: "🍲", label: "Đặc sản ăn tối", kw: "nhà hàng đặc sản" },
        { icon: "🛵", label: "Thuê xe máy gần đây", kw: "thuê xe máy" },
        { icon: "🏪", label: "Siêu thị / Tiệm thuốc", kw: "cửa hàng tiện lợi" }
      ];

      body.innerHTML = `
        <div class="sr-home-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong style="font-family:'Quicksand',sans-serif;font-size:0.98rem;color:#0f2f54;">🏠 Cài đặt Homestay đã đặt tại ${esc(cat.name)}</strong>
            <button type="button" id="sr-save-homestay-btn" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-floppy-disk"></i> Lưu Homestay cho chuyến này
            </button>
          </div>

          <div class="form-group">
            <label for="sr-homestay-zone">Khu vực / Cung đường của Homestay</label>
            <select id="sr-homestay-zone">
              ${cat.zones.map((z) => `<option value="${esc(z.id)}" ${z.id === ROUTE_STATE.homestayZone ? "selected" : ""}>${esc(z.name)}</option>`).join("")}
            </select>
          </div>

          <div class="form-group">
            <label for="sr-homestay-addr">Địa chỉ Homestay, tọa độ (11.94..., 108.45...) hoặc link Google Maps máy tính</label>
            <div class="sr-addr-row">
              <input type="text" id="sr-homestay-addr" value="${esc(ROUTE_STATE.homestayAddress)}" placeholder="VD: 20 Hùng Vương, P.10, ${esc(cat.cityShort)}">
              <button type="button" id="sr-geocode-btn" class="btn btn-soft btn-sm">
                <i class="fa-solid fa-crosshairs"></i> Khóa tọa độ
              </button>
            </div>
            <div>
              ${
                coords.isExact
                  ? `<span class="sr-coord-pill exact"><i class="fa-solid fa-circle-check"></i> ${esc(ROUTE_STATE.coordLabel || `Đã khóa tọa độ (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`)}</span>`
                  : `<span class="sr-coord-pill zone"><i class="fa-solid fa-location-crosshairs"></i> Khóa khung bản đồ tại ${esc(cat.cityShort)} — ${esc(coords.zoneName || "")}</span>`
              }
            </div>
          </div>

          <div style="border-top:1px dashed #c2defb;padding-top:10px;">
            <div style="font-size:0.81rem;font-weight:800;margin-bottom:8px;">
              📍 Tìm nhanh trên Google Maps xung quanh Homestay (đã khóa khung, không nhảy về TP.HCM):
            </div>
            <div class="sr-nearby-grid">
              <a class="sr-nearby-card pin-primary" href="${buildHomestayPinUrl()}" target="_blank" rel="noopener noreferrer">
                <span>🏠</span><span>Ghim Homestay trước</span>
              </a>
              ${searches.map((s) => `<a class="sr-nearby-card" href="${buildLockedNearbyMapsUrl(s.kw)}" target="_blank" rel="noopener noreferrer"><span>${s.icon}</span><span>${esc(s.label)}</span></a>`).join("")}
            </div>
          </div>
        </div>
      `;
      renderFooterAndBanner();
      return;
    }

    const zoneMap = {};
    cat.zones.forEach((z) => { zoneMap[z.id] = z.name; });
    const originStr = getDirectionsOriginString();

    const list = cat.items.filter((it) => {
      if (ROUTE_STATE.activeZoneFilter !== "ALL" && it.zone !== ROUTE_STATE.activeZoneFilter) return false;
      if (ROUTE_STATE.activeTypeFilter !== "ALL" && it.type !== ROUTE_STATE.activeTypeFilter) return false;
      if (ROUTE_STATE.hideScheduledOtherDays && findScheduledDayLabel(it)) return false;
      return true;
    });

    body.innerHTML = `
      <div id="sr-live-banner"></div>

      <div class="sr-toolbar-row">
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.79rem;font-weight:800;cursor:pointer;">
          <input type="checkbox" id="sr-hide-used-cb" ${ROUTE_STATE.hideScheduledOtherDays ? "checked" : ""} style="width:15px;height:15px;accent-color:#1d84ec;">
          Ẩn điểm đã có trong lịch trình
        </label>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="sr-auto-cluster-btn" class="btn btn-soft btn-sm">✨ Gom nhanh 1 ngày cùng cung</button>
          <button type="button" id="sr-clear-picks-btn" class="btn btn-soft btn-sm">Bỏ chọn</button>
        </div>
      </div>

      <div class="sr-zone-tabs">
        <button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === "ALL" ? "active" : ""}" data-sr-zone="ALL">Tất cả cung (${cat.items.length})</button>
        ${cat.zones.map((z) => {
          const cnt = cat.items.filter((i) => i.zone === z.id).length;
          return `<button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === z.id ? "active" : ""}" data-sr-zone="${esc(z.id)}">${esc(z.name)} (${cnt})</button>`;
        }).join("")}
      </div>

      <div class="sr-zone-tabs" style="margin-bottom:12px;">
        ${Object.entries(TYPE_LABELS).map(([k, lbl]) => `<button type="button" class="sr-type-btn ${ROUTE_STATE.activeTypeFilter === k ? "active" : ""}" data-sr-type="${k}">${lbl}</button>`).join("")}
      </div>

      <div class="sr-items-grid">
        ${
          list.length === 0
            ? `<div style="grid-column:1/-1;text-align:center;padding:18px;font-size:0.84rem;color:#5c7591;">Không còn điểm nào khớp bộ lọc — thử bỏ tick "Ẩn điểm đã có" hoặc chọn cung khác nhé.</div>`
            : list.map((it) => {
                const checked = ROUTE_STATE.selectedIds.includes(it.id);
                const usedLabel = findScheduledDayLabel(it);
                const mapsUrl = originStr
                  ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originStr)}&destination=${encodeURIComponent(it.query)}&travelmode=driving`
                  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.query)}`;
                return `
                  <div class="sr-item-card ${checked ? "selected" : ""} ${usedLabel && !checked ? "already-scheduled" : ""}">
                    <label class="sr-item-check">
                      <input type="checkbox" data-sr-pick="${esc(it.id)}" ${checked ? "checked" : ""}>
                      <span class="sr-item-name">${esc(it.name)}</span>
                    </label>
                    <div class="sr-item-tags">
                      <span class="sr-tag-slot">${esc(it.time)} · ${esc(it.slot)}</span>
                      <span class="sr-tag-zone">${esc(zoneMap[it.zone] || "")}</span>
                      ${usedLabel ? `<span class="sr-tag-used">✓ Đã có ở ${esc(usedLabel)}</span>` : ""}
                    </div>
                    <div class="sr-item-tip">${esc(it.tip)}</div>
                    <div class="sr-item-links">
                      <a class="sr-mini-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">${originStr ? "📏 Đo km từ Homestay" : "📍 Xem Maps"}</a>
                      <button type="button" class="sr-mini-btn tiktok" data-sr-tiktok="${esc("review " + it.name + " " + cat.cityShort)}">🎬 TikTok</button>
                    </div>
                  </div>
                `;
              }).join("")
        }
      </div>
    `;

    renderFooterAndBanner();
  }

  function autoPickSameCorridor() {
    const cat = getCurrentCatalog();
    const targetZone = ROUTE_STATE.activeZoneFilter !== "ALL" ? ROUTE_STATE.activeZoneFilter : ROUTE_STATE.homestayZone || cat.zones[0].id;
    const freshSame = cat.items.filter((i) => i.zone === targetZone && !findScheduledDayLabel(i));
    const poolSame = freshSame.length >= 3 ? freshSame : cat.items.filter((i) => i.zone === targetZone);
    const poolCenter = cat.items.filter((i) => i.zone === "center" && !findScheduledDayLabel(i));
    const chosen = [];

    ["Sáng", "Trưa", "Chiều", "Tối"].forEach((sl) => {
      const hit = poolSame.find((i) => i.slot === sl && !chosen.includes(i.id)) ||
                  (targetZone !== "center" && sl === "Tối" ? poolCenter.find((i) => i.slot === sl) : null);
      if (hit) chosen.push(hit.id);
    });
    poolSame.forEach((i) => { if (chosen.length < 5 && !chosen.includes(i.id)) chosen.push(i.id); });

    ROUTE_STATE.selectedIds = chosen;
    renderSmartRouteUI();
    toast(`Đã gom ${chosen.length} điểm mới cùng cung đường (tránh trùng ngày khác)! 💙`, "success");
  }

  // =========================================================
  // 5. LƯU HOMESTAY & ĐẨY VÀO TAB LỊCH TRÌNH
  // =========================================================

  async function saveHomestayToTrip() {
    const addr = (document.getElementById("sr-homestay-addr")?.value || ROUTE_STATE.homestayAddress || "").trim();
    const zone = document.getElementById("sr-homestay-zone")?.value || ROUTE_STATE.homestayZone || "center";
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
        toast("Đã lưu Homestay & tọa độ vào chuyến đi! 🏠", "success");
        renderTopStrip();
        return;
      } catch (err) {}
    }
    toast("Đã lưu địa chỉ & tọa độ Homestay!", "success");
    renderTopStrip();
  }

  function syncTripDaySelect(presetDate = "") {
    const sel = document.getElementById("sr-day-select");
    if (!sel) return;
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const trip = trips.find((t) => t.id === ROUTE_STATE.targetTripId) || trips[0] || null;
    if (!trip) { sel.innerHTML = `<option value="">(Tạo chuyến đi trước để đẩy)</option>`; return; }

    ROUTE_STATE.targetTripId = trip.id;
    const dates = getTripDatesList();
    sel.innerHTML = dates
      .map((d, i) => `<option value="${esc(d)}">Ngày ${i + 1} (${esc(typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d)}) — ${esc(trip.name)}</option>`)
      .join("");

    if (presetDate && dates.includes(presetDate)) {
      sel.value = presetDate;
      ROUTE_STATE.targetDateVal = presetDate;
    } else {
      ROUTE_STATE.targetDateVal = sel.value || dates[0] || "";
    }
  }

  async function pushSelectedRouteToItinerary() {
    if (ROUTE_STATE.isSaving) return;
    if (!navigator.onLine) { toast("Đang mất mạng, không thể lưu lịch trình.", "error"); return; }
    const dateVal = document.getElementById("sr-day-select")?.value || "";
    if (!ROUTE_STATE.targetTripId || !dateVal) { toast("Hãy tạo ít nhất 1 chuyến đi ở Tab Lịch trình trước nhé!", "error"); return; }

    const cat = getCurrentCatalog();
    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    if (picked.length === 0) { toast("Hãy tick chọn ít nhất 1 hoạt động trước khi đẩy nhé!", "info"); return; }

    picked.sort((a, b) => a.time.localeCompare(b.time));
    const btn = document.getElementById("sr-push-itin-btn");
    ROUTE_STATE.isSaving = true;
    btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...`;

    try {
      const batch = db.batch();
      const colRef = db.collection("trips").doc(ROUTE_STATE.targetTripId).collection("activities");
      picked.forEach((it) => {
        batch.set(colRef.doc(), {
          date: dateVal,
          startTime: it.time,
          title: it.name,
          location: it.query,
          category: it.type === "eat" || it.type === "cafe" ? "food" : "sightseeing",
          note: it.tip,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();
      ROUTE_STATE.selectedIds = [];
      document.getElementById("sr-modal").classList.add("hidden");
      document.querySelector('.tab-btn[data-tab="itinerary"]')?.click();
      toast(`Đã thêm ${picked.length} hoạt động cùng cung đường vào lịch trình! 💙`, "success");
    } catch (err) {
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu lịch trình.", "error");
    } finally {
      ROUTE_STATE.isSaving = false;
      btn.disabled = false;
      renderFooterAndBanner();
    }
  }

  async function openSmartRouteModal(presetDate = "") {
    injectSmartRouteModal();
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const activeTrip =
      (typeof AppState !== "undefined" && AppState.selectedTripId
        ? trips.find((t) => t.id === AppState.selectedTripId)
        : null) || trips[0] || null;

    const prevDest = ROUTE_STATE.destId;
    ROUTE_STATE.activeModalTab = "routes";
    ROUTE_STATE.homestayAddress = ""; ROUTE_STATE.homestayZone = "center";
    ROUTE_STATE.homestayLat = null; ROUTE_STATE.homestayLng = null;
    ROUTE_STATE.coordSource = "zone"; ROUTE_STATE.coordLabel = "";
    ROUTE_STATE.existingActs = [];

    if (activeTrip) {
      ROUTE_STATE.targetTripId = activeTrip.id;
      ROUTE_STATE.destId = detectDestFromText(`${activeTrip.destination || ""} ${activeTrip.name || ""}`);
      if (activeTrip.homestayAddress) ROUTE_STATE.homestayAddress = activeTrip.homestayAddress;
      if (activeTrip.homestayZone) ROUTE_STATE.homestayZone = activeTrip.homestayZone;
      if (typeof activeTrip.homestayLat === "number" && typeof activeTrip.homestayLng === "number") {
        ROUTE_STATE.homestayLat = activeTrip.homestayLat; ROUTE_STATE.homestayLng = activeTrip.homestayLng;
        ROUTE_STATE.coordSource = activeTrip.homestayCoordSource || "exact";
      }
      if (typeof AppState !== "undefined" && activeTrip.id === AppState.selectedTripId && Array.isArray(AppState.activities)) {
        ROUTE_STATE.existingActs = AppState.activities;
      }
    }

    if (ROUTE_STATE.destId !== prevDest) ROUTE_STATE.selectedIds = [];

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
    syncTripDaySelect(presetDate);
    renderSmartRouteUI();
    document.getElementById("sr-modal").classList.remove("hidden");

    if (ROUTE_STATE.existingActs.length === 0 && ROUTE_STATE.targetTripId && typeof db !== "undefined" && db) {
      try {
        const snap = await db.collection("trips").doc(ROUTE_STATE.targetTripId).collection("activities").get();
        ROUTE_STATE.existingActs = snap.docs.map((d) => d.data() || {});
        renderSmartRouteUI();
      } catch (err) {}
    }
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
      btn.addEventListener("click", () => openSmartRouteModal(""));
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
      btn.addEventListener("click", () => {
        openSmartRouteModal("");
        ROUTE_STATE.activeModalTab = "homestay";
        renderSmartRouteUI();
      });
      addPlaceBtn.parentNode.insertBefore(btn, addPlaceBtn);
    }
  }

  if (typeof window.renderTripDetail === "function" && !window._smartRouteWrappedV5) {
    window._smartRouteWrappedV5 = true;
    const _orig = window.renderTripDetail;
    window.renderTripDetail = function () { _orig(); injectSmartRouteButtons(); };
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectSmartRouteStyles();
    installGlobalLinkPatcher();
    injectSmartRouteButtons();
    setTimeout(injectSmartRouteButtons, 600);
  });
})();
