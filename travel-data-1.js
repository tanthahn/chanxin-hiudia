// =========================================================
// DỮ LIỆU LỊCH TRÌNH THỰC TẾ - PHẦN 1 (7 ĐIỂM PHÍA NAM & NAM TRUNG BỘ)
// =========================================================

window.VN_TRAVEL_GUIDES = window.VN_TRAVEL_GUIDES || [];

window.VN_TRAVEL_GUIDES.push(
  {
    id: "nhatrang",
    name: "Nha Trang, Khánh Hòa",
    keywords: ["nha trang", "khanh hoa", "cam ranh"],
    arrival: {
      title: "Đến Nha Trang (6h30–7h) · Nhận phòng 14h & Tối dạo phố biển",
      summary: "Lịch nhẹ nhàng sau chặng di chuyển từ TP.HCM: gửi đồ sớm tại khách sạn, ăn sáng nạp năng lượng, nhận phòng nghỉ trưa lúc 14h rồi chiều tối khám phá phố biển.",
      items: [
        { time: "07:00", type: "checkin", title: "Đến Nha Trang, gửi hành lý & ăn sáng bún cá sứa", location: "Bún cá Nguyên Loan / Năm Beo, trung tâm Nha Trang", note: "Gửi vali tại lễ tân khách sạn/homestay, nhận xe máy rồi đi ăn tô bún cá nóng hổi lấy sức." },
        { time: "09:00", type: "food", title: "Ngồi cà phê sáng ngắm biển thư giãn", location: "Quán cà phê dọc đường Trần Phú / Phạm Văn Đồng", note: "Ngồi hóng gió biển nhẹ nhàng cho tỉnh táo sau chuyến xe/bay sáng sớm." },
        { time: "12:00", type: "food", title: "Ăn trưa cơm gà Nha Trang gần khu lưu trú", location: "Cơm gà Hà / Trâm Anh, Nha Trang", note: "Ăn gần khách sạn để tiện quay về làm thủ tục nhận phòng." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn / homestay & nghỉ trưa", location: "Khách sạn / Homestay của hai đứa", note: "Tắm rửa, chợp mắt 1–1,5 tiếng cho khỏe hẳn rồi mới đi chơi chiều tối." },
        { time: "16:15", type: "play", title: "Tham quan Tháp Bà Ponagar & ngắm hoàng hôn Hòn Chồng", location: "Tháp Bà Ponagar - Hòn Chồng, Nha Trang", note: "Hai điểm sát nhau, đi sau 16h nắng dịu và chụp ảnh biển rất đẹp." },
        { time: "19:00", type: "night", title: "Ăn nem nướng Ninh Hòa & dạo biển đêm Trần Phú", location: "Nem nướng Đặng Văn Quyên -> Chợ đêm Nha Trang", note: "Tối đầu tiên đi bộ hóng gió biển, ăn vặt và cảm nhận nhịp sống thành phố." }
      ]
    },
    fullDays: [
      {
        id: "nt-vinwonders",
        title: "Trọn ngày VinWonders Nha Trang (08h–20h30, chơi hết vé ~900k)",
        crowd: "high",
        isFullDayTicket: true,
        summary: "Khai thác tối đa vé VinWonders cả ngày: ăn trưa & nghỉ mát ngay trên đảo, chơi công viên nước buổi chiều và ở lại xem Tata Show tối mới về.",
        items: [
          { time: "08:00", type: "food", title: "Ăn sáng nhẹ & di chuyển ra cảng cáp treo Vinpearl", location: "Cảng cáp treo VinWonders Nha Trang", note: "Đặt vé trước trên app để vào thẳng, mang đồ bơi, khăn & kem chống nắng." },
          { time: "09:00", type: "fullday", title: "Phá đảo trò chơi cảm giác mạnh & Thủy cung Cung điện Hải Vương", location: "VinWonders Nha Trang (Đảo Hòn Tre)", note: "Tranh thủ chơi Zipline, Đường trượt núi buổi sáng để đỡ phải xếp hàng lâu." },
          { time: "12:30", type: "food", title: "Ăn trưa & nghỉ mát ngay trong khu VinWonders", location: "Nhà hàng Wind & Sea / Phố ẩm thực VinWonders", note: "Nghỉ trưa tránh nắng ngay tại đảo, tuyệt đối không về đất liền kẻo phí vé và mất sức." },
          { time: "14:30", type: "fullday", title: "Tắm Công viên nước, ngắm Đồi Vạn Hoa & Bánh xe Bầu trời", location: "Công viên nước & The World Garden, VinWonders", note: "Chiều mát chơi công viên nước rồi lên vòng quay ngắm hoàng hôn toàn vịnh Nha Trang." },
          { time: "19:30", type: "night", title: "Xem Nhạc nước & Tata Show, 20h30 về đất liền ăn tối nhẹ", location: "Quảng trường Thần Thoại -> Trung tâm Nha Trang", note: "Xem trọn Tata Show (~45 phút) rồi đi cáp treo về thành phố ăn hải sản/bún lá cá dầm." }
        ]
      },
      {
        id: "nt-islands-night",
        title: "Tour 3 đảo, Tắm bùn khoáng & Tối dạo phố ăn uống",
        crowd: "medium",
        hasCityEvening: true,
        summary: "Sáng đi biển đảo nước trong xanh, chiều ngâm bùn khoáng thư giãn, tối dành trọn thời gian dạo quanh thành phố ăn hải sản và ngắm cảnh.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng bánh căn mực nóng hổi", location: "Bánh căn 51 Tô Hiến Thành / Tháp Bà", note: "Ăn chắc bụng trước khi lên cano ra vịnh." },
          { time: "08:30", type: "play", title: "Tour cano 3 đảo: Hòn Mun / Bãi Tranh lặn san hô", location: "Cảng Vĩnh Trường - Vịnh Nha Trang", note: "Tắm biển, lặn ngắm san hô, chụp ảnh mặt nước trong xanh." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản tươi ngay trên Làng Chài giữa vịnh", location: "Làng Chài Vịnh Nha Trang", note: "Ăn trưa và nghỉ gió biển trên nhà bè trước khi về bờ." },
          { time: "15:00", type: "play", title: "Tắm bùn khoáng nóng & ngâm suối khoáng thư giãn", location: "I-Resort Nha Trang", note: "Gói bùn khoáng riêng cho 2 người, xả sạch nắng gió biển rất đã." },
          { time: "19:00", type: "night", title: "Tối dạo quanh thành phố, ăn hải sản Bờ Kè & ngắm biển đêm", location: "Đường Tháp Bà -> Quảng trường 2/4 -> Đường Trần Phú", note: "Ăn ốc hương, nhum nướng rồi đi dạo phố biển, ăn chè/kem và ngắm thành phố lên đèn." }
        ]
      },
      {
        id: "nt-citychill",
        title: "Khám phá thành phố, Đèo Lương Sơn & Tối dạo phố né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình thoáng đãng, không chen chúc — cực hợp đi vào T7/CN và có trọn buổi tối dạo phố, ăn uống, nghe sóng biển.",
        items: [
          { time: "06:30", type: "play", title: "Tắm biển đón bình minh & cà phê sáng sát biển", location: "Bãi biển Phạm Văn Đồng, Nha Trang", note: "Biển sáng sớm nước trong và rất vắng, hợp cuối tuần né đông." },
          { time: "09:30", type: "play", title: "Tham quan Viện Hải Dương Học & Nhà thờ Đá", location: "Viện Hải Dương Học - Nhà thờ Núi", note: "Các điểm trong thành phố mát mẻ, di chuyển gần, chụp ảnh đẹp." },
          { time: "12:00", type: "food", title: "Ăn trưa bò nướng Lạc Cảnh / bánh ướt Diên Khánh & nghỉ trưa", location: "Trung tâm TP Nha Trang", note: "Ăn xong về khách sạn nghỉ trưa tránh nắng gắt." },
          { time: "15:30", type: "play", title: "Chạy cung đường biển đèo Lương Sơn & Bến du thuyền Ana Marina", location: "Đèo Lương Sơn - Ana Marina, Nha Trang", note: "Cung đường ven biển siêu thoáng, ngắm hoàng hôn cực lãng mạn." },
          { time: "19:00", type: "night", title: "Foodtour ốc đêm, dạo phố & ngồi Sailing Club ngắm biển", location: "Khu ẩm thực trung tâm -> Sailing Club Trần Phú", note: "Buổi tối thong thả dạo quanh thành phố, ăn uống và nghe nhạc sóng biển." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bánh mì chả cá / phở & cà phê ngắm biển lần cuối", location: "Trung tâm TP Nha Trang", note: "Ngồi thong thả tận hưởng buổi sáng cuối ở phố biển." },
        { time: "09:30", type: "play", title: "Ghé Chợ Đầm mua đặc sản làm quà (mực rim, bánh xoài, chả cá)", location: "Chợ Đầm, Nha Trang", note: "Mua quà gọn gàng rồi quay về khách sạn sắp xếp hành lý." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng khách sạn (Check-out 12h)", location: "Khách sạn / Homestay của hai đứa", note: "Kiểm tra kỹ sạc điện thoại, giấy tờ tùy thân trước khi trả chìa khóa." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa gọn gần trung tâm rồi ra bến xe / sân bay về TP.HCM", location: "Quán ăn trung tâm -> Bến xe / Sân bay Cam Ranh", note: "Phù hợp nếu chọn chuyến về ngay đầu giờ chiều (13h–14h)." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & đi ăn trưa thoải mái", location: "Quán ăn đặc sản gần khách sạn", note: "Hầu hết khách sạn đều giữ vali miễn phí sau khi check-out 12h." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê máy lạnh view biển hoặc đi massage chân thư giãn", location: "Quán cà phê đường Trần Phú / Spa trung tâm", note: "Tránh nắng trưa nhẹ nhàng, nạp lại năng lượng trước khi lên xe/máy bay." },
        { time: "15:45", type: "checkout", title: "Quay lại lấy hành lý & di chuyển về TP.HCM (chuyến 16h–17h)", location: "Khách sạn -> Bến xe / Sân bay Cam Ranh", note: "Nếu bay ở Cam Ranh nhớ trừ hao 45–50 phút di chuyển ra sân bay." }
      ]
    },
    places: [
      { category: "spot", name: "VinWonders Nha Trang (Đảo Hòn Tre)", price: 950000, note: "Dành trọn 1 ngày từ sáng tới xem Tata Show tối cho đáng tiền vé." },
      { category: "spot", name: "I-Resort Tắm bùn khoáng", price: 350000, note: "Có gói bùn khoáng riêng cho 2 người." },
      { category: "spot", name: "Tháp Bà Ponagar & Hòn Chồng", price: 30000, note: "Nằm gần nhau, hợp đi buổi chiều ngày đầu." },
      { category: "food", name: "Nem nướng Ninh Hòa & Bún cá sứa", price: 120000, note: "Đặc sản nhất định phải thử ở Nha Trang." },
      { category: "food", name: "Quán hải sản khu Tháp Bà / Bờ Kè", price: 450000, note: "Hỏi giá trước khi gọi món." },
      { category: "rental", name: "Thuê xe máy giao tận khách sạn", price: 140000, note: "Tiện đi đèo Lương Sơn và dạo phố biển." }
    ]
  },
  {
    id: "dalat",
    name: "Đà Lạt, Lâm Đồng",
    keywords: ["da lat", "dalat", "lam dong"],
    arrival: {
      title: "Đến Đà Lạt (6h–6h30) · Cà phê sáng, Nhận phòng 14h & Chợ đêm",
      summary: "Xe đêm từ TP.HCM lên tới nơi sáng sớm: gửi đồ, sưởi ấm bằng bữa sáng nóng + cà phê đồi thông, nhận phòng 14h ngủ bù rồi tối ăn lẩu dạo Chợ đêm.",
      items: [
        { time: "06:30", type: "checkin", title: "Đến Đà Lạt, gửi hành lý & ăn sáng bánh ướt lòng gà", location: "Bánh ướt lòng gà Long / Trang, trung tâm Đà Lạt", note: "Gửi đồ ở homestay, thuê xe máy rồi đi ăn sáng nóng hổi." },
        { time: "08:30", type: "food", title: "Cà phê sáng ngắm đồi thông trong sương sớm", location: "Tiệm cà phê Túi Mơ To / Bình Minh Ơi", note: "Nắng sớm trong veo chụp ảnh rất đẹp, ngồi nghỉ lấy lại sức." },
        { time: "12:00", type: "food", title: "Ăn trưa bánh căn / nem nướng Bà Hùng gần trung tâm", location: "Trung tâm TP Đà Lạt", note: "Ăn gần chỗ ở để 14h quay về nhận phòng luôn." },
        { time: "14:00", type: "checkin", title: "Nhận phòng homestay & ngủ bù 1–2 tiếng", location: "Homestay của hai đứa", note: "Đi xe đêm thường thiếu ngủ, ngủ trưa giúp tối đi chơi rất khỏe." },
        { time: "16:30", type: "play", title: "Dạo Hồ Xuân Hương & ngắm hoàng hôn Xóm Lèo", location: "Hồ Xuân Hương / Xóm Lèo Trại Mát", note: "Uống trà nóng ngắm đèn nhà lồng lên cực kỳ lãng mạn." },
        { time: "19:00", type: "night", title: "Ăn lẩu gà lá é & dạo Chợ đêm uống sữa đậu nành nóng", location: "Lẩu gà lá é Tao Ngộ -> Chợ đêm Đà Lạt", note: "Ăn thêm bánh tráng nướng và khoai lang mật nướng." }
      ]
    },
    fullDays: [
      {
        id: "dl-caudat",
        title: "Trọn tuyến Cầu Đất – Săn mây, Đồi chè & Tối dạo phố Acoustic",
        crowd: "high",
        hasCityEvening: true,
        summary: "Gom trọn các điểm cùng tuyến hướng Trại Mát – Cầu Đất để đi liền mạch, chiều tối về dạo phố ăn lẩu bò và nghe nhạc Acoustic.",
        items: [
          { time: "05:00", type: "fullday", title: "Săn mây sớm & check-in Đồi chè Cầu Đất", location: "Đồi chè Cầu Đất, Xuân Trường, Đà Lạt", note: "Mặc áo khoác dày, đi sớm để bắt trọn biển mây buổi sáng." },
          { time: "08:30", type: "food", title: "Ăn sáng & cà phê nóng dọc tuyến Trại Mát", location: "Quán cà phê tuyến Trại Mát - Cầu Đất", note: "Nghỉ chân sưởi ấm sau khi săn mây." },
          { time: "10:30", type: "play", title: "Ghé Chùa Linh Phước (Chùa Ve Chai) & Vườn hồng/dâu", location: "Trại Mát, Đà Lạt", note: "Nằm ngay trên trục đường quay về thành phố." },
          { time: "12:30", type: "food", title: "Ăn trưa cơm lam gà nướng đồi thông & về phòng nghỉ", location: "Gà nướng cơm lam khu Hùng Vương", note: "Về chợp mắt 1 tiếng vì buổi sáng đã dậy từ 5h." },
          { time: "16:00", type: "play", title: "Check-in Ga Đà Lạt & đạp vịt Hồ Xuân Hương", location: "Ga Đà Lạt - Hồ Xuân Hương", note: "Nắng chiều xiên qua sân ga cổ chụp ảnh rất thơ." },
          { time: "19:00", type: "night", title: "Tối ăn lẩu bò Ba Toa, dạo phố đêm & nghe nhạc Acoustic", location: "Khu Ba Toa -> Quán Acoustic trung tâm Đà Lạt", note: "Nên đi ăn trước 18h45 cho đỡ đợi bàn, tối dạo quanh phố núi." }
        ]
      },
      {
        id: "dl-chill",
        title: "Tuyến Hồ Tuyền Lâm – Tà Nung chill né đông & BBQ tối",
        crowd: "low",
        hasCityEvening: true,
        summary: "Không gian hồ và rừng thông cực thoáng, tránh kẹt xe trung tâm dịp cuối tuần, tối ăn nướng ngói ấm áp.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng bánh mì xíu mại chén nóng hổi", location: "Bánh mì xíu mại Hoàng Diệu, Đà Lạt", note: "Ăn gọn buổi sáng rồi chạy ra ngoại ô thoáng mát." },
          { time: "09:00", type: "play", title: "Thăm Thiền Viện Trúc Lâm & chèo thuyền/dạo Hồ Tuyền Lâm", location: "Hồ Tuyền Lâm, Đà Lạt", note: "Mặt hồ rộng và yên bình, cuối tuần vẫn rất dễ chịu." },
          { time: "12:00", type: "food", title: "Ăn trưa quán vườn view rừng thông", location: "Khu vực Hồ Tuyền Lâm / Đèo Tà Nung", note: "Không gian mở mát mẻ, ít xô bồ." },
          { time: "15:00", type: "play", title: "Cà phê ngắm thung lũng Tà Nung / Đồi Đa Phú", location: "Đồi Đa Phú / Tuyến đèo Tà Nung", note: "Ngồi ngắm mây chiều cực chill, tránh xa đám đông." },
          { time: "18:30", type: "night", title: "Ăn BBQ nướng ngói ngoài trời & dạo phố đêm Đà Lạt", location: "Quán nướng view đồi -> Trung tâm Đà Lạt", note: "Ngồi bên bếp than hồng ấm áp, sau đó đi dạo ăn kem bơ Thanh Thảo." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bún bò / phở & cà phê phố trung tâm", location: "Trung tâm TP Đà Lạt", note: "Loanh quanh trung tâm cho nhẹ nhàng, không chạy xa." },
        { time: "09:30", type: "play", title: "Mua dâu tây, hồng treo gió & mứt đặc sản làm quà", location: "Chợ Đà Lạt / Cửa hàng L'angfarm", note: "Mua quà xong quay về xếp đồ gọn gàng." },
        { time: "11:30", type: "checkout", title: "Trả phòng homestay (Check-out 12h) & trả xe máy", location: "Homestay của hai đứa", note: "Nhớ hẹn trước xe trung chuyển nếu đi xe giường nằm." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa cơm niêu rồi lên xe chuyến trưa về TP.HCM", location: "Cơm niêu Như Ngọc / Hương Việt -> Bến xe", note: "Ăn no ấm bụng trước khi đổ đèo về thành phố." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại homestay & ăn trưa cơm niêu / bánh mì chảo", location: "Trung tâm TP Đà Lạt", note: "Gửi đồ gọn tại lễ tân rồi thong thả tận hưởng buổi chiều cuối." },
        { time: "13:45", type: "play", title: "Ngồi tiệm cà phê sách / chụp ảnh Nhà thờ Con Gà, Quảng trường Lâm Viên", location: "Quảng trường Lâm Viên / Cà phê trung tâm", note: "Đi nhẹ nhàng quanh khu trung tâm, không lo trễ xe." },
        { time: "15:45", type: "checkout", title: "Về lấy hành lý & lên xe về TP.HCM (chuyến 16h–17h)", location: "Homestay -> Bến xe liên tỉnh / Xe trung chuyển", note: "Chuẩn bị sẵn áo khoác nhẹ và gối cổ cho chặng về." }
      ]
    },
    places: [
      { category: "spot", name: "Đồi chè Cầu Đất (Săn mây)", price: 0, note: "Đi sớm 5h00 - 6h30 để săn mây đẹp." },
      { category: "spot", name: "Hồ Tuyền Lâm & Thiền Viện Trúc Lâm", price: 0, note: "Rộng rãi, thoáng mát, hợp đi cuối tuần." },
      { category: "spot", name: "Xóm Lèo Trại Mát (Ngắm hoàng hôn)", price: 0, note: "Góc ngắm hoàng hôn và đèn nhà lồng nổi tiếng." },
      { category: "food", name: "Lẩu gà lá é / Lẩu bò Ba Toa", price: 300000, note: "Nên đi sớm trước 18h30 để đỡ xếp hàng." },
      { category: "food", name: "Bánh căn & Bánh ướt lòng gà", price: 100000, note: "Ăn sáng hoặc ăn xế chiều." },
      { category: "homestay", name: "Homestay view đồi thông / trung tâm", price: 650000, note: "Chọn gần trung tâm để tiện đi chợ đêm." }
    ]
  },
  {
    id: "vungtau",
    name: "Vũng Tàu, Bà Rịa - Vũng Tàu",
    keywords: ["vung tau", "ba ria", "long hai", "ho tram"],
    arrival: {
      title: "Xuất phát TP.HCM sáng · Ăn bánh khọt, Nhận phòng 14h & Lẩu cá đuối",
      summary: "Đi từ TP.HCM 6h30–7h, tới Vũng Tàu khoảng 9h ăn bánh khọt, cà phê biển chờ nhận phòng 14h, chiều tắm biển và tối ăn lẩu cá đuối.",
      items: [
        { time: "09:00", type: "checkin", title: "Tới Vũng Tàu, gửi hành lý & ăn bánh khọt giòn rụm", location: "Bánh khọt Gốc Vú Sữa / Cô Ba Vũng Tàu", note: "Xuất phát TP.HCM 6h30–7h xuống tới nơi vừa đẹp khung giờ ăn." },
        { time: "10:30", type: "food", title: "Ngồi cà phê sát mép biển hóng gió nghỉ mát", location: "Quán cà phê đường Trần Phú, Bãi Dâu", note: "Thư giãn mát mẻ trong lúc đợi đến giờ nhận phòng." },
        { time: "12:15", type: "food", title: "Ăn trưa gỏi cá mai / cơm niêu Vũng Tàu", location: "Vườn Xoài / Cơm niêu Hoa Sữa", note: "Quán máy lạnh mát rượi tránh nắng trưa." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn / homestay & nghỉ ngơi", location: "Khách sạn / Homestay gần Bãi Sau", note: "Nghỉ trưa khoảng 1 tiếng rồi thay đồ đi biển." },
        { time: "16:00", type: "play", title: "Tắm biển Bãi Sau & check-in Mũi Nghinh Phong", location: "Mũi Nghinh Phong - Bãi Sau", note: "Chụp ảnh Cổng Trời và tắm biển lúc chiều mát." },
        { time: "19:00", type: "night", title: "Ăn lẩu cá đuối & dạo đêm Công viên Bãi Trước", location: "Lẩu cá đuối Hoàng Minh -> Bãi Trước", note: "Đi dạo hóng gió biển và ăn kem bơ / sữa chua." }
      ]
    },
    fullDays: [
      {
        id: "vt-classic",
        title: "Hải Đăng, Tượng Chúa, Chợ Xóm Lưới & Tối foodtour ốc đêm",
        crowd: "high",
        hasCityEvening: true,
        summary: "Đi đủ các điểm biểu tượng của Vũng Tàu, trưa tự chọn hải sản tươi Xóm Lưới và tối dạo phố ăn ốc đêm.",
        items: [
          { time: "07:00", type: "play", title: "Leo Tượng Chúa Kitô & check-in Ngọn Hải Đăng", location: "Ngọn Hải Đăng Vũng Tàu", note: "Đi sớm cho mát, ghé ăn yaourt Cô Tiên và trứng lòng đào trên dốc." },
          { time: "11:30", type: "food", title: "Chọn hải sản tươi chế biến tại Chợ Xóm Lưới", location: "Chợ Xóm Lưới, Phường 2, Vũng Tàu", note: "Chọn tôm, ghẹ, ốc tươi rồi mang sang quán bên cạnh hấp/nướng." },
          { time: "14:00", type: "checkin", title: "Về khách sạn nghỉ trưa tránh nắng gắt", location: "Khách sạn / Homestay", note: "Nạp lại năng lượng cho buổi chiều ngắm hoàng hôn." },
          { time: "16:30", type: "play", title: "Lên Đồi Con Heo & ngắm hoàng hôn Bãi Dâu", location: "Đồi Con Heo -> Đường Trần Phú", note: "View toàn cảnh biển Vũng Tàu lúc chiều tà cực đẹp." },
          { time: "19:30", type: "night", title: "Tối dạo phố biển & foodtour ốc khu Đồ Chiểu", location: "Ốc Tự Nhiên / Đường Đồ Chiểu", note: "Nhiều món ốc đậm đà, đi dạo mát rượi quanh thành phố." }
        ]
      },
      {
        id: "vt-chill",
        title: "Bạch Dinh – Cung đường biển Phước Hải né đông & Tối dạo biển",
        crowd: "low",
        hasCityEvening: true,
        summary: "Cực hợp đi cuối tuần T7/CN để né đám đông Bãi Sau, chạy cung đường biển Phước Hải siêu thoáng.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng hủ tiếu mực & cà phê sáng yên tĩnh", location: "Hủ tiếu mực Ông Già Cali, Vũng Tàu", note: "Thong thả tránh giờ cao điểm." },
          { time: "09:30", type: "play", title: "Tham quan Bạch Dinh rợp bóng cây sứ", location: "Bạch Dinh, Bãi Trước", note: "Nhiều bóng râm, yên bình và chụp ảnh rất cổ điển." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản bình dân & nghỉ mát", location: "Khu vực Bãi Trước / Long Hải", note: "Nghỉ trưa trước khi chạy cung đường biển chiều." },
          { time: "15:30", type: "play", title: "Chạy Đèo Nước Ngọt & ăn hàu nướng bờ kè Phước Hải", location: "Bờ kè Phước Hải, Đất Đỏ", note: "Đường ven biển cực đẹp, hàu nướng 35k/kg siêu rẻ." },
          { time: "19:00", type: "night", title: "Về lại Vũng Tàu dạo phố đêm & ăn tối nhẹ", location: "Bờ biển Bãi Trước, Vũng Tàu", note: "Tối đi bộ ngắm biển đêm nhẹ nhàng." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:00", type: "play", title: "Tắm biển sáng sớm & ăn sáng bánh mì chảo / bún riêu", location: "Bãi Sau, Vũng Tàu", note: "Tắm biển sớm rồi quay về tắm rửa thoải mái." },
        { time: "10:00", type: "play", title: "Mua bánh bông lan trứng muối Gốc Cột Điện làm quà", location: "17B Nguyễn Trường Tộ, Vũng Tàu", note: "Mua buổi sáng đỡ xếp hàng và bánh luôn nóng mới." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng (Check-out 12h)", location: "Khách sạn / Homestay", note: "Kiểm tra hành lý đầy đủ trước khi trả phòng." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa nhẹ rồi chạy về TP.HCM tránh kẹt xe chiều tối", location: "Quán ăn trung tâm -> Quốc lộ 51 / Cao tốc", note: "Về tầm đầu giờ chiều đường thoáng và khỏe hơn nhiều." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi đồ lễ tân & ăn trưa lẩu / hải sản nhẹ", location: "Trung tâm TP Vũng Tàu", note: "Ăn xong thong thả nghỉ mát tránh nắng chiều." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê máy lạnh view biển (Soho / Marina Club)", location: "Đường Hạ Long, Vũng Tàu", note: "Chụp thêm vài tấm ảnh biển đẹp trước khi về." },
        { time: "16:00", type: "checkout", title: "Lấy hành lý & xuất phát về lại TP.HCM", location: "Khách sạn -> TP.HCM", note: "Dự phòng kẹt xe nhẹ nếu về chiều Chủ Nhật." }
      ]
    },
    places: [
      { category: "spot", name: "Ngọn Hải Đăng & Yaourt Cô Tiên", price: 50000, note: "Góc nhìn toàn cảnh thành phố biển." },
      { category: "spot", name: "Mũi Nghinh Phong & Đồi Con Heo", price: 0, note: "Đẹp nhất lúc sáng sớm hoặc sau 16h." },
      { category: "spot", name: "Bạch Dinh & Bờ kè Phước Hải", price: 15000, note: "Yên tĩnh, thoáng đãng, hợp cuối tuần." },
      { category: "food", name: "Bánh khọt & Lẩu cá đuối Vũng Tàu", price: 250000, note: "Hai món đặc sản nhất định phải thử." },
      { category: "food", name: "Bánh bông lan trứng muối Gốc Cột Điện", price: 70000, note: "Mua làm quà mang về." }
    ]
  },
  {
    id: "phuquoc",
    name: "Phú Quốc, Kiên Giang",
    keywords: ["phu quoc", "kien giang"],
    arrival: {
      title: "Bay tới Phú Quốc · Bún quậy, Nhận phòng 14h & Chợ đêm",
      summary: "Bay sáng từ TP.HCM ra đảo Ngọc: gửi đồ, ăn bún quậy Kiến Xây, nhận phòng 14h nghỉ mát, chiều ngắm hoàng hôn rồi tối dạo Chợ đêm.",
      items: [
        { time: "09:00", type: "checkin", title: "Đáp sân bay Phú Quốc, gửi hành lý & ăn bún quậy Kiến Xây", location: "Bún quậy Kiến Xây, Dương Đông", note: "Bay sáng từ Tân Sơn Nhất chỉ ~1 tiếng, gửi đồ tại chỗ ở rồi đi ăn ngay." },
        { time: "11:00", type: "food", title: "Cà phê biển & ăn trưa gỏi cá trích", location: "Trung tâm Dương Đông, Phú Quốc", note: "Thử món gỏi cá trích cuốn rau rừng đặc trưng đảo Ngọc." },
        { time: "14:00", type: "checkin", title: "Nhận phòng resort / homestay & nghỉ trưa", location: "Nơi lưu trú của hai đứa", note: "Nghỉ trưa tránh nắng gắt miền biển." },
        { time: "16:30", type: "play", title: "Ngắm hoàng hôn biển Tây tại Dinh Cậu / Bãi Ông Lang", location: "Dinh Cậu / Bãi Ông Lang, Phú Quốc", note: "Biển Tây Phú Quốc có hoàng hôn tím hồng cực đẹp." },
        { time: "19:00", type: "night", title: "Dạo Chợ đêm Dương Đông ăn hải sản & kem cuộn", location: "Chợ đêm Phú Quốc", note: "Thử nước thốt nốt, đậu phộng rang đủ vị và dạo phố biển." }
      ]
    },
    fullDays: [
      {
        id: "pq-namdao",
        title: "Trọn ngày Nam Đảo: Cáp treo Hòn Thơm, Cầu Hôn & Pháo hoa tối",
        crowd: "high",
        isFullDayTicket: true,
        summary: "Chơi trọn gói Nam Đảo từ sáng tới tối không bị ngắt quãng: công viên nước Hòn Thơm, ăn buffet tại đảo, ngắm Cầu Hôn và xem pháo hoa đêm.",
        items: [
          { time: "08:30", type: "fullday", title: "Đi cáp treo vượt biển Hòn Thơm & Công viên nước Aquatopia", location: "Ga Ánh Dương - Đảo Hòn Thơm, Nam Đảo", note: "Mang đồ bơi, chơi thả ga hơn 20 trò chơi nước và tàu lượn gỗ." },
          { time: "12:00", type: "food", title: "Ăn trưa buffet ngay trên đảo Hòn Thơm & nghỉ mát", location: "Nhà hàng Mango, Hòn Thơm", note: "Dùng combo cáp treo + buffet trưa rất tiện, ở lại đảo chơi tiếp buổi chiều." },
          { time: "14:30", type: "fullday", title: "Tắm biển Bãi Trào Hòn Thơm rồi đi cáp treo về Thị trấn Hoàng Hôn", location: "Bãi Trào -> Sunset Town, Phú Quốc", note: "Lên cáp treo lúc 15h45 ngắm nắng chiều phủ lên biển siêu đẹp." },
          { time: "17:00", type: "play", title: "Check-in Cầu Hôn (Kiss Bridge) & dạo phố Địa Trung Hải", location: "Thị trấn Hoàng Hôn, Nam Đảo", note: "Đi dạo, ăn tối nhẹ tại chợ đêm Vui-Fest ven biển." },
          { time: "21:00", type: "night", title: "Xem show Kiss of The Sea & pháo hoa đêm bên biển", location: "Sunset Town, Phú Quốc", note: "Kết thúc trọn ngày Nam Đảo cực kỳ lãng mạn rồi về phòng nghỉ." }
        ]
      },
      {
        id: "pq-bacdao",
        title: "Trọn ngày Bắc Đảo: Safari, VinWonders & Tối dạo Grand World",
        crowd: "high",
        isFullDayTicket: true,
        summary: "Gom trọn cụm Bắc Đảo đi 1 mạch từ sáng đến tối: thăm thú Safari sáng mát, ăn trưa tại chỗ, chiều chơi VinWonders và tối dạo kênh đào Venice.",
        items: [
          { time: "08:30", type: "fullday", title: "Tham quan Vinpearl Safari buổi sáng trời mát", location: "Vinpearl Safari Phú Quốc, Bắc Đảo", note: "Đi sáng thú hoạt động nhiều, trải nghiệm xe bus vào khu bán hoang dã." },
          { time: "12:00", type: "food", title: "Ăn trưa nhà hàng Hươu Cao Cổ & nghỉ mát tại Bắc Đảo", location: "Khu Safari / VinWonders Phú Quốc", note: "Ăn ngay tại khu vực Bắc Đảo để chiều vào chơi tiếp không mất công di chuyển." },
          { time: "14:00", type: "fullday", title: "Vui chơi VinWonders Phú Quốc & Cung điện Hải Vương", location: "VinWonders Phú Quốc", note: "Chụp ảnh thủy cung hình rùa khổng lồ và chơi trò chơi buổi chiều." },
          { time: "18:30", type: "night", title: "Tối dạo Grand World (Thành phố không ngủ), ăn tối & xem nhạc nước", location: "Grand World Phú Quốc", note: "Đi dạo kênh đào Venice, ăn hải sản và xem show Sắc màu Venice lúc 21h30." }
        ]
      },
      {
        id: "pq-chill",
        title: "Làng chài Hàm Ninh, Bãi Khem & Tối dạo phố Dương Đông né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình biển xanh nhẹ nhàng, không chạy show — hợp cuối tuần để tận hưởng đảo Ngọc đúng nghĩa nghỉ dưỡng.",
        items: [
          { time: "08:00", type: "play", title: "Tắm biển Bãi Khem cát trắng mịn & nghỉ dưới hàng dừa", location: "Bãi Khem, Nam Đảo, Phú Quốc", note: "Bãi biển đẹp và êm bậc nhất Phú Quốc." },
          { time: "11:30", type: "food", title: "Ăn ghẹ hấp tươi sống tại Làng chài Hàm Ninh", location: "Làng chài Hàm Ninh, Phú Quốc", note: "Ngồi nhà bè lộng gió thưởng thức ghẹ tươi chấm muối tiêu chanh." },
          { time: "14:30", type: "play", title: "Ghé vườn tiêu, Suối Tranh & nhà thùng nước mắm", location: "Vườn tiêu & Suối Tranh, Phú Quốc", note: "Không gian mát mẻ, yên tĩnh và tiện mua tiêu làm quà." },
          { time: "19:00", type: "night", title: "Tối ăn hải sản ven biển & dạo phố Dương Đông uống cocktail/trà sữa", location: "Đường Trần Hưng Đạo, Dương Đông", note: "Đi dạo thong thả, nghe sóng biển buổi tối." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "08:00", type: "food", title: "Ăn sáng bún kèn Út Lượm & uống cà phê sáng", location: "Trung tâm Dương Đông", note: "Món đặc sản nước cốt dừa rất đáng thử trước khi về." },
        { time: "09:45", type: "play", title: "Mua đặc sản tiêu Phú Quốc, rượu sim, nước mắm đóng chai gửi hành lý", location: "Chợ Dương Đông / Cửa hàng đặc sản", note: "Nhớ hỏi quy định đóng gói nước mắm nếu đi máy bay." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng (Check-out 12h)", location: "Resort / Homestay", note: "Nhớ kiểm tra kỹ hộ chiếu/CCCD trước khi rời phòng." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa nhẹ gần sân bay rồi làm thủ tục bay về TP.HCM", location: "Sân bay Quốc tế Phú Quốc", note: "Nên có mặt ở sân bay trước giờ bay 90 phút." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & ăn trưa hải sản / cơm nhà", location: "Trung tâm Dương Đông", note: "Thoải mái ăn trưa không phải xách theo vali." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê máy lạnh / ngắm biển chill chờ giờ bay", location: "Chuồn Chuồn Bistro / Cà phê đường Trần Hưng Đạo", note: "View từ trên đồi nhìn xuống biển và thị trấn rất đẹp." },
        { time: "15:30", type: "checkout", title: "Về lấy hành lý & ra sân bay Phú Quốc (bay 16h30–17h30)", location: "Resort -> Sân bay Phú Quốc", note: "Từ Dương Đông ra sân bay mất khoảng 20–25 phút." }
      ]
    },
    places: [
      { category: "spot", name: "Cáp treo Hòn Thơm & Thị trấn Hoàng Hôn", price: 650000, note: "Nên đi trọn ngày Nam Đảo từ sáng đến xem pháo hoa tối." },
      { category: "spot", name: "Vinpearl Safari & Grand World Bắc Đảo", price: 650000, note: "Gom trọn 1 ngày Bắc Đảo cho tiện di chuyển." },
      { category: "food", name: "Bún quậy Kiến Xây & Gỏi cá trích", price: 150000, note: "Đặc sản Phú Quốc nhất định phải thử." },
      { category: "food", name: "Làng chài Hàm Ninh (Ghẹ hấp)", price: 450000, note: "Ăn ghẹ tươi ngay nhà bè trên biển." }
    ]
  },
  {
    id: "phanthiet",
    name: "Phan Thiết - Mũi Né, Bình Thuận",
    keywords: ["phan thiet", "mui ne", "binh thuan"],
    arrival: {
      title: "Từ TP.HCM ra Phan Thiết · Bánh căn, Nhận phòng 14h & Bờ Kè tối",
      summary: "Đi cao tốc từ TP.HCM ~6h30–7h, tới Phan Thiết khoảng 9h30 ăn bánh căn, cà phê biển chờ nhận phòng 14h rồi tối ăn hải sản Bờ Kè.",
      items: [
        { time: "09:30", type: "checkin", title: "Đến Phan Thiết, gửi hành lý & ăn bánh căn, bánh quai vạc", location: "Trung tâm TP Phan Thiết", note: "Đi cao tốc Dầu Giây – Phan Thiết chỉ ~2,5 tiếng từ TP.HCM." },
        { time: "11:00", type: "food", title: "Ngồi cà phê biển & ăn trưa lẩu thả đặc sản Mũi Né", location: "Khu đường Nguyễn Đình Chiểu, Mũi Né", note: "Lẩu thả trình bày hình bông hoa cực đẹp mắt và tươi ngon." },
        { time: "14:00", type: "checkin", title: "Nhận phòng resort / homestay & nghỉ trưa", location: "Resort / Homestay Mũi Né", note: "Nghỉ mát tránh nắng biển giữa trưa." },
        { time: "16:30", type: "play", title: "Tắm biển & ngắm hoàng hôn quán beach bar ven biển", location: "Mango Beach / Hanna Beach, Mũi Né", note: "Ngồi ghế lười sát biển đón hoàng hôn cực chill." },
        { time: "19:00", type: "night", title: "Ăn tối hải sản tươi sống khu Bờ Kè Mũi Né & dạo biển đêm", location: "Bờ kè Nguyễn Đình Chiểu, Mũi Né", note: "Ngồi ngay sát biển nghe sóng vỗ rì rào." }
      ]
    },
    fullDays: [
      {
        id: "pt-jeep",
        title: "Tour xe Jeep Bàu Trắng bình minh, Suối Tiên & Tối dạo Phan Thiết",
        crowd: "high",
        hasCityEvening: true,
        summary: "Khung 4h45 đi xe Jeep trọn tuyến Bàu Trắng – Đồi Cát – Làng Chài – Suối Tiên khi trời còn mát, trưa ngủ bù và tối vào phố ăn răng mực nướng.",
        items: [
          { time: "04:45", type: "fullday", title: "Tour xe Jeep đón bình minh Bàu Trắng & cung đường đôi ven biển", location: "Đồi cát Bàu Trắng, Mũi Né", note: "Xe Jeep đón tận resort, đi sáng sớm nắng đẹp và cát không nóng chân." },
          { time: "08:00", type: "play", title: "Check-in Làng Chài Mũi Né & lội bộ Suối Tiên mát rượi", location: "Làng Chài -> Suối Tiên, Mũi Né", note: "Đi liền mạch trên tuyến xe Jeep quay về." },
          { time: "11:30", type: "food", title: "Ăn trưa hải sản / gỏi cá mai & về phòng ngủ bù lấy sức", location: "Khu Nguyễn Đình Chiểu, Mũi Né", note: "Ngủ trưa 2 tiếng vì sáng dậy từ 4h45." },
          { time: "16:00", type: "play", title: "Bơi hồ bơi resort hoặc check-in Tháp Poshanu & Bãi đá Ông Địa", location: "Bãi đá Ông Địa - Tháp Poshanu", note: "Ánh nắng chiều trên bãi đá rất hợp chụp ảnh." },
          { time: "19:00", type: "night", title: "Tối dạo trung tâm Phan Thiết ăn răng mực nướng & bánh tráng mắm ruốc", location: "Đường Nguyễn Tất Thành, Phan Thiết", note: "Khám phá ẩm thực đường phố đặc trưng của Phan Thiết." }
        ]
      },
      {
        id: "pt-chill",
        title: "Cung đường Hòn Rơm – Bãi đá Cổ Thạch / NovaWorld chill né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình thong thả cho cuối tuần, tận hưởng resort, biển vắng và buổi tối dạo phố ăn uống.",
        items: [
          { time: "07:30", type: "play", title: "Tắm biển sáng sớm & ăn sáng tại resort / quán địa phương", location: "Bãi biển Mũi Né / Hòn Rơm", note: "Sáng sớm bãi biển êm và ít khách." },
          { time: "10:00", type: "play", title: "Check-in Công viên biển Bikini Beach & cà phê ven biển", location: "Tiến Thành, Phan Thiết", note: "Rộng rãi, nhiều góc chụp ảnh rực rỡ." },
          { time: "12:30", type: "food", title: "Ăn trưa mì quảng vịt / cơm niêu & nghỉ mát", location: "TP Phan Thiết", note: "Thử món mì quảng vịt ngọt thanh đặc sản Bình Thuận." },
          { time: "16:00", type: "play", title: "Thăm Bảo tàng Nước Mắm Làng Chài Xưa", location: "360 Nguyễn Thông, Phan Thiết", note: "Không gian trong nhà mát mẻ, tìm hiểu lịch sử làng chài rất thú vị." },
          { time: "19:00", type: "night", title: "Ăn tối BBQ ven biển & đi dạo dọc đường biển Mũi Né", location: "Khu phố Tây Nguyễn Đình Chiểu", note: "Buổi tối nhẹ nhàng, nhiều quán bar nhỏ và tiệm kem." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "play", title: "Tắm biển / hồ bơi buổi sáng cuối & ăn sáng thoải mái", location: "Resort / Homestay Mũi Né", note: "Tận hưởng trọn vẹn tiện ích nơi lưu trú trước khi trả phòng." },
        { time: "10:00", type: "play", title: "Ghé mua nước mắm Phan Thiết, mực một nắng, bánh rế làm quà", location: "Cửa hàng đặc sản Phan Thiết", note: "Tiện đường hướng về trung tâm Phan Thiết." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng (Check-out 12h)", location: "Resort / Homestay", note: "Xếp gọn đồ trước 12h trưa." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa cơm niêu rồi lên cao tốc về lại TP.HCM", location: "TP Phan Thiết -> Cao tốc về TP.HCM", note: "Về tới TP.HCM tầm 15h30–16h rất khỏe." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý & ăn trưa bánh hỏi lòng heo Phú Long", location: "Trung tâm Phan Thiết", note: "Món đặc sản Bình Thuận cực ngon." },
        { time: "14:00", type: "play", title: "Ngồi cà phê máy lạnh / ngắm biển chiều nghỉ ngơi", location: "Khu Đồi Dương / Bãi biển Tiến Thành", note: "Thư thả chờ nắng dịu rồi mới lên xe về." },
        { time: "16:00", type: "checkout", title: "Lấy hành lý & lên xe về TP.HCM (chuyến 16h–17h)", location: "Phan Thiết -> Cao tốc về TP.HCM", note: "Chạy cao tốc về thành phố mất khoảng 2,5–3 tiếng." }
      ]
    },
    places: [
      { category: "spot", name: "Tour xe Jeep Bàu Trắng - Đồi Cát Bay", price: 550000, note: "Chọn khung 4h45 sáng để đón bình minh mát mẻ." },
      { category: "spot", name: "Suối Tiên & Làng Chài Mũi Né", price: 15000, note: "Đi cùng tuyến xe Jeep." },
      { category: "food", name: "Lẩu thả Mũi Né & Bánh căn Phan Thiết", price: 250000, note: "Đặc sản nổi tiếng Bình Thuận." },
      { category: "food", name: "Răng mực nướng & Hải sản Bờ Kè", price: 300000, note: "Ngồi sát biển cực chill." }
    ]
  },
  {
    id: "phuquy",
    name: "Đảo Phú Quý, Bình Thuận",
    keywords: ["phu quy", "dao phu quy"],
    arrival: {
      title: "Lên tàu ra Đảo Phú Quý · Nhận phòng 14h & Bò nóng buổi tối",
      summary: "Đi tàu cao tốc sáng từ Phan Thiết ra đảo (~2,5 tiếng), tới đảo nhận xe máy, ăn trưa, nhận phòng 14h rồi chiều check-in và tối ăn bò nóng.",
      items: [
        { time: "09:30", type: "checkin", title: "Tàu cập cảng Phú Quý, nhận xe máy & gửi hành lý homestay", location: "Cảng Phú Quý -> Homestay", note: "Chủ homestay thường đón tận cảng; nếu có phòng trống có thể nhận sớm." },
        { time: "11:30", type: "food", title: "Ăn trưa cơm gia đình / gỏi ốc giác gần cảng", location: "Trung tâm đảo Phú Quý", note: "Nạp năng lượng sau chuyến tàu biển." },
        { time: "14:00", type: "checkin", title: "Nhận phòng homestay & nghỉ trưa tránh nắng đảo", location: "Homestay của hai đứa", note: "Trưa trên đảo khá nắng, nghỉ đến 15h30 hãy đi chơi." },
        { time: "15:45", type: "play", title: "Check-in Dốc Phượt, Cột Cờ & tắm biển Vịnh Triều Dương", location: "Dốc Phượt - Vịnh Triều Dương, Phú Quý", note: "Nước trong xanh, đón hoàng hôn cực kỳ mát mẻ." },
        { time: "19:00", type: "night", title: "Ăn bò nóng Phú Quý & ngồi hóng gió Bờ kè Ngũ Phụng", location: "Bò nóng Hòa Thướng / Ngọc Tình -> Bờ kè Ngũ Phụng", note: "Bò tơ nướng & hấp gừng là món đỉnh nhất đảo, tối gió biển mát rượi." }
      ]
    },
    fullDays: [
      {
        id: "pq-hontranh",
        title: "Trọn ngày đảo: Cano Hòn Tranh, Gành Hang & Hải sản Làng bè",
        crowd: "high",
        hasCityEvening: true,
        summary: "Sáng đi cano ra Hòn Tranh lặn san hô, trưa ăn hải sản ngay trên bè, chiều đi Gành Hang – Hồ Vô Cực theo đúng giờ thủy triều.",
        items: [
          { time: "06:30", type: "food", title: "Ăn sáng bún bò đảo & chuẩn bị đồ bơi đi cano", location: "Trung tâm đảo Phú Quý", note: "Mang kem chống nắng, túi chống nước và dép bám tốt." },
          { time: "08:00", type: "fullday", title: "Tour cano Hòn Tranh, chèo SUP & lặn ngắm san hô Bãi Cạn", location: "Hòn Tranh - Bãi Cạn, Phú Quý", note: "Nước trong thấy tận đáy, chụp ảnh SUP từ trên cao cực đẹp." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản tươi sống ngay trên Làng bè", location: "Làng bè Làng Chài, Phú Quý", note: "Tự chọn cá mú, ốc nhảy, nhum biển tươi sống tại bè." },
          { time: "15:00", type: "play", title: "Check-in Gành Hang, Hồ Vô Cực & Khe Sung Sướng", location: "Gành Hang, Đảo Phú Quý", note: "Hỏi chủ homestay giờ nước rút để ra Hồ Vô Cực an toàn." },
          { time: "19:00", type: "night", title: "Ăn cua huỳnh đế / hải sản nướng & dạo vòng quanh đảo về đêm", location: "Khu Ngũ Phụng, Phú Quý", note: "Đảo ban đêm yên bình, ra bờ kè uống trà sữa ngắm sao cực rõ." }
        ]
      },
      {
        id: "pq-chill",
        title: "Cánh đồng quạt gió, Núi Cao Cát & Chill vòng quanh đảo né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Chạy xe máy thong thả quanh các cung đường vắng đẹp nhất đảo, rất hợp cuối tuần.",
        items: [
          { time: "05:30", type: "play", title: "Đón bình minh Cánh đồng quạt gió & Dốc Phượt", location: "Phong điện Phú Quý", note: "Đường rộng thênh thang, không khí biển sớm cực đã." },
          { time: "08:30", type: "play", title: "Tham quan Hải đăng Phú Quý & Núi Cao Cát – Chùa Linh Sơn", location: "Núi Cao Cát, Phú Quý", note: "Ngắm toàn cảnh đảo từ đỉnh núi đá độc đáo." },
          { time: "12:00", type: "food", title: "Ăn trưa cháo nhum / bánh căn đảo & nghỉ trưa", location: "Trung tâm đảo Phú Quý", note: "Nghỉ trưa tránh nắng gắt." },
          { time: "16:00", type: "play", title: "Check-in Cây Cô Đơn, Bãi Nhỏ & quán cà phê sát biển", location: "Bãi Nhỏ - Cây Cô Đơn", note: "Ngồi cà phê ngắm sóng đập vào bờ đá siêu chill." },
          { time: "19:00", type: "night", title: "Ăn tối BBQ hải sản & dạo đêm quanh đảo", location: "Bờ kè Ngũ Phụng, Phú Quý", note: "Gió biển lộng, không gian riêng tư nhẹ nhàng." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:00", type: "food", title: "Ăn sáng & uống cà phê ngắm biển đảo lần cuối", location: "Gần cảng Phú Quý", note: "Kiểm tra lại giờ tàu cao tốc chiều về Phan Thiết." },
        { time: "09:30", type: "play", title: "Mua mực khô, cá khô, rong biển Phú Quý làm quà", location: "Chợ Ngũ Phụng / Cảng Phú Quý", note: "Hải sản khô trên đảo rất tươi và ngọt." },
        { time: "11:00", type: "checkout", title: "Trả phòng homestay (trước 12h) & trả xe máy", location: "Homestay của hai đứa", note: "Nếu đi tàu sáng sớm thì trả phòng sớm theo giờ tàu." }
      ],
      leaveNoon: [
        { time: "12:00", type: "checkout", title: "Ra Cảng Phú Quý lên tàu cao tốc chuyến trưa về Phan Thiết", location: "Cảng Phú Quý -> Phan Thiết -> TP.HCM", note: "Uống thuốc chống say tàu trước 30 phút nếu biển có sóng." }
      ],
      leaveAfternoon: [
        { time: "12:00", type: "food", title: "Gửi hành lý & ăn trưa nhẹ gần cảng", location: "Quán ăn gần Cảng Phú Quý", note: "Nghỉ trưa ở quán cà phê mát gần bến tàu." },
        { time: "14:00", type: "checkout", title: "Lên tàu chuyến chiều về Phan Thiết rồi bắt xe về TP.HCM", location: "Cảng Phú Quý -> TP.HCM", note: "Nhớ đặt sẵn xe khách Phan Thiết – TP.HCM khớp giờ tàu cập bến." }
      ]
    },
    places: [
      { category: "spot", name: "Hòn Tranh & Lặn san hô Bãi Cạn", price: 250000, note: "Đặt ghép tour qua chủ homestay rất tiện." },
      { category: "spot", name: "Gành Hang & Hồ Vô Cực", price: 0, note: "Đi giày bám tốt, canh giờ thủy triều rút." },
      { category: "food", name: "Bò nóng Phú Quý (Hòa Thướng / Ngọc Tình)", price: 250000, note: "Thịt bò tơ mềm ngọt rất nổi tiếng." },
      { category: "food", name: "Hải sản Làng bè", price: 400000, note: "Hải sản tươi sống chọn ngay tại bè." }
    ]
  },
  {
    id: "cantho",
    name: "Cần Thơ",
    keywords: ["can tho", "mien tay"],
    arrival: {
      title: "Xuống Cần Thơ sáng · Nhà cổ, Nhận phòng 14h & Bến Ninh Kiều tối",
      summary: "Xuất phát TP.HCM ~6h30–7h, tới Cần Thơ khoảng 10h ăn đặc sản, nhận phòng 14h rồi chiều tối dạo Bến Ninh Kiều và ăn vịt nấu chao.",
      items: [
        { time: "10:00", type: "checkin", title: "Đến Cần Thơ, gửi hành lý & thăm Nhà cổ Bình Thủy", location: "Nhà cổ Bình Thủy, Cần Thơ", note: "Chạy cao tốc Trung Lương – Mỹ Thuận – Cần Thơ chỉ ~3 tiếng." },
        { time: "12:00", type: "food", title: "Ăn trưa bánh xèo củ hủ dừa & bánh cống miền Tây", location: "Bánh xèo 7 Tới / Bánh cống Cô Út", note: "Cuốn cùng rổ rau rừng siêu nhiều loại." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn & nghỉ trưa", location: "Khách sạn khu vực Ninh Kiều", note: "Nghỉ ngơi tránh nắng trưa miền Tây." },
        { time: "16:30", type: "play", title: "Dạo Bến Ninh Kiều & check-in Cầu Đi Bộ ngắm hoàng hôn", location: "Bến Ninh Kiều, Cần Thơ", note: "Gió sông Hậu mát rượi lúc chiều tà." },
        { time: "19:00", type: "night", title: "Ăn vịt nấu chao Thành Giao & dạo Chợ đêm Tây Đô", location: "Hẻm 1 Lý Tự Trọng -> Chợ đêm Tây Đô", note: "Đi ăn trước 19h kẻo hết bàn, tối dạo phố ăn chè bưởi." }
      ]
    },
    fullDays: [
      {
        id: "ct-chonoimietvuon",
        title: "Chợ nổi Cái Răng sớm, Vườn trái cây Cồn Sơn & Tối du thuyền sông Hậu",
        crowd: "high",
        hasCityEvening: true,
        summary: "Trải nghiệm trọn vẹn đặc sản sông nước Cần Thơ từ sáng tinh mơ đến buổi tối dạo phố, nghe đờn ca tài tử.",
        items: [
          { time: "05:30", type: "fullday", title: "Đi thuyền Chợ nổi Cái Răng & ăn hủ tiếu lắc trên sông", location: "Bến Ninh Kiều -> Chợ nổi Cái Răng", note: "Đi sớm 5h30 chợ mới đông thuyền buôn bán và trời mát." },
          { time: "09:00", type: "play", title: "Ghé Lò hủ tiếu truyền thống & Vườn ca cao Mười Cương", location: "Phong Điền, Cần Thơ", note: "Thử uống ca cao tươi và ăn pizza hủ tiếu." },
          { time: "12:00", type: "food", title: "Ăn trưa cá lóc nướng trui & lẩu mắm Dạ Lý", location: "Trung tâm Ninh Kiều, Cần Thơ", note: "Ăn xong quay về khách sạn ngủ bù 1–2 tiếng vì sáng dậy sớm." },
          { time: "15:00", type: "play", title: "Qua Cồn Sơn thăm vườn trái cây & xem cá lóc bay", location: "Bến đò Cô Bắc -> Cồn Sơn, Bình Thủy", note: "Tự làm bánh dân gian, hái trái cây ăn tại vườn." },
          { time: "19:30", type: "night", title: "Tối dạo phố Ninh Kiều & du thuyền nghe đờn ca tài tử sông Hậu", location: "Bến Ninh Kiều, Cần Thơ", note: "Vừa ngắm cầu Cần Thơ lên đèn vừa hóng gió sông mát rượi." }
        ]
      },
      {
        id: "ct-chill",
        title: "Thiền Viện Trúc Lâm, Chèo xuồng Phong Điền & Tối foodtour đường phố",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình miệt vườn xanh mát, yên bình, rất hợp đi cuối tuần tránh đông.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng bánh tằm bì / hủ tiếu & cà phê sáng", location: "Trung tâm Ninh Kiều", note: "Bắt đầu ngày mới thong thả." },
          { time: "09:00", type: "play", title: "Tham quan Thiền Viện Trúc Lâm Phương Nam rộng lớn", location: "Phong Điền, Cần Thơ", note: "Kiến trúc gỗ lim uy nghiêm, khuôn viên cực thoáng mát." },
          { time: "11:30", type: "food", title: "Ăn trưa tại khu du lịch sinh thái vườn cây & nghỉ võng", location: "Khu sinh thái Mỹ Khánh / Ông Đề, Phong Điền", note: "Chèo xuồng len rạch dừa nước và nằm võng nghỉ trưa rất đã." },
          { time: "16:30", type: "play", title: "Cà phê view sông Hậu ngắm chiều xuống", location: "Bến Ninh Kiều / Đường Hai Bà Trưng", note: "Ngồi chill trò chuyện đón gió chiều." },
          { time: "19:00", type: "night", title: "Foodtour nem nướng Cái Răng, ốc nướng tiêu & dạo phố đêm", location: "Quán nem nướng Thanh Vân -> Phố đi bộ Ninh Kiều", note: "Tối dạo phố ăn vặt no nê giá rất sinh viên." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bún cá / hủ tiếu Mỹ Tho & cà phê sáng", location: "Trung tâm Ninh Kiều", note: "Thong thả buổi sáng cuối tại Tây Đô." },
        { time: "09:30", type: "play", title: "Ghé Chợ Cổ Cần Thơ mua bánh tét lá cẩm, mắm, trái cây làm quà", location: "Chợ Cổ Cần Thơ (Bến Ninh Kiều)", note: "Tiện mua quà ngay cạnh bờ sông." },
        { time: "11:30", type: "checkout", title: "Kiểm tra hành lý & Trả phòng (Check-out 12h)", location: "Khách sạn của hai đứa", note: "Trả phòng đúng giờ trước 12h trưa." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa gọn rồi lên cao tốc về lại TP.HCM", location: "Ninh Kiều -> Cao tốc Cần Thơ - TP.HCM", note: "Về tới TP.HCM tầm 15h30–16h." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý lễ tân & ăn trưa lẩu cá linh / cơm niêu", location: "Trung tâm Ninh Kiều", note: "Thưởng thức thêm bữa cơm đậm vị miền Tây." },
        { time: "14:00", type: "play", title: "Ngồi cà phê máy lạnh đọc sách / nghỉ mát tránh nắng", location: "Quán cà phê đẹp trung tâm Ninh Kiều", note: "Nghỉ ngơi thoải mái trước khi lên xe." },
        { time: "16:00", type: "checkout", title: "Về lấy đồ & xuất phát về TP.HCM (chuyến 16h–17h)", location: "Khách sạn -> Bến xe Cần Thơ / Cao tốc", note: "Hành trình về mất khoảng 3 tiếng." }
      ]
    },
    places: [
      { category: "spot", name: "Chợ nổi Cái Răng", price: 150000, note: "Đi sớm 5h30 sáng mới đông vui." },
      { category: "spot", name: "Cồn Sơn (Vườn trái cây & Cá lóc bay)", price: 150000, note: "Trải nghiệm đậm chất miệt vườn." },
      { category: "food", name: "Vịt nấu chao Thành Giao & Lẩu mắm Dạ Lý", price: 250000, note: "Món ngon trứ danh Cần Thơ." },
      { category: "food", name: "Bánh xèo 7 Tới & Bánh cống Cô Út", price: 100000, note: "Rau rừng siêu nhiều, ăn rất đã." }
    ]
  }
);
