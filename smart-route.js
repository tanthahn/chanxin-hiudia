// =========================================================
// LỘ TRÌNH TỪ HOMESTAY + KHO HOẠT ĐỘNG MỞ RỘNG + SỬA LINK TIKTOK (smart-route.js)
// - Tự sửa toàn bộ link TikTok search bị lỗi trên điện thoại -> mở video TikTok qua Google
// - Tự ẩn các nút "Tìm Homestay" thừa thãi ở khu vực gợi ý
// - Nhập địa chỉ Homestay đã chốt -> tìm quán ngon/cà phê quanh Homestay, đo km thực tế,
//   cảnh báo ngược cung đường 15-20km, vẽ lộ trình đa điểm trên Google Maps & đẩy vào Lịch trình
// =========================================================

(() => {
  const LOCAL_HOMESTAY_KEY = "cx_hd_homestay_cache";

  // Kho hoạt động & quán ăn mở rộng chia theo CUNG ĐƯỜNG ĐỊA LÝ để không chạy vòng 15-20km
  const ROUTE_CATALOG = {
    dalat: {
      id: "dalat",
      name: "Đà Lạt, Lâm Đồng",
      zones: [
        { id: "center", name: "Trung tâm · Hồ Xuân Hương", axis: "center", desc: "Bán kính 1–3 km quanh Chợ Đà Lạt & Hồ Xuân Hương" },
        { id: "east", name: "Cung Đông · Trại Mát / Cầu Đất", axis: "east", desc: "Dọc QL20 hướng Trại Mát, Túi Mơ To, Đồi chè Cầu Đất" },
        { id: "south", name: "Cung Nam · Hồ Tuyền Lâm / Đèo Prenn", axis: "south", desc: "Thiền viện Trúc Lâm, Datanla, chèo SUP Hồ Tuyền Lâm" },
        { id: "west", name: "Cung Tây · Tà Nung / Cam Ly / Vạn Thành", axis: "west", desc: "Puppy Farm, Mongo Land, Mê Linh Coffee (cách trung tâm 8–18 km)" }
      ],
      items: [
        // Trung tâm
        { id: "dl1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Bánh căn Nhà Chung / Tăng Bạt Hổ", query: "Bánh căn Nhà Chung Đà Lạt", tip: "Đi trước 8h30 đỡ chờ bàn" },
        { id: "dl2", zone: "center", slot: "Sáng", time: "08:30", type: "eat", name: "Bánh ướt lòng gà Trang / Long", query: "Bánh ướt lòng gà Long Đà Lạt", tip: "Đặc sản ăn sáng hoặc xế chiều" },
        { id: "dl3", zone: "center", slot: "Sáng", time: "09:30", type: "play", name: "Ga Đà Lạt & Cao đẳng Sư phạm", query: "Ga Đà Lạt", tip: "Gần nhau, chụp ảnh kiến trúc Pháp cổ" },
        { id: "dl4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Nem nướng Bà Hùng / Cơm lam gà nướng", query: "Nem nướng Bà Hùng Đà Lạt", tip: "Ăn trưa gọn ngay trung tâm" },
        { id: "dl5", zone: "center", slot: "Chiều", time: "15:30", type: "cafe", name: "Cà phê Tùng / Quán của Thời Thanh Xuân", query: "Quán của Thời Thanh Xuân Đà Lạt", tip: "Nhẹ nhàng, ngắm phố đồi" },
        { id: "dl6", zone: "center", slot: "Chiều", time: "17:00", type: "view", name: "Quảng trường Lâm Viên & Đạp vịt Hồ Xuân Hương", query: "Quảng trường Lâm Viên Đà Lạt", tip: "Đẹp nhất lúc hoàng hôn mát dịu" },
        { id: "dl7", zone: "center", slot: "Tối", time: "18:45", type: "eat", name: "Lẩu gà lá é Tao Ngộ / Lẩu bò Ba Toa", query: "Lẩu bò Quán Gỗ Ba Toa Đà Lạt", tip: "Đi trước 18h30 để đỡ đông" },
        { id: "dl8", zone: "center", slot: "Tối", time: "20:30", type: "play", name: "Chợ đêm Đà Lạt & Sữa đậu nành nóng", query: "Chợ đêm Đà Lạt", tip: "Ăn bánh tráng nướng, khoai nướng" },
        // Cung Đông
        { id: "dl9", zone: "east", slot: "Sáng", time: "05:00", type: "view", name: "Săn mây Đồi chè Cầu Đất & Quạt gió", query: "Đồi chè Cầu Đất Đà Lạt", tip: "Đi sớm 4h45–5h00, nhớ mang áo ấm" },
        { id: "dl10", zone: "east", slot: "Sáng", time: "08:30", type: "cafe", name: "Tiệm cà phê Bình Minh Ơi / Lời Của Gió", query: "Tiệm cà phê Bình Minh Ơi Đà Lạt", tip: "Cùng trục đường về từ Cầu Đất" },
        { id: "dl11", zone: "east", slot: "Trưa", time: "10:30", type: "play", name: "Chùa Linh Phước (Chùa Ve Chai) Trại Mát", query: "Chùa Linh Phước Đà Lạt", tip: "Kiến trúc mảnh sành cực ấn tượng" },
        { id: "dl12", zone: "east", slot: "Chiều", time: "15:30", type: "cafe", name: "Tiệm cà phê Túi Mơ To & Vườn cúc họa mi", query: "Tiệm cà phê Túi Mơ To Đà Lạt", tip: "Rất gần Trại Mát, ánh nắng chiều đẹp" },
        { id: "dl13", zone: "east", slot: "Chiều", time: "17:15", type: "view", name: "Ngắm hoàng hôn Xóm Lèo (Trại Mát)", query: "Xóm Lèo Đà Lạt", tip: "Ngắm thung lũng nhà kính lên đèn" },
        { id: "dl14", zone: "east", slot: "Tối", time: "19:00", type: "eat", name: "Tiệm nướng Xóm Lèo / Nướng trong rừng", query: "Tiệm nướng Xóm Lèo Đà Lạt", tip: "Ăn BBQ ngay cung Đông khỏi chạy xa" },
        // Cung Nam
        { id: "dl15", zone: "south", slot: "Sáng", time: "08:00", type: "view", name: "Thiền Viện Trúc Lâm & Cáp treo Đồi Robin", query: "Thiền Viện Trúc Lâm Đà Lạt", tip: "Không khí rừng thông cực trong lành" },
        { id: "dl16", zone: "south", slot: "Sáng", time: "09:30", type: "play", name: "Chèo SUP / Ngắm cảnh Hồ Tuyền Lâm", query: "Hồ Tuyền Lâm Đà Lạt", tip: "Đặt trước thuyền SUP nếu muốn chèo" },
        { id: "dl17", zone: "south", slot: "Trưa", time: "12:00", type: "eat", name: "Gà nướng cơm lam khu Hồ Tuyền Lâm", query: "Gà nướng cơm lam Hồ Tuyền Lâm Đà Lạt", tip: "Quán sân vườn mát mẻ ngay cạnh hồ" },
        { id: "dl18", zone: "south", slot: "Chiều", time: "14:00", type: "play", name: "Thác Datanla & Xe trượt thác Alpine Coaster", query: "Thác Datanla Đà Lạt", tip: "Chơi máng trượt rừng thông siêu vui" },
        { id: "dl19", zone: "south", slot: "Chiều", time: "16:00", type: "cafe", name: "Cà phê Bên Hồ Tuyền Lâm / Đợi Một Người", query: "Đợi Một Người Cafe Đà Lạt", tip: "Cực chill cho cặp đôi nghỉ chân" },
        // Cung Tây
        { id: "dl20", zone: "west", slot: "Sáng", time: "08:30", type: "play", name: "Nông trại Cún Puppy Farm & Vườn dâu", query: "Puppy Farm Đà Lạt", tip: "Nên đi sáng để cún còn sung sức" },
        { id: "dl21", zone: "west", slot: "Trưa", time: "11:00", type: "play", name: "Mongo Land Đà Lạt (Trượt phao khô)", query: "Mongo Land Đà Lạt", tip: "Góc chụp thảo nguyên Mông Cổ, trượt phao" },
        { id: "dl22", zone: "west", slot: "Chiều", time: "14:00", type: "cafe", name: "Mê Linh Coffee Garden (Đèo Tà Nung)", query: "Mê Linh Coffee Garden Đà Lạt", tip: "View hồ đập Cam Ly, có cà phê chồn" },
        { id: "dl23", zone: "west", slot: "Chiều", time: "16:00", type: "view", name: "Làng hoa Vạn Thành / Fresh Garden", query: "Fresh Garden Đà Lạt", tip: "Tiện đường chạy ngược về trung tâm" }
      ]
    },

    nhatrang: {
      id: "nhatrang",
      name: "Nha Trang, Khánh Hòa",
      zones: [
        { id: "center", name: "Trung tâm · Trần Phú / Xương Huân", axis: "center", desc: "Dọc bãi biển Trần Phú, Chợ Đầm, ẩm thực trung tâm" },
        { id: "north", name: "Hướng Bắc · Tháp Bà / Hòn Chồng / Đèo Lương Sơn", axis: "north", desc: "Qua cầu Trần Phú lên phía Bắc: Ponagar, I-Resort, Vega City" },
        { id: "south", name: "Hướng Nam · Cảng Vĩnh Trường / Đảo / Hòn Tre", axis: "south", desc: "VinWonders, Tour 3 đảo cano, Viện Hải Dương Học" }
      ],
      items: [
        // Trung tâm
        { id: "nt1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Tắm biển Trần Phú & Ngắm bình minh", query: "Tháp Trầm Hương Nha Trang", tip: "Nước trong và nắng dịu nhất sáng sớm" },
        { id: "nt2", zone: "center", slot: "Sáng", time: "08:00", type: "eat", name: "Bún cá Nguyên Loan / Bánh căn 51 Tô Hiến Thành", query: "Bún cá Nguyên Loan Nha Trang", tip: "Quán lâu đời chuẩn vị Nha Trang" },
        { id: "nt3", zone: "center", slot: "Sáng", time: "09:30", type: "play", name: "Nhà thờ Đá (Nhà thờ Núi) & Chùa Long Sơn", query: "Nhà thờ Núi Nha Trang", tip: "Hai điểm nằm rất gần nhau trong phố" },
        { id: "nt4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Cơm gà Hà / Nem nướng Đặng Văn Quyên", query: "Nem nướng Đặng Văn Quyên Nha Trang", tip: "Ăn trưa mát lạnh, giá mềm" },
        { id: "nt5", zone: "center", slot: "Chiều", time: "15:30", type: "cafe", name: "Cà phê Sailing Club / Rainforest Nha Trang", query: "Rainforest Coffee Nha Trang", tip: "Quán decor đẹp hoặc sát biển Trần Phú" },
        { id: "nt6", zone: "center", slot: "Tối", time: "19:30", type: "play", name: "Chợ đêm Nha Trang & Kem bơ / Chè", query: "Chợ đêm Nha Trang", tip: "Đi bộ hóng gió biển cực mát" },
        // Hướng Bắc
        { id: "nt7", zone: "north", slot: "Sáng", time: "08:30", type: "play", name: "Tháp Bà Ponagar (Di tích Chăm cổ)", query: "Tháp Bà Ponagar Nha Trang", tip: "Đi sáng đỡ nắng gắt khi leo bậc thang" },
        { id: "nt8", zone: "north", slot: "Sáng", time: "10:00", type: "view", name: "Hòn Chồng & Uống cà phê ngắm vịnh", query: "Hòn Chồng Nha Trang", tip: "Cách Ponagar chỉ 5 phút xe máy" },
        { id: "nt9", zone: "north", slot: "Chiều", time: "14:00", type: "play", name: "Tắm bùn khoáng nóng I-Resort / Tháp Bà", query: "I-Resort Nha Trang", tip: "Thư giãn cực đã sau khi đi biển" },
        { id: "nt10", zone: "north", slot: "Chiều", time: "16:30", type: "view", name: "Nhà hát Đó (Vega City) & Bến du thuyền Ana Marina", query: "Nhà hát Đó Nha Trang", tip: "Check-in kiến trúc mới siêu đẹp lúc hoàng hôn" },
        { id: "nt11", zone: "north", slot: "Chiều", time: "17:15", type: "view", name: "Chạy xe ngắm cung đường biển Đèo Lương Sơn", query: "Đèo Lương Sơn Nha Trang", tip: "Cung biển đẹp nhất phía Bắc Nha Trang" },
        { id: "nt12", zone: "north", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Tháp Bà (Ốc Xuân Anh / Thanh Sương)", query: "Hải sản Bờ Kè Tháp Bà Nha Trang", tip: "Nhớ hỏi giá trước khi cân, tươi ngon" },
        // Hướng Nam
        { id: "nt13", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "VinWonders Nha Trang (Cáp treo vượt biển)", query: "VinWonders Nha Trang", tip: "Nên đi ngày thường hoặc vé sau 16h xem Tata Show" },
        { id: "nt14", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Tour 3 đảo Cano (Bãi Tranh – Làng Chài – Hòn Tằm)", query: "Cảng du lịch Vĩnh Trường Nha Trang", tip: "Cano đón tận cảng, đã gồm ăn trưa" },
        { id: "nt15", zone: "south", slot: "Chiều", time: "14:30", type: "play", name: "Viện Hải Dương Học Nha Trang", query: "Viện Hải Dương Học Nha Trang", tip: "Rất gần cảng cáp treo Vinpearl" },
        { id: "nt16", zone: "south", slot: "Tối", time: "18:30", type: "eat", name: "Hải sản Làng Chài / Quán Thanh Sương Trần Phú Nam", query: "Hải sản Thanh Sương Nha Trang", tip: "Tiện đường về từ cảng phía Nam" }
      ]
    },

    vungtau: {
      id: "vungtau",
      name: "Vũng Tàu",
      zones: [
        { id: "center", name: "Bãi Sau · Thùy Vân / Nghinh Phong", axis: "center", desc: "Khu tắm biển chính, tượng Chúa, Mũi Nghinh Phong" },
        { id: "north", name: "Bãi Trước · Hải Đăng / Bạch Dinh / Trần Phú", axis: "north", desc: "Dọc đường biển đẹp nhất Vũng Tàu, cà phê ngắm hoàng hôn" },
        { id: "east", name: "Chợ Xóm Lưới · Trung tâm ẩm thực", axis: "east", desc: "Bánh khọt, lẩu cá đuối, hải sản tươi sống" }
      ],
      items: [
        { id: "vt1", zone: "center", slot: "Sáng", time: "07:00", type: "view", name: "Tắm biển Bãi Sau & Check-in Mũi Nghinh Phong", query: "Mũi Nghinh Phong Vũng Tàu", tip: "Cổng trời chụp ảnh cực đẹp buổi sáng" },
        { id: "vt2", zone: "center", slot: "Sáng", time: "09:00", type: "play", name: "Leo Tượng Chúa Kitô Vua (Núi Nhỏ)", query: "Tượng Chúa Kitô Vua Vũng Tàu", tip: "Đi sáng đỡ nắng, mặc đồ lịch sự qua gối" },
        { id: "vt3", zone: "east", slot: "Trưa", time: "11:30", type: "eat", name: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", query: "Bánh khọt Gốc Vú Sữa Vũng Tàu", tip: "Gần khu trung tâm Bãi Trước – Bãi Sau" },
        { id: "vt4", zone: "north", slot: "Chiều", time: "15:00", type: "play", name: "Ngọn Hải Đăng & Yaourt Cô Tiên + Trứng lòng đào", query: "Ngọn Hải Đăng Vũng Tàu", tip: "Đường cây bông gòn chạy xe cực thích" },
        { id: "vt5", zone: "north", slot: "Chiều", time: "16:30", type: "cafe", name: "Cà phê ngắm hoàng hôn (Nali Beach / Soho / Marina)", query: "Soho Coffee Vũng Tàu", tip: "Nằm dọc đường Hạ Long – Trần Phú sát biển" },
        { id: "vt6", zone: "north", slot: "Chiều", time: "17:15", type: "view", name: "Hẻm 107 Trần Phú & Bạch Dinh", query: "Hẻm 107 Trần Phú Vũng Tàu", tip: "Góc sống ảo kinh điển nhìn thẳng ra biển" },
        { id: "vt7", zone: "east", slot: "Tối", time: "19:00", type: "eat", name: "Lẩu cá đuối Hoàng Minh / Hải sản Chợ Xóm Lưới", query: "Chợ Xóm Lưới Vũng Tàu", tip: "Mua hải sản tươi nhờ chế biến cực hời" },
        { id: "vt8", zone: "east", slot: "Tối", time: "21:00", type: "eat", name: "Bánh bông lan trứng muối Gốc Cột Điện (mua quà)", query: "Bông lan trứng muối Gốc Cột Điện Vũng Tàu", tip: "Nên mua trước khi về TP.HCM" }
      ]
    },

    phanthiet: {
      id: "phanthiet",
      name: "Phan Thiết - Mũi Né",
      zones: [
        { id: "center", name: "Dọc biển Mũi Né · Nguyễn Đình Chiểu", axis: "center", desc: "Khu resort, Suối Tiên, Bờ Kè hải sản, Mango Beach" },
        { id: "east", name: "Hướng Đông · Đồi Cát Bay / Bàu Trắng", axis: "east", desc: "Tour xe Jeep ngắm bình minh Bàu Trắng, cung đường biển" },
        { id: "west", name: "Trung tâm TP. Phan Thiết", axis: "west", desc: "Trường Dục Thanh, Tháp Poshanu, đặc sản răng mực & bánh căn" }
      ],
      items: [
        { id: "pt1", zone: "east", slot: "Sáng", time: "04:45", type: "view", name: "Tour xe Jeep bình minh Bàu Trắng & Cung đường đôi", query: "Bàu Trắng Mũi Né", tip: "Đi sớm 4h45 mới kịp bình minh và đỡ nắng gắt" },
        { id: "pt2", zone: "east", slot: "Sáng", time: "08:00", type: "view", name: "Làng Chài Mũi Né & Đồi Cát Đỏ", query: "Làng Chài Mũi Né", tip: "Cùng trục đường về từ Bàu Trắng" },
        { id: "pt3", zone: "center", slot: "Sáng", time: "09:30", type: "play", name: "Lội nước Suối Tiên Mũi Né", query: "Suối Tiên Mũi Né", tip: "Đi chân trần lội suối mát rượi" },
        { id: "pt4", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Lẩu thả Mũi Né (Sóc Nâu / Seahorse)", query: "Lẩu thả Mũi Né", tip: "Đặc sản tươi ngon nhất định phải thử" },
        { id: "pt5", zone: "center", slot: "Chiều", time: "16:00", type: "cafe", name: "Mango Beach / Hanna Beach ngắm hoàng hôn", query: "Mango Beach Mũi Né", tip: "Chụp ảnh phong cách Âu sát biển + đồ uống" },
        { id: "pt6", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Hải sản Bờ Kè Nguyễn Đình Chiểu", query: "Hải sản Bờ Kè Mũi Né", tip: "Ngồi ngay sát sóng biển cực mát" },
        { id: "pt7", zone: "west", slot: "Chiều", time: "15:30", type: "play", name: "Tháp Chăm Poshanu & Bãi đá Ông Địa", query: "Bãi đá Ông Địa Phan Thiết", tip: "Nằm giữa Phan Thiết và Mũi Né" },
        { id: "pt8", zone: "west", slot: "Tối", time: "19:30", type: "eat", name: "Răng mực nướng & Bánh căn TP. Phan Thiết", query: "Răng mực Loan Phan Thiết", tip: "Đi ăn tối nếu ở khu trung tâm Phan Thiết" }
      ]
    },

    phuquoc: {
      id: "phuquoc",
      name: "Phú Quốc, Kiên Giang",
      zones: [
        { id: "center", name: "Trung tâm · Dương Đông", axis: "center", desc: "Chợ đêm, Dinh Cậu, Bún quậy, Sunset Sanato" },
        { id: "south", name: "Nam Đảo · Sunset Town / Hòn Thơm / Bãi Khem", axis: "south", desc: "Cách Dương Đông ~25 km — nên gom trọn 1 ngày riêng" },
        { id: "north", name: "Bắc Đảo · Grand World / VinWonders / Rạch Vẹm", axis: "north", desc: "Cách Dương Đông ~25 km — không gom chung ngày với Nam Đảo" }
      ],
      items: [
        { id: "pq1", zone: "center", slot: "Sáng", time: "08:00", type: "eat", name: "Bún quậy Kiến Xây / Bún kèn Út Lượm", query: "Bún quậy Kiến Xây Phú Quốc", tip: "Tự pha nước chấm tắc ớt cực cuốn" },
        { id: "pq2", zone: "center", slot: "Chiều", time: "17:00", type: "cafe", name: "Ngắm hoàng hôn Ocsen Beach Bar / Dinh Cậu", query: "Ocsen Beach Bar Phú Quốc", tip: "Ghế lười trên cát ngắm mặt trời lặn" },
        { id: "pq3", zone: "center", slot: "Tối", time: "19:30", type: "eat", name: "Chợ đêm Phú Quốc & Gỏi cá trích", query: "Chợ đêm Phú Quốc", tip: "Ăn đậu phộng Chou Chou, kem cuộn, hải sản" },
        { id: "pq4", zone: "south", slot: "Sáng", time: "08:30", type: "play", name: "Cáp treo Hòn Thơm & Công viên nước Aquatopia", query: "Cáp treo Hòn Thơm Phú Quốc", tip: "Cáp treo vượt biển dài nhất thế giới" },
        { id: "pq5", zone: "south", slot: "Chiều", time: "15:30", type: "view", name: "Tắm biển Bãi Khem / Bãi Sao (cát trắng mịn)", query: "Bãi Khem Phú Quốc", tip: "Nước xanh ngọc, gần ga cáp treo" },
        { id: "pq6", zone: "south", slot: "Tối", time: "17:30", type: "view", name: "Thị trấn Hoàng Hôn (Sunset Town), Cầu Hôn & Chợ đêm VUI-Fest", query: "Sunset Town Phú Quốc", tip: "Ở lại xem pháo hoa tối cực đẹp" },
        { id: "pq7", zone: "north", slot: "Sáng", time: "09:00", type: "play", name: "Vinpearl Safari / VinWonders Phú Quốc", query: "VinWonders Phú Quốc", tip: "Nên đi Safari sáng lúc thú hoạt động mạnh" },
        { id: "pq8", zone: "north", slot: "Trưa", time: "12:30", type: "eat", name: "Làng chài Rạch Vẹm (Ăn hải sản nhà bè & Sao biển)", query: "Làng chài Rạch Vẹm Phú Quốc", tip: "Không cầm sao biển lên khỏi mặt nước nhé" },
        { id: "pq9", zone: "north", slot: "Tối", time: "18:30", type: "play", name: "Grand World — Thành phố không ngủ & Show Nhạc nước", query: "Grand World Phú Quốc", tip: "Vào cửa miễn phí, đi thuyền Venice buổi chiều" }
      ]
    },

    phuquy: {
      id: "phuquy",
      name: "Đảo Phú Quý",
      zones: [
        { id: "center", name: "Đông & Nam đảo · Cảng / Dốc Phượt / Bãi Nhỏ", axis: "center", desc: "Đảo nhỏ chạy vòng quanh chỉ ~12 km cực tiện" },
        { id: "north", name: "Tây & Bắc đảo · Quạt gió / Hồ Vô Cực / Làng bè", axis: "north", desc: "Gành Hang, Mộ Thầy, Cây Cô Đơn, hoàng hôn bờ kè" }
      ],
      items: [
        { id: "pqy1", zone: "center", slot: "Sáng", time: "06:30", type: "view", name: "Bình minh Dốc Phượt, Cột Cờ & Bãi Nhỏ – Gành Hang", query: "Bãi Nhỏ Gành Hang Phú Quý", tip: "Nước trong vắt thấy đáy, chụp ảnh Hồ Vô Cực" },
        { id: "pqy2", zone: "center", slot: "Sáng", time: "09:00", type: "play", name: "Tour Cano Hòn Tranh + Chèo SUP lặn ngắm san hô", query: "Hòn Tranh Phú Quý", tip: "Đi buổi sáng nước êm và nắng đẹp" },
        { id: "pqy3", zone: "north", slot: "Trưa", time: "12:00", type: "eat", name: "Hải sản Làng bè Làng Chài Phú Quý", query: "Làng bè hải sản Phú Quý", tip: "Chọn cá mú, ốc nhảy, nhum tươi tại bè" },
        { id: "pqy4", zone: "north", slot: "Chiều", time: "16:00", type: "view", name: "Cánh đồng Điện Gió, Cây Cô Đơn & Đỉnh Cao Cát", query: "Cánh đồng điện gió Phú Quý", tip: "Gió mát, chụp hoàng hôn siêu tình" },
        { id: "pqy5", zone: "center", slot: "Tối", time: "19:00", type: "eat", name: "Bò nóng Hòa Thướng / Ngọc Tình", query: "Bò nóng Hòa Thướng Phú Quý", tip: "Đặc sản số 1 của đảo, thịt bò mềm ngọt" }
      ]
    },

    danang: {
      id: "danang",
      name: "Đà Nẵng - Hội An",
      zones: [
        { id: "center", name: "Trung tâm · Biển Mỹ Khê / Cầu Rồng", axis: "center", desc: "Mỹ Khê, Chợ Cồn, ăn uống trung tâm" },
        { id: "north", name: "Hướng Bắc · Bán đảo Sơn Trà / Đèo Hải Vân", axis: "north", desc: "Chùa Linh Ứng, Đỉnh Bàn Cờ, Bãi Đá Đen" },
        { id: "south", name: "Hướng Nam · Ngũ Hành Sơn / Phố cổ Hội An", axis: "south", desc: "Gom trọn chiều-tối đi Ngũ Hành Sơn rồi thẳng xuống Hội An" },
        { id: "west", name: "Hướng Tây · Bà Nà Hills", axis: "west", desc: "Cách trung tâm ~30 km — dành trọn 1 ngày riêng" }
      ],
      items: [
        { id: "dn1", zone: "center", slot: "Sáng", time: "07:30", type: "eat", name: "Mì Quảng Bà Mua / Bún chả cá Bà Lữ", query: "Mì Quảng Bà Mua Đà Nẵng", tip: "Chuẩn vị miền Trung" },
        { id: "dn2", zone: "north", slot: "Sáng", time: "09:00", type: "view", name: "Bán đảo Sơn Trà & Chùa Linh Ứng", query: "Chùa Linh Ứng Sơn Trà Đà Nẵng", tip: "Nhớ đi xe số nếu lên Đỉnh Bàn Cờ" },
        { id: "dn3", zone: "center", slot: "Trưa", time: "12:00", type: "eat", name: "Bánh tráng cuốn thịt heo Quán Trần", query: "Bánh tráng thịt heo Quán Trần Đà Nẵng", tip: "Rất gần trung tâm sông Hàn" },
        { id: "dn4", zone: "center", slot: "Chiều", time: "16:30", type: "view", name: "Tắm biển Mỹ Khê & Kem bơ Cô Vân Chợ Bắc Mỹ An", query: "Biển Mỹ Khê Đà Nẵng", tip: "Kem bơ chỉ 20–25k/ly siêu ngon" },
        { id: "dn5", zone: "center", slot: "Tối", time: "20:30", type: "view", name: "Cầu Rồng (phun lửa T6–CN 21h) & Chợ đêm Sơn Trà", query: "Cầu Rồng Đà Nẵng", tip: "Đứng bờ Đông xem đẹp nhất" },
        { id: "dn6", zone: "south", slot: "Chiều", time: "14:30", type: "play", name: "Danh thắng Ngũ Hành Sơn & Rừng Dừa Bảy Mẫu", query: "Ngũ Hành Sơn Đà Nẵng", tip: "Tiện đường đi thẳng xuống Hội An" },
        { id: "dn7", zone: "south", slot: "Tối", time: "17:30", type: "view", name: "Phố cổ Hội An, Cơm gà Bà Buội & Thả hoa đăng", query: "Phố cổ Hội An", tip: "Lên đèn từ 18h đẹp lung linh" },
        { id: "dn8", zone: "west", slot: "Sáng", time: "08:00", type: "play", name: "Trọn ngày Bà Nà Hills & Cầu Vàng", query: "Bà Nà Hills Đà Nẵng", tip: "Đi sớm tránh đông trên Cầu Vàng" }
      ]
    },

    tphcm: {
      id: "tphcm",
      name: "TP. Hồ Chí Minh (Hẹn hò)",
      zones: [
        { id: "center", name: "Trung tâm · P. Sài Gòn / Bến Thành", axis: "center", desc: "Nhà thờ Đức Bà, Phố đi bộ, Bảo tàng, Waterbus" },
        { id: "west", name: "Khu Tây · Bình Tân / Chợ Lớn", axis: "west", desc: "Aeon Mall Bình Tân, Dimsum Chợ Lớn, ẩm thực Q5-Q6 cũ" },
        { id: "east", name: "Khu Đông · Thảo Điền / Thủ Thiêm", axis: "east", desc: "Cà phê chill, Workshop gốm/vẽ, Công viên bờ sông" },
        { id: "south", name: "Khu Nam · Phú Mỹ Hưng / Hồ Bán Nguyệt", axis: "south", desc: "Cầu Ánh Sao, Crescent Mall, dạo mát yên tĩnh" }
      ],
      items: [
        { id: "sg1", zone: "west", slot: "Chiều", time: "17:00", type: "eat", name: "Sazeriya / Ăn uống & Chơi tại Aeon Mall Bình Tân", query: "Aeon Mall Bình Tân TP.HCM", tip: "Rất gần Bình Tân, tiện đi xem phim & ăn tối" },
        { id: "sg2", zone: "west", slot: "Tối", time: "18:30", type: "eat", name: "Dimsum Chợ Lớn / Phố ẩm thực Hồ Thị Kỷ", query: "Phố ẩm thực Hồ Thị Kỷ TP.HCM", tip: "Tiện đường từ Bình Tân chạy thẳng vào" },
        { id: "sg3", zone: "center", slot: "Chiều", time: "16:30", type: "play", name: "Saigon Waterbus ngắm hoàng hôn sông Sài Gòn", query: "Bến Bạch Đằng Saigon Waterbus", tip: "Đặt vé online trước 1 ngày (30k khứ hồi)" },
        { id: "sg4", zone: "center", slot: "Tối", time: "18:30", type: "view", name: "Nhà thờ Đức Bà, Đường Sách & Phố đi bộ Nguyễn Huệ", query: "Phố đi bộ Nguyễn Huệ TP.HCM", tip: "Lung linh nhất dịp Noel & cuối tuần" },
        { id: "sg5", zone: "center", slot: "Tối", time: "20:00", type: "cafe", name: "Chung cư 42 Nguyễn Huệ / Cà phê rooftop Quận 1", query: "Chung cư 42 Nguyễn Huệ TP.HCM", tip: "Ngắm toàn cảnh phố đi bộ từ trên cao" },
        { id: "sg6", zone: "east", slot: "Chiều", time: "15:00", type: "play", name: "Workshop làm gốm / vẽ tranh cặp đôi Thảo Điền", query: "Workshop gốm Thảo Điền TP.HCM", tip: "Tự làm quà kỷ niệm mang về rất ý nghĩa" },
        { id: "sg7", zone: "east", slot: "Tối", time: "18:30", type: "view", name: "Công viên bờ sông Thủ Thiêm (Ngắm Landmark & Q1)", query: "Công viên bờ sông Sài Gòn Thủ Thiêm", tip: "Gió sông cực mát, chụp ảnh đẹp" },
        { id: "sg8", zone: "south", slot: "Chiều", time: "17:30", type: "view", name: "Hồ Bán Nguyệt, Cầu Ánh Sao & Ăn tối Crescent Mall", query: "Cầu Ánh Sao Phú Mỹ Hưng TP.HCM", tip: "Không gian rộng thoáng, ít kẹt xe" }
      ]
    }
  };

  const ROUTE_STATE = {
    destId: "dalat",
    activeZoneFilter: "ALL",
    homestayAddress: "",
    homestayZone: "center",
    selectedIds: [],
    targetTripId: "",
    targetDayIndex: 0,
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

  // =========================================================
  // 1. SỬA LỖI TIKTOK TRÊN ĐIỆN THOẠI & GỠ NÚT TÌM HOMESTAY THỪA
  // =========================================================

  function openTikTokReviewFixed(keyword) {
    const clean = String(keyword || "").trim();
    if (!clean) return;

    // Copy sẵn từ khóa để phòng khi người dùng muốn dán thẳng trong app TikTok
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).catch(() => {});
    }

    // Dùng Google Video Search lọc riêng site:tiktok.com -> hiện video review ngay lập tức
    // và chạm vào video trên Android/iOS sẽ mở thẳng trong app TikTok!
    const url = `https://www.google.com/search?tbm=vid&q=${encodeURIComponent("site:tiktok.com " + clean)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    toast(`Đang mở video review TikTok "${clean}" (đã copy sẵn từ khóa)`, "info");
  }

  function hideHomestaySearchChips(root = document) {
    const links = root.querySelectorAll("a[href], button.explore-chip");
    links.forEach((el) => {
      if (el.closest("#sr-modal, #places-list, #budget-list, #place-modal, #expense-modal")) return;
      const href = (el.getAttribute("href") || "").toLowerCase();
      const txt = (el.textContent || "").trim().toLowerCase();
      const isHomestaySearch =
        (txt.includes("homestay") && (txt.includes("tìm") || txt.includes("maps") || txt.includes("tiktok") || el.classList.contains("explore-chip"))) ||
        (href.includes("homestay") && (href.includes("google.com/maps") || href.includes("tiktok.com")));
      if (isHomestaySearch) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }

  function installGlobalLinkPatcher() {
    if (window._smartRouteLinkPatchInstalled) return;
    window._smartRouteLinkPatchInstalled = true;

    // Chặn toàn bộ link tiktok.com/search cũ ở các file khác (suggestions.js, places.js...)
    document.addEventListener(
      "click",
      (e) => {
        const a = e.target && e.target.closest ? e.target.closest('a[href*="tiktok.com/search"]') : null;
        if (!a) return;
        e.preventDefault();
        e.stopPropagation();
        try {
          const u = new URL(a.href);
          const q = u.searchParams.get("q") || u.searchParams.get("keyword") || a.textContent || "";
          openTikTokReviewFixed(q);
        } catch (err) {
          openTikTokReviewFixed(a.textContent || "review du lịch");
        }
      },
      true
    );

    // Ẩn nút tìm Homestay mỗi khi modal gợi ý được vẽ lại
    const observer = new MutationObserver(() => hideHomestaySearchChips(document));
    observer.observe(document.body, { childList: true, subtree: true });
    hideHomestaySearchChips(document);
  }

  // =========================================================
  // 2. GIAO DIỆN MODAL LỘ TRÌNH TỪ HOMESTAY & KHO HOẠT ĐỘNG
  // =========================================================

  function injectSmartRouteStyles() {
    if (document.getElementById("smart-route-styles")) return;
    const style = document.createElement("style");
    style.id = "smart-route-styles";
    style.textContent = `
      #sr-modal .modal-box.modal-xl {
        max-width: 900px;
        width: 96vw;
        padding: 18px 22px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }

      .sr-scroll {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-right: 4px;
      }

      .sr-box {
        border: 1px solid #d5e8fc;
        border-radius: 14px;
        padding: 14px 16px;
        background: #ffffff;
      }

      .sr-homestay-box {
        background: linear-gradient(135deg, #edf6ff 0%, #f8fbff 100%);
        border: 1.5px solid #b9dbfb;
      }

      .sr-box-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }

      .sr-box-head h4 {
        margin: 0;
        font-family: 'Quicksand', sans-serif;
        font-size: 1rem;
        color: #0f2f54;
        display: flex;
        align-items: center;
        gap: 7px;
      }

      .sr-row-2 {
        display: grid;
        grid-template-columns: 1.4fr 1fr;
        gap: 10px;
      }

      .sr-row-3 {
        display: grid;
        grid-template-columns: 1.2fr 1.2fr auto;
        gap: 10px;
        align-items: end;
      }

      .sr-nearby-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px dashed #c4dffb;
      }

      .sr-chip-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 11px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid #b8dafc;
        color: #145da6;
        font-family: 'Nunito', sans-serif;
        font-size: 0.78rem;
        font-weight: 800;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .sr-chip-link:hover {
        background: #1d84ec;
        border-color: #1d84ec;
        color: #ffffff;
      }

      .sr-zone-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin-bottom: 12px;
      }

      .sr-zone-btn {
        border: 1.5px solid #cfe4fa;
        background: #f8fbff;
        color: #1a4d80;
        border-radius: 999px;
        padding: 6px 12px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.8rem;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .sr-zone-btn.active {
        background: linear-gradient(135deg, #1d84ec, #4aa5ff);
        border-color: #1d84ec;
        color: #ffffff;
      }

      .sr-warn-banner {
        padding: 10px 14px;
        border-radius: 12px;
        background: #fffbeb;
        border: 1.5px solid #fcd34d;
        color: #92400e;
        font-size: 0.83rem;
        line-height: 1.45;
      }

      .sr-ok-banner {
        padding: 10px 14px;
        border-radius: 12px;
        background: #ecfdf5;
        border: 1.5px solid #86efac;
        color: #065f46;
        font-size: 0.83rem;
        line-height: 1.45;
      }

      .sr-items-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 10px;
      }

      .sr-item-card {
        border: 1.5px solid #dcebfa;
        border-radius: 12px;
        padding: 10px 12px;
        background: #fafdff;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: all 0.15s ease;
      }

      .sr-item-card.selected {
        border-color: #1d84ec;
        background: #edf6ff;
        box-shadow: 0 4px 12px rgba(29, 132, 236, 0.14);
      }

      .sr-item-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
      }

      .sr-item-check {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
        flex: 1;
      }

      .sr-item-check input {
        margin-top: 3px;
        width: 16px;
        height: 16px;
        accent-color: #1d84ec;
        cursor: pointer;
        flex-shrink: 0;
      }

      .sr-item-name {
        font-family: 'Quicksand', sans-serif;
        font-weight: 700;
        font-size: 0.9rem;
        color: #0f2f54;
        line-height: 1.3;
      }

      .sr-item-tags {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-wrap: wrap;
        font-size: 0.72rem;
        font-weight: 800;
      }

      .sr-tag-slot { padding: 2px 7px; border-radius: 999px; background: #e0f2fe; color: #0369a1; }
      .sr-tag-zone { padding: 2px 7px; border-radius: 999px; background: #f1f5f9; color: #475569; }

      .sr-item-tip { font-size: 0.77rem; color: #526f8c; line-height: 1.35; }

      .sr-item-links {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        margin-top: 2px;
      }

      .sr-mini-btn {
        border: 1px solid #c7e0fb;
        background: #ffffff;
        color: #165ca8;
        border-radius: 999px;
        padding: 3px 9px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.73rem;
        font-weight: 800;
        text-decoration: none;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .sr-mini-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .sr-mini-btn.tiktok { color: #0f172a; border-color: #cbd5e1; }
      .sr-mini-btn.tiktok:hover { background: #0f172a; border-color: #0f172a; color: #ffffff; }

      .sr-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid #dcebfa;
      }

      .sr-footer-group {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      .sr-footer select {
        padding: 7px 11px;
        border-radius: 999px;
        border: 1.5px solid #cde5fd;
        background: #fafdff;
        font-family: 'Nunito', sans-serif;
        font-size: 0.82rem;
        font-weight: 700;
        color: #123458;
      }

      @media (max-width: 720px) {
        #sr-modal .modal-box.modal-xl { padding: 14px; }
        .sr-row-2, .sr-row-3 { grid-template-columns: 1fr; }
        .sr-items-grid { grid-template-columns: 1fr; }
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
          <!-- Khối 1: Nhập Homestay đã đặt -->
          <div class="sr-box sr-homestay-box">
            <div class="sr-box-head">
              <h4><i class="fa-solid fa-house-user"></i> 1. Homestay / Khách sạn bạn đã đặt</h4>
              <button type="button" id="sr-save-homestay-btn" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-floppy-disk"></i> Lưu Homestay cho chuyến này
              </button>
            </div>

            <div class="sr-row-2" style="margin-bottom:10px;">
              <div class="form-group">
                <label for="sr-dest-select">Điểm đến</label>
                <select id="sr-dest-select">${destOptions}</select>
              </div>
              <div class="form-group">
                <label for="sr-homestay-zone">Khu vực của Homestay (để gom cung đường gần)</label>
                <select id="sr-homestay-zone"></select>
              </div>
            </div>

            <div class="form-group">
              <label for="sr-homestay-addr">Địa chỉ Homestay bạn đã chốt (VD: Tên Homestay, số đường, phường...)</label>
              <input type="text" id="sr-homestay-addr" placeholder="Nhập địa chỉ Homestay để tìm quán gần và vẽ đường đi chính xác...">
            </div>

            <div id="sr-nearby-bar" class="sr-nearby-chips"></div>
          </div>

          <!-- Khối 2: Cảnh báo ngược đường & Tóm tắt lộ trình đã chọn -->
          <div id="sr-route-status"></div>

          <!-- Khối 3: Kho hoạt động & quán ăn gom theo cung đường -->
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

    modal.querySelectorAll("[data-close-sr]").forEach((el) => {
      el.addEventListener("click", () => modal.classList.add("hidden"));
    });

    document.getElementById("sr-dest-select").addEventListener("change", (e) => {
      ROUTE_STATE.destId = e.target.value;
      ROUTE_STATE.activeZoneFilter = "ALL";
      ROUTE_STATE.selectedIds = [];
      const cat = ROUTE_CATALOG[ROUTE_STATE.destId];
      ROUTE_STATE.homestayZone = cat && cat.zones[0] ? cat.zones[0].id : "center";
      renderSmartRouteUI();
    });

    document.getElementById("sr-homestay-zone").addEventListener("change", (e) => {
      ROUTE_STATE.homestayZone = e.target.value;
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-homestay-addr").addEventListener("input", (e) => {
      ROUTE_STATE.homestayAddress = e.target.value;
      renderNearbySearchChips();
      renderItemsGrid();
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-save-homestay-btn").addEventListener("click", saveHomestayToTrip);
    document.getElementById("sr-auto-cluster-btn").addEventListener("click", autoPickSameCorridor);
    document.getElementById("sr-clear-picks-btn").addEventListener("click", () => {
      ROUTE_STATE.selectedIds = [];
      renderItemsGrid();
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-zone-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sr-zone]");
      if (!btn) return;
      ROUTE_STATE.activeZoneFilter = btn.dataset.srZone;
      renderZoneTabs();
      renderItemsGrid();
    });

    document.getElementById("sr-items-grid").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-sr-pick]");
      if (!cb) return;
      const id = cb.dataset.srPick;
      if (cb.checked) {
        if (!ROUTE_STATE.selectedIds.includes(id)) ROUTE_STATE.selectedIds.push(id);
      } else {
        ROUTE_STATE.selectedIds = ROUTE_STATE.selectedIds.filter((x) => x !== id);
      }
      cb.closest(".sr-item-card")?.classList.toggle("selected", cb.checked);
      renderRouteStatusAndFooter();
    });

    document.getElementById("sr-items-grid").addEventListener("click", (e) => {
      const ttBtn = e.target.closest("[data-sr-tiktok]");
      if (ttBtn) {
        e.preventDefault();
        openTikTokReviewFixed(ttBtn.dataset.srTiktok);
      }
    });

    document.getElementById("sr-push-itin-btn").addEventListener("click", pushSelectedRouteToItinerary);
  }

  // =========================================================
  // 3. HIỂN THỊ & KIỂM TRA CUNG ĐƯỜNG CHỐNG CHẠY NGƯỢC 15-20KM
  // =========================================================

  function getCurrentCatalog() {
    return ROUTE_CATALOG[ROUTE_STATE.destId] || ROUTE_CATALOG.dalat;
  }

  function renderNearbySearchChips() {
    const bar = document.getElementById("sr-nearby-bar");
    if (!bar) return;

    const cat = getCurrentCatalog();
    const anchor = (ROUTE_STATE.homestayAddress || "").trim();
    const where = anchor || cat.name;
    const labelHint = anchor ? "quanh Homestay của bạn" : `tại ${cat.name}`;

    const queries = [
      { icon: "🍜", label: `Ăn sáng ngon ${labelHint}`, q: `quán ăn sáng ngon gần ${where}` },
      { icon: "🍽️", label: `Quán ăn đánh giá cao`, q: `quán ăn ngon đánh giá cao gần ${where}` },
      { icon: "☕", label: `Cà phê đẹp gần đây`, q: `quán cà phê đẹp gần ${where}` },
      { icon: "🛵", label: `Thuê xe máy gần đây`, q: `thuê xe máy gần ${where}` },
      { icon: "🌙", label: `Ăn đêm / Đặc sản`, q: `đặc sản ăn tối ngon gần ${where}` }
    ];

    bar.innerHTML =
      `<span style="width:100%;font-size:0.78rem;font-weight:800;color:#14569e;"><i class="fa-solid fa-location-dot"></i> Tìm nhanh trên Google Maps ${esc(labelHint)} (xem đánh giá sao thực tế):</span>` +
      queries
        .map(
          (it) =>
            `<a class="sr-chip-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.q)}" target="_blank" rel="noopener noreferrer">${it.icon} ${esc(it.label)}</a>`
        )
        .join("");
  }

  function renderZoneTabs() {
    const tabs = document.getElementById("sr-zone-tabs");
    const zoneSel = document.getElementById("sr-homestay-zone");
    const cat = getCurrentCatalog();

    if (zoneSel) {
      zoneSel.innerHTML = cat.zones
        .map((z) => `<option value="${esc(z.id)}">${esc(z.name)}</option>`)
        .join("");
      zoneSel.value = cat.zones.some((z) => z.id === ROUTE_STATE.homestayZone)
        ? ROUTE_STATE.homestayZone
        : cat.zones[0].id;
    }

    if (!tabs) return;
    tabs.innerHTML = [
      `<button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === "ALL" ? "active" : ""}" data-sr-zone="ALL">Tất cả (${cat.items.length})</button>`,
      ...cat.zones.map((z) => {
        const cnt = cat.items.filter((i) => i.zone === z.id).length;
        return `<button type="button" class="sr-zone-btn ${ROUTE_STATE.activeZoneFilter === z.id ? "active" : ""}" data-sr-zone="${esc(z.id)}">${esc(z.name)} (${cnt})</button>`;
      })
    ].join("");
  }

  function renderItemsGrid() {
    const grid = document.getElementById("sr-items-grid");
    if (!grid) return;

    const cat = getCurrentCatalog();
    const zoneMap = {};
    cat.zones.forEach((z) => { zoneMap[z.id] = z.name; });

    const list = cat.items.filter(
      (it) => ROUTE_STATE.activeZoneFilter === "ALL" || it.zone === ROUTE_STATE.activeZoneFilter
    );

    const origin = (ROUTE_STATE.homestayAddress || "").trim();

    grid.innerHTML = list
      .map((it) => {
        const checked = ROUTE_STATE.selectedIds.includes(it.id);
        const mapsUrl = origin
          ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(it.query)}&travelmode=driving`
          : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.query)}`;
        const mapsLabel = origin ? "📏 Đo km từ Homestay" : "📍 Xem trên Maps";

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
              <a class="sr-mini-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">${mapsLabel}</a>
              <button type="button" class="sr-mini-btn tiktok" data-sr-tiktok="${esc("review " + it.name + " " + cat.name)}">🎬 Review TikTok</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRouteStatusAndFooter() {
    const statusBox = document.getElementById("sr-route-status");
    const routeBtn = document.getElementById("sr-open-route-maps");
    const pushBtn = document.getElementById("sr-push-itin-btn");
    const cat = getCurrentCatalog();

    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    picked.sort((a, b) => a.time.localeCompare(b.time));

    if (pushBtn) {
      pushBtn.innerHTML = `<i class="fa-solid fa-calendar-plus"></i> Đẩy ${picked.length} điểm vào Lịch trình`;
    }

    // Kiểm tra xem có chọn 2 cung đường ngược chiều nhau không
    const zoneObjs = {};
    cat.zones.forEach((z) => { zoneObjs[z.id] = z; });
    const outerZones = [...new Set(picked.map((p) => p.zone).filter((zid) => zoneObjs[zid] && zoneObjs[zid].axis !== "center"))];

    if (statusBox) {
      if (picked.length === 0) {
        statusBox.innerHTML = "";
      } else if (outerZones.length >= 2) {
        const names = outerZones.map((zid) => zoneObjs[zid].name).join(" + ");
        statusBox.innerHTML = `
          <div class="sr-warn-banner">
            <strong>⚠️ Cảnh báo lộ trình ngược hướng (dễ chạy 15–30 km):</strong>
            Bạn đang gộp chung <strong>${esc(names)}</strong> vào cùng 1 ngày.
            Nên chọn các điểm trong <strong>cùng 1 cung đường</strong> (hoặc kết hợp thêm khu Trung tâm) rồi tách cung đường kia sang ngày khác!
          </div>
        `;
      } else {
        const chain = picked.map((p) => `${p.time} ${p.name}`).join(" ➔ ");
        statusBox.innerHTML = `
          <div class="sr-ok-banner">
            <strong>✅ Lộ trình gom cung đường hợp lý (${picked.length} điểm):</strong><br>
            ${ROUTE_STATE.homestayAddress ? `🏠 Homestay ➔ ` : ""}${esc(chain)}
          </div>
        `;
      }
    }

    if (routeBtn) {
      if (picked.length === 0) {
        const q = (ROUTE_STATE.homestayAddress || "").trim() || cat.name;
        routeBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
      } else {
        const origin = (ROUTE_STATE.homestayAddress || "").trim() || picked[0].query;
        const stops = picked.map((p) => p.query).slice(0, 8);
        const dest = (ROUTE_STATE.homestayAddress || "").trim() ? origin : stops[stops.length - 1];
        const waypoints = (ROUTE_STATE.homestayAddress || "").trim() ? stops : stops.slice(1, -1);
        const wpParam = waypoints.length ? `&waypoints=${encodeURIComponent(waypoints.join("|"))}` : "";
        routeBtn.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}${wpParam}&travelmode=driving`;
      }
    }
  }

  function renderSmartRouteUI() {
    document.getElementById("sr-dest-select").value = ROUTE_STATE.destId;
    document.getElementById("sr-homestay-addr").value = ROUTE_STATE.homestayAddress || "";
    renderZoneTabs();
    renderNearbySearchChips();
    renderItemsGrid();
    renderRouteStatusAndFooter();
  }

  function autoPickSameCorridor() {
    const cat = getCurrentCatalog();
    const targetZone =
      ROUTE_STATE.activeZoneFilter !== "ALL"
        ? ROUTE_STATE.activeZoneFilter
        : ROUTE_STATE.homestayZone || cat.zones[0].id;

    // Ưu tiên lấy 1 điểm Sáng, 1 Trưa, 1 Chiều, 1 Tối trong cùng cung đường (bổ sung Trung tâm nếu thiếu bữa tối)
    const poolSame = cat.items.filter((i) => i.zone === targetZone);
    const poolCenter = cat.items.filter((i) => i.zone === "center");
    const slots = ["Sáng", "Trưa", "Chiều", "Tối"];
    const chosen = [];

    slots.forEach((sl) => {
      const hit = poolSame.find((i) => i.slot === sl && !chosen.includes(i.id)) ||
                  (targetZone !== "center" && sl === "Tối" ? poolCenter.find((i) => i.slot === sl) : null);
      if (hit) chosen.push(hit.id);
    });

    // Thêm thêm 1 hoạt động nổi bật cùng cung đường nếu chưa đủ 5 điểm
    poolSame.forEach((i) => {
      if (chosen.length < 5 && !chosen.includes(i.id)) chosen.push(i.id);
    });

    ROUTE_STATE.selectedIds = chosen;
    renderItemsGrid();
    renderRouteStatusAndFooter();
    toast(`Đã tự gom ${chosen.length} điểm mượt cùng cung đường (không chạy ngược hướng)! 💙`, "success");
  }

  // =========================================================
  // 4. LƯU HOMESTAY & ĐẨY LỘ TRÌNH SANG TAB LỊCH TRÌNH
  // =========================================================

  async function saveHomestayToTrip() {
    const addr = (document.getElementById("sr-homestay-addr")?.value || "").trim();
    const zone = document.getElementById("sr-homestay-zone")?.value || "center";
    ROUTE_STATE.homestayAddress = addr;
    ROUTE_STATE.homestayZone = zone;

    try {
      const cache = JSON.parse(localStorage.getItem(LOCAL_HOMESTAY_KEY) || "{}");
      cache[ROUTE_STATE.targetTripId || ROUTE_STATE.destId] = { addr, zone };
      localStorage.setItem(LOCAL_HOMESTAY_KEY, JSON.stringify(cache));
    } catch (e) {}

    if (ROUTE_STATE.targetTripId && typeof db !== "undefined" && db && navigator.onLine) {
      try {
        await db.collection("trips").doc(ROUTE_STATE.targetTripId).set(
          { homestayAddress: addr, homestayZone: zone },
          { merge: true }
        );
        toast("Đã lưu địa chỉ Homestay vào chuyến đi trên Firebase! 🏠", "success");
        return;
      } catch (err) {}
    }
    toast("Đã lưu tạm địa chỉ Homestay trên máy!", "success");
  }

  function syncTripDaySelect() {
    const sel = document.getElementById("sr-day-select");
    if (!sel) return;

    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const trip = trips.find((t) => t.id === ROUTE_STATE.targetTripId) || trips[0] || null;

    if (!trip) {
      sel.innerHTML = `<option value="">(Tạo chuyến đi trước để đẩy)</option>`;
      return;
    }

    ROUTE_STATE.targetTripId = trip.id;
    let dates = [trip.startDate];
    if (typeof getDateRange === "function" && trip.startDate && trip.endDate) {
      dates = getDateRange(trip.startDate, trip.endDate);
    }

    sel.innerHTML = dates
      .map((d, i) => {
        const label = typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d;
        return `<option value="${esc(d)}">Ngày ${i + 1} (${esc(label)}) — ${esc(trip.name)}</option>`;
      })
      .join("");
  }

  async function pushSelectedRouteToItinerary() {
    if (ROUTE_STATE.isSaving) return;
    if (!navigator.onLine) { toast("Đang mất mạng, không thể lưu lịch trình.", "error"); return; }

    const dateVal = document.getElementById("sr-day-select")?.value || "";
    if (!ROUTE_STATE.targetTripId || !dateVal) {
      toast("Hãy tạo ít nhất 1 chuyến đi ở Tab Lịch trình trước nhé!", "error");
      return;
    }

    const cat = getCurrentCatalog();
    const picked = cat.items.filter((i) => ROUTE_STATE.selectedIds.includes(i.id));
    if (picked.length === 0) {
      toast("Hãy tick chọn ít nhất 1 hoạt động ở trên trước khi đẩy nhé!", "info");
      return;
    }

    picked.sort((a, b) => a.time.localeCompare(b.time));
    const btn = document.getElementById("sr-push-itin-btn");
    ROUTE_STATE.isSaving = true;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...`;

    try {
      const batch = db.batch();
      const colRef = db.collection("trips").doc(ROUTE_STATE.targetTripId).collection("activities");
      picked.forEach((it) => {
        const ref = colRef.doc();
        batch.set(ref, {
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

      document.getElementById("sr-modal").classList.add("hidden");
      document.querySelector('.tab-btn[data-tab="itinerary"]')?.click();
      toast(`Đã thêm ${picked.length} hoạt động cùng cung đường vào lịch trình! 💙`, "success");
    } catch (err) {
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu lịch trình.", "error");
    } finally {
      ROUTE_STATE.isSaving = false;
      btn.disabled = false;
      renderRouteStatusAndFooter();
    }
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
    if (t.includes("hồ chí minh") || t.includes("tphcm") || t.includes("sài gòn") || t.includes("noel") || t.includes("neol")) return "tphcm";
    return "dalat";
  }

  function openSmartRouteModal() {
    injectSmartRouteModal();

    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const activeTrip =
      (typeof AppState !== "undefined" && AppState.selectedTripId
        ? trips.find((t) => t.id === AppState.selectedTripId)
        : null) || trips[0] || null;

    if (activeTrip) {
      ROUTE_STATE.targetTripId = activeTrip.id;
      ROUTE_STATE.destId = detectDestFromText(`${activeTrip.destination || ""} ${activeTrip.name || ""}`);
      ROUTE_STATE.homestayAddress = activeTrip.homestayAddress || "";
      ROUTE_STATE.homestayZone = activeTrip.homestayZone || "center";
    }

    if (!ROUTE_STATE.homestayAddress) {
      try {
        const cache = JSON.parse(localStorage.getItem(LOCAL_HOMESTAY_KEY) || "{}");
        const saved = cache[ROUTE_STATE.targetTripId || ROUTE_STATE.destId];
        if (saved) {
          ROUTE_STATE.homestayAddress = saved.addr || "";
          ROUTE_STATE.homestayZone = saved.zone || "center";
        }
      } catch (e) {}
    }

    ROUTE_STATE.activeZoneFilter = "ALL";
    syncTripDaySelect();
    renderSmartRouteUI();
    document.getElementById("sr-modal").classList.remove("hidden");
  }

  // =========================================================
  // 5. GẮN NÚT VÀO TAB LỊCH TRÌNH & TAB ĐỊA ĐIỂM
  // =========================================================

  function injectSmartRouteButtons() {
    // 1. Nút ở Tab Lịch trình (cạnh nút Tính ngân sách / Gợi ý theo ngày)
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

    // 2. Nút ở Tab Địa điểm (cạnh nút + Thêm địa điểm)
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
    window.renderTripDetail = function () {
      _orig();
      injectSmartRouteButtons();
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectSmartRouteStyles();
    installGlobalLinkPatcher();
    injectSmartRouteButtons();
    setTimeout(injectSmartRouteButtons, 600);
  });
})();
