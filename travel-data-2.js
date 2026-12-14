// =========================================================
// DỮ LIỆU LỊCH TRÌNH THỰC TẾ - PHẦN 2 (8 ĐIỂM MIỀN TRUNG, MIỀN BẮC & TP.HCM)
// =========================================================

window.VN_TRAVEL_GUIDES = window.VN_TRAVEL_GUIDES || [];

window.VN_TRAVEL_GUIDES.push(
  {
    id: "danang",
    name: "Đà Nẵng",
    keywords: ["da nang", "danang"],
    arrival: {
      title: "Bay tới Đà Nẵng · Mì Quảng, Nhận phòng 14h & Biển Mỹ Khê",
      summary: "Bay sáng từ TP.HCM (~1h20): gửi hành lý sớm, ăn mì Quảng nạp sức, nhận phòng 14h rồi chiều tắm biển Mỹ Khê và tối dạo cầu sông Hàn.",
      items: [
        { time: "08:30", type: "checkin", title: "Đáp sân bay Đà Nẵng, gửi đồ & ăn sáng mì Quảng", location: "Mì Quảng Bà Mua / Ếch Bếp Trang, trung tâm Đà Nẵng", note: "Sân bay nằm ngay trong thành phố, đi 10 phút là tới khách sạn gửi vali." },
        { time: "10:15", type: "food", title: "Ngồi cà phê sáng gần sông Hàn nghỉ ngơi", location: "Đường Bạch Đằng / Trần Hưng Đạo, Đà Nẵng", note: "Thư giãn nhẹ nhàng chờ bữa trưa và giờ nhận phòng." },
        { time: "12:00", type: "food", title: "Ăn trưa bánh tráng cuốn thịt heo 2 đầu da", location: "Quán Trần / Bà Mua, Đà Nẵng", note: "Mắm nêm đậm đà, rau sống tươi ngon rất dễ ăn." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn & nghỉ trưa lấy sức", location: "Khách sạn gần biển Mỹ Khê / Sông Hàn", note: "Tắm rửa, nghỉ khoảng 1,5 tiếng cho khỏe." },
        { time: "16:30", type: "play", title: "Tắm biển Mỹ Khê & dạo bờ cát ngắm chiều xuống", location: "Bãi biển Mỹ Khê, Đà Nẵng", note: "Bãi cát mịn, sóng êm và cực kỳ sạch." },
        { time: "19:00", type: "night", title: "Ăn hải sản đường Võ Nguyên Giáp & dạo Cầu Tình Yêu", location: "Ven biển Mỹ Khê -> Cầu Rồng / Cầu Tình Yêu", note: "Nếu rơi vào tối T6, T7, CN nhớ ở lại xem Cầu Rồng phun lửa lúc 21h00." }
      ]
    },
    fullDays: [
      {
        id: "dn-bana",
        title: "Trọn ngày Bà Nà Hills & Cầu Vàng (07h30–17h, chơi hết vé)",
        crowd: "high",
        isFullDayTicket: true,
        summary: "Khai thác trọn vẹn vé Bà Nà Hills cả ngày: đi sớm chụp Cầu Vàng vắng người, ăn buffet trưa trên núi, chơi Fantasy Park rồi chiều về phố ăn tối.",
        items: [
          { time: "07:30", type: "fullday", title: "Xuất phát lên Bà Nà Hills & check-in Cầu Vàng sớm", location: "Sun World Ba Na Hills, Đà Nẵng", note: "Đi sớm trước 8h30 để chụp Cầu Vàng ít khách đoàn và trời còn trong." },
          { time: "10:00", type: "fullday", title: "Tham quan Vườn hoa Le Jardin, Hầm rượu & Làng Pháp", location: "Làng Pháp, Bà Nà Hills", note: "Không khí mát mẻ như châu Âu, mang theo áo khoác mỏng." },
          { time: "12:00", type: "food", title: "Ăn trưa buffet & nghỉ chân ngay trên đỉnh Bà Nà", location: "Nhà hàng Beer Plaza / Four Seasons, Bà Nà Hills", note: "Mua combo vé + buffet trưa tiện lợi, nghỉ ngơi ngay trên núi để chơi tiếp buổi chiều." },
          { time: "14:00", type: "fullday", title: "Vui chơi khu Fantasy Park, Tàu hỏa leo núi & Lâu đài Mặt Trăng", location: "Fantasy Park, Bà Nà Hills", note: "Chơi thả ga các trò chơi trong nhà không lo nắng mưa rồi 16h30 xuống cáp treo." },
          { time: "19:00", type: "night", title: "Về phố ăn bún chả cá, kem bơ & dạo phố đêm Sông Hàn", location: "Bún chả cá Bà Lữ -> Phố Bạch Đằng / Cầu Rồng", note: "Tối T6–CN có Cầu Rồng phun lửa, phun nước lúc 21h00 ngay đầu cầu." }
        ]
      },
      {
        id: "dn-sontra-haivan",
        title: "Bán đảo Sơn Trà, Ngũ Hành Sơn / Đèo Hải Vân & Foodtour tối né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Cung đường thiên nhiên biển núi cực thoáng, hợp đi cuối tuần né đông và có trọn buổi tối foodtour, ngắm sông Hàn.",
        items: [
          { time: "06:30", type: "play", title: "Đón bình minh biển Mỹ Khê & ăn sáng bún mắm nêm", location: "Biển Mỹ Khê -> Trung tâm Đà Nẵng", note: "Sáng sớm trời mát, ít xe cộ." },
          { time: "08:30", type: "play", title: "Chạy Bán đảo Sơn Trà, viếng Chùa Linh Ứng & Bãi Đá Obama", location: "Bán đảo Sơn Trà, Đà Nẵng", note: "Nên đi xe số cho an toàn, view nhìn toàn vịnh Đà Nẵng tuyệt đẹp." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản bình dân & về phòng nghỉ trưa", location: "Khu vực Sơn Trà / Mỹ Khê", note: "Nghỉ mát tránh nắng gắt miền Trung giữa trưa." },
          { time: "15:00", type: "play", title: "Tham quan Ngũ Hành Sơn hoặc chạy Đèo Hải Vân ngắm vịnh", location: "Ngũ Hành Sơn / Đỉnh Đèo Hải Vân", note: "Đèo Hải Vân rất thoáng và lãng mạn vào chiều cuối tuần." },
          { time: "19:00", type: "night", title: "Foodtour Chợ Cồn / Kem bơ Bắc Mỹ An & du thuyền sông Hàn", location: "Chợ Bắc Mỹ An -> Bến du thuyền Sông Hàn", note: "Ăn vặt giá sinh viên rồi lên thuyền ngắm những cây cầu lên đèn." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bún bò / bánh mì chả bò & cà phê sáng", location: "Trung tâm TP Đà Nẵng", note: "Thong thả tận hưởng buổi sáng cuối ở thành phố biển." },
        { time: "09:30", type: "play", title: "Ghé Chợ Hàn mua chả bò, mực rim me, tré Bà Đệ làm quà", location: "Chợ Hàn, Quận Hải Châu, Đà Nẵng", note: "Gần trung tâm và sân bay, mua sắm rất nhanh gọn." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng khách sạn (Check-out 12h)", location: "Khách sạn của hai đứa", note: "Kiểm tra kỹ CCCD và hành lý trước khi trả phòng." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa gọn gần Hải Châu rồi ra sân bay về TP.HCM", location: "Sân bay Quốc tế Đà Nẵng", note: "Sân bay cách trung tâm chỉ 10–15 phút chạy xe." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi vali tại lễ tân & ăn trưa cơm niêu / mì Quảng", location: "Trung tâm Quận Hải Châu", note: "Ăn trưa thoải mái không cần xách hành lý." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê máy lạnh ven sông Hàn hoặc dạo Bảo tàng Chăm", location: "Đường Bạch Đằng, Đà Nẵng", note: "Tránh nắng trưa nhẹ nhàng trước khi ra sân bay." },
        { time: "15:45", type: "checkout", title: "Về lấy hành lý & ra sân bay Đà Nẵng (bay chuyến 17h)", location: "Khách sạn -> Sân bay Đà Nẵng", note: "Nên có mặt trước giờ bay ít nhất 75–90 phút." }
      ]
    },
    places: [
      { category: "spot", name: "Bà Nà Hills & Cầu Vàng", price: 900000, note: "Nên dành trọn 1 ngày thường để đỡ xếp hàng cáp treo." },
      { category: "spot", name: "Bán đảo Sơn Trà & Chùa Linh Ứng", price: 0, note: "View biển từ trên cao cực đẹp, hợp cuối tuần." },
      { category: "spot", name: "Ngũ Hành Sơn & Đèo Hải Vân", price: 40000, note: "Hai hướng đi cảnh thiên nhiên xuất sắc." },
      { category: "food", name: "Mì Quảng & Bánh tráng cuốn thịt heo", price: 150000, note: "Đặc sản Đà Nẵng dễ ăn." },
      { category: "food", name: "Kem bơ Chợ Bắc Mỹ An & Chợ Cồn", price: 60000, note: "Thiên đường ăn vặt giá sinh viên." }
    ]
  },
  {
    id: "hoian",
    name: "Hội An, Quảng Nam",
    keywords: ["hoi an", "quang nam"],
    arrival: {
      title: "Đến Hội An · Bánh mì Phượng, Nhận phòng 14h & Phố cổ lên đèn",
      summary: "Bay tới Đà Nẵng rồi đi xe ~45 phút về Hội An: gửi đồ, ăn bánh mì Phượng, nhận phòng 14h rồi chiều tối thả hoa đăng trên sông Hoài.",
      items: [
        { time: "09:30", type: "checkin", title: "Về tới Hội An, gửi hành lý & ăn bánh mì Phượng / nước Mót", location: "Trung tâm Phố cổ Hội An", note: "Từ sân bay Đà Nẵng đi xe ghép/Grab về Hội An mất khoảng 45 phút." },
        { time: "11:30", type: "food", title: "Ăn trưa cơm gà Bà Buội / Cao lầu gần phố cổ", location: "Đường Phan Châu Trinh, Hội An", note: "Đi ăn trước 12h để đỡ phải đợi bàn." },
        { time: "14:00", type: "checkin", title: "Nhận phòng homestay / villa & nghỉ mát tránh nắng", location: "Homestay của hai đứa", note: "Trưa ở Hội An khá nắng, nghỉ ngơi tới 15h30 đi dạo là đẹp nhất." },
        { time: "16:00", type: "play", title: "Dạo Phố cổ, Chùa Cầu & lên cà phê tầng thượng Faifo", location: "Đường Trần Phú, Phố cổ Hội An", note: "Chụp ảnh nắng chiều phủ lên mái ngói vàng siêu thơ." },
        { time: "19:00", type: "night", title: "Đi thuyền thả hoa đăng sông Hoài & dạo Chợ đêm Nguyễn Hoàng", location: "Sông Hoài -> Chợ đêm Hội An", note: "Ăn thêm tào phớ, chè bắp và thịt xiên nướng phố cổ." }
      ]
    },
    fullDays: [
      {
        id: "ha-rungdua",
        title: "Rừng Dừa Bảy Mẫu, Biển An Bàng & Tối dạo phố đèn lồng",
        crowd: "high",
        hasCityEvening: true,
        summary: "Sáng đi thuyền thúng vui nhộn ở Rừng Dừa, trưa nghỉ mát, chiều tắm biển An Bàng và tối quay lại phố cổ ăn đặc sản.",
        items: [
          { time: "08:00", type: "play", title: "Đi thuyền thúng & xem múa thúng Rừng Dừa Bảy Mẫu", location: "Rừng Dừa Bảy Mẫu, Cẩm Thanh, Hội An", note: "Đi buổi sáng nắng nhẹ, mát mẻ và ít đông hơn chiều." },
          { time: "11:30", type: "food", title: "Ăn trưa bánh đập hến xào Cẩm Nam & về phòng nghỉ trưa", location: "Khu Cẩm Nam, Hội An", note: "Món ăn dân dã giòn tan rất đặc trưng Hội An." },
          { time: "15:30", type: "play", title: "Tắm biển & ngồi beach bar ngắm chiều tại Biển An Bàng", location: "Bãi biển An Bàng, Hội An", note: "Nhiều quán phong cách boho siêu xinh ngay trên bãi cát." },
          { time: "19:00", type: "night", title: "Tối dạo quanh phố cổ, ăn bánh bao bánh vạc & hoành thánh chiên", location: "Nhà hàng Hoa Hồng Trắng -> Phố cổ Hội An", note: "Đi dạo hóng gió dọc bờ sông Hoài rực rỡ đèn lồng." }
        ]
      },
      {
        id: "ha-chill",
        title: "Phố cổ sáng sớm vắng người, Đạp xe Trà Quế & Làng gốm né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình chuẩn né đông dịp cuối tuần: chụp phố cổ lúc 7h sáng cực vắng, đạp xe đồng lúa xanh mướt và tối ăn sân vườn yên tĩnh.",
        items: [
          { time: "06:45", type: "play", title: "Dạo Phố cổ sáng sớm chụp ảnh vắng người & ăn cao lầu sáng", location: "Phố cổ Hội An", note: "Bí kíp né đông cuối tuần: trước 8h phố cực kỳ yên bình, nắng vàng đẹp." },
          { time: "08:45", type: "play", title: "Đạp xe Làng rau Trà Quế & ngồi cà phê giữa đồng lúa", location: "Làng rau Trà Quế - Cẩm Châu, Hội An", note: "Gió đồng mát rượi, check-in quán cà phê Roving Chillhouse / Lò Gạch Cũ." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản bình dị ven biển & nghỉ trưa", location: "Khu An Bàng / Cẩm An", note: "Nghỉ trưa thoải mái tại homestay." },
          { time: "15:30", type: "play", title: "Tự tay nặn gốm tại Làng gốm Thanh Hà", location: "Làng gốm Thanh Hà, Hội An", note: "Trải nghiệm dễ thương cho hai đứa, ít xô bồ hơn phố cổ." },
          { time: "19:00", type: "night", title: "Ăn tối nhà hàng sân vườn Cẩm Châu & dạo phố đêm nhẹ nhàng", location: "Khu Cẩm Châu, Hội An", note: "Không gian ấm cúng, không phải chen chúc tối cuối tuần." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng mì Quảng Ông Hai & uống cà phê sáng yên tĩnh", location: "Trung tâm Hội An", note: "Ngồi nhâm nhi buổi sáng chậm rãi đặc trưng Hội An." },
        { time: "09:30", type: "play", title: "Mua bánh đậu xanh nhân thịt, đèn lồng gấp gọn làm quà", location: "Chợ Hội An / Phố cổ", note: "Tiện gói gọn vào vali trước khi rời phòng." },
        { time: "11:30", type: "checkout", title: "Kiểm tra hành lý & Trả phòng (Check-out 12h)", location: "Homestay / Villa", note: "Đặt trước xe đưa ra sân bay Đà Nẵng (~45 phút chạy)." }
      ],
      leaveNoon: [
        { time: "12:15", type: "checkout", title: "Ăn trưa nhẹ rồi đi xe thẳng ra sân bay Đà Nẵng về TP.HCM", location: "Hội An -> Sân bay Đà Nẵng", note: "Trừ hao 45 phút di chuyển + 90 phút làm thủ tục sân bay." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & ăn trưa cơm gà / bánh xèo giòn", location: "Trung tâm Hội An", note: "Ăn trưa thoải mái không phải mang theo vali." },
        { time: "13:45", type: "play", title: "Ngồi quán trà thảo mộc Reaching Out / cà phê máy lạnh đọc sách", location: "Đường Trần Phú, Hội An", note: "Không gian yên tĩnh mát mẻ tránh nắng chiều." },
        { time: "15:00", type: "checkout", title: "Quay lại lấy vali & đi xe ra sân bay Đà Nẵng (bay 17h–18h)", location: "Hội An -> Sân bay Đà Nẵng", note: "Chủ động đi sớm 15 phút để tránh kẹt nhẹ giờ tan tầm." }
      ]
    },
    places: [
      { category: "spot", name: "Phố cổ Hội An & Chùa Cầu", price: 80000, note: "Đẹp nhất 7h sáng (rất vắng) và sau 17h30 lên đèn." },
      { category: "spot", name: "Rừng Dừa Bảy Mẫu", price: 150000, note: "Đi buổi sáng trời mát." },
      { category: "spot", name: "Biển An Bàng & Làng rau Trà Quế", price: 0, note: "Rất thoáng và chill dịp cuối tuần." },
      { category: "food", name: "Cơm gà Bà Buội, Cao lầu & Bánh mì Phượng", price: 120000, note: "Bộ 3 món nhất định phải thử." }
    ]
  },
  {
    id: "quynhon",
    name: "Quy Nhơn, Bình Định",
    keywords: ["quy nhon", "binh dinh", "ky co", "eo gio"],
    arrival: {
      title: "Đến Quy Nhơn · Bánh hỏi cháo lòng, Nhận phòng 14h & Surf Bar",
      summary: "Tới Quy Nhơn sáng sớm (xe đêm ~6h30 hoặc bay sáng): gửi đồ, ăn bánh hỏi cháo lòng, nhận phòng 14h rồi chiều Ghềnh Ráng và tối ăn bánh xèo tôm nhảy.",
      items: [
        { time: "07:00", type: "checkin", title: "Đến Quy Nhơn, gửi hành lý & ăn sáng bánh hỏi cháo lòng", location: "Bánh hỏi cháo lòng Mẫn / Hồng Thanh, Quy Nhơn", note: "Món sáng trứ danh Bình Định ăn cực kỳ ấm bụng sau chuyến đi." },
        { time: "09:00", type: "food", title: "Cà phê sáng ngắm biển dọc đường Xuân Diệu", location: "Đường Xuân Diệu, Quy Nhơn", note: "Ngồi hóng gió biển nhẹ nhàng chờ giờ ăn trưa." },
        { time: "12:00", type: "food", title: "Ăn trưa bún chả cá Phượng Tèo gần trung tâm", location: "Bún chả cá Phượng Tèo / Ngọc Liên", note: "Chả cá dai thơm ăn kèm ớt rim đặc trưng." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn & nghỉ trưa", location: "Khách sạn khu trung tâm / Xuân Diệu", note: "Nghỉ khoảng 1,5 tiếng cho khỏe rồi mới đi chơi chiều." },
        { time: "16:00", type: "play", title: "Tham quan Ghềnh Ráng Tiên Sa, Bãi Đá Trứng & cà phê Surf Bar", location: "Ghềnh Ráng -> Bãi biển Xuân Diệu", note: "Ngồi Surf Bar ngay trên bãi cát ngắm hoàng hôn cực lãng mạn." },
        { time: "19:00", type: "night", title: "Ăn bánh xèo tôm nhảy Gia Vỹ & dạo phố ẩm thực Ngô Văn Sở", location: "Bánh xèo Gia Vỹ -> Phố Ngô Văn Sở, Quy Nhơn", note: "Thử thêm chè Nhớ và bánh tráng kẹp giá rất dễ chịu." }
      ]
    },
    fullDays: [
      {
        id: "qn-kyco",
        title: "Trọn ngày bán đảo Phương Mai: Kỳ Co, Lặn san hô & Eo Gió",
        crowd: "high",
        isFullDayTicket: true,
        hasCityEvening: true,
        summary: "Gom trọn cụm Nhơn Lý (cách trung tâm ~25km) đi liền mạch từ sáng đến chiều: tắm biển Kỳ Co, ăn hải sản Làng Chài, chiều chụp Eo Gió rồi tối về phố ăn ốc.",
        items: [
          { time: "07:30", type: "fullday", title: "Xuất phát sang Nhơn Lý, đi cano tắm biển Kỳ Co & lặn san hô", location: "Bãi Kỳ Co - Bãi Dứa, Nhơn Lý, Quy Nhơn", note: "Nước biển xanh ngọc cực trong, mang đồ bơi và kem chống nắng." },
          { time: "12:00", type: "food", title: "Ăn trưa hải sản tươi tại Làng chài Nhơn Lý & nghỉ võng mát", location: "Làng chài Nhơn Lý, Quy Nhơn", note: "Ăn xong nằm võng nghỉ trưa ngay quán cho đỡ nắng trước khi đi Eo Gió." },
          { time: "14:45", type: "fullday", title: "Check-in Eo Gió & viếng Tịnh xá Ngọc Hòa", location: "Eo Gió, Nhơn Lý, Quy Nhơn", note: "Đi tầm 15h nắng xiên góc chụp con đường ven vách đá siêu đẹp." },
          { time: "19:00", type: "night", title: "Về phố ăn ốc đường Ngọc Hân Công Chúa & dạo biển đêm Xuân Diệu", location: "Đường Ngọc Hân Công Chúa -> Quảng trường Quy Nhơn", note: "Thiên đường ốc tươi giá sinh viên, tối dạo công viên biển gió mát." }
        ]
      },
      {
        id: "qn-chill",
        title: "Đảo Hòn Khô, Đồi cát Phương Mai & Khu dã ngoại Trung Lương né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Ít đông hơn Kỳ Co rất nhiều, phù hợp đi cuối tuần T7/CN, tối về trung tâm ăn uống và dạo phố.",
        items: [
          { time: "07:30", type: "play", title: "Check-in Đồi cát Phương Mai sáng sớm trời mát", location: "Đồi cát Phương Mai, Quy Nhơn", note: "Cát trắng mênh mông, đi sáng sớm chưa nóng chân." },
          { time: "09:00", type: "play", title: "Đi thuyền sang Hòn Khô lặn san hô gần bờ & check-in cầu gỗ", location: "Làng chài Nhơn Hải - Đảo Hòn Khô", note: "Nước trong vắt, có con đường giữa biển khi thủy triều rút." },
          { time: "12:00", type: "food", title: "Ăn trưa bánh xèo mực Nhơn Hải / gà chỉ vườn cây & nghỉ mát", location: "Nhơn Hải / Tuyến Quy Nhơn - Sông Cầu", note: "Rất mát mẻ và yên bình." },
          { time: "15:30", type: "play", title: "Ghé Tháp Đôi & Khu dã ngoại Trung Lương đón gió chiều", location: "Khu dã ngoại Trung Lương, Bình Định", note: "Thung lũng hướng biển rộng rãi, cực chill cho cặp đôi." },
          { time: "19:00", type: "night", title: "Ăn nem nướng / hải sản bờ biển & dạo Chợ đêm Quy Nhơn", location: "Đường Xuân Diệu -> Chợ đêm Quy Nhơn", note: "Buổi tối nhẹ nhàng, đồ ăn ngon và rẻ." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bún tôm Châu Trúc / phở khô & cà phê sáng", location: "Trung tâm TP Quy Nhơn", note: "Ăn gọn ngay trung tâm." },
        { time: "09:30", type: "play", title: "Mua đặc sản bánh ít lá gai, nem chợ Huyện, mực ngào làm quà", location: "Cửa hàng đặc sản Thanh Liêm / Chợ Đầm Quy Nhơn", note: "Đóng hộp sẵn rất tiện mang lên xe/máy bay." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng khách sạn (Check-out 12h)", location: "Khách sạn của hai đứa", note: "Sân bay Phù Cát cách trung tâm ~35km (mất ~45 phút)." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa cơm nhà rồi ra sân bay Phù Cát / bến xe về TP.HCM", location: "Trung tâm Quy Nhơn -> Sân bay Phù Cát", note: "Nhớ trừ hao 45–50 phút di chuyển ra sân bay." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & ăn trưa cơm gà / lẩu cua", location: "Trung tâm TP Quy Nhơn", note: "Ăn trưa thong thả tránh nắng." },
        { time: "13:45", type: "play", title: "Ngồi cà phê máy lạnh (Adiuvat / Marina Coffee) nghỉ ngơi", location: "Trung tâm TP Quy Nhơn", note: "Quán rộng đẹp, mát mẻ chờ giờ ra sân bay/xe." },
        { time: "15:15", type: "checkout", title: "Về lấy vali & di chuyển ra sân bay Phù Cát / bến xe (chuyến 16h30–17h30)", location: "Khách sạn -> Sân bay Phù Cát", note: "Có xe bus sân bay đón ngay số 01 Nguyễn Tất Thành rất tiện." }
      ]
    },
    places: [
      { category: "spot", name: "Biển Kỳ Co & Eo Gió", price: 250000, note: "Đi trọn 1 ngày tuyến Nhơn Lý cho đỡ chạy đi chạy lại." },
      { category: "spot", name: "Đảo Hòn Khô & Khu dã ngoại Trung Lương", price: 150000, note: "Ít đông hơn Kỳ Co, hợp cuối tuần." },
      { category: "food", name: "Bánh xèo tôm nhảy Gia Vỹ", price: 120000, note: "Tôm tươi, vỏ bánh giòn rụm." },
      { category: "food", name: "Bánh hỏi cháo lòng & Bún chả cá Quy Nhơn", price: 80000, note: "Bữa sáng chuẩn người Bình Định." }
    ]
  },
  {
    id: "hue",
    name: "Huế, Thừa Thiên Huế",
    keywords: ["hue", "thua thien hue", "co do"],
    arrival: {
      title: "Đến Huế · Bún bò, Cà phê muối, Nhận phòng 14h & Sông Hương tối",
      summary: "Bay sáng từ TP.HCM ra Phú Bài: gửi đồ, thưởng thức bún bò Huế và cà phê muối chính gốc, nhận phòng 14h rồi chiều thăm Chùa Thiên Mụ và ăn chè Hẻm.",
      items: [
        { time: "08:30", type: "checkin", title: "Tới Huế, gửi hành lý & ăn bún bò Huế + cà phê muối", location: "Bún bò Bà Tuyết -> Cà phê muối 142 Đặng Thái Thân / Nguyễn Lương Bằng", note: "Sân bay Phú Bài cách trung tâm ~25 phút; mở đầu chuyến đi bằng 2 đặc sản đỉnh nhất Huế." },
        { time: "11:30", type: "food", title: "Ăn trưa cơm hến / bún hến Cồn Hến", location: "Cồn Hến, TP Huế", note: "Đậm vị Huế, giá siêu rẻ, ăn xong về nhận phòng." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn & nghỉ trưa", location: "Khách sạn khu trung tâm TP Huế", note: "Nghỉ mát tránh nắng trưa miền Trung." },
        { time: "15:45", type: "play", title: "Thăm Chùa Thiên Mụ, ăn đậu hũ nóng & dạo cầu gỗ lim sông Hương", location: "Chùa Thiên Mụ -> Phố đi bộ gỗ lim", note: "Ngồi ăn chén đậu hũ gừng trước cổng chùa ngắm sông Hương cực thơ." },
        { time: "19:00", type: "night", title: "Ăn bánh bèo nậm lọc Bà Đỏ, chè Hẻm & dạo phố đêm Cầu Trường Tiền", location: "Quán Bà Đỏ -> Chè Hẻm Hùng Vương -> Phố đi bộ Nguyễn Đình Chiểu", note: "Thử món chè bột lọc heo quay độc lạ và ngắm cầu Trường Tiền đổi màu." }
      ]
    },
    fullDays: [
      {
        id: "hue-disan",
        title: "Trọn ngày di sản cố đô: Đại Nội, Lăng Khải Định & Tối sông Hương",
        crowd: "high",
        isFullDayTicket: true,
        hasCityEvening: true,
        summary: "Dùng vé combo tuyến Đại Nội + 2 Lăng cho tiết kiệm, đi Đại Nội buổi sáng nắng dịu và tối dạo phố, nghe ca Huế.",
        items: [
          { time: "07:30", type: "fullday", title: "Tham quan Đại Nội Huế (Hoàng Thành) buổi sáng mát trời", location: "Hoàng Thành Huế", note: "Khuôn viên rất rộng (~2,5–3 tiếng), mang nón/dù và giày êm chân." },
          { time: "11:30", type: "food", title: "Ăn trưa bánh khoái, nem lụi & về phòng nghỉ trưa", location: "Quán Hạnh / Tài Phú, Huế", note: "Nước lèo chấm nem lụi béo bùi; nghỉ trưa nạp sức cho buổi chiều." },
          { time: "14:30", type: "fullday", title: "Tham quan Lăng Khải Định & Lăng Tự Đức", location: "Lăng Khải Định - Lăng Tự Đức, Huế", note: "Kiến trúc tinh xảo tuyệt đẹp, ánh nắng chiều chụp ảnh cực cổ điển." },
          { time: "19:00", type: "night", title: "Ăn cơm niêu Huế & dạo Phố Tây / nghe ca Huế trên sông Hương", location: "Cơm niêu Chạn -> Bến Tòa Khâm, Sông Hương", note: "Tối dạo quanh trung tâm Huế rất bình yên và thơ mộng." }
        ]
      },
      {
        id: "hue-tamgiang",
        title: "Làng Hương, Đồi Vọng Cảnh & Hoàng hôn Đầm Chuồn (Phá Tam Giang) né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Không gian thiên nhiên sông nước rộng lớn, tránh đông dịp cuối tuần và có bữa tối dạo phố ẩm thực cố đô.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng bánh canh Nam Phổ & check-in Trường Quốc Học Huế", location: "Đường Lê Lợi, TP Huế", note: "Con đường rợp bóng cây xanh bên sông Hương." },
          { time: "09:30", type: "play", title: "Check-in Làng Hương Thủy Xuân & ngắm sông từ Đồi Vọng Cảnh", location: "Thủy Xuân - Đồi Vọng Cảnh, Huế", note: "Hai điểm nằm gần nhau, khung cảnh khúc uốn sông Hương cực kỳ yên bình." },
          { time: "12:00", type: "food", title: "Ăn trưa cơm chay Huế thanh tịnh & nghỉ mát", location: "Quán chay Liên Hoa / Bồ Đề, Huế", note: "Ẩm thực chay ở Huế cực kỳ tinh tế và ngon miệng." },
          { time: "15:30", type: "play", title: "Đi Đầm Chuồn (Phá Tam Giang) đón hoàng hôn & ăn bánh xèo cá kình", location: "Đầm Chuồn, Phú Vang, Huế", note: "Mặt đầm mênh mông phản chiếu hoàng hôn đẹp xuất sắc, rất thoáng cuối tuần." },
          { time: "19:30", type: "night", title: "Về trung tâm dạo đêm ăn bánh ép, uống trà chanh bên sông", location: "Phố đi bộ Nguyễn Đình Chiểu, Huế", note: "Món bánh ép Huế giòn dai ăn vặt buổi tối cực cuốn." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng bún bò / bánh mì Trường Tiền & cà phê muối lần cuối", location: "Trung tâm TP Huế", note: "Thưởng thức thêm ly cà phê muối đúng điệu trước khi về." },
        { time: "09:30", type: "play", title: "Ghé Chợ Đông Ba mua mè xửng, tôm chua, trà cung đình làm quà", location: "Chợ Đông Ba, Huế", note: "Nhớ hỏi giá nhẹ nhàng và gói kỹ nếu mua tôm chua mang máy bay." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng khách sạn (Check-out 12h)", location: "Khách sạn của hai đứa", note: "Từ trung tâm ra sân bay Phú Bài mất khoảng 25–30 phút." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa nhẹ gần trung tâm rồi ra sân bay Phú Bài về TP.HCM", location: "TP Huế -> Sân bay Phú Bài", note: "Chủ động có mặt tại sân bay trước giờ bay 90 phút." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi vali tại lễ tân & ăn trưa bánh ướt thịt nướng Kim Long", location: "Trung tâm TP Huế", note: "Món ngon đặc trưng khó tìm ở nơi khác." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê cổ Tiệm cà phê Tụi Mình / Chiều ngắm phố", location: "Trung tâm TP Huế", note: "Không gian vintage mát mẻ, nghỉ ngơi chờ giờ ra sân bay." },
        { time: "15:30", type: "checkout", title: "Về lấy hành lý & ra sân bay Phú Bài (bay chuyến 17h)", location: "Khách sạn -> Sân bay Phú Bài", note: "Đường ra sân bay khá thoáng và dễ đi." }
      ]
    },
    places: [
      { category: "spot", name: "Đại Nội Huế & Lăng Khải Định / Tự Đức", price: 200000, note: "Mua vé combo tuyến Đại Nội + Lăng sẽ tiết kiệm hơn." },
      { category: "spot", name: "Đầm Chuồn (Phá Tam Giang) & Đồi Vọng Cảnh", price: 0, note: "Ngắm hoàng hôn siêu đẹp và thoáng cuối tuần." },
      { category: "food", name: "Bún bò Huế, Cơm hến & Bánh bèo nậm lọc", price: 70000, note: "Đậm vị cố đô, giá rất dễ chịu." },
      { category: "food", name: "Cà phê muối & Chè Hẻm Huế", price: 50000, note: "Hai món nhất định phải thử." }
    ]
  },
  {
    id: "sapa",
    name: "Sa Pa, Lào Cai",
    keywords: ["sapa", "sa pa", "lao cai", "fansipan"],
    arrival: {
      title: "Đến Sa Pa (6h30–7h) · Cà phê núi, Nhận phòng 14h & Lẩu cá hồi",
      summary: "Xe cabin từ Hà Nội lên Sa Pa sáng sớm: gửi đồ, ăn sáng nóng hổi + cà phê ngắm mây, nhận phòng 14h ngủ bù rồi tối ăn lẩu cá hồi dạo Nhà thờ Đá.",
      items: [
        { time: "06:30", type: "checkin", title: "Tới thị xã Sa Pa, gửi hành lý & ăn sáng phở / cốn sủi nóng", location: "Cốn sủi Ông Há, trung tâm Sa Pa", note: "Xe giường nằm cabin thường tới rất sớm; gửi đồ khách sạn rồi đi ăn cho ấm người." },
        { time: "08:30", type: "food", title: "Ngồi cà phê ngắm thung lũng Mường Hoa & tàu leo núi", location: "Viettrekking Coffee / Coong Cafe, Sa Pa", note: "View núi rừng cực hùng vĩ, ngồi nghỉ lấy sức chờ nhận phòng." },
        { time: "12:00", type: "food", title: "Ăn trưa cơm lam thịt nướng gần trung tâm", location: "Trung tâm thị xã Sa Pa", note: "Ăn gần khách sạn để tiện quay về nhận phòng lúc 14h." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn / homestay & ngủ bù 1–2 tiếng", location: "Khách sạn / Homestay của hai đứa", note: "Nghỉ ngơi giữ sức vì đường núi và thời tiết lạnh dễ mệt." },
        { time: "16:30", type: "play", title: "Dạo Hồ Sa Pa & chụp ảnh Nhà thờ Đá trong sương chiều", location: "Hồ Sa Pa -> Quảng trường Nhà thờ Đá", note: "Di chuyển ngay trong trung tâm, không khí cực lãng mạn." },
        { time: "19:00", type: "night", title: "Ăn lẩu cá hồi / cá tầm tươi & dạo Chợ đêm ăn đồ nướng", location: "Nhà hàng cá hồi trung tâm -> Chợ đêm Sa Pa", note: "Ăn kèm rau cải mèo ngọt lịm, thử thêm xiên nướng và hạt dẻ nóng." }
      ]
    },
    fullDays: [
      {
        id: "sp-fansipan",
        title: "Trọn ngày chinh phục đỉnh Fansipan, Bản Mây & Tối dạo phố sương",
        crowd: "high",
        isFullDayTicket: true,
        hasCityEvening: true,
        summary: "Đi trọn vẹn tuyến Fansipan từ sáng đến chiều không vội vàng: đi tàu hỏa Mường Hoa, ăn buffet ấm áp trên núi, chiều thăm Bản Mây rồi tối ăn lẩu gà đen.",
        items: [
          { time: "08:00", type: "fullday", title: "Đi tàu hỏa leo núi Mường Hoa & cáp treo lên đỉnh Fansipan", location: "Sun Plaza -> Sun World Fansipan Legend", note: "Mang áo giữ nhiệt, mũ len; ưu tiên đi ngày thường để đỡ xếp hàng cáp treo." },
          { time: "10:00", type: "fullday", title: "Check-in Cột cờ Nóc nhà Đông Dương (3.143m) & Quần thể tâm linh", location: "Đỉnh Fansipan, Sa Pa", note: "Đi chậm hít thở đều vì trên cao không khí loãng và lạnh." },
          { time: "12:15", type: "food", title: "Ăn trưa buffet nóng hổi & nghỉ ấm tại nhà hàng Fansipan", location: "Nhà hàng Vân Sam / Hải Cảng, Fansipan", note: "Ăn ngay trong khu vực ga cáp treo rất ấm và tiện." },
          { time: "14:30", type: "fullday", title: "Xuống ga thăm Bản Mây & đồi hoa tím dưới chân núi", location: "Bản Mây, Ga đi cáp treo Fansipan", note: "Chụp ảnh nhà gỗ các dân tộc vùng cao rồi về lại thị xã nghỉ ngơi." },
          { time: "19:00", type: "night", title: "Ăn lẩu gà đen / đồ nướng Sa Pa & dạo phố Cầu Mây về đêm", location: "Phố Cầu Mây, Thị xã Sa Pa", note: "Trời lạnh ăn lẩu gà đen và uống chút rượu táo mèo rất ấm bụng." }
        ]
      },
      {
        id: "sp-tavan-chill",
        title: "Bản Tả Van yên bình, Đèo Ô Quy Hồ & Tắm lá thuốc Dao Đỏ né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Tránh cảnh đông đúc ở Bản Cát Cát dịp cuối tuần bằng tuyến Tả Van xanh mướt và buổi tối ngâm lá thuốc Dao Đỏ siêu thư giãn.",
        items: [
          { time: "08:00", type: "play", title: "Dạo Bản Tả Van & cà phê ngắm ruộng bậc thang Mường Hoa", location: "Bản Tả Van, Sa Pa", note: "Yên tĩnh, không xô bồ như trung tâm, cực hợp cuối tuần." },
          { time: "12:00", type: "food", title: "Ăn trưa cơm bản nướng view ruộng bậc thang", location: "Quán ăn tại Bản Tả Van / Lao Chải", note: "Vừa ăn vừa ngắm núi non cực kỳ dễ chịu." },
          { time: "15:00", type: "play", title: "Check-in Thác Bạc & ngắm hoàng hôn Cổng Trời Ô Quy Hồ", location: "Đèo Ô Quy Hồ, Sa Pa", note: "Tứ đại đỉnh đèo Tây Bắc, săn mây chiều cực đẹp." },
          { time: "18:00", type: "play", title: "Tắm lá thuốc người Dao Đỏ & massage chân hồi sức", location: "Lá Dao Spa / Bản Tả Phìn / Trung tâm Sa Pa", note: "Ngâm bồn gỗ lá thuốc nóng hổi giúp hết sạch mỏi chân." },
          { time: "20:00", type: "night", title: "Ăn tối ấm cúng & ngồi cà phê đêm trung tâm Sa Pa", location: "Khu vực Hồ Sa Pa / Phố Cầu Mây", note: "Buổi tối thư thái trong màn sương lạnh." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng phở / bánh cuốn nóng & cà phê trung tâm", location: "Trung tâm thị xã Sa Pa", note: "Sáng cuối nhẹ nhàng ngay gần chỗ ở." },
        { time: "09:30", type: "play", title: "Ghé Chợ Sa Pa mua thịt trâu gác bếp, hạt dẻ, táo mèo làm quà", location: "Chợ Sa Pa", note: "Nhờ người bán hút chân không thịt trâu gác bếp để mang đi xa." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng khách sạn (Check-out 12h)", location: "Khách sạn / Homestay", note: "Xe cabin về Hà Nội thường có chuyến 13h30 và 16h00." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa gọn rồi lên xe cabin chuyến 13h30 về Hà Nội / sân bay Nội Bài", location: "Bến xe / Văn phòng xe Sa Pa", note: "Về tới Nội Bài khoảng 19h00, khớp chuyến bay tối về TP.HCM." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & ăn trưa lẩu / cơm niêu nóng", location: "Trung tâm Sa Pa", note: "Ăn no nê trước khi đi chặng đường dài." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê view núi ấm áp hoặc check-in Moana gần trung tâm", location: "Moana Sapa / Cà phê Cầu Mây", note: "Chỉ cách trung tâm 5 phút, dễ canh giờ quay lại lấy đồ." },
        { time: "15:45", type: "checkout", title: "Quay lại lấy vali & lên xe cabin chuyến 16h–16h30 về Hà Nội", location: "Khách sạn -> Văn phòng xe Sa Pa", note: "Chủ động đặt vé xe có điểm trả trực tiếp tại sân bay Nội Bài nếu bay thẳng." }
      ]
    },
    places: [
      { category: "spot", name: "Đỉnh Fansipan & Tàu hỏa Mường Hoa", price: 850000, note: "Đi trọn ngày thường cho vắng, nhớ xem dự báo thời tiết." },
      { category: "spot", name: "Bản Tả Van & Đèo Ô Quy Hồ", price: 75000, note: "Yên bình, hợp đi cuối tuần né đông." },
      { category: "food", name: "Lẩu cá hồi / cá tầm & Lẩu gà đen", price: 450000, note: "Ăn kèm rau cải mèo cực hợp trời lạnh." },
      { category: "food", name: "Cốn sủi Ông Há & Đồ nướng chợ đêm", price: 150000, note: "Đặc sản đường phố ấm bụng." }
    ]
  },
  {
    id: "ninhbinh",
    name: "Ninh Bình",
    keywords: ["ninh binh", "trang an", "tam coc", "hang mua"],
    arrival: {
      title: "Đến Ninh Bình · Đạp xe đồng lúa, Nhận phòng 14h & Hang Múa hoàng hôn",
      summary: "Từ Hà Nội xuống Ninh Bình (~2 tiếng): gửi đồ homestay, thăm Tuyệt Tịnh Cốc, ăn dê núi, nhận phòng 14h rồi chiều leo Hang Múa và tối dạo Phố cổ Hoa Lư.",
      items: [
        { time: "09:00", type: "checkin", title: "Tới Ninh Bình, gửi hành lý & thăm Tuyệt Tịnh Cốc (Động Am Tiên)", location: "Động Am Tiên, Hoa Lư, Ninh Bình", note: "Xe limousine từ Hà Nội xuống mất ~2 tiếng; hồ nước xanh ngọc rất thoáng." },
        { time: "12:00", type: "food", title: "Ăn trưa thịt dê tái chanh & cơm cháy sốt dê", location: "Nhà hàng dê núi Chính Thư / Đức Dê, Ninh Bình", note: "Đặc sản nổi tiếng nhất Ninh Bình, ăn xong về nhận phòng." },
        { time: "14:00", type: "checkin", title: "Nhận phòng homestay view núi đá & nghỉ trưa", location: "Homestay khu Tam Cốc / Tràng An", note: "Nghỉ khoảng 1,5 tiếng cho khỏe chân trước khi leo núi." },
        { time: "15:45", type: "play", title: "Leo 500 bậc đá Hang Múa đón hoàng hôn đỉnh Ngọa Long", location: "Hang Múa, Hoa Lư, Ninh Bình", note: "Mang giày thể thao và nước suối, view nhìn toàn cảnh Tam Cốc cực mãn nhãn." },
        { time: "19:00", type: "night", title: "Dạo Phố cổ Hoa Lư lên đèn, ăn vặt & chụp ảnh Tháp Bạc", location: "Phố cổ Hoa Lư, TP Ninh Bình", note: "Vào cửa miễn phí, buổi tối đèn lồng phản chiếu mặt hồ rất đẹp." }
      ]
    },
    fullDays: [
      {
        id: "nb-trangan",
        title: "Trọn ngày danh thắng Tràng An (đi đò 3 tiếng) & Quần thể Chùa Bái Đính",
        crowd: "high",
        isFullDayTicket: true,
        hasCityEvening: true,
        summary: "Gom trọn 2 điểm lớn nhất Ninh Bình: đi đò Tràng An buổi sáng mát trời (tuyến 2 hoặc 3), ăn trưa nghỉ mát rồi chiều thăm Chùa Bái Đính bằng xe điện.",
        items: [
          { time: "07:30", type: "fullday", title: "Đi đò khám phá danh thắng Tràng An (chọn Tuyến 2 hoặc Tuyến 3)", location: "Bến thuyền Tràng An, Ninh Bình", note: "Hành trình đò kéo dài ~3 tiếng, đi sớm trước 8h nắng dịu và không phải đợi bến." },
          { time: "11:30", type: "food", title: "Ăn trưa nhà hàng vườn gần Tràng An & nghỉ mát", location: "Khu vực Tràng An - Hoa Lư", note: "Nghỉ trưa thoải mái sau buổi sáng đi đò ngoài trời." },
          { time: "14:30", type: "fullday", title: "Tham quan Quần thể Chùa Bái Đính (đi xe điện đỡ mệt)", location: "Chùa Bái Đính, Gia Viễn, Ninh Bình", note: "Khuôn viên rất rộng, ở lại tới lúc chùa lên đèn chiều tối cực kỳ uy nghiêm." },
          { time: "19:00", type: "night", title: "Về TP Ninh Bình ăn lẩu dê / ốc núi & dạo phố đêm", location: "Trung tâm TP Ninh Bình", note: "Thưởng thức bữa tối nóng hổi rồi về homestay nghỉ ngơi." }
        ]
      },
      {
        id: "nb-vanlong-chill",
        title: "Thuyền Tam Cốc, Đầm Vân Long hoang sơ & Chill đồng quê né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Đầm Vân Long là lựa chọn số 1 để né đám đông cuối tuần, khung cảnh sơn thủy cực kỳ yên bình.",
        items: [
          { time: "07:30", type: "food", title: "Ăn sáng bún chả quạt / miến lươn & cà phê đồng lúa", location: "Khu Tam Cốc / TP Ninh Bình", note: "Món ăn sáng địa phương rất ngon và rẻ." },
          { time: "08:30", type: "play", title: "Đi thuyền Tam Cốc – Chùa Bích Động & đạp xe làng quê", location: "Bến thuyền Tam Cốc, Hoa Lư", note: "Cảnh sông núi uốn lượn hai bên đồng lúa rất thơ." },
          { time: "12:00", type: "food", title: "Ăn trưa cơm nhà & nghỉ trưa tại homestay", location: "Khu Tam Cốc", note: "Nghỉ ngơi tránh nắng gắt giữa trưa." },
          { time: "15:00", type: "play", title: "Ngồi thuyền nan Đầm Vân Long ngắm núi đá & chim cò về tổ", location: "Khu bảo tồn Đầm Vân Long, Gia Viễn", note: "Mặt nước phẳng như gương, cực kỳ yên tĩnh kể cả T7/CN." },
          { time: "19:00", type: "night", title: "Ăn tối nhà hàng ấm cúng khu Tam Cốc & ngồi cà phê ngắm sao", location: "Phố Tam Cốc, Ninh Bình", note: "Không gian đồng quê thoáng đãng, có nhiều quán ăn và pub nhẹ." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "play", title: "Đạp xe sáng sớm hít thở không khí đồng quê & ăn sáng", location: "Khu homestay Tam Cốc / Tràng An", note: "Buổi sáng ở Ninh Bình cực kỳ trong lành." },
        { time: "09:45", type: "play", title: "Mua cơm cháy Ninh Bình, mắm tép chưng thịt, rượu Kim Sơn làm quà", location: "Cửa hàng đặc sản Hoa Lư / TP Ninh Bình", note: "Cơm cháy đóng gói nhỏ rất tiện mang theo." },
        { time: "11:30", type: "checkout", title: "Kiểm tra hành lý & Trả phòng (Check-out 12h)", location: "Homestay của hai đứa", note: "Đặt trước xe limousine đón ngay tại homestay về Hà Nội / Nội Bài." }
      ],
      leaveNoon: [
        { time: "12:15", type: "checkout", title: "Ăn trưa gọn rồi lên xe limousine chuyến 13h về Hà Nội / Nội Bài", location: "Ninh Bình -> Hà Nội / Sân bay Nội Bài", note: "Chạy cao tốc mất ~2 tiếng về Hà Nội (~2,5 tiếng ra Nội Bài)." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại homestay & ăn trưa bún mọc Kim Sơn / cơm niêu", location: "Khu Tam Cốc / TP Ninh Bình", note: "Ăn xong thong thả tận hưởng buổi chiều cuối." },
        { time: "13:45", type: "play", title: "Ngồi cà phê sân vườn view hồ sen / núi đá nghỉ mát", location: "Quán cà phê đẹp khu Tam Cốc", note: "Chụp thêm ảnh lưu niệm, không phải di chuyển xa." },
        { time: "15:45", type: "checkout", title: "Quay lại lấy vali & lên xe limousine chuyến 16h–16h30 về Hà Nội", location: "Homestay -> Hà Nội / Sân bay Nội Bài", note: "Nhớ hẹn rõ điểm đón với nhà xe limousine." }
      ]
    },
    places: [
      { category: "spot", name: "Khu du lịch Tràng An (Tuyến 2 hoặc 3)", price: 250000, note: "Đi sáng sớm nắng dịu và ít đợi thuyền." },
      { category: "spot", name: "Hang Múa (Đỉnh Ngọa Long)", price: 100000, note: "Đi tầm 16h để ngắm hoàng hôn." },
      { category: "spot", name: "Đầm Vân Long & Tuyệt Tịnh Cốc", price: 80000, note: "Yên bình, lựa chọn số 1 để né đông cuối tuần." },
      { category: "food", name: "Thịt dê tái chanh & Cơm cháy sốt dê", price: 350000, note: "Đặc sản nhất định phải thử." }
    ]
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    keywords: ["ha noi", "hanoi"],
    arrival: {
      title: "Bay tới Hà Nội · Phở bò, Cà phê trứng, Nhận phòng 14h & Hồ Gươm",
      summary: "Bay sáng từ TP.HCM ra Nội Bài (~2 tiếng): vào trung tâm gửi đồ, thưởng thức phở bò + cà phê trứng, nhận phòng 14h rồi chiều tối dạo Hồ Gươm ăn bún chả.",
      items: [
        { time: "09:30", type: "checkin", title: "Vào trung tâm, gửi hành lý & ăn phở bò + cà phê trứng Giảng", location: "Phở Thìn / Bát Đàn -> Cà phê Giảng, Phố Cổ", note: "Từ Nội Bài vào Hoàn Kiếm mất ~40 phút; mở đầu chuẩn vị Hà Nội." },
        { time: "12:00", type: "food", title: "Ăn trưa bún chả Hà Nội gần khách sạn", location: "Bún chả Đắc Kim / Hàng Quạt, Hoàn Kiếm", note: "Ăn gọn ngay Phố Cổ để tiện về nhận phòng lúc 14h." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn & nghỉ trưa lấy sức", location: "Khách sạn khu Hoàn Kiếm / Hai Bà Trưng", note: "Nghỉ khoảng 1,5 tiếng cho khỏe sau chuyến bay." },
        { time: "16:00", type: "play", title: "Dạo Nhà Thờ Lớn, ăn cốm, kem Tràng Tiền & vòng quanh Hồ Gươm", location: "Nhà Thờ Lớn -> Hồ Hoàn Kiếm, Hà Nội", note: "Ngồi uống trà chanh Nhà Thờ ngắm phố chiều cực chill." },
        { time: "19:00", type: "night", title: "Foodtour Phố Cổ (Nộm bò khô, ốc luộc) & dạo Phố đi bộ Hồ Gươm", location: "Phố Cổ -> Phố đi bộ Hồ Gươm / Tạ Hiện", note: "Phố đi bộ Hồ Gươm mở vào tối T6, T7, CN cực kỳ nhộn nhịp." }
      ]
    },
    fullDays: [
      {
        id: "hn-disan",
        title: "Lăng Bác, Hoàng Thành, Văn Miếu & Tối ẩm thực Phố Cổ",
        crowd: "high",
        hasCityEvening: true,
        summary: "Gom trọn các di tích lịch sử trung tâm Ba Đình – Đống Đa vào 1 ngày liền mạch, ưu tiên đi ngày thường cho vắng.",
        items: [
          { time: "07:30", type: "play", title: "Viếng Lăng Bác, Chùa Một Cột & Hoàng Thành Thăng Long", location: "Quảng trường Ba Đình, Hà Nội", note: "Mặc trang phục lịch sự (qua đầu gối, có tay); đi sáng sớm đỡ xếp hàng." },
          { time: "11:30", type: "food", title: "Ăn trưa phở cuốn Ngũ Xã / Chả cá Lã Vọng", location: "Phố Ngũ Xã / Chả cá Thăng Long", note: "Dễ ăn và đậm đà chuẩn vị đất Bắc." },
          { time: "14:30", type: "play", title: "Tham quan Văn Miếu Quốc Tử Giám & dạo phố Phan Đình Phùng", location: "Văn Miếu -> Phố Phan Đình Phùng, Hà Nội", note: "Hàng cây sấu cổ thụ mát rượi, chụp ảnh cực thơ." },
          { time: "19:00", type: "night", title: "Ăn bún đậu / lẩu riêu cua bắp bò & dạo Chợ đêm Phố Cổ", location: "Hàng Đào -> Đồng Xuân, Hoàn Kiếm", note: "Tối đi bộ ăn chè bốn mùa, bánh rán nóng và ngắm phố cổ lên đèn." }
        ]
      },
      {
        id: "hn-hotay-chill",
        title: "Làng gốm Bát Tràng / Bảo tàng & Hoàng hôn Hồ Tây chill né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Tránh cảnh đông đúc ở Hoàn Kiếm cuối tuần bằng trải nghiệm nặn gốm / tham quan bảo tàng và chiều đạp xe quanh Hồ Tây.",
        items: [
          { time: "08:30", type: "play", title: "Thăm Bảo tàng Dân tộc học hoặc đi Làng gốm Bát Tràng tự nặn gốm", location: "Bảo tàng Dân tộc học / Làng gốm Bát Tràng", note: "Không gian rộng rãi, cực vui cho cặp đôi cuối tuần." },
          { time: "12:00", type: "food", title: "Ăn trưa bún thang Cầu Gỗ / bánh tôm Hồ Tây & nghỉ trưa", location: "Khu Hồ Tây / Ba Đình", note: "Nghỉ trưa tránh giờ nắng gắt." },
          { time: "16:00", type: "play", title: "Ghé Chùa Trấn Quốc, đạp xe & ngắm hoàng hôn Hồ Tây", location: "Phố Trích Sài / Quảng An, Hồ Tây", note: "Hoàng hôn Hồ Tây gió lộng và siêu lãng mạn." },
          { time: "19:30", type: "night", title: "Ăn tối ấm cúng & nghe nhạc acoustic ven Hồ Tây", location: "Khu Quảng An / Nhật Chiêu, Hồ Tây", note: "Yên tĩnh, nhẹ nhàng, không bị xô bồ." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "07:30", type: "food", title: "Ăn sáng xôi xéo / bún riêu cua & cà phê phố cổ", location: "Quận Hoàn Kiếm, Hà Nội", note: "Tận hưởng nhịp sống sáng sớm Hà Nội." },
        { time: "09:30", type: "play", title: "Mua ô mai Hàng Đường, bánh cốm Nguyên Ninh, trà sen làm quà", location: "Phố Hàng Đường - Hàng Than, Hà Nội", note: "Đặc sản Hà Nội gọn nhẹ, mang lên máy bay rất tiện." },
        { time: "11:30", type: "checkout", title: "Kiểm tra hành lý & Trả phòng (Check-out 12h)", location: "Khách sạn của hai đứa", note: "Từ Hoàn Kiếm ra Nội Bài mất 40–50 phút (trừ hao giờ cao điểm)." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa bún chả / phở rồi ra sân bay Nội Bài bay về TP.HCM", location: "Hoàn Kiếm -> Sân bay Quốc tế Nội Bài", note: "Nên có mặt trước giờ bay 90 phút." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi vali tại lễ tân & ăn trưa bún dọc mùng / chả cá", location: "Quận Hoàn Kiếm", note: "Thong thả thưởng thức thêm món ngon đất Bắc." },
        { time: "13:45", type: "play", title: "Ngồi quán cà phê cổ trên tầng cao nhìn xuống Hồ Gươm", location: "Quanh Hồ Hoàn Kiếm / Phố Nhà Thờ", note: "Nghỉ mát, trò chuyện trước khi ra sân bay." },
        { time: "15:15", type: "checkout", title: "Quay lại lấy vali & ra sân bay Nội Bài (bay chuyến 17h30–18h)", location: "Khách sạn -> Sân bay Nội Bài", note: "Đi tầm 15h15 sẽ né được cao điểm kẹt xe 17h." }
      ]
    },
    places: [
      { category: "spot", name: "Hồ Hoàn Kiếm, Nhà Thờ Lớn & Phố Cổ", price: 0, note: "Đi bộ rất tiện, cuối tuần có phố đi bộ." },
      { category: "spot", name: "Hồ Tây & Chùa Trấn Quốc", price: 0, note: "Đẹp nhất khoảng 16h30–18h đón hoàng hôn." },
      { category: "food", name: "Phở bò, Bún chả & Chả cá Lã Vọng", price: 120000, note: "Bộ 3 đặc sản Hà Nội nhất định phải thử." },
      { category: "food", name: "Cà phê trứng Giảng & Phở cuốn Ngũ Xã", price: 80000, note: "Rất hợp ngồi nhâm nhi trong ngõ nhỏ." }
    ]
  },
  {
    id: "tphcm",
    name: "TP. Hồ Chí Minh",
    keywords: ["ho chi minh", "sai gon", "saigon", "tphcm", "hcm"],
    arrival: {
      title: "Đổi gió trung tâm Sài Gòn · Đường Sách, Nhận phòng 14h & Waterbus",
      summary: "Lịch staycation / khám phá TP.HCM gọn gàng: cà phê bệt sáng, ăn cơm tấm, nhận phòng 14h rồi chiều đi Waterbus ngắm hoàng hôn sông Sài Gòn.",
      items: [
        { time: "08:00", type: "checkin", title: "Cà phê bệt Nhà Thờ Đức Bà, Bưu Điện TP & dạo Đường Sách", location: "Đường Sách Nguyễn Văn Bình, Quận 1", note: "Buổi sáng mát mẻ, gửi hành lý tại khách sạn rồi thong thả dạo bộ." },
        { time: "11:45", type: "food", title: "Ăn trưa cơm tấm sườn bì chả chuẩn vị Sài Gòn", location: "Cơm tấm Ba Ghiền / Mục Đồng, Quận 1 - Phú Nhuận", note: "Ăn no nê rồi về làm thủ tục nhận phòng." },
        { time: "14:00", type: "checkin", title: "Nhận phòng khách sạn / homestay & nghỉ trưa tránh nắng", location: "Khách sạn khu Quận 1 / Quận 3", note: "Nghỉ mát tránh giờ nắng gắt nhất trong ngày." },
        { time: "16:15", type: "play", title: "Đi Saigon Waterbus ngắm hoàng hôn trên sông Sài Gòn", location: "Bến Bạch Đằng, Quận 1", note: "Vé chỉ 15k/lượt, cuối tuần nên đặt vé online trước 1–2 ngày." },
        { time: "19:00", type: "night", title: "Dạo Phố đi bộ Nguyễn Huệ & phá đảo chợ đêm Hồ Thị Kỷ", location: "Nguyễn Huệ (Q1) -> Chợ đêm Hồ Thị Kỷ (Q10)", note: "Thiên đường ăn vặt buổi tối đủ món nướng, chè, trà sữa." }
      ]
    },
    fullDays: [
      {
        id: "hcm-center",
        title: "Trọn ngày di sản Quận 1, Chung cư 42 Nguyễn Huệ & Phố ốc đêm",
        crowd: "high",
        hasCityEvening: true,
        summary: "Gom trọn các điểm biểu tượng ngay trung tâm, di chuyển ngắn không mất sức, tối ăn ốc Vĩnh Khánh cực đã.",
        items: [
          { time: "08:30", type: "play", title: "Tham quan Dinh Độc Lập & Bảo tàng Mỹ Thuật TP.HCM", location: "Dinh Độc Lập -> 97A Phó Đức Chính, Quận 1", note: "Kiến trúc cổ điển cực đẹp, nhiều không gian mát mẻ." },
          { time: "12:00", type: "food", title: "Ăn trưa hủ tiếu mực / bánh xèo & nghỉ trưa", location: "Trung tâm Quận 1 / Quận 3", note: "Nghỉ ngơi tránh nắng gắt giữa trưa." },
          { time: "15:00", type: "play", title: "Khám phá Chung cư cà phê 42 Nguyễn Huệ & dạo Công viên Thủ Thiêm", location: "42 Nguyễn Huệ -> Công viên bờ sông Sài Gòn", note: "Ngồi cà phê nhìn xuống phố đi bộ rồi sang bờ sông Thủ Thiêm đón gió chiều." },
          { time: "19:30", type: "night", title: "Ăn ốc đêm Vĩnh Khánh & lên rooftop ngắm thành phố lên đèn", location: "Phố ốc Vĩnh Khánh (Q4) -> Rooftop Quận 1", note: "Khép lại ngày khám phá Sài Gòn sôi động." }
        ]
      },
      {
        id: "hcm-chill",
        title: "Ẩm thực Chợ Lớn sáng, Cà phê xanh Thảo Điền & Acoustic tối né đông",
        crowd: "low",
        hasCityEvening: true,
        summary: "Lịch trình đổi gió nhẹ nhàng dịp cuối tuần, tránh cảnh đông ở trung tâm Quận 1.",
        items: [
          { time: "08:00", type: "food", title: "Ăn sáng Dimsum, uống cà phê vợt & thăm Chùa Bà Thiên Hậu", location: "Khu Chợ Lớn, Quận 5", note: "Không khí xưa cũ rất riêng của Sài Gòn buổi sáng." },
          { time: "11:30", type: "food", title: "Sang Thảo Điền ăn trưa & ngồi quán cà phê sân vườn xanh mát", location: "Phường Thảo Điền, TP. Thủ Đức", note: "Nhiều quán xinh xắn, yên tĩnh và chụp ảnh rất đẹp." },
          { time: "15:30", type: "play", title: "Trải nghiệm workshop làm gốm / vẽ tranh cặp đôi", location: "Khu Thảo Điền / Quận 3", note: "Hoạt động trong nhà máy lạnh cực vui để tạo kỷ niệm chung." },
          { time: "19:30", type: "night", title: "Ăn tối ấm cúng & nghe nhạc acoustic Quận 3 / Phú Nhuận", location: "Quận 3 / Phú Nhuận", note: "Không gian riêng tư, tránh kẹt xe trung tâm." }
        ]
      }
    ],
    departure: {
      morning: [
        { time: "08:00", type: "food", title: "Ăn sáng bánh mì chảo / phở & cà phê sáng thong thả", location: "Quận 1 / Quận 3", note: "Buổi sáng cuối nhẹ nhàng không vội vã." },
        { time: "10:00", type: "play", title: "Dạo trung tâm thương mại Takashimaya / mua quà lưu niệm", location: "Saigon Centre, Quận 1", note: "Mát mẻ, tiện mua sắm trước khi trả phòng." },
        { time: "11:30", type: "checkout", title: "Kiểm tra đồ & Trả phòng (Check-out 12h)", location: "Khách sạn / Homestay", note: "Kiểm tra kỹ đồ dùng cá nhân trước khi rời phòng." }
      ],
      leaveNoon: [
        { time: "12:15", type: "food", title: "Ăn trưa nhẹ rồi kết thúc chuyến đi / ra sân bay", location: "Trung tâm TP.HCM", note: "Gọn gàng ngay đầu giờ chiều." }
      ],
      leaveAfternoon: [
        { time: "12:15", type: "food", title: "Gửi hành lý tại lễ tân & ăn trưa lẩu / món Việt", location: "Trung tâm Quận 1 / Quận 3", note: "Thoải mái ăn trưa không cần mang đồ nặng." },
        { time: "14:00", type: "play", title: "Xem phim rạp hoặc ngồi cà phê sách nghỉ mát buổi chiều", location: "Vincom Đồng Khởi / Cà phê trung tâm", note: "Thư giãn hết buổi chiều rồi 16h–17h lấy hành lý ra về." }
      ]
    },
    places: [
      { category: "spot", name: "Saigon Waterbus (Bến Bạch Đằng)", price: 30000, note: "Đi chuyến 16h30 ngắm hoàng hôn sông Sài Gòn cực chill." },
      { category: "spot", name: "Đường Sách & Bảo tàng Mỹ Thuật TP.HCM", price: 30000, note: "Nhiều góc chụp ảnh nghệ thuật đẹp." },
      { category: "food", name: "Phố ẩm thực Hồ Thị Kỷ / Ốc Vĩnh Khánh", price: 200000, note: "Đủ món ốc, nướng, ăn vặt buổi tối." },
      { category: "food", name: "Dimsum Chợ Lớn & Cơm tấm Sài Gòn", price: 120000, note: "Dễ ăn cho mọi khung giờ." }
    ]
  }
);
