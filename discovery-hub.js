// =========================================================
// TAB KHÁM PHÁ — THƯ VIỆN LỊCH TRÌNH MẪU & HẸN HÒ/QUÁN NGON
// (discovery-hub.js v1 — Cảm hứng BlindHint + Tích hợp Firebase 1 chạm)
// =========================================================

(() => {
  const SAVED_LOCAL_KEY = "cx_hd_discovery_saved_v1";

  const ITINERARY_LIBRARY = [
    {
      id: "dalat-3n2d-cloud",
      dest: "Đà Lạt",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 4.5,
      budgetMax: 5.8,
      budgetLabel: "4.5tr - 5.8tr / 2 người",
      under6m: true,
      vibe: "Săn mây · Chill",
      seasonTag: "Hợp đi Noel & Tết",
      bestSeason: "Tháng 11 – Tháng 3 (trời khô ráo, săn mây đẹp, mai anh đào nở)",
      transport: "Xe giường nằm Phương Trang / Thành Bưởi khứ hồi từ BX Miền Tây + Thuê xe máy",
      summary: "Lịch trình gom gọn từng cung đường (Đông – Nam – Trung tâm) để không phải chạy ngược 20km, đủ săn mây Cầu Đất, cà phê ngắm hoàng hôn và ăn sập lẩu nướng.",
      palette: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #60a5fa 100%)",
      icon: "🏔️",
      days: [
        {
          title: "Cung Trung tâm · Nhận phòng, Cà phê đồi & Lẩu đêm",
          items: [
            { time: "06:30", slot: "Sáng", title: "Ăn sáng Bánh căn Nhà Chung & Cà phê ấm", loc: "Bánh căn Nhà Chung Đà Lạt", cost: "140k / 2 người", tip: "Xuống xe gửi hành lý ở homestay rồi đi ăn nóng ngay" },
            { time: "09:30", slot: "Sáng", title: "Ga Đà Lạt & Cao đẳng Sư phạm", loc: "Ga Đà Lạt", cost: "100k / 2 người", tip: "Hai điểm sát nhau, chụp ảnh nắng sáng cực trong" },
            { time: "12:00", slot: "Trưa", title: "Ăn trưa Tiệm cơm Hồi Đó / Nem nướng Bà Hùng", loc: "Tiệm cơm Hồi Đó Đà Lạt", cost: "220k / 2 người", tip: "Xong về nhận phòng 14h ngủ bù chuyến xe đêm" },
            { time: "16:30", slot: "Chiều", title: "Dạo Hồ Xuân Hương & Quảng trường Lâm Viên", loc: "Quảng trường Lâm Viên Đà Lạt", cost: "80k / 2 người", tip: "Uống trà nóng hoặc đạp vịt ngắm hoàng hôn" },
            { time: "18:45", slot: "Tối", title: "Lẩu gà lá é Tao Ngộ & Chợ đêm Đà Lạt", loc: "Lẩu gà lá é Tao Ngộ Đà Lạt", cost: "360k / 2 người", tip: "Đi trước 18h30 đỡ xếp hàng, tối làm thêm ly sữa đậu nành nóng" }
          ]
        },
        {
          title: "Cung Đông · Săn mây Cầu Đất, Túi Mơ To & Hoàng hôn Xóm Lèo",
          items: [
            { time: "04:45", slot: "Sáng", title: "Săn mây Đồi chè Cầu Đất & Đồi quạt gió", loc: "Đồi chè Cầu Đất Đà Lạt", cost: "150k / 2 người", tip: "Mặc áo ấm, găng tay, đi sớm mới đón được biển mây" },
            { time: "08:30", slot: "Sáng", title: "Cà phê Bình Minh Ơi & Ăn sáng nhẹ", loc: "Tiệm cà phê Bình Minh Ơi Đà Lạt", cost: "180k / 2 người", tip: "Cùng trục đường về từ Cầu Đất, nắng sớm chụp rất đẹp" },
            { time: "10:30", slot: "Trưa", title: "Chùa Linh Phước (Chùa Ve Chai) & Ăn trưa Trại Mát", loc: "Chùa Linh Phước Đà Lạt", cost: "200k / 2 người", tip: "Về nghỉ trưa 1–2 tiếng cho lại sức" },
            { time: "15:15", slot: "Chiều", title: "Tiệm cà phê Túi Mơ To & Vườn cúc họa mi", loc: "Tiệm cà phê Túi Mơ To Đà Lạt", cost: "160k / 2 người", tip: "Ánh nắng xế chiều 15h30–16h30 đẹp nhất" },
            { time: "17:15", slot: "Chiều", title: "Ngắm hoàng hôn Xóm Lèo & Ăn BBQ tối", loc: "Xóm Lèo Đà Lạt", cost: "450k / 2 người", tip: "Ngắm thung lũng nhà kính lên đèn rồi ăn nướng ngay tại cung Đông" }
          ]
        },
        {
          title: "Cung Nam · Hồ Tuyền Lâm, Datanla & Mua quà về TP.HCM",
          items: [
            { time: "08:00", slot: "Sáng", title: "Bánh ướt lòng gà Long & Thiền viện Trúc Lâm", loc: "Thiền viện Trúc Lâm Đà Lạt", cost: "130k / 2 người", tip: "Đường rừng thông buổi sáng cực trong lành" },
            { time: "10:00", slot: "Sáng", title: "Thác Datanla & Xe trượt thác Alpine Coaster", loc: "Thác Datanla Đà Lạt", cost: "440k / 2 người", tip: "Trải nghiệm trượt rừng thông cực vui cho cặp đôi" },
            { time: "12:30", slot: "Trưa", title: "Gà nướng cơm lam Hồ Tuyền Lâm & Cafe Đợi Một Người", loc: "Đợi Một Người Cafe Đà Lạt", cost: "420k / 2 người", tip: "Check-out gửi đồ trước rồi thong thả ăn trưa, chiều ra bến xe" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe giường nằm khứ hồi TP.HCM – Đà Lạt (2 người)", amount: "1.200.000đ" },
        { label: "Homestay xinh khu trung tâm / gần đồi (2 đêm)", amount: "1.200.000đ" },
        { label: "Thuê xe máy + Xăng xe (3 ngày)", amount: "450.000đ" },
        { label: "Ăn uống đặc sản & Cà phê sống ảo (6 bữa chính + cafe)", amount: "1.650.000đ" },
        { label: "Vé tham quan (Trượt thác Datanla, Cầu Đất, quà dâu)", amount: "750.000đ" }
      ],
      checklist: [
        "CCCD bản gốc + Bằng lái xe máy (để thuê xe)",
        "Áo khoác dày, khăn choàng & tất giữ ấm đi săn mây",
        "Đặt vé xe giường nằm khứ hồi trước 5–7 ngày",
        "Đặt cọc Homestay sớm & lưu SĐT chủ nhà",
        "Sạc dự phòng 10.000mAh + Giày thể thao êm chân"
      ],
      tips: [
        "Tách riêng Cung Đông (Cầu Đất – Trại Mát – Xóm Lèo) và Cung Nam (Tuyền Lâm – Datanla) thành 2 ngày riêng để tránh chạy xe 40km/ngày.",
        "Đi xe đêm 22h–23h từ BX Miền Tây giúp tiết kiệm 1 đêm phòng và tới Đà Lạt đúng 6h sáng mát lạnh."
      ]
    },
    {
      id: "dalat-2n1d-weekend",
      dest: "Đà Lạt",
      duration: "2N1Đ",
      daysCount: 2,
      budgetMin: 3.3,
      budgetMax: 4.3,
      budgetLabel: "3.3tr - 4.3tr / 2 người",
      under6m: true,
      vibe: "Cuối tuần · Ăn sập",
      seasonTag: "Đi cuối tuần gọn",
      bestSeason: "Quanh năm (đẹp nhất tháng 11 – tháng 4)",
      transport: "Xe đêm thứ 6 từ TP.HCM → Chiều CN về lại TP.HCM",
      summary: "Gói gọn 2 ngày cuối tuần không cần xin nghỉ phép, tập trung các quán ăn ngon, 2 tiệm cà phê view đẹp nhất và hoàng hôn Xóm Lèo.",
      palette: "linear-gradient(135deg, #0f766e 0%, #14b8a6 55%, #5eead4 100%)",
      icon: "🌲",
      days: [
        {
          title: "Cà phê sáng · Ga Đà Lạt · Hoàng hôn Xóm Lèo & Lẩu bò",
          items: [
            { time: "07:00", slot: "Sáng", title: "Bánh mì xíu mại Hoàng Diệu & Cà phê Tùng", loc: "Bánh mì xíu mại Hoàng Diệu Đà Lạt", cost: "120k / 2 người", tip: "Nóng hổi, rất hợp sáng sớm vừa xuống xe" },
            { time: "09:30", slot: "Sáng", title: "Tiệm cà phê Túi Mơ To & Chụp ảnh vườn cúc", loc: "Tiệm cà phê Túi Mơ To Đà Lạt", cost: "160k / 2 người", tip: "Ngồi chill nhẹ chờ giờ nhận phòng 14h" },
            { time: "16:45", slot: "Chiều", title: "Ngắm hoàng hôn Xóm Lèo (Trại Mát)", loc: "Xóm Lèo Đà Lạt", cost: "100k / 2 người", tip: "Đẹp nhất khoảng 17h15–18h15 khi nhà kính lên đèn" },
            { time: "19:00", slot: "Tối", title: "Lẩu bò Quán Gỗ Ba Toa & Dạo chợ đêm", loc: "Lẩu bò Quán Gỗ Ba Toa Đà Lạt", cost: "380k / 2 người", tip: "Gọi nồi nhỏ đủ 2 người ăn rất no" }
          ]
        },
        {
          title: "Hồ Tuyền Lâm · Cơm lam gà nướng & Mua đặc sản",
          items: [
            { time: "08:00", slot: "Sáng", title: "Bánh căn Nhà Chung & Thiền Viện Trúc Lâm", loc: "Thiền Viện Trúc Lâm Đà Lạt", cost: "130k / 2 người", tip: "Không khí rừng thông buổi sáng yên bình" },
            { time: "10:00", slot: "Sáng", title: "Cà phê Đợi Một Người bên Hồ Tuyền Lâm", loc: "Đợi Một Người Cafe Đà Lạt", cost: "160k / 2 người", tip: "Góc chụp ngôi nhà giữa hồ siêu thơ" },
            { time: "12:30", slot: "Trưa", title: "Gà nướng cơm lam + Mua dâu tây về TP.HCM", loc: "Hồ Tuyền Lâm Đà Lạt", cost: "400k / 2 người", tip: "Trả xe máy lúc 15h30, lên xe về tới Sài Gòn tối khuya" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe giường nằm khứ hồi TP.HCM – Đà Lạt (2 người)", amount: "1.200.000đ" },
        { label: "Homestay (1 đêm)", amount: "650.000đ" },
        { label: "Thuê xe máy + Xăng (2 ngày)", amount: "300.000đ" },
        { label: "Ăn uống đặc sản & Cà phê", amount: "1.350.000đ" },
        { label: "Mua dâu tây / Hồng treo gió & Phát sinh", amount: "400.000đ" }
      ],
      checklist: [
        "CCCD + Bằng lái xe máy",
        "2 bộ đồ phối tông ấm / xanh biển",
        "Áo khoác gió giữ ấm ban đêm",
        "Sạc dự phòng + Kem dưỡng ẩm môi"
      ],
      tips: [
        "Cuối tuần nên đặt bàn lẩu hoặc đi ăn trước 18h30 để không mất 45 phút đứng chờ.",
        "Hỏi kỹ chủ homestay cho gửi balo từ 6h sáng trước giờ check-in 14h."
      ]
    },
    {
      id: "nhatrang-3n2d-sea",
      dest: "Nha Trang",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 4.8,
      budgetMax: 5.9,
      budgetLabel: "4.8tr - 5.9tr / 2 người",
      under6m: true,
      vibe: "Biển đảo · Thư giãn",
      seasonTag: "≤ 6 triệu chuẩn đẹp",
      bestSeason: "Tháng 2 – Tháng 8 (biển êm, nước xanh trong vắt, ít mưa)",
      transport: "Tàu hỏa SNT2 (Ga Sài Gòn) hoặc Xe giường nằm cao tốc + Xe máy",
      summary: "Hành trình biển xanh gọn 3 ngày: 1 ngày đi Cano 3 đảo, 1 ngày khám phá cung Bắc (Tháp Bà – Hòn Chồng – Tắm bùn I-Resort – Nhà hát Đó) và ăn sập hải sản.",
      palette: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 55%, #38bdf8 100%)",
      icon: "🌊",
      days: [
        {
          title: "Nhận phòng · Cung Bắc (Ponagar – Hòn Chồng – Nhà hát Đó)",
          items: [
            { time: "07:30", slot: "Sáng", title: "Bún cá Nguyên Loan & Cà phê biển Trần Phú", loc: "Bún cá Nguyên Loan Nha Trang", cost: "150k / 2 người", tip: "Quán lâu đời, nước dùng thanh ngọt" },
            { time: "09:30", slot: "Sáng", title: "Tháp Bà Ponagar & Hòn Chồng", loc: "Tháp Bà Ponagar Nha Trang", cost: "120k / 2 người", tip: "Hai điểm sát nhau ngay cầu Trần Phú" },
            { time: "12:00", slot: "Trưa", title: "Nem nướng Đặng Văn Quyên & Nhận phòng nghỉ ngơi", loc: "Nem nướng Đặng Văn Quyên Nha Trang", cost: "180k / 2 người", tip: "Tránh nắng gắt 12h30–15h30" },
            { time: "16:30", slot: "Chiều", title: "Check-in Bến du thuyền Ana Marina & Nhà hát Đó", loc: "Nhà hát Đó Nha Trang", cost: "100k / 2 người", tip: "Nắng chiều chiếu lên mặt biển cực đẹp" },
            { time: "19:00", slot: "Tối", title: "Hải sản Bờ Kè Tháp Bà & Dạo chợ đêm", loc: "Hải sản Bờ Kè Tháp Bà Nha Trang", cost: "550k / 2 người", tip: "Nhớ hỏi giá theo kg trước khi chế biến" }
          ]
        },
        {
          title: "Cung Nam · Tour Cano 3 đảo & Hải sản Thanh Sương",
          items: [
            { time: "08:30", slot: "Sáng", title: "Tour Cano 3 đảo (Bãi Tranh – Làng Chài – Hòn Tằm)", loc: "Cảng du lịch Vĩnh Trường Nha Trang", cost: "900k / 2 người", tip: "Đã gồm cano, ăn trưa và tắm biển nước trong" },
            { time: "15:30", slot: "Chiều", title: "Về khách sạn tắm nước ngọt & Nghỉ ngơi", loc: "Đường Trần Phú Nha Trang", cost: "0đ", tip: "Gợi ý uống thêm ly nước mía/dừa lạnh bù nước" },
            { time: "18:30", slot: "Tối", title: "Hải sản Thanh Sương & Kem bơ phố biển", loc: "Hải sản Thanh Sương Nha Trang", cost: "520k / 2 người", tip: "Quán niêm yết giá rõ ràng, ốc hương & hàu rất tươi" }
          ]
        },
        {
          title: "Tắm bùn I-Resort · Nhà thờ Núi & Chợ Đầm mua quà",
          items: [
            { time: "07:30", slot: "Sáng", title: "Tắm biển sáng Trần Phú & Bánh căn 51 Tô Hiến Thành", loc: "Bánh căn 51 Tô Hiến Thành Nha Trang", cost: "140k / 2 người", tip: "Bánh căn mực tươi chấm mắm xoài cực cuốn" },
            { time: "09:30", slot: "Sáng", title: "Tắm bùn khoáng nóng thư giãn I-Resort", loc: "I-Resort Nha Trang", cost: "650k / 2 người", tip: "Bồn riêng 2 người siêu thư giãn trước khi về" },
            { time: "14:00", slot: "Chiều", title: "Nhà thờ Núi & Chợ Đầm mua mực rim, bánh xoài", loc: "Chợ Đầm Nha Trang", cost: "300k / 2 người", tip: "Chuẩn bị ra ga / bến xe tối về lại TP.HCM" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe giường nằm cao tốc / Tàu SNT2 khứ hồi (2 người)", amount: "1.300.000đ" },
        { label: "Khách sạn / Homestay gần biển Trần Phú (2 đêm)", amount: "1.100.000đ" },
        { label: "Tour Cano 3 đảo + Tắm bùn I-Resort (2 người)", amount: "1.550.000đ" },
        { label: "Thuê xe máy + Xăng (2 ngày)", amount: "300.000đ" },
        { label: "Ăn uống đặc sản & Hải sản tươi sống", amount: "1.450.000đ" }
      ],
      checklist: [
        "Đồ bơi, kính râm, dép đi biển & túi chống nước điện thoại",
        "Kem chống nắng SPF50+ (bôi lại sau khi tắm biển)",
        "CCCD + Bằng lái xe máy",
        "Đặt trước vé tàu SNT2 hoặc xe đêm cao tốc",
        "Thuốc chống say sóng (phòng lúc đi cano ra đảo)"
      ],
      tips: [
        "Nếu chọn đi VinWonders thay cho Tour 3 đảo, chi phí sẽ tăng thêm khoảng 1.2tr/2 người (nên cân đối nếu muốn giữ tổng dưới 6 triệu).",
        "Cao tốc TP.HCM – Nha Trang hiện chạy xe đêm chỉ khoảng 6.5–7 tiếng, ngủ một giấc là tới."
      ]
    },
    {
      id: "vungtau-2n1d-food",
      dest: "Vũng Tàu",
      duration: "2N1Đ",
      daysCount: 2,
      budgetMin: 2.2,
      budgetMax: 3.1,
      budgetLabel: "2.2tr - 3.1tr / 2 người",
      under6m: true,
      vibe: "Ăn sập · Đổi gió gần",
      seasonTag: "Rẻ & Gần TP.HCM",
      bestSeason: "Quanh năm (tránh các ngày lễ lớn kẹt xe cao tốc)",
      transport: "Xe Limousine Hoa Mai / Toàn Thắng từ TP.HCM (~2.5 giờ) + Thuê xe máy",
      summary: "Kèo đổi gió cuối tuần siêu nhẹ ví: ngắm hoàng hôn Trần Phú, leo Hải Đăng ăn yaourt, ăn bánh khọt, lẩu cá đuối và mua hải sản Chợ Xóm Lưới.",
      palette: "linear-gradient(135deg, #0284c7 0%, #38bdf8 60%, #7dd3fc 100%)",
      icon: "🏖️",
      days: [
        {
          title: "Bánh khọt · Ngọn Hải Đăng · Cafe hoàng hôn & Lẩu cá đuối",
          items: [
            { time: "10:30", slot: "Trưa", title: "Đến Vũng Tàu · Ăn Bánh khọt Gốc Vú Sữa", loc: "Bánh khọt Gốc Vú Sữa Vũng Tàu", cost: "160k / 2 người", tip: "Nên đi tầm 10h30–11h đỡ phải xếp hàng" },
            { time: "15:00", slot: "Chiều", title: "Ngọn Hải Đăng & Yaourt Cô Tiên + Trứng lòng đào", loc: "Ngọn Hải Đăng Vũng Tàu", cost: "80k / 2 người", tip: "Đường cây bông gòn chụp ảnh cực tình" },
            { time: "16:45", slot: "Chiều", title: "Hẻm 107 Trần Phú & Cafe Soho ngắm hoàng hôn", loc: "Soho Coffee Vũng Tàu", cost: "140k / 2 người", tip: "Ngồi ban công nhìn mặt trời lặn thẳng xuống biển" },
            { time: "19:00", slot: "Tối", title: "Lẩu cá đuối Hoàng Minh & Dạo biển Bãi Sau", loc: "Lẩu cá đuối Hoàng Minh Vũng Tàu", cost: "320k / 2 người", tip: "Gọi nồi nhỏ kèm thêm mực chiên giòn" }
          ]
        },
        {
          title: "Bãi Sau · Mũi Nghinh Phong · Chợ Xóm Lưới & Bánh bông lan",
          items: [
            { time: "06:45", slot: "Sáng", title: "Tắm biển Bãi Sau & Cổng trời Mũi Nghinh Phong", loc: "Mũi Nghinh Phong Vũng Tàu", cost: "60k / 2 người", tip: "Nắng sớm dịu, ảnh chụp cổng trời không bị chói" },
            { time: "09:00", slot: "Sáng", title: "Leo Tượng Chúa Kitô Vua (Núi Nhỏ)", loc: "Tượng Chúa Kitô Vua Vũng Tàu", cost: "0đ", tip: "Mặc quần/váy qua gối để được lên vai tượng" },
            { time: "12:00", slot: "Trưa", title: "Hải sản Chợ Xóm Lưới & Mua bông lan Gốc Cột Điện", loc: "Chợ Xóm Lưới Vũng Tàu", cost: "550k / 2 người", tip: "Mua tôm mực tươi rồi thuê quán sát chợ hấp nướng ngay" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe Limousine khứ hồi TP.HCM – Vũng Tàu (2 người)", amount: "720.000đ" },
        { label: "Homestay / Khách sạn gần Bãi Sau (1 đêm)", amount: "650.000đ" },
        { label: "Thuê xe máy + Xăng (2 ngày)", amount: "260.000đ" },
        { label: "Ăn uống (Bánh khọt, Lẩu cá đuối, Chợ Xóm Lưới, Cafe)", amount: "1.150.000đ" },
        { label: "Bánh bông lan trứng muối mang về", amount: "150.000đ" }
      ],
      checklist: [
        "Đồ bơi & khăn tắm + dép kẹp",
        "Quần/váy dài qua gối (nếu leo Tượng Chúa)",
        "Kem chống nắng + kính râm",
        "Bằng lái xe & CCCD"
      ],
      tips: [
        "Hải sản ở Chợ Xóm Lưới tươi và rẻ hơn ăn nhà hàng sát đường Thùy Vân từ 30–40%.",
        "Nên đặt xe Limousine về khung 15h00 Chủ Nhật để tránh kẹt xe cao tốc Long Thành."
      ]
    },
    {
      id: "muine-2n1d-jeep",
      dest: "Phan Thiết - Mũi Né",
      duration: "2N1Đ",
      daysCount: 2,
      budgetMin: 3.1,
      budgetMax: 4.2,
      budgetLabel: "3.1tr - 4.2tr / 2 người",
      under6m: true,
      vibe: "Biển xanh · Xe Jeep",
      seasonTag: "Cao tốc chỉ 2.5h",
      bestSeason: "Tháng 12 – Tháng 5 (nắng đẹp, trời xanh rực, ít tảo biển)",
      transport: "Xe Limousine cao tốc Dầu Giây – Phan Thiết (~2.5–3 giờ) + Xe máy",
      summary: "Đi cao tốc cực nhanh từ TP.HCM: chiều ngắm hoàng hôn Mango Beach & ăn hải sản Bờ Kè, sáng hôm sau chạy Tour xe Jeep bình minh Bàu Trắng siêu chất.",
      palette: "linear-gradient(135deg, #c2410c 0%, #f97316 55%, #fdba74 100%)",
      icon: "🏜️",
      days: [
        {
          title: "Suối Tiên · Bãi đá Ông Địa · Mango Beach & Hải sản Bờ Kè",
          items: [
            { time: "11:30", slot: "Trưa", title: "Ăn Lẩu thả đặc sản Mũi Né & Nhận phòng", loc: "Lẩu thả Mũi Né", cost: "380k / 2 người", tip: "Đặc sản cá mai tươi ăn kèm sốt đậu phộng rất ngon" },
            { time: "15:00", slot: "Chiều", title: "Lội nước Suối Tiên Mũi Né", loc: "Suối Tiên Mũi Né", cost: "40k / 2 người", tip: "Đi dép dễ tháo để lội chân trần dòng suối cát đỏ" },
            { time: "16:30", slot: "Chiều", title: "Mango Beach / Hanna Beach ngắm hoàng hôn", loc: "Mango Beach Mũi Né", cost: "240k / 2 người", tip: "Đã bao gồm nước uống + chụp ảnh góc biển Âu" },
            { time: "19:00", slot: "Tối", title: "Hải sản Bờ Kè Nguyễn Đình Chiểu", loc: "Hải sản Bờ Kè Mũi Né", cost: "550k / 2 người", tip: "Ngồi ngay sát sóng biển cực mát" }
          ]
        },
        {
          title: "Tour xe Jeep bình minh Bàu Trắng · Làng Chài & Răng mực",
          items: [
            { time: "04:45", slot: "Sáng", title: "Tour xe Jeep riêng (Bàu Trắng – Cung đường đôi – Đồi Cát Đỏ – Làng Chài)", loc: "Bàu Trắng Mũi Né", cost: "550k / xe riêng", tip: "Tài xế xe Jeep chụp hình siêu có tâm, nhớ phối đồ màu nổi" },
            { time: "10:00", slot: "Sáng", title: "Về phòng nghỉ ngơi, tắm biển & Check-out", loc: "Mũi Né Phan Thiết", cost: "120k / 2 người", tip: "Ăn thêm bánh căn Phan Thiết trước khi lên xe" },
            { time: "13:30", slot: "Chiều", title: "Ghé Tháp Poshanu / Mua nước mắm, mực một nắng về TP.HCM", loc: "Tháp Poshanu Phan Thiết", cost: "200k / 2 người", tip: "Lên xe 15h về tới Sài Gòn tầm 18h tối" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe Limousine cao tốc khứ hồi (2 người)", amount: "880.000đ" },
        { label: "Resort mini / Homestay sát biển (1 đêm)", amount: "850.000đ" },
        { label: "Thuê xe Jeep riêng 4 điểm bình minh", amount: "550.000đ" },
        { label: "Thuê xe máy 1 ngày + Xăng", amount: "180.000đ" },
        { label: "Ăn uống (Lẩu thả, Hải sản Bờ Kè, Mango Beach)", amount: "1.300.000đ" }
      ],
      checklist: [
        "Kính râm, mũ rộng vành & kem chống nắng (nắng đồi cát gắt)",
        "Đồ màu trắng / xanh dương / vàng nổi bật trên nền cát trắng",
        "Đặt trước xe Jeep đón tận cổng homestay lúc 4h45",
        "Dép đi biển dễ tháo khi lội Suối Tiên"
      ],
      tips: [
        "Nên đi Tour xe Jeep khung bình minh (4h45–8h30) thay vì buổi trưa vì cát buổi trưa rất nóng.",
        "Hải sản Bờ Kè nên chọn quán có bảng giá rõ như Mr. Crab hoặc Bé Hiếu."
      ]
    },
    {
      id: "phuquy-3n2d-island",
      dest: "Đảo Phú Quý",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 4.5,
      budgetMax: 5.7,
      budgetLabel: "4.5tr - 5.7tr / 2 người",
      under6m: true,
      vibe: "Đảo hoang sơ · Ảnh đẹp",
      seasonTag: "Biển xanh trong vắt",
      bestSeason: "Tháng 3 – Tháng 7 (biển êm nhất năm, ít sóng lớn)",
      transport: "Xe đêm TP.HCM → Cảng Phan Thiết + Tàu cao tốc Superdong/Trưng Trắc (2.5h)",
      summary: "Chuyến đi đảo cực kỳ đáng tiền dưới 6 triệu: nước biển thấy đáy ở Bãi Nhỏ – Hồ Vô Cực, cano lặn san hô Hòn Tranh, ăn hải sản làng bè và bò nóng đặc sản.",
      palette: "linear-gradient(135deg, #0e7490 0%, #06b6d4 55%, #67e8f9 100%)",
      icon: "🏝️",
      days: [
        {
          title: "Ra đảo · Dốc Phượt · Bãi Nhỏ – Gành Hang & Bò nóng",
          items: [
            { time: "11:00", slot: "Trưa", title: "Cập cảng Phú Quý · Nhận xe máy & Ăn cơm trưa", loc: "Cảng Phú Quý", cost: "180k / 2 người", tip: "Chủ homestay thường đón tận cảng kèm giao xe máy" },
            { time: "15:00", slot: "Chiều", title: "Check-in Dốc Phượt, Cột Cờ & Bãi Nhỏ – Gành Hang", loc: "Bãi Nhỏ Gành Hang Phú Quý", cost: "0đ", tip: "Đi xuống Hồ Vô Cực chú ý sóng biển và mang giày bám tốt" },
            { time: "17:15", slot: "Chiều", title: "Ngắm hoàng hôn Bờ kè Lăng Cô / Cây Cô Đơn", loc: "Bờ kè Lăng Cô Phú Quý", cost: "80k / 2 người", tip: "Uống dừa tươi ngắm mặt trời lặn cực đẹp" },
            { time: "19:00", slot: "Tối", title: "Ăn tối Bò nóng Hòa Thướng (Đặc sản số 1 đảo)", loc: "Bò nóng Hòa Thướng Phú Quý", cost: "380k / 2 người", tip: "Thịt bò tơ tươi mềm, nên gọi nướng + tái chanh" }
          ]
        },
        {
          title: "Cano Hòn Tranh + SUP san hô · Làng bè hải sản · Quạt gió",
          items: [
            { time: "08:00", slot: "Sáng", title: "Tour Cano Hòn Tranh + Chèo SUP lặn ngắm san hô", loc: "Hòn Tranh Phú Quý", cost: "650k / 2 người", tip: "Đi buổi sáng nước trong nhất, có hỗ trợ chụp ảnh SUP" },
            { time: "12:00", slot: "Trưa", title: "Ăn hải sản tươi sống tại Làng bè Làng Chài", loc: "Làng bè hải sản Phú Quý", cost: "650k / 2 người", tip: "Chọn cua mặt trăng, cá mú, nhum tươi bắt tại bè" },
            { time: "16:00", slot: "Chiều", title: "Đỉnh Cao Cát (Chùa Linh Sơn) & Cánh đồng Điện Gió", loc: "Núi Cao Cát Phú Quý", cost: "60k / 2 người", tip: "Gió mát rượi, nhìn trọn toàn cảnh đảo từ trên cao" }
          ]
        },
        {
          title: "Bình minh Vịnh Triều Dương · Ăn sáng & Tàu về đất liền",
          items: [
            { time: "06:00", slot: "Sáng", title: "Đón bình minh Vịnh Triều Dương & Ăn sáng bún cá", loc: "Vịnh Triều Dương Phú Quý", cost: "100k / 2 người", tip: "Bãi cát trắng dài và yên tĩnh nhất đảo" },
            { time: "09:30", slot: "Sáng", title: "Mua khô mực, hải sản đóng thùng & Lên tàu về Phan Thiết", loc: "Cảng Phú Quý", cost: "250k / 2 người", tip: "Uống thuốc say sóng trước khi tàu chạy 30 phút" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe khứ hồi TP.HCM – Phan Thiết (2 người)", amount: "760.000đ" },
        { label: "Tàu cao tốc khứ hồi ra đảo Phú Quý (2 người)", amount: "1.400.000đ" },
        { label: "Homestay trên đảo (2 đêm) + Xe máy (3 ngày)", amount: "1.200.000đ" },
        { label: "Tour Cano Hòn Tranh + Chèo SUP san hô", amount: "650.000đ" },
        { label: "Ăn uống (Hải sản làng bè, Bò nóng, ăn vặt)", amount: "1.350.000đ" }
      ],
      checklist: [
        "Kiểm tra dự báo gió/sóng biển (Windy) trước khi đặt vé tàu",
        "Thuốc chống say sóng loại mạnh + Miếng dán sau tai",
        "Đồ bơi, kem chống nắng, túi chống nước điện thoại",
        "Tiền mặt dự phòng (trên đảo nhiều quán nhỏ chuộng tiền mặt/CK)"
      ],
      tips: [
        "Đảo nhỏ chạy vòng quanh chỉ ~12km, đường cực đẹp và hầu như không có đèn đỏ.",
        "Tránh đi mùa gió chướng tháng 11 – tháng 1 vì tàu hay bị hoãn do biển động."
      ]
    },
    {
      id: "phuquoc-3n2d-pearl",
      dest: "Phú Quốc",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 5.5,
      budgetMax: 7.5,
      budgetLabel: "5.5tr - 7.5tr / 2 người",
      under6m: true,
      vibe: "Biển đảo · Cáp treo",
      seasonTag: "Hoàng hôn đẹp nhất VN",
      bestSeason: "Tháng 11 – Tháng 4 (mùa khô, biển Tây lặng sóng xanh ngọc)",
      transport: "Xe giường nằm TP.HCM – Hà Tiên + Tàu cao tốc (tiết kiệm) HOẶC Bay thẳng",
      summary: "Chia rành mạch Nam Đảo (Hòn Thơm – Sunset Town) 1 ngày, Bắc Đảo (Rạch Vẹm – Grand World) 1 ngày và Dương Đông 1 ngày để không chạy ngược 50km.",
      palette: "linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #f472b6 100%)",
      icon: "🌅",
      days: [
        {
          title: "Trung tâm Dương Đông · Bún quậy, Hoàng hôn Ocsen & Chợ đêm",
          items: [
            { time: "12:00", slot: "Trưa", title: "Bún quậy Kiến Xây & Nhận phòng Dương Đông", loc: "Bún quậy Kiến Xây Phú Quốc", cost: "150k / 2 người", tip: "Tự pha nước chấm tắc ớt cực ngon" },
            { time: "16:45", slot: "Chiều", title: "Ngắm hoàng hôn Ocsen Beach Bar / Dinh Cậu", loc: "Ocsen Beach Bar Phú Quốc", cost: "240k / 2 người", tip: "Ghế lười cam trên bãi cát ngắm mặt trời lặn" },
            { time: "19:30", slot: "Tối", title: "Gỏi cá trích & Dạo Chợ đêm Phú Quốc", loc: "Chợ đêm Phú Quốc", cost: "420k / 2 người", tip: "Ăn gỏi cá trích ở quán Ra Khơi / Vườn Táo rất tươi" }
          ]
        },
        {
          title: "Trọn ngày Nam Đảo · Cáp treo Hòn Thơm – Bãi Khem – Sunset Town",
          items: [
            { time: "08:30", slot: "Sáng", title: "Cáp treo vượt biển Hòn Thơm & Công viên nước Aquatopia", loc: "Cáp treo Hòn Thơm Phú Quốc", cost: "1.300k / 2 người", tip: "Nên mua combo vé online trước rẻ hơn mua tại quầy" },
            { time: "15:30", slot: "Chiều", title: "Tắm biển Bãi Khem cát trắng mịn như kem", loc: "Bãi Khem Phú Quốc", cost: "80k / 2 người", tip: "Nằm ngay gần ga cáp treo An Thới" },
            { time: "17:30", slot: "Tối", title: "Thị trấn Hoàng Hôn (Sunset Town), Cầu Hôn & Chợ đêm VUI-Fest", loc: "Sunset Town Phú Quốc", cost: "450k / 2 người", tip: "Ở lại tới tối xem pháo hoa & ăn uống ngay chợ đêm ven biển" }
          ]
        },
        {
          title: "Bắc Đảo nhẹ nhàng · Làng chài Rạch Vẹm & Grand World",
          items: [
            { time: "09:00", slot: "Sáng", title: "Làng chài Rạch Vẹm (Hải sản nhà bè & Sao biển)", loc: "Làng chài Rạch Vẹm Phú Quốc", cost: "550k / 2 người", tip: "Không nhấc sao biển lên khỏi mặt nước nhé" },
            { time: "14:00", slot: "Chiều", title: "Dạo Grand World (Sông Venice) trước khi về", loc: "Grand World Phú Quốc", cost: "150k / 2 người", tip: "Vào cửa miễn phí, chụp ảnh kiến trúc châu Âu rực rỡ" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe + Tàu cao tốc Hà Tiên khứ hồi (hoặc săn vé bay sớm)", amount: "1.500.000đ" },
        { label: "Khách sạn khu Dương Đông (2 đêm)", amount: "1.100.000đ" },
        { label: "Vé Cáp treo Hòn Thơm khứ hồi (2 người)", amount: "1.300.000đ" },
        { label: "Thuê xe máy + Xăng (3 ngày)", amount: "450.000đ" },
        { label: "Ăn uống đặc sản & Cafe hoàng hôn", amount: "1.500.000đ" }
      ],
      checklist: [
        "Săn vé máy bay trước 1–2 tháng nếu muốn bay thẳng (nhanh hơn tàu 8 tiếng)",
        "Đồ bơi, kính râm, váy maxi chụp hoàng hôn Sunset Town",
        "Đặt vé Cáp treo Hòn Thơm online trước 1 ngày",
        "CCCD + Bằng lái xe máy"
      ],
      tips: [
        "Tuyệt đối không gộp Nam Đảo (Sunset Town) và Bắc Đảo (Grand World) vào cùng 1 ngày vì hai đầu đảo cách nhau ~50km.",
        "Đi tàu từ Hà Tiên rẻ hơn bay ~2 triệu/2 người, giúp tổng chuyến giữ gọn dưới 6 triệu."
      ]
    },
    {
      id: "danang-hoian-4n3d",
      dest: "Đà Nẵng - Hội An",
      duration: "4N3Đ",
      daysCount: 4,
      budgetMin: 6.8,
      budgetMax: 8.8,
      budgetLabel: "6.8tr - 8.8tr / 2 người",
      under6m: false,
      vibe: "Biển xanh · Phố cổ",
      seasonTag: "Trọn bộ Miền Trung",
      bestSeason: "Tháng 2 – Tháng 8 (nắng đẹp, ít bão, biển Mỹ Khê trong)",
      transport: "Bay Tân Sơn Nhất → Đà Nẵng khứ hồi + Thuê xe máy tại sân bay",
      summary: "Chuyến đi mơ ước đủ hết từ Cầu Vàng Bà Nà, Bán đảo Sơn Trà, biển Mỹ Khê cho tới 1 đêm ở lại phố cổ Hội An thả hoa đăng trên sông Hoài.",
      palette: "linear-gradient(135deg, #b45309 0%, #f59e0b 55%, #fcd34d 100%)",
      icon: "🏮",
      days: [
        {
          title: "Sơn Trà · Biển Mỹ Khê & Cầu Rồng phun lửa",
          items: [
            { time: "10:00", slot: "Sáng", title: "Mì Quảng Bà Mua & Nhận xe máy tại sân bay", loc: "Mì Quảng Bà Mua Đà Nẵng", cost: "140k / 2 người", tip: "Đặt giao xe máy thẳng tới cổng sân bay cực tiện" },
            { time: "14:30", slot: "Chiều", title: "Bán đảo Sơn Trà & Chùa Linh Ứng", loc: "Chùa Linh Ứng Sơn Trà Đà Nẵng", cost: "50k / 2 người", tip: "View nhìn trọn bãi biển Mỹ Khê từ trên cao" },
            { time: "17:00", slot: "Chiều", title: "Tắm biển Mỹ Khê & Kem bơ Cô Vân", loc: "Biển Mỹ Khê Đà Nẵng", cost: "100k / 2 người", tip: "Kem bơ chợ Bắc Mỹ An cực béo ngon" },
            { time: "19:30", slot: "Tối", title: "Bánh tráng thịt heo Quán Trần & Cầu Rồng phun lửa (21h T6–CN)", loc: "Cầu Rồng Đà Nẵng", cost: "340k / 2 người", tip: "Đứng phía bờ Đông xem rồng phun lửa rõ nhất" }
          ]
        },
        {
          title: "Trọn ngày Bà Nà Hills & Cầu Vàng",
          items: [
            { time: "07:45", slot: "Sáng", title: "Lên cáp treo Bà Nà Hills · Check-in Cầu Vàng sớm", loc: "Bà Nà Hills Đà Nẵng", cost: "1.900k / 2 người", tip: "Đi chuyến cáp sớm nhất để chụp Cầu Vàng vắng người" },
            { time: "12:00", slot: "Trưa", title: "Ăn trưa & Chơi Fantasy Park, Làng Pháp", loc: "Bà Nà Hills Đà Nẵng", cost: "500k / 2 người", tip: "Mang thêm áo khoác mỏng vì trên đỉnh mát lạnh" },
            { time: "19:00", slot: "Tối", title: "Hải sản đường Võ Nguyên Giáp", loc: "Đường Võ Nguyên Giáp Đà Nẵng", cost: "550k / 2 người", tip: "Gợi ý quán Bé Mặn hoặc Năm Đảnh giá mềm" }
          ]
        },
        {
          title: "Ngũ Hành Sơn · Rừng Dừa Bảy Mẫu & Đêm Phố cổ Hội An",
          items: [
            { time: "13:30", slot: "Chiều", title: "Danh thắng Ngũ Hành Sơn (Động Huyền Không)", loc: "Ngũ Hành Sơn Đà Nẵng", cost: "120k / 2 người", tip: "Nằm thẳng trên cung đường từ Đà Nẵng vào Hội An" },
            { time: "15:30", slot: "Chiều", title: "Đi thuyền thúng Rừng Dừa Bảy Mẫu", loc: "Rừng Dừa Bảy Mẫu Hội An", cost: "300k / 2 người", tip: "Xem múa thúng siêu vui khoảng 45 phút" },
            { time: "17:30", slot: "Tối", title: "Phố cổ Hội An · Nước Mót · Cơm gà Bà Buội & Thả hoa đăng", loc: "Phố cổ Hội An", cost: "450k / 2 người", tip: "Vé thuyền sông Hoài niêm yết 150k/thuyền 1–3 người" }
          ]
        },
        {
          title: "Hội An sáng sớm yên bình · Mua đặc sản & Bay về TP.HCM",
          items: [
            { time: "06:30", slot: "Sáng", title: "Dạo Phố cổ lúc 6h30 sáng & Cafe sân thượng Faifo", loc: "Faifo Coffee Hội An", cost: "140k / 2 người", tip: "Buổi sáng phố cổ vắng hoe, nắng vàng chiếu tường cực đẹp" },
            { time: "11:00", slot: "Trưa", title: "Bánh mì Phượng / Cao lầu → Chạy về Đà Nẵng bay về", loc: "Bánh mì Phượng Hội An", cost: "150k / 2 người", tip: "Chạy từ Hội An ra sân bay Đà Nẵng mất khoảng 45–50 phút" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Vé máy bay khứ hồi TP.HCM – Đà Nẵng (săn sớm, 2 người)", amount: "3.200.000đ" },
        { label: "Khách sạn Đà Nẵng (2 đêm) + Homestay Hội An (1 đêm)", amount: "1.600.000đ" },
        { label: "Vé Bà Nà Hills + Thuyền thúng + Thuyền hoa đăng", amount: "2.350.000đ" },
        { label: "Thuê xe máy (4 ngày) + Xăng", amount: "550.000đ" },
        { label: "Ăn uống đặc sản Đà Nẵng & Hội An", amount: "1.600.000đ" }
      ],
      checklist: [
        "Săn vé máy bay khứ hồi trước 1–2 tháng để có giá tốt",
        "Đồ chụp ảnh màu vàng/trắng/xanh pastel hợp tường vàng Hội An",
        "Áo khoác mỏng cho Bà Nà Hills + Kính râm",
        "CCCD gốc (bắt buộc để bay) + Bằng lái xe máy"
      ],
      tips: [
        "Ngủ lại 1 đêm ở Hội An để dậy lúc 6h15 sáng ngắm phố cổ tĩnh lặng — khác hoàn toàn buổi tối đông đúc.",
        "Muốn tiết kiệm dưới 6 triệu thì có thể thay Bà Nà Hills bằng Đèo Hải Vân + Chợ Cồn."
      ]
    },
    {
      id: "quynhon-3n2d-blue",
      dest: "Quy Nhơn",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 4.4,
      budgetMax: 5.6,
      budgetLabel: "4.4tr - 5.6tr / 2 người",
      under6m: true,
      vibe: "Biển xanh · Đồ ăn rẻ",
      seasonTag: "Đồ ăn siêu rẻ",
      bestSeason: "Tháng 3 – Tháng 9 (nắng rực, nước biển Kỳ Co xanh hai màu)",
      transport: "Xe giường nằm / Tàu hỏa từ TP.HCM (hoặc bay Phù Cát) + Xe máy",
      summary: "Thiên đường biển xanh giá mềm bậc nhất miền Trung: trọn 1 ngày Kỳ Co – Eo Gió – Hòn Khô, chill Surf Bar trên cát và ăn sập phố ốc 30k/đĩa.",
      palette: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 55%, #93c5fd 100%)",
      icon: "🐚",
      days: [
        {
          title: "Ghềnh Ráng · Surf Bar trên cát & Phố ốc Ngọc Hân",
          items: [
            { time: "08:00", slot: "Sáng", title: "Bún chả cá Phượng Tèo & Cafe phố biển", loc: "Bún chả cá Phượng Tèo Quy Nhơn", cost: "120k / 2 người", tip: "Tô đầy đặn chỉ ~35k–45k" },
            { time: "15:30", slot: "Chiều", title: "Ghềnh Ráng Tiên Sa, Bãi Trứng & Mộ Hàn Mặc Tử", loc: "Ghềnh Ráng Quy Nhơn", cost: "60k / 2 người", tip: "Cách trung tâm chỉ 10 phút xe máy" },
            { time: "17:15", slot: "Chiều", title: "Chill ngắm biển tại Surf Bar Xuân Diệu", loc: "Surf Bar Quy Nhơn", cost: "130k / 2 người", tip: "Ngồi ghế ngay trên bãi cát nghe sóng vỗ" },
            { time: "19:15", slot: "Tối", title: "Bánh xèo tôm nhảy Gia Vỹ & Phố ốc Ngọc Hân", loc: "Bánh xèo tôm nhảy Gia Vỹ Quy Nhơn", cost: "340k / 2 người", tip: "Ốc cực tươi, đồng giá 30k–40k/đĩa" }
          ]
        },
        {
          title: "Bán đảo Phương Mai · Kỳ Co – Eo Gió – Hòn Khô",
          items: [
            { time: "08:00", slot: "Sáng", title: "Tour Cano Kỳ Co + Lặn san hô Bãi Dứa + Ăn trưa hải sản 7 món", loc: "Kỳ Co Quy Nhơn", cost: "1.100k / 2 người", tip: "Nước trong vắt như Maldives, đi buổi sáng nắng đẹp nhất" },
            { time: "15:15", slot: "Chiều", title: "Eo Gió & Con đường đá xanh Nhơn Lý", loc: "Eo Gió Quy Nhơn", cost: "50k / 2 người", tip: "Ngay sát Kỳ Co, đón nắng chiều cực ăn ảnh" },
            { time: "17:00", slot: "Chiều", title: "Đồi cát Phương Mai trên đường chạy về trung tâm", loc: "Đồi cát Phương Mai Quy Nhơn", cost: "0đ", tip: "Tiện đường về ngang qua cầu Thị Nại" }
          ]
        },
        {
          title: "Tháp Đôi · Bánh hỏi cháo lòng & Về TP.HCM",
          items: [
            { time: "07:30", slot: "Sáng", title: "Bánh hỏi cháo lòng Mẫn & Tháp Đôi Chăm cổ", loc: "Tháp Đôi Quy Nhơn", cost: "130k / 2 người", tip: "Món ăn sáng đặc trưng đất Võ" },
            { time: "10:30", slot: "Sáng", title: "Mua nem chợ Huyện, bánh ít lá gai làm quà", loc: "Chợ Đầm Quy Nhơn", cost: "200k / 2 người", tip: "Chuẩn bị hành lý trả phòng về lại TP.HCM" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe giường nằm / Tàu khứ hồi TP.HCM – Quy Nhơn (2 người)", amount: "1.400.000đ" },
        { label: "Khách sạn gần biển Xuân Diệu (2 đêm)", amount: "1.000.000đ" },
        { label: "Tour Cano Kỳ Co + San hô + Ăn trưa hải sản (2 người)", amount: "1.100.000đ" },
        { label: "Thuê xe máy + Xăng (3 ngày)", amount: "420.000đ" },
        { label: "Ăn uống đặc sản & Cafe Surf Bar", amount: "1.100.000đ" }
      ],
      checklist: [
        "Đồ bơi, kính râm & kem chống nắng đi Kỳ Co",
        "Đặt trước tour ghép cano Kỳ Co – Eo Gió để có giá tốt",
        "CCCD + Bằng lái xe máy"
      ],
      tips: [
        "Tự chạy xe máy qua cầu Thị Nại ra Nhơn Lý (khoảng 22km đường siêu đẹp) rồi mua vé cano tại bến tiết kiệm hơn đi tour xe đưa đón.",
        "Đồ ăn Quy Nhơn thuộc nhóm rẻ và ngon nhất miền Trung, ăn no nê chỉ tầm 150k–250k/bữa cho 2 người."
      ]
    },
    {
      id: "hue-3n2d-royal",
      dest: "Huế",
      duration: "3N2Đ",
      daysCount: 3,
      budgetMin: 5.2,
      budgetMax: 6.8,
      budgetLabel: "5.2tr - 6.8tr / 2 người",
      under6m: true,
      vibe: "Cố đô · Lãng mạn",
      seasonTag: "Nhẹ nhàng & Rẻ",
      bestSeason: "Tháng 1 – Tháng 4 (trời mát dịu, ít mưa bão, nắng nhẹ)",
      transport: "Bay Tân Sơn Nhất → Phú Bài (Huế) + Xe máy",
      summary: "Chuyến đi chậm rãi đầy chất thơ: Đại Nội, Làng hương Thủy Xuân, uống cà phê muối chính gốc 20k, ngắm hoàng hôn Đầm Chuồn và ăn bún bò – bánh bèo – chè Hẻm.",
      palette: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 55%, #c4b5fd 100%)",
      icon: "🏯",
      days: [
        {
          title: "Đại Nội · Cà phê muối · Chùa Thiên Mụ & Phố đi bộ",
          items: [
            { time: "08:30", slot: "Sáng", title: "Bún bò Huế Bà Tuyết & Tham quan Đại Nội", loc: "Đại Nội Huế", cost: "520k / 2 người", tip: "Mua vé tuyến Đại Nội + 2 Lăng (420k/người) lợi hơn mua lẻ" },
            { time: "11:45", slot: "Trưa", title: "Cà phê muối 142 Đặng Thái Thân & Cơm hến", loc: "Cà phê muối 142 Đặng Thái Thân Huế", cost: "110k / 2 người", tip: "Cà phê muối chính gốc Huế cực béo thơm" },
            { time: "16:30", slot: "Chiều", title: "Chùa Thiên Mụ & Đồi Vọng Cảnh ngắm hoàng hôn sông Hương", loc: "Chùa Thiên Mụ Huế", cost: "40k / 2 người", tip: "Ánh nắng chiều trên sông Hương siêu lãng mạn" },
            { time: "19:00", slot: "Tối", title: "Bánh bèo nậm lọc Bà Đỏ & Chè Hẻm", loc: "Chè Hẻm Huế", cost: "220k / 2 người", tip: "Nhớ thử món chè bột lọc heo quay độc lạ" }
          ]
        },
        {
          title: "Cung Lăng Vua · Làng hương Thủy Xuân & Hoàng hôn Đầm Chuồn",
          items: [
            { time: "08:30", slot: "Sáng", title: "Lăng Tự Đức, Lăng Khải Định & Làng hương Thủy Xuân", loc: "Làng hương Thủy Xuân Huế", cost: "120k / 2 người", tip: "Thuê áo dài chụp ở Làng hương rất hợp khung cảnh" },
            { time: "16:00", slot: "Chiều", title: "Ngắm hoàng hôn Đầm Chuồn (Phá Tam Giang) & Ăn hải sản nhà chòi", loc: "Đầm Chuồn Huế", cost: "480k / 2 người", tip: "Ăn bánh xèo cá kình nóng hổi giữa mặt đầm" }
          ]
        },
        {
          title: "Chợ Đông Ba · Cầu Trường Tiền & Về TP.HCM",
          items: [
            { time: "08:00", slot: "Sáng", title: "Ăn sáng bún hến & Mua mè xửng, trà cung đình Chợ Đông Ba", loc: "Chợ Đông Ba Huế", cost: "250k / 2 người", tip: "Trả giá nhẹ nhàng trước khi mua đặc sản" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Vé máy bay khứ hồi TP.HCM – Huế (săn sớm, 2 người)", amount: "2.800.000đ" },
        { label: "Homestay / Khách sạn trung tâm (2 đêm)", amount: "900.000đ" },
        { label: "Vé tuyến Đại Nội + 2 Lăng Vua (2 người)", amount: "840.000đ" },
        { label: "Thuê xe máy + Xăng (3 ngày)", amount: "380.000đ" },
        { label: "Ăn uống đặc sản Huế (siêu rẻ)", amount: "950.000đ" }
      ],
      checklist: [
        "Trang phục lịch sự / áo dài (nếu muốn chụp hình Đại Nội & Làng hương)",
        "Giày bệt êm chân vì đi bộ trong Đại Nội khá rộng",
        "Ô/dù nhỏ phòng mưa bất chợt đặc trưng xứ Huế"
      ],
      tips: [
        "Huế ăn uống siêu tiết kiệm, mỗi bữa đặc sản cho 2 người thường chỉ từ 70k–150k.",
        "Tránh đi tháng 10–11 vì là cao điểm mùa mưa bão miền Trung."
      ]
    },
    {
      id: "cantho-2n1d-river",
      dest: "Cần Thơ",
      duration: "2N1Đ",
      daysCount: 2,
      budgetMin: 2.0,
      budgetMax: 2.9,
      budgetLabel: "2.0tr - 2.9tr / 2 người",
      under6m: true,
      vibe: "Miền Tây · Miệt vườn",
      seasonTag: "Gần & Siêu tiết kiệm",
      bestSeason: "Tháng 5 – Tháng 8 (mùa trái cây sum suê) hoặc dịp giáp Tết",
      transport: "Xe Phương Trang từ BX Miền Tây (cực gần nhà, chỉ ~3 giờ cao tốc)",
      summary: "Chuyến đi miền Tây cực tiện từ BX Miền Tây: đi ghe Chợ nổi Cái Răng ăn hủ tiếu trên sông, qua Cồn Sơn xem cá lóc bay và ăn vịt nấu chao trứ danh.",
      palette: "linear-gradient(135deg, #15803d 0%, #22c55e 55%, #86efac 100%)",
      icon: "🚤",
      days: [
        {
          title: "Cồn Sơn miệt vườn · Nhà cổ Bình Thủy & Vịt nấu chao",
          items: [
            { time: "10:30", slot: "Trưa", title: "Đến Cần Thơ · Qua đò Cồn Sơn xem cá lóc bay & làm bánh dân gian", loc: "Cồn Sơn Cần Thơ", cost: "320k / 2 người", tip: "Vườn trái cây rợp bóng mát, ăn cá nướng vườn cực ngon" },
            { time: "15:30", slot: "Chiều", title: "Nhà cổ Bình Thủy & Thiền viện Trúc Lâm Phương Nam", loc: "Nhà cổ Bình Thủy Cần Thơ", cost: "60k / 2 người", tip: "Kiến trúc Nam Bộ cổ kính trăm tuổi" },
            { time: "18:45", slot: "Tối", title: "Vịt nấu chao Thành Giao & Dạo Cầu đi bộ Bến Ninh Kiều", loc: "Vịt nấu chao Thành Giao Cần Thơ", cost: "360k / 2 người", tip: "Quán nằm trong hẻm Lý Tự Trọng, đi sớm đỡ hết bàn" }
          ]
        },
        {
          title: "Chợ nổi Cái Răng sáng sớm · Bánh xèo 7 Tới & Về TP.HCM",
          items: [
            { time: "05:30", slot: "Sáng", title: "Đi ghe Chợ nổi Cái Răng · Ăn hủ tiếu & Cafe trên ghe", loc: "Chợ nổi Cái Răng Cần Thơ", cost: "350k / 2 người", tip: "Đi ghe sớm lúc 5h30 chợ mới tấp nập ghe trái cây" },
            { time: "11:00", slot: "Trưa", title: "Bánh xèo củ hủ dừa 7 Tới → Lên xe về BX Miền Tây", loc: "Bánh xèo 7 Tới Cần Thơ", cost: "220k / 2 người", tip: "Chạy cao tốc Trung Lương – Mỹ Thuận về tới nhà tầm 16h" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Xe Phương Trang khứ hồi từ BX Miền Tây (2 người)", amount: "660.000đ" },
        { label: "Khách sạn gần Bến Ninh Kiều (1 đêm)", amount: "550.000đ" },
        { label: "Ghe đi Chợ nổi + Tour vườn Cồn Sơn (2 người)", amount: "600.000đ" },
        { label: "Thuê xe máy + Ăn uống đặc sản miền Tây", amount: "850.000đ" }
      ],
      checklist: [
        "Đồ mát mẻ, nón rộng vành đi ghe & miệt vườn",
        "Đặt trước ghe đi Chợ nổi Cái Răng từ tối hôm trước",
        "CCCD + Bằng lái xe máy"
      ],
      tips: [
        "Từ BX Miền Tây đi Cần Thơ hiện có cao tốc xuyên suốt nên đi cực êm và nhanh.",
        "Nên đi chợ nổi trước 6h30 sáng, sau 7h30 ghe hàng bắt đầu vãn."
      ]
    },
    {
      id: "tphcm-1n-noel-date",
      dest: "TP. Hồ Chí Minh",
      duration: "1 Ngày",
      daysCount: 1,
      budgetMin: 0.7,
      budgetMax: 1.3,
      budgetLabel: "700k - 1.3tr / 2 người",
      under6m: true,
      vibe: "Hẹn hò · Lễ hội",
      seasonTag: "Hợp đi Noel 24/12",
      bestSeason: "Tháng 12 (phố lên đèn Giáng sinh) & các buổi chiều cuối tuần",
      transport: "Xe máy cá nhân (từ Bình Tân chạy vào trung tâm ~30–35 phút)",
      summary: "Lịch hẹn 1 ngày trọn vẹn cho cặp đôi TP.HCM: chiều làm workshop hoặc đi Waterbus ngắm hoàng hôn, tối ăn ngon và dạo phố trung tâm lên đèn.",
      palette: "linear-gradient(135deg, #991b1b 0%, #dc2626 55%, #f59e0b 100%)",
      icon: "🎄",
      days: [
        {
          title: "Chiều trải nghiệm · Hoàng hôn sông Sài Gòn · Tối ăn ngon & Dạo phố",
          items: [
            { time: "15:00", slot: "Chiều", title: "Workshop làm nến thơm / gốm cặp đôi (hoặc Photobooth)", loc: "Thảo Điền TP.HCM", cost: "450k / 2 người", tip: "Tự làm 2 món quà nhỏ kỷ niệm mang về" },
            { time: "17:00", slot: "Chiều", title: "Ngắm hoàng hôn Công viên bờ sông Thủ Thiêm / Saigon Waterbus", loc: "Công viên bờ sông Sài Gòn Thủ Thiêm", cost: "60k / 2 người", tip: "Gió sông cực mát, chụp ảnh nền Landmark & Quận 1 rất đẹp" },
            { time: "18:45", slot: "Tối", title: "Ăn tối Lẩu / Nướng Nhật hoặc Ý ấm cúng", loc: "Quận 1 TP.HCM", cost: "450k / 2 người", tip: "Nên gọi điện đặt bàn trước 1 ngày nếu đi đúng lễ Noel" },
            { time: "20:30", slot: "Tối", title: "Dạo Nhà thờ Đức Bà, Đường Sách & Uống nước ấm", loc: "Nhà thờ Đức Bà TP.HCM", cost: "140k / 2 người", tip: "Gửi xe ở bãi Nhà Văn Hóa Thanh Niên hoặc Diamond Plaza" }
          ]
        }
      ],
      budgetBreakdown: [
        { label: "Workshop cặp đôi / Photobooth lưu niệm", amount: "450.000đ" },
        { label: "Ăn tối lẩu nướng / món Âu (2 người)", amount: "450.000đ" },
        { label: "Nước uống, cà phê & gửi xe trung tâm", amount: "200.000đ" }
      ],
      checklist: [
        "Đặt lịch trước với xưởng Workshop / nhà hàng (nhất là dịp Noel)",
        "Phối đồ đôi tông xanh biển – trắng hoặc đỏ – kem ấm áp",
        "Sạc đầy pin điện thoại + Sạc dự phòng để chụp ảnh tối"
      ],
      tips: [
        "Đi chơi tối lễ ở Quận 1 nên gửi xe sớm trước 19h ở các bãi lớn để tránh tắc đường trung tâm.",
        "Nếu muốn gần Bình Tân đỡ kẹt xe, có thể đổi bữa tối về Saizeriya Aeon Mall Bình Tân hoặc Dimsum Chợ Lớn."
      ]
    }
  ];

  // Kho Hẹn hò & Quán ngon chọn lọc kiểu BlindHint (ưu tiên TP.HCM & các điểm hay đi)
  const DISCOVERY_SPOTS = [
    // WORKSHOP (TP.HCM)
    { id: "sp1", city: "TP. Hồ Chí Minh", area: "Thảo Điền", cat: "workshop", name: "Spin & Gogh / Xưởng gốm Thảo Điền", address: "Khu Thảo Điền, TP. Thủ Đức (cũ), TP.HCM", priceLabel: "350k - 550k / 2 người", priceTier: "mid", tags: ["Làm gốm bàn xoay", "Có hướng dẫn", "Mang thành phẩm về"], note: "Rất hợp hẹn hò cuối tuần, không gian xanh yên tĩnh", palette: "linear-gradient(135deg, #92400e 0%, #d97706 100%)", icon: "🏺" },
    { id: "sp2", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "workshop", name: "Workshop Nến Thơm & Tinh Dầu (Note / Heny)", address: "Trung tâm Q.1 – Q.3, TP.HCM", priceLabel: "300k - 480k / 2 người", priceTier: "mid", tags: ["Tự pha mùi hương", "Trọn gói nguyên liệu", "Quà kỷ niệm"], note: "Tự chọn mùi hương riêng cho nhau, đóng hộp rất xinh", palette: "linear-gradient(135deg, #9d174d 0%, #ec4899 100%)", icon: "🕯️" },
    { id: "sp3", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "workshop", name: "Workshop Vẽ Tranh & Làm Nhẫn Bạc (Haru / D'art)", address: "Phường Võ Thị Sáu / Bến Thành, TP.HCM", priceLabel: "360k - 650k / 2 người", priceTier: "high", tags: ["Tự khắc tên cặp đôi", "Không cần biết vẽ", "Hợp kỷ niệm"], note: "Đặt trước 2–3 ngày cuối tuần để giữ khung giờ đẹp", palette: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)", icon: "🎨" },
    { id: "sp4", city: "TP. Hồ Chí Minh", area: "Bình Tân – Chợ Lớn", cat: "workshop", name: "Tô tượng & Tranh đính đá / DIY khu Aeon Bình Tân – Q5", address: "Khu Tên Lửa Bình Tân & Đường Nguyễn Trãi Q.5, TP.HCM", priceLabel: "140k - 260k / 2 người", priceTier: "low", tags: ["Gần nhà", "Giá sinh viên", "Chill nhẹ nhàng"], note: "Rất gần Bình Tân, kết hợp uống trà sữa & xem phim", palette: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)", icon: "🖌️" },

    // PHOTOBOOTH & GIẢI TRÍ (TP.HCM)
    { id: "sp5", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "photobooth", name: "Photoism / Life4Cuts Hàn Quốc", address: "Đường Nguyễn Huệ / Đồng Khởi / Vạn Hạnh Mall, TP.HCM", priceLabel: "70k - 140k / lượt", priceTier: "low", tags: ["Nhiều khung trend", "Tặng file ảnh mềm", "Nhiều phụ kiện cài đầu"], note: "Quét mã QR lấy luôn ảnh gốc + video hậu trường siêu dễ thương", palette: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)", icon: "📸" },
    { id: "sp6", city: "TP. Hồ Chí Minh", area: "Bình Tân – Chợ Lớn", cat: "photobooth", name: "Photobooth & Khu Game Aeon Mall Bình Tân", address: "Số 1 Đường số 17A, P. An Lạc (Bình Trị Đông B cũ), TP.HCM", priceLabel: "100k - 250k / 2 người", priceTier: "low", tags: ["Máy lạnh mát rượi", "Gần Bình Tân", "Đủ ăn – chụp – phim"], note: "Tránh mưa nắng cực tiện, gửi xe rộng thoáng", palette: "linear-gradient(135deg, #be185d 0%, #f43f5e 100%)", icon: "🎞️" },
    { id: "sp7", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "play", name: "Saigon Waterbus (Buýt đường sông Bến Bạch Đằng)", address: "10B Tôn Đức Thắng, P. Sài Gòn, TP.HCM", priceLabel: "60k / 2 người khứ hồi", priceTier: "low", tags: ["Ngắm hoàng hôn", "Siêu tiết kiệm", "Đặt vé online"], note: "Nên chọn chuyến 16h30–17h00 để đón hoàng hôn trên sông", palette: "linear-gradient(135deg, #0369a1 0%, #38bdf8 100%)", icon: "⛴️" },
    { id: "sp8", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "play", name: "Music Box (Phòng hát mini 2 người) trung tâm", address: "Khu Vạn Hạnh Mall / Sư Vạn Hạnh / Q.1, TP.HCM", priceLabel: "120k - 220k / giờ", priceTier: "low", tags: ["Riêng tư 2 người", "Hát xả stress", "Có máy lạnh"], note: "Hợp những buổi tối muốn đi chơi riêng tư mà không ồn ào", palette: "linear-gradient(135deg, #4f46e5 0%, #818cf8 100%)", icon: "🎤" },

    // LẨU & NƯỚNG + ẨM THỰC (TP.HCM)
    { id: "sp9", city: "TP. Hồ Chí Minh", area: "Bình Tân – Chợ Lớn", cat: "hotpot", name: "Saizeriya Ý — Aeon Mall Bình Tân", address: "Tầng trệt/lầu Aeon Mall Bình Tân, TP.HCM", priceLabel: "180k - 280k / 2 người", priceTier: "low", tags: ["Mì Ý & Pizza ngon", "Giá siêu mềm", "Gần Bình Tân"], note: "Quán ruột hẹn hò giá sinh viên, ăn no căng mà không lo ví", palette: "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)", icon: "🍕" },
    { id: "sp10", city: "TP. Hồ Chí Minh", area: "Bình Tân – Chợ Lớn", cat: "hotpot", name: "Dimsum Chợ Lớn (Tiến Phát / Baoz Dimsum)", address: "Khu Nguyễn Tri Phương / Ký Hòa, Chợ Lớn, TP.HCM", priceLabel: "280k - 450k / 2 người", priceTier: "mid", tags: ["Há cảo nóng hổi", "Đặc trưng Chợ Lớn", "Rất gần Bình Tân"], note: "Baoz mở cả tối, thích hợp ăn tối ấm cúng", palette: "linear-gradient(135deg, #c2410c 0%, #f97316 100%)", icon: "🥟" },
    { id: "sp11", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "hotpot", name: "Lẩu Nướng Nhật / Hàn (Gogi / Manwah / Kichi)", address: "Các TTTM Vạn Hạnh Mall, Aeon Bình Tân, Q.1", priceLabel: "450k - 650k / 2 người", priceTier: "high", tags: ["Hợp kỷ niệm / Noel", "Không gian đẹp", "Đặt bàn trước"], note: "Nên đặt bàn qua app trước khi đi cuối tuần hoặc lễ", palette: "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)", icon: "🍲" },
    { id: "sp12", city: "TP. Hồ Chí Minh", area: "Bình Tân – Chợ Lớn", cat: "seafood", name: "Phố ẩm thực Hồ Thị Kỷ & Phố ốc Vĩnh Khánh", address: "Hồ Thị Kỷ (Q.10 cũ) / Vĩnh Khánh (Q.4 cũ), TP.HCM", priceLabel: "200k - 380k / 2 người", priceTier: "low", tags: ["Ăn vặt đủ món", "Không khí náo nhiệt", "Mở tới khuya"], note: "Đi tầm 18h30–20h đồ ăn tươi và chưa quá đông", palette: "linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)", icon: "🦐" },

    // CAFE & ROOFTOP (TP.HCM)
    { id: "sp13", city: "TP. Hồ Chí Minh", area: "Thảo Điền", cat: "cafe", name: "Cà phê bờ sông Thủ Thiêm & Quán vườn Thảo Điền", address: "Công viên bờ sông Thủ Thiêm & Xuân Thủy, TP.HCM", priceLabel: "110k - 180k / 2 người", priceTier: "low", tags: ["Ngắm Landmark 81", "Gió sông mát", "Nhiều góc chụp ảnh"], note: "Đi từ 17h đón hoàng hôn rồi ngồi ngắm thành phố lên đèn", palette: "linear-gradient(135deg, #047857 0%, #10b981 100%)", icon: "☕" },
    { id: "sp14", city: "TP. Hồ Chí Minh", area: "Q1 – Q3", cat: "cafe", name: "Chung cư 42 Nguyễn Huệ & Cafe Rooftop Q.1", address: "42 Nguyễn Huệ, P. Sài Gòn, TP.HCM", priceLabel: "120k - 220k / 2 người", priceTier: "low", tags: ["View phố đi bộ", "Hợp tối Noel", "Rất nhiều quán xinh"], note: "Ban công nhìn thẳng xuống phố đi bộ lung linh buổi tối", palette: "linear-gradient(135deg, #1d4ed8 0%, #60a5fa 100%)", icon: "🌃" },
    { id: "sp15", city: "TP. Hồ Chí Minh", area: "Phú Mỹ Hưng", cat: "cafe", name: "Hồ Bán Nguyệt, Cầu Ánh Sao & Cafe Crescent Mall", address: "Khu Phú Mỹ Hưng, Q.7 cũ, TP.HCM", priceLabel: "100k - 250k / 2 người", priceTier: "low", tags: ["Rộng thoáng ít kẹt", "Đi dạo lãng mạn", "Đèn nước tối T7–CN"], note: "Cầu Ánh Sao phun nước ánh sáng rực rỡ vào tối cuối tuần", palette: "linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)", icon: "✨" },

    // ĐÀ LẠT & NHA TRANG & VŨNG TÀU (NỔI BẬT)
    { id: "sp16", city: "Đà Lạt", area: "Cung Đông", cat: "cafe", name: "Tiệm cà phê Túi Mơ To & Bình Minh Ơi", address: "Hẻm 31 Sào Nam & Hoàng Hoa Thám, Đà Lạt", priceLabel: "140k - 180k / 2 người", priceTier: "low", tags: ["View đồi thông", "Cúc họa mi", "Săn mây / Nắng chiều"], note: "Cùng cung Đông, rất tiện ghép chung ngày đi Xóm Lèo", palette: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)", icon: "🌼" },
    { id: "sp17", city: "Đà Lạt", area: "Trung tâm", cat: "hotpot", name: "Lẩu gà lá é Tao Ngộ & Lẩu bò Ba Toa", address: "Đường 3 Tháng 4 & Hoàng Diệu, Đà Lạt", priceLabel: "280k - 380k / 2 người", priceTier: "mid", tags: ["Nóng hổi trời lạnh", "Đặc sản nhất định ăn", "Đi trước 18h30"], note: "Nồi nhỏ 2 người ăn rất vừa, không cần gọi thêm nhiều", palette: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)", icon: "🍲" },
    { id: "sp18", city: "Đà Lạt", area: "Cung Đông", cat: "hotpot", name: "Tiệm nướng Xóm Lèo (Ngắm đèn nhà kính)", address: "Khu Trại Mát, Đà Lạt", priceLabel: "350k - 500k / 2 người", priceTier: "mid", tags: ["View thung lũng đèn", "BBQ than hoa", "Cực chill"], note: "Ngắm hoàng hôn lúc 17h15 rồi vào bàn ăn nướng luôn", palette: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)", icon: "🔥" },
    { id: "sp19", city: "Đà Lạt", area: "Cung Nam", cat: "cafe", name: "Đợi Một Người Cafe (Hồ Tuyền Lâm)", address: "Khởi Nghĩa Bắc Sơn, Đà Lạt", priceLabel: "150k - 180k / 2 người", priceTier: "low", tags: ["Ngôi nhà giữa hồ", "Yên tĩnh cặp đôi", "Gần Datanla"], note: "Đi chung cung Nam với Thiền viện Trúc Lâm & Datanla", palette: "linear-gradient(135deg, #065f46 0%, #10b981 100%)", icon: "🏡" },
    { id: "sp20", city: "Nha Trang", area: "Hướng Nam", cat: "seafood", name: "Hải sản Thanh Sương (Trần Phú Nam)", address: "15 Trần Phú, Vĩnh Nguyên, Nha Trang", priceLabel: "400k - 600k / 2 người", priceTier: "mid", tags: ["Giá niêm yết rõ", "Tươi sống tại bể", "Gần cảng đảo"], note: "Quán địa phương cực đông khách khen, ăn xong đi dạo biển", palette: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)", icon: "🦞" },
    { id: "sp21", city: "Nha Trang", area: "Trung tâm", cat: "hotpot", name: "Nem nướng Đặng Văn Quyên & Bún cá Nguyên Loan", address: "16A Lãn Ông & 123 Ngô Gia Tự, Nha Trang", priceLabel: "130k - 200k / 2 người", priceTier: "low", tags: ["Đặc sản lâu đời", "Giá mềm", "Ngay trung tâm"], note: "Món trưa và sáng chuẩn vị Nha Trang nhất", palette: "linear-gradient(135deg, #c2410c 0%, #fb923c 100%)", icon: "🍜" },
    { id: "sp22", city: "Nha Trang", area: "Hướng Bắc", cat: "play", name: "Tắm bùn khoáng nóng I-Resort Nha Trang", address: "Tổ 19 Xuân Ngọc, Vĩnh Ngọc, Nha Trang", priceLabel: "600k - 700k / 2 người", priceTier: "high", tags: ["Bồn bùn riêng 2 người", "Hồ khoáng nóng", "Cực thư giãn"], note: "Đi sau ngày đi đảo về giúp hồi sức cực kỳ đã", palette: "linear-gradient(135deg, #0f766e 0%, #2dd4bf 100%)", icon: "♨️" },
    { id: "sp23", city: "Vũng Tàu", area: "Bãi Trước", cat: "cafe", name: "Soho Coffee / Nali Beach (Ngắm hoàng hôn)", address: "Đường Hạ Long – Trần Phú, Vũng Tàu", priceLabel: "120k - 160k / 2 người", priceTier: "low", tags: ["Sát mép biển", "Đón hoàng hôn", "Gần hẻm 107"], note: "Góc chụp biển xanh tông trắng phong cách Hàn", palette: "linear-gradient(135deg, #0284c7 0%, #7dd3fc 100%)", icon: "🌅" },
    { id: "sp24", city: "Vũng Tàu", area: "Trung tâm", cat: "seafood", name: "Chợ Xóm Lưới & Lẩu cá đuối Hoàng Minh", address: "Nguyễn Công Trứ & Trương Công Định, Vũng Tàu", priceLabel: "300k - 550k / 2 người", priceTier: "mid", tags: ["Hải sản tươi rẻ", "Chế biến tại chỗ", "Đậm vị biển"], note: "Nên mua ghẹ/tôm/mực tươi rồi thuê hấp tại quán sát chợ", palette: "linear-gradient(135deg, #1e40af 0%, #60a5fa 100%)", icon: "🦀" }
  ];

  const SPOT_CAT_LABELS = {
    ALL: "Tất cả",
    workshop: "🎨 Workshop",
    photobooth: "📸 Photobooth",
    hotpot: "🍲 Lẩu · Nướng · Quán ngon",
    cafe: "☕ Cafe & Rooftop",
    seafood: "🦐 Ốc & Hải sản",
    play: "🎡 Trải nghiệm"
  };

  const DiscState = {
    mode: "itineraries", // "itineraries" | "spots"
    search: "",
    destFilter: "ALL",
    durFilter: "ALL",
    budgetFilter: "ALL", // "ALL" | "UNDER6" | "UNDER3"
    onlySaved: false,
    // Filters for spots
    spotCity: "ALL",
    spotCat: "ALL",
    spotPrice: "ALL",
    // Modal state
    activeItinId: "",
    activeDayIdx: 0, // -1 = ALL
    modalChecklistDone: {},
    // Saved IDs (synced with Firestore settings/discoverySaved)
    savedIds: new Set(),
    unsubSaved: null,
    isApplying: false
  };

  function esc(str) {
    if (typeof escapeHtml === "function") return escapeHtml(str);
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function toast(msg, type = "info") {
    if (typeof showToast === "function") showToast(msg, type);
    else alert(msg);
  }

  function openTikTokSmart(keyword) {
    const clean = String(keyword || "").trim();
    if (!clean) return;
    const encoded = encodeURIComponent(clean);
    const webUrl = `https://www.tiktok.com/search?q=${encoded}`;
    const isAndroid = /android/i.test(navigator.userAgent || "");
    if (isAndroid) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(clean).catch(() => {});
      toast(`Đang mở app TikTok (đã copy sẵn "${clean}")`, "info");
      window.location.href = `intent://www.tiktok.com/search?q=${encoded}#Intent;scheme=https;package=com.ss.android.ugc.trill;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      return;
    }
    window.open(webUrl, "_blank", "noopener,noreferrer");
  }

  // =========================================================
  // 1. CSS GIAO DIỆN THẺ CHUẨN BLINDHINT (TÔNG XANH BIỂN ĐỒNG BỘ)
  // =========================================================

  function injectDiscoveryStyles() {
    if (document.getElementById("disc-v1-styles")) return;
    const style = document.createElement("style");
    style.id = "disc-v1-styles";
    style.textContent = `
      #tab-discover:not(.active) { display: none !important; }
      #tab-discover.active { display: block; }

      .disc-wrap { display: flex; flex-direction: column; gap: 16px; }

      .disc-hero {
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .disc-hero-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }

      .disc-hero-title h2 {
        margin: 0 0 4px;
        font-family: 'Quicksand', sans-serif;
        font-size: 1.32rem;
        color: var(--ocean-900, #0f2f54);
      }

      .disc-hero-title p {
        margin: 0;
        font-size: 0.85rem;
        color: var(--text-muted, #5c738a);
      }

      .disc-mode-switch {
        display: inline-flex;
        background: var(--ocean-50, #edf6ff);
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--border-soft, #d4e8fb);
        gap: 4px;
      }

      .disc-mode-btn {
        border: none;
        background: transparent;
        color: var(--text-muted, #546e88);
        font-family: 'Nunito', sans-serif;
        font-size: 0.85rem;
        font-weight: 800;
        padding: 8px 15px;
        border-radius: 999px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: all 0.18s ease;
      }

      .disc-mode-btn.active {
        background: linear-gradient(135deg, #1d84ec, #48a7ff);
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(29, 132, 236, 0.25);
      }

      /* Thanh tìm kiếm + lọc đa tầng kiểu BlindHint */
      .disc-filter-panel {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 13px 15px;
        border-radius: 14px;
        background: #f7fbff;
        border: 1px solid #d9ebfc;
      }

      .disc-search-row {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }

      .disc-search-box {
        flex: 1;
        min-width: 220px;
        position: relative;
      }

      .disc-search-box i {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #7c97b3;
        font-size: 0.88rem;
      }

      .disc-search-box input {
        width: 100%;
        padding: 9px 12px 9px 35px;
        border-radius: 11px;
        border: 1.5px solid #d2e6fa;
        background: #ffffff;
        font-family: 'Nunito', sans-serif;
        font-size: 0.88rem;
        color: #123458;
        box-sizing: border-box;
      }

      .disc-search-box input:focus { outline: none; border-color: #2185ea; }

      .disc-selects {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }

      .disc-selects select {
        padding: 8px 12px;
        border-radius: 10px;
        border: 1.5px solid #d2e6fa;
        background: #ffffff;
        font-family: 'Nunito', sans-serif;
        font-size: 0.82rem;
        font-weight: 700;
        color: #123458;
        cursor: pointer;
      }

      .disc-chips-row {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        align-items: center;
      }

      .disc-cat-chip {
        border: 1.5px solid #cfe4fa;
        background: #ffffff;
        color: #234b74;
        border-radius: 999px;
        padding: 5px 12px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.79rem;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .disc-cat-chip:hover { border-color: #4aa3f7; background: #eff7ff; }
      .disc-cat-chip.active {
        background: #1d84ec;
        border-color: #1d84ec;
        color: #ffffff;
      }

      .disc-meta-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 0.82rem;
        color: #55718f;
        font-weight: 700;
      }

      /* Lưới thẻ 3 cột chuẩn BlindHint */
      .disc-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }

      .disc-card {
        padding: 0;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        border-radius: 18px;
        border: 1px solid #d7e8fb;
        background: #ffffff;
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
      }

      .disc-card:hover {
        transform: translateY(-3px);
        border-color: #60a5fa;
        box-shadow: 0 12px 26px rgba(20, 108, 199, 0.14);
      }

      .disc-cover {
        position: relative;
        height: 152px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
        color: #ffffff;
      }

      .disc-cover-art {
        position: absolute;
        right: -8px;
        bottom: -14px;
        font-size: 5.4rem;
        opacity: 0.22;
        pointer-events: none;
        user-select: none;
        line-height: 1;
      }

      .disc-cover-wave {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22), transparent 55%),
                    radial-gradient(circle at 85% 80%, rgba(15, 23, 42, 0.22), transparent 50%);
        pointer-events: none;
      }

      .disc-cover-top,
      .disc-cover-bot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }

      .disc-pill-dark {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(6px);
        color: #ffffff;
        font-size: 0.73rem;
        font-weight: 800;
      }

      .disc-save-btn {
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(6px);
        color: #ffffff;
        border-radius: 999px;
        padding: 4px 11px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.74rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        transition: all 0.16s ease;
      }

      .disc-save-btn:hover { background: rgba(15, 23, 42, 0.8); }
      .disc-save-btn.is-saved { background: #ef4444; border-color: #ef4444; }

      .disc-cover-center {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .disc-cover-emoji {
        width: 42px;
        height: 42px;
        border-radius: 13px;
        background: rgba(255, 255, 255, 0.22);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.45rem;
        flex-shrink: 0;
      }

      .disc-cover-sub {
        font-size: 0.8rem;
        font-weight: 800;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        line-height: 1.3;
      }

      .disc-card-body {
        padding: 14px 15px 15px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1;
      }

      .disc-card-kicker {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 0.75rem;
        font-weight: 800;
        color: #1d70c9;
      }

      .disc-season-badge {
        padding: 2px 8px;
        border-radius: 999px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        color: #dc2626;
        font-size: 0.7rem;
        font-weight: 800;
      }

      .disc-season-badge.ocean {
        background: #ecfdf5;
        border-color: #a7f3d0;
        color: #047857;
      }

      .disc-card-title {
        font-family: 'Quicksand', sans-serif;
        font-size: 1.02rem;
        font-weight: 700;
        color: #0f2f54;
        line-height: 1.32;
      }

      .disc-card-desc {
        font-size: 0.81rem;
        color: #55708c;
        line-height: 1.45;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .disc-tag-row {
        display: flex;
        gap: 5px;
        flex-wrap: wrap;
      }

      .disc-mini-tag {
        padding: 2px 8px;
        border-radius: 999px;
        background: #f1f7fd;
        border: 1px solid #d9ebfc;
        color: #365c82;
        font-size: 0.71rem;
        font-weight: 700;
      }

      .disc-card-actions {
        margin-top: auto;
        padding-top: 8px;
        display: flex;
        gap: 7px;
      }

      .disc-card-btn {
        flex: 1;
        border: 1.5px solid #d2e6fa;
        background: #f6fbff;
        color: #144d8a;
        border-radius: 11px;
        padding: 8px 10px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.81rem;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: all 0.16s ease;
      }

      .disc-card-btn:hover { background: #e6f2ff; border-color: #79bbf9; }
      .disc-card-btn.primary {
        background: linear-gradient(135deg, #1d84ec, #4aa5ff);
        border-color: #1d84ec;
        color: #ffffff;
      }
      .disc-card-btn.primary:hover { filter: brightness(1.05); }

      /* MODAL CHI TIẾT LỊCH TRÌNH (PHONG CÁCH BLINDHINT NÂNG CẤP) */
      #disc-detail-modal .modal-box.modal-xl {
        max-width: 900px;
        width: 96vw;
        max-height: 92vh;
        padding: 18px 22px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .disc-modal-scroll {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-right: 4px;
      }

      .disc-kpi-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
      }

      .disc-kpi-card {
        background: #f5faff;
        border: 1px solid #d5e8fc;
        border-radius: 13px;
        padding: 11px 13px;
      }

      .disc-kpi-label {
        font-size: 0.69rem;
        font-weight: 800;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
      }

      .disc-kpi-val {
        font-family: 'Quicksand', sans-serif;
        font-size: 0.96rem;
        font-weight: 700;
        color: #0f2f54;
        line-height: 1.3;
      }

      .disc-kpi-val.accent { color: #176fd0; }
      .disc-kpi-sub { font-size: 0.74rem; color: #5c7591; margin-top: 2px; line-height: 1.35; }

      .disc-summary-bar {
        background: linear-gradient(135deg, #edf6ff 0%, #f8fbff 100%);
        border: 1.5px solid #c4e1fc;
        border-radius: 14px;
        padding: 13px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }

      .disc-summary-text {
        flex: 1;
        min-width: 220px;
        font-size: 0.86rem;
        color: #1a3b5c;
        line-height: 1.5;
      }

      .disc-summary-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }

      .disc-day-head-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .disc-day-head-bar h4 {
        margin: 0;
        font-family: 'Quicksand', sans-serif;
        font-size: 1.04rem;
        color: #0f2f54;
      }

      .disc-day-tabs { display: flex; gap: 6px; flex-wrap: wrap; }

      .disc-day-block {
        border: 1px solid #d7e8fb;
        border-radius: 14px;
        overflow: hidden;
        background: #ffffff;
      }

      .disc-day-title {
        padding: 10px 14px;
        background: #edf6ff;
        border-bottom: 1px solid #d7e8fb;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-family: 'Quicksand', sans-serif;
        font-weight: 700;
        font-size: 0.93rem;
        color: #103c6e;
      }

      .disc-step-list { padding: 8px 14px; display: flex; flex-direction: column; }

      .disc-step-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px dashed #e2eefb;
      }

      .disc-step-row:last-child { border-bottom: none; }

      .disc-step-left { flex: 1; min-width: 0; }
      .disc-step-meta { display: flex; align-items: center; gap: 7px; margin-bottom: 4px; flex-wrap: wrap; }

      .disc-time-pill {
        padding: 2px 9px;
        border-radius: 999px;
        background: #1d84ec;
        color: #ffffff;
        font-size: 0.74rem;
        font-weight: 800;
      }

      .disc-cost-pill {
        padding: 3px 10px;
        border-radius: 999px;
        background: #eff7ff;
        border: 1px solid #c4e0fc;
        color: #145da6;
        font-size: 0.76rem;
        font-weight: 800;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .disc-step-title {
        font-family: 'Quicksand', sans-serif;
        font-size: 0.95rem;
        font-weight: 700;
        color: #0f2f54;
        margin-bottom: 2px;
      }

      .disc-step-loc {
        font-size: 0.78rem;
        color: #1b70c7;
        font-weight: 700;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .disc-step-loc:hover { text-decoration: underline; }
      .disc-step-tip { font-size: 0.79rem; color: #5a7490; margin-top: 3px; line-height: 1.4; }

      /* 2 cột song song: Dự trù chi phí & Checklist */
      .disc-two-col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .disc-sub-card {
        background: #f7fbff;
        border: 1px solid #d5e8fc;
        border-radius: 14px;
        padding: 14px 16px;
      }

      .disc-sub-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
        font-family: 'Quicksand', sans-serif;
        font-weight: 700;
        font-size: 0.95rem;
        color: #0f2f54;
      }

      .disc-budget-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        padding: 7px 0;
        border-bottom: 1px dashed #dcebfa;
        font-size: 0.83rem;
        color: #274463;
      }

      .disc-budget-row:last-child { border-bottom: none; }
      .disc-budget-row strong { color: #0f2f54; white-space: nowrap; }

      .disc-chk-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 6px 0;
        font-size: 0.83rem;
        color: #244161;
        cursor: pointer;
        line-height: 1.4;
      }

      .disc-chk-item input { margin-top: 3px; width: 16px; height: 16px; accent-color: #1d84ec; flex-shrink: 0; }
      .disc-chk-item.is-done span { text-decoration: line-through; opacity: 0.6; }

      .disc-tips-box {
        background: #fffbeb;
        border: 1px solid #fde68a;
        border-radius: 14px;
        padding: 13px 16px;
        font-size: 0.83rem;
        color: #78350f;
        line-height: 1.55;
      }

      .disc-tips-box ul { margin: 6px 0 0; padding-left: 18px; }
      .disc-tips-box li { margin-bottom: 4px; }

      .disc-apply-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding-top: 10px;
        border-top: 1px solid #d7e8fb;
      }

      .disc-apply-date {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 0.83rem;
        font-weight: 800;
        color: #123458;
      }

      .disc-apply-date input[type="date"] {
        padding: 7px 10px;
        border-radius: 10px;
        border: 1.5px solid #bfdcf9;
        font-family: 'Nunito', sans-serif;
        font-weight: 700;
        color: #0f2f54;
      }

      @media (max-width: 980px) {
        .disc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .disc-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }

      @media (max-width: 680px) {
        .disc-grid { grid-template-columns: 1fr; }
        .disc-two-col { grid-template-columns: 1fr; }
        #disc-detail-modal .modal-box.modal-xl { padding: 14px; }
        .disc-step-row { flex-direction: column; gap: 6px; }
        .disc-apply-bar { flex-direction: column; align-items: stretch; }
        .disc-apply-bar .btn { width: 100%; }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. ĐỒNG BỘ MỤC ĐÃ LƯU (FIRESTORE + LOCALSTORAGE)
  // =========================================================

  function loadSavedLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_LOCAL_KEY) || "[]");
      if (Array.isArray(raw)) DiscState.savedIds = new Set(raw);
    } catch (e) {}
  }

  function persistSaved() {
    const arr = Array.from(DiscState.savedIds);
    try { localStorage.setItem(SAVED_LOCAL_KEY, JSON.stringify(arr)); } catch (e) {}
    if (typeof auth !== "undefined" && auth && auth.currentUser && typeof db !== "undefined" && db) {
      db.collection("settings").doc("discoverySaved").set(
        { ids: arr, updatedAt: firebase.firestore.FieldValue.serverTimestamp() },
        { merge: true }
      ).catch(() => {});
    }
  }

  function subscribeSavedDiscovery() {
    if (typeof db === "undefined" || !db) return;
    if (DiscState.unsubSaved) DiscState.unsubSaved();
    DiscState.unsubSaved = db.collection("settings").doc("discoverySaved").onSnapshot(
      (doc) => {
        if (doc.exists && doc.data() && Array.isArray(doc.data().ids)) {
          DiscState.savedIds = new Set(doc.data().ids);
          try { localStorage.setItem(SAVED_LOCAL_KEY, JSON.stringify(doc.data().ids)); } catch (e) {}
          renderDiscoveryContent();
        }
      },
      () => {}
    );
  }

  function toggleSaveId(id) {
    if (DiscState.savedIds.has(id)) {
      DiscState.savedIds.delete(id);
      toast("Đã bỏ khỏi danh sách đã lưu.", "info");
    } else {
      DiscState.savedIds.add(id);
      toast("Đã lưu vào bộ sưu tập của hai đứa! ❤️", "success");
    }
    persistSaved();
    renderDiscoveryContent();
  }

  // =========================================================
  // 3. CHÈN TAB "KHÁM PHÁ" VÀO THANH ĐIỀU HƯỚNG HIỆN CÓ
  // =========================================================

  function mountDiscoveryTab() {
    if (document.getElementById("tab-discover")) return;

    const navSample =
      document.querySelector('.tab-btn[data-tab="albums"]') ||
      document.querySelector('.tab-btn[data-tab="places"]') ||
      document.querySelector(".tab-btn");
    const panelSample =
      document.getElementById("tab-albums") ||
      document.getElementById("tab-places") ||
      document.getElementById("tab-itinerary");

    if (!navSample || !panelSample) return;

    const tabBtn = document.createElement("button");
    tabBtn.type = "button";
    tabBtn.className = "tab-btn";
    tabBtn.dataset.tab = "discover";
    tabBtn.innerHTML = `<i class="fa-solid fa-compass"></i> Khám phá`;

    const emailsBtn = document.querySelector('.tab-btn[data-tab="emails"]');
    if (emailsBtn && emailsBtn.parentNode === navSample.parentNode) {
      navSample.parentNode.insertBefore(tabBtn, emailsBtn);
    } else {
      navSample.parentNode.appendChild(tabBtn);
    }

    const panel = document.createElement("section");
    panel.id = "tab-discover";
    panel.className = "tab-panel";
    const emailsPanel = document.getElementById("tab-emails");
    if (emailsPanel && emailsPanel.parentNode === panelSample.parentNode) {
      panelSample.parentNode.insertBefore(panel, emailsPanel);
    } else {
      panelSample.parentNode.appendChild(panel);
    }

    tabBtn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel, [id^='tab-']").forEach((p) => {
        if (p.id === "tab-emails") return;
        p.classList.remove("active");
      });
      tabBtn.classList.add("active");
      panel.classList.add("active");
      panel.classList.remove("hidden");
      renderDiscoveryContent();
    });

    document.addEventListener("click", (e) => {
      const otherBtn = e.target && e.target.closest ? e.target.closest(".tab-btn") : null;
      if (otherBtn && otherBtn !== tabBtn) {
        tabBtn.classList.remove("active");
        panel.classList.remove("active");
      }
    });

    panel.innerHTML = `
      <div id="disc-root" class="disc-wrap">
        <div class="card disc-hero">
          <div class="disc-hero-top">
            <div class="disc-hero-title">
              <h2 id="disc-heading">✨ Kho Lịch trình Tự túc &amp; Hẹn hò chọn lọc</h2>
              <p id="disc-subheading">Lịch trình thực tế xuất phát từ TP.HCM kèm dự trù 2 người, bấm 1 chạm tạo thành chuyến đi thật.</p>
            </div>
            <div class="disc-mode-switch" role="tablist">
              <button type="button" class="disc-mode-btn active" data-disc-mode="itineraries">
                <i class="fa-solid fa-map"></i> Lịch trình (${ITINERARY_LIBRARY.length})
              </button>
              <button type="button" class="disc-mode-btn" data-disc-mode="spots">
                <i class="fa-solid fa-heart"></i> Hẹn hò &amp; Quán ngon (${DISCOVERY_SPOTS.length})
              </button>
            </div>
          </div>

          <div id="disc-filters" class="disc-filter-panel"></div>

          <div class="disc-meta-bar">
            <span id="disc-count-label"></span>
            <button type="button" id="disc-reset-btn" class="btn btn-soft btn-sm">
              <i class="fa-solid fa-rotate-left"></i> Đặt lại bộ lọc
            </button>
          </div>
        </div>

        <div id="disc-grid" class="disc-grid"></div>
      </div>
    `;

    injectDetailModal();
    bindDiscoveryEvents();
    renderDiscoveryContent();
  }

  function injectDetailModal() {
    if (document.getElementById("disc-detail-modal")) return;
    const modal = document.createElement("div");
    modal.id = "disc-detail-modal";
    modal.className = "modal hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-backdrop" data-close-disc="true"></div>
      <div class="modal-box modal-xl">
        <div class="modal-header">
          <h3 id="disc-modal-title">Chi tiết lịch trình</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" id="disc-modal-save" class="btn btn-soft btn-sm">🤍 Lưu</button>
            <button type="button" class="icon-btn" data-close-disc="true"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>
        <div id="disc-modal-body" class="disc-modal-scroll"></div>
        <div class="disc-apply-bar">
          <div class="disc-apply-date">
            <label for="disc-start-date"><i class="fa-regular fa-calendar"></i> Ngày khởi hành:</label>
            <input type="date" id="disc-start-date">
          </div>
          <button type="button" id="disc-apply-btn" class="btn btn-primary">
            <i class="fa-solid fa-rocket"></i> Tạo chuyến đi thật từ mẫu này
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelectorAll("[data-close-disc]").forEach((el) => {
      el.addEventListener("click", () => modal.classList.add("hidden"));
    });
    document.getElementById("disc-modal-save").addEventListener("click", () => {
      if (!DiscState.activeItinId) return;
      toggleSaveId(DiscState.activeItinId);
      renderItinModal();
    });
    document.getElementById("disc-apply-btn").addEventListener("click", applyTemplateAsRealTrip);
  }

  // =========================================================
  // 4. VẼ BỘ LỌC & LƯỚI THẺ
  // =========================================================

  function renderFiltersBar() {
    const box = document.getElementById("disc-filters");
    if (!box) return;

    if (DiscState.mode === "itineraries") {
      const dests = [...new Set(ITINERARY_LIBRARY.map((x) => x.dest))];
      box.innerHTML = `
        <div class="disc-search-row">
          <div class="disc-search-box">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="disc-search-input" value="${esc(DiscState.search)}" placeholder="Tìm điểm đến, món ăn, hoạt động (VD: Đà Lạt, săn mây, cáp treo, Noel)...">
          </div>
          <div class="disc-selects">
            <select id="disc-f-dest" aria-label="Điểm đến">
              <option value="ALL">Điểm đến: Tất cả</option>
              ${dests.map((d) => `<option value="${esc(d)}" ${DiscState.destFilter === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
            </select>
            <select id="disc-f-dur" aria-label="Thời lượng">
              <option value="ALL" ${DiscState.durFilter === "ALL" ? "selected" : ""}>Thời lượng: Tất cả</option>
              <option value="1 Ngày" ${DiscState.durFilter === "1 Ngày" ? "selected" : ""}>1 Ngày (Hẹn hò)</option>
              <option value="2N1Đ" ${DiscState.durFilter === "2N1Đ" ? "selected" : ""}>2N1Đ (Cuối tuần)</option>
              <option value="3N2Đ" ${DiscState.durFilter === "3N2Đ" ? "selected" : ""}>3N2Đ</option>
              <option value="4N3Đ" ${DiscState.durFilter === "4N3Đ" ? "selected" : ""}>4N3Đ</option>
            </select>
            <select id="disc-f-budget" aria-label="Ngân sách">
              <option value="ALL" ${DiscState.budgetFilter === "ALL" ? "selected" : ""}>Ngân sách: Tất cả</option>
              <option value="UNDER3" ${DiscState.budgetFilter === "UNDER3" ? "selected" : ""}>Dưới 3.5 triệu / 2 người</option>
              <option value="UNDER6" ${DiscState.budgetFilter === "UNDER6" ? "selected" : ""}>Tối ưu ≤ 6 triệu / 2 người</option>
            </select>
          </div>
        </div>
        <div class="disc-chips-row">
          <button type="button" class="disc-cat-chip ${!DiscState.onlySaved && DiscState.budgetFilter !== "UNDER6" ? "active" : ""}" data-disc-quick="all">Tất cả mẫu</button>
          <button type="button" class="disc-cat-chip ${DiscState.budgetFilter === "UNDER6" ? "active" : ""}" data-disc-quick="under6">💰 Chuẩn ≤ 6 triệu</button>
          <button type="button" class="disc-cat-chip ${DiscState.onlySaved ? "active" : ""}" data-disc-quick="saved">❤️ Đã lưu (${Array.from(DiscState.savedIds).filter((id) => ITINERARY_LIBRARY.some((i) => i.id === id)).length})</button>
        </div>
      `;
    } else {
      const cities = [...new Set(DISCOVERY_SPOTS.map((x) => x.city))];
      box.innerHTML = `
        <div class="disc-search-row">
          <div class="disc-search-box">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="disc-search-input" value="${esc(DiscState.search)}" placeholder="Tìm workshop gốm, photobooth, lẩu nướng, Bình Tân, Thảo Điền...">
          </div>
          <div class="disc-selects">
            <select id="disc-s-city" aria-label="Thành phố">
              <option value="ALL">Thành phố: Tất cả</option>
              ${cities.map((c) => `<option value="${esc(c)}" ${DiscState.spotCity === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
            <select id="disc-s-price" aria-label="Mức giá">
              <option value="ALL" ${DiscState.spotPrice === "ALL" ? "selected" : ""}>Mức giá: Tất cả</option>
              <option value="low" ${DiscState.spotPrice === "low" ? "selected" : ""}>Mềm (dưới 300k / 2 người)</option>
              <option value="mid" ${DiscState.spotPrice === "mid" ? "selected" : ""}>Vừa (300k – 550k)</option>
              <option value="high" ${DiscState.spotPrice === "high" ? "selected" : ""}>Dịp đặc biệt (> 550k)</option>
            </select>
          </div>
        </div>
        <div class="disc-chips-row">
          ${Object.entries(SPOT_CAT_LABELS)
            .map(([k, lbl]) => `<button type="button" class="disc-cat-chip ${DiscState.spotCat === k && !DiscState.onlySaved ? "active" : ""}" data-spot-cat="${k}">${lbl}</button>`)
            .join("")}
          <button type="button" class="disc-cat-chip ${DiscState.onlySaved ? "active" : ""}" data-disc-quick="saved">❤️ Đã lưu</button>
        </div>
      `;
    }
  }

  function renderDiscoveryContent() {
    const grid = document.getElementById("disc-grid");
    const countEl = document.getElementById("disc-count-label");
    if (!grid) return;

    document.querySelectorAll("[data-disc-mode]").forEach((b) => {
      b.classList.toggle("active", b.dataset.discMode === DiscState.mode);
    });

    renderFiltersBar();

    const q = DiscState.search.trim().toLowerCase();

    if (DiscState.mode === "itineraries") {
      const list = ITINERARY_LIBRARY.filter((it) => {
        if (DiscState.destFilter !== "ALL" && it.dest !== DiscState.destFilter) return false;
        if (DiscState.durFilter !== "ALL" && it.duration !== DiscState.durFilter) return false;
        if (DiscState.budgetFilter === "UNDER6" && !it.under6m) return false;
        if (DiscState.budgetFilter === "UNDER3" && it.budgetMax > 3.5) return false;
        if (DiscState.onlySaved && !DiscState.savedIds.has(it.id)) return false;
        if (q) {
          const hay = `${it.dest} ${it.duration} ${it.vibe} ${it.seasonTag} ${it.summary} ${it.days.map((d) => d.title).join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countEl) countEl.textContent = `Hiển thị ${list.length} / ${ITINERARY_LIBRARY.length} lịch trình tự túc chọn lọc`;

      if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state card" style="grid-column:1 / -1;"><h3>Chưa có lịch trình nào khớp bộ lọc</h3><p>Hãy bấm <strong>Đặt lại bộ lọc</strong> để xem toàn bộ thư viện nhé.</p></div>`;
        return;
      }

      grid.innerHTML = list.map((it) => {
        const isSaved = DiscState.savedIds.has(it.id);
        return `
          <article class="disc-card">
            <div class="disc-cover" style="background:${it.palette};">
              <div class="disc-cover-wave"></div>
              <div class="disc-cover-art">${it.icon}</div>
              <div class="disc-cover-top">
                <span class="disc-pill-dark">${esc(it.duration)} · ${esc(it.dest)}</span>
                <button type="button" class="disc-save-btn ${isSaved ? "is-saved" : ""}" data-disc-save="${esc(it.id)}">
                  ${isSaved ? "❤️ Đã lưu" : "🤍 Lưu"}
                </button>
              </div>
              <div class="disc-cover-center">
                <div class="disc-cover-emoji">${it.icon}</div>
                <div class="disc-cover-sub">${esc(it.vibe)}<br>${it.daysCount} ngày · ${it.days.reduce((s, d) => s + d.items.length, 0)} chặng</div>
              </div>
              <div class="disc-cover-bot">
                <span class="disc-pill-dark">${it.under6m ? "✅ ≤ 6tr" : "✈️ Bay xa"}</span>
                <span class="disc-pill-dark">${esc(it.budgetLabel)}</span>
              </div>
            </div>

            <div class="disc-card-body">
              <div class="disc-card-kicker">
                <span>Lịch trình ${esc(it.duration)}</span>
                <span class="disc-season-badge ${it.under6m ? "ocean" : ""}">${esc(it.seasonTag)}</span>
              </div>
              <div class="disc-card-title">${esc(it.dest)} ${esc(it.duration)} — ${esc(it.vibe)}</div>
              <div class="disc-card-desc">${esc(it.summary)}</div>
              <div class="disc-card-actions">
                <button type="button" class="disc-card-btn primary" data-open-itin="${esc(it.id)}">
                  <i class="fa-regular fa-eye"></i> Xem lịch trình chi tiết
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    } else {
      const list = DISCOVERY_SPOTS.filter((sp) => {
        if (DiscState.spotCity !== "ALL" && sp.city !== DiscState.spotCity) return false;
        if (DiscState.spotCat !== "ALL" && sp.cat !== DiscState.spotCat) return false;
        if (DiscState.spotPrice !== "ALL" && sp.priceTier !== DiscState.spotPrice) return false;
        if (DiscState.onlySaved && !DiscState.savedIds.has(sp.id)) return false;
        if (q) {
          const hay = `${sp.name} ${sp.city} ${sp.area} ${sp.address} ${sp.note} ${sp.tags.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countEl) countEl.textContent = `Hiển thị ${list.length} / ${DISCOVERY_SPOTS.length} địa điểm hẹn hò & quán ngon`;

      if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state card" style="grid-column:1 / -1;"><h3>Chưa có địa điểm nào khớp bộ lọc</h3><p>Hãy thử đổi thành phố hoặc bấm <strong>Đặt lại bộ lọc</strong>.</p></div>`;
        return;
      }

      grid.innerHTML = list.map((sp) => {
        const isSaved = DiscState.savedIds.has(sp.id);
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sp.name + " " + sp.city)}`;
        return `
          <article class="disc-card">
            <div class="disc-cover" style="background:${sp.palette};height:132px;">
              <div class="disc-cover-wave"></div>
              <div class="disc-cover-art">${sp.icon}</div>
              <div class="disc-cover-top">
                <span class="disc-pill-dark">${esc(sp.city)} · ${esc(sp.area)}</span>
                <button type="button" class="disc-save-btn ${isSaved ? "is-saved" : ""}" data-disc-save="${esc(sp.id)}">
                  ${isSaved ? "❤️ Đã lưu" : "🤍 Lưu"}
                </button>
              </div>
              <div class="disc-cover-bot">
                <span class="disc-pill-dark">${esc(SPOT_CAT_LABELS[sp.cat] || sp.cat)}</span>
                <span class="disc-pill-dark">${esc(sp.priceLabel)}</span>
              </div>
            </div>

            <div class="disc-card-body">
              <div class="disc-card-title">${esc(sp.name)}</div>
              <div class="disc-card-desc">📍 ${esc(sp.address)} · ${esc(sp.note)}</div>
              <div class="disc-tag-row">
                ${sp.tags.map((t) => `<span class="disc-mini-tag">${esc(t)}</span>`).join("")}
              </div>
              <div class="disc-card-actions">
                <a class="disc-card-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">
                  <i class="fa-solid fa-map-location-dot"></i> Maps
                </a>
                <button type="button" class="disc-card-btn" data-spot-tiktok="${esc("review " + sp.name + " " + sp.city)}">
                  🎬 TikTok
                </button>
                <button type="button" class="disc-card-btn primary" data-spot-add="${esc(sp.id)}" title="Thêm vào chuyến đi đang mở">
                  + Lịch
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }
  }

  // =========================================================
  // 5. POPUP CHI TIẾT LỊCH TRÌNH & TẠO CHUYẾN ĐI THẬT 1 CHẠM
  // =========================================================

  function openItinModal(id) {
    const it = ITINERARY_LIBRARY.find((x) => x.id === id);
    if (!it) return;
    DiscState.activeItinId = id;
    DiscState.activeDayIdx = 0;

    // Gợi ý mặc định thứ 6 hoặc thứ 7 gần nhất
    const d = new Date();
    d.setDate(d.getDate() + 7);
    const dateInput = document.getElementById("disc-start-date");
    if (dateInput) dateInput.value = d.toISOString().slice(0, 10);

    renderItinModal();
    document.getElementById("disc-detail-modal").classList.remove("hidden");
  }

  function renderItinModal() {
    const it = ITINERARY_LIBRARY.find((x) => x.id === DiscState.activeItinId);
    const body = document.getElementById("disc-modal-body");
    const titleEl = document.getElementById("disc-modal-title");
    const saveBtn = document.getElementById("disc-modal-save");
    if (!it || !body) return;

    const isSaved = DiscState.savedIds.has(it.id);
    titleEl.innerHTML = `${it.icon} ${esc(it.dest)} ${esc(it.duration)} — ${esc(it.vibe)}`;
    if (saveBtn) saveBtn.textContent = isSaved ? "❤️ Đã lưu" : "🤍 Lưu lại";

    const chkMap = DiscState.modalChecklistDone[it.id] || {};
    const doneCnt = it.checklist.filter((_, idx) => Boolean(chkMap[idx])).length;

    const daysToShow =
      DiscState.activeDayIdx === -1
        ? it.days.map((d, idx) => ({ d, idx }))
        : [{ d: it.days[DiscState.activeDayIdx] || it.days[0], idx: DiscState.activeDayIdx }];

    body.innerHTML = `
      <!-- 4 thẻ tổng quan chuẩn BlindHint -->
      <div class="disc-kpi-grid">
        <div class="disc-kpi-card">
          <div class="disc-kpi-label">Thời lượng</div>
          <div class="disc-kpi-val">${esc(it.duration)}</div>
          <div class="disc-kpi-sub">${esc(it.vibe)}</div>
        </div>
        <div class="disc-kpi-card">
          <div class="disc-kpi-label">Dự trù 2 người</div>
          <div class="disc-kpi-val accent">${esc(it.budgetLabel)}</div>
          <div class="disc-kpi-sub">Tính đủ từ TP.HCM</div>
        </div>
        <div class="disc-kpi-card">
          <div class="disc-kpi-label">Mùa đẹp nhất</div>
          <div class="disc-kpi-val" style="font-size:0.86rem;">${esc(it.bestSeason)}</div>
        </div>
        <div class="disc-kpi-card">
          <div class="disc-kpi-label">Di chuyển tối ưu</div>
          <div class="disc-kpi-val" style="font-size:0.84rem;">${esc(it.transport)}</div>
        </div>
      </div>

      <!-- Tóm tắt + Nút Copy Zalo & Review TikTok -->
      <div class="disc-summary-bar">
        <div class="disc-summary-text">${esc(it.summary)}</div>
        <div class="disc-summary-actions">
          <button type="button" class="btn btn-soft btn-sm" id="disc-copy-zalo">
            <i class="fa-regular fa-copy"></i> Copy gửi Zalo
          </button>
          <button type="button" class="btn btn-soft btn-sm" id="disc-review-tt">
            🎬 Review TikTok
          </button>
        </div>
      </div>

      <!-- Thanh chọn ngày -->
      <div class="disc-day-head-bar">
        <h4>Lịch trình chi tiết từng ngày</h4>
        <div class="disc-day-tabs">
          ${it.days
            .map((_, idx) => `<button type="button" class="disc-cat-chip ${DiscState.activeDayIdx === idx ? "active" : ""}" data-disc-day="${idx}">Ngày ${idx + 1}</button>`)
            .join("")}
          <button type="button" class="disc-cat-chip ${DiscState.activeDayIdx === -1 ? "active" : ""}" data-disc-day="-1">Tất cả ngày</button>
        </div>
      </div>

      <!-- Danh sách từng chặng có nhãn giá -->
      ${daysToShow
        .map(({ d, idx }) => `
          <div class="disc-day-block">
            <div class="disc-day-title">
              <span>Ngày ${idx + 1}: ${esc(d.title)}</span>
              <span class="badge badge-upcoming">${d.items.length} chặng</span>
            </div>
            <div class="disc-step-list">
              ${d.items
                .map((st) => {
                  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.loc)}`;
                  return `
                    <div class="disc-step-row">
                      <div class="disc-step-left">
                        <div class="disc-step-meta">
                          <span class="disc-time-pill">${esc(st.time)}</span>
                          <span style="font-size:0.76rem;color:#64748b;font-weight:700;">${esc(st.slot)}</span>
                        </div>
                        <div class="disc-step-title">${esc(st.title)}</div>
                        <a class="disc-step-loc" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">
                          <i class="fa-solid fa-location-dot"></i> ${esc(st.loc)} ↗
                        </a>
                        ${st.tip ? `<div class="disc-step-tip">${esc(st.tip)}</div>` : ""}
                      </div>
                      <span class="disc-cost-pill">${esc(st.cost)}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `)
        .join("")}

      <!-- 2 cột song song: Dự trù chi phí & Checklist -->
      <div class="disc-two-col">
        <div class="disc-sub-card">
          <div class="disc-sub-head">
            <span>💰 Dự trù chi phí (2 người)</span>
            <span style="color:#176fd0;font-size:0.84rem;">${esc(it.budgetLabel)}</span>
          </div>
          ${it.budgetBreakdown
            .map((b) => `<div class="disc-budget-row"><span>${esc(b.label)}</span><strong>${esc(b.amount)}</strong></div>`)
            .join("")}
        </div>

        <div class="disc-sub-card">
          <div class="disc-sub-head">
            <span>✅ Checklist chuẩn bị</span>
            <span style="color:#047857;font-size:0.82rem;">Đã xong ${doneCnt}/${it.checklist.length}</span>
          </div>
          ${it.checklist
            .map((txt, idx) => {
              const checked = Boolean(chkMap[idx]);
              return `
                <label class="disc-chk-item ${checked ? "is-done" : ""}">
                  <input type="checkbox" data-disc-chk="${idx}" ${checked ? "checked" : ""}>
                  <span>${esc(txt)}</span>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>

      <!-- Mẹo nhỏ cho chuyến đi trọn vẹn -->
      <div class="disc-tips-box">
        <strong>💡 Mẹo nhỏ cho chuyến đi trọn vẹn:</strong>
        <ul>
          ${it.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function addDaysIso(dateStr, offset) {
    const p = dateStr.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + offset);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  async function applyTemplateAsRealTrip() {
    if (DiscState.isApplying) return;
    if (!navigator.onLine) { toast("Đang mất mạng, chưa thể tạo chuyến đi trên Firebase.", "error"); return; }
    if (typeof db === "undefined" || !db) { toast("Chưa kết nối Firebase.", "error"); return; }

    const it = ITINERARY_LIBRARY.find((x) => x.id === DiscState.activeItinId);
    if (!it) return;

    const startDate = document.getElementById("disc-start-date")?.value || new Date().toISOString().slice(0, 10);
    const endDate = addDaysIso(startDate, Math.max(0, it.daysCount - 1));

    const btn = document.getElementById("disc-apply-btn");
    DiscState.isApplying = true;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang tạo chuyến đi...`;

    try {
      const tripChecklist = it.checklist.map((text, idx) => ({
        id: `chk_${Date.now()}_${idx}`,
        text,
        who: "Cả hai",
        done: Boolean((DiscState.modalChecklistDone[it.id] || {})[idx])
      }));

      const tripRef = await db.collection("trips").add({
        name: `${it.dest} ${it.duration} — ${it.vibe}`,
        destination: it.dest,
        startDate,
        endDate,
        status: "upcoming",
        holiday: it.seasonTag,
        budget: Math.round(it.budgetMax * 1000000),
        note: `${it.summary} | Di chuyển: ${it.transport}`,
        tripChecklist,
        tripBookings: [],
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      const batch = db.batch();
      const actCol = tripRef.collection("activities");
      it.days.forEach((day, dIdx) => {
        const dStr = addDaysIso(startDate, dIdx);
        day.items.forEach((st) => {
          batch.set(actCol.doc(), {
            date: dStr,
            startTime: st.time,
            title: st.title,
            location: st.loc,
            category: st.title.toLowerCase().match(/ăn|lẩu|bún|bánh|hải sản|cơm|cafe|cà phê|nem|gà|bò/) ? "food" : "sightseeing",
            note: `${st.tip}${st.cost ? ` · Dự kiến: ${st.cost}` : ""}`,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        });
      });
      await batch.commit();

      if (typeof AppState !== "undefined") AppState.selectedTripId = tripRef.id;
      document.getElementById("disc-detail-modal").classList.add("hidden");
      document.querySelector('.tab-btn[data-tab="itinerary"]')?.click();
      toast(`Đã tạo chuyến "${it.dest} ${it.duration}" kèm toàn bộ lịch trình & checklist! 🎉`, "success");
    } catch (err) {
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi tạo chuyến đi.", "error");
    } finally {
      DiscState.isApplying = false;
      btn.disabled = false;
      btn.innerHTML = `<i class="fa-solid fa-rocket"></i> Tạo chuyến đi thật từ mẫu này`;
    }
  }

  async function addSpotToCurrentTrip(spotId) {
    const sp = DISCOVERY_SPOTS.find((x) => x.id === spotId);
    if (!sp) return;
    if (!navigator.onLine) { toast("Đang mất mạng, không thể thêm vào lịch.", "error"); return; }

    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const activeTrip =
      (typeof AppState !== "undefined" && AppState.selectedTripId
        ? trips.find((t) => t.id === AppState.selectedTripId)
        : null) || trips[0] || null;

    if (!activeTrip) {
      toast("Hãy tạo 1 chuyến đi ở Tab Lịch trình trước khi thêm địa điểm nhé!", "info");
      return;
    }

    try {
      await db.collection("trips").doc(activeTrip.id).collection("activities").add({
        date: activeTrip.startDate || new Date().toISOString().slice(0, 10),
        startTime: sp.cat === "hotpot" || sp.cat === "seafood" ? "18:30" : "15:30",
        title: sp.name,
        location: `${sp.name}, ${sp.city}`,
        category: sp.cat === "hotpot" || sp.cat === "seafood" || sp.cat === "cafe" ? "food" : "sightseeing",
        note: `${sp.note} · Giá tham khảo: ${sp.priceLabel}`,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      toast(`Đã thêm "${sp.name}" vào chuyến "${activeTrip.name}"! 💙`, "success");
    } catch (err) {
      toast("Lỗi thêm vào chuyến đi.", "error");
    }
  }

  // =========================================================
  // 6. GẮN SỰ KIỆN
  // =========================================================

  function bindDiscoveryEvents() {
    const root = document.getElementById("disc-root");
    if (!root || root.dataset.bound) return;
    root.dataset.bound = "1";

    root.addEventListener("click", (e) => {
      const modeBtn = e.target.closest("[data-disc-mode]");
      if (modeBtn) {
        DiscState.mode = modeBtn.dataset.discMode;
        DiscState.onlySaved = false;
        renderDiscoveryContent();
        return;
      }

      if (e.target.closest("#disc-reset-btn")) {
        DiscState.search = "";
        DiscState.destFilter = "ALL";
        DiscState.durFilter = "ALL";
        DiscState.budgetFilter = "ALL";
        DiscState.spotCity = "ALL";
        DiscState.spotCat = "ALL";
        DiscState.spotPrice = "ALL";
        DiscState.onlySaved = false;
        renderDiscoveryContent();
        return;
      }

      const quickBtn = e.target.closest("[data-disc-quick]");
      if (quickBtn) {
        const q = quickBtn.dataset.discQuick;
        if (q === "all") { DiscState.budgetFilter = "ALL"; DiscState.onlySaved = false; }
        else if (q === "under6") { DiscState.budgetFilter = DiscState.budgetFilter === "UNDER6" ? "ALL" : "UNDER6"; DiscState.onlySaved = false; }
        else if (q === "saved") { DiscState.onlySaved = !DiscState.onlySaved; }
        renderDiscoveryContent();
        return;
      }

      const catBtn = e.target.closest("[data-spot-cat]");
      if (catBtn) {
        DiscState.spotCat = catBtn.dataset.spotCat;
        DiscState.onlySaved = false;
        renderDiscoveryContent();
        return;
      }

      const saveBtn = e.target.closest("[data-disc-save]");
      if (saveBtn) {
        toggleSaveId(saveBtn.dataset.discSave);
        return;
      }

      const openItin = e.target.closest("[data-open-itin]");
      if (openItin) {
        openItinModal(openItin.dataset.openItin);
        return;
      }

      const ttBtn = e.target.closest("[data-spot-tiktok]");
      if (ttBtn) {
        openTikTokSmart(ttBtn.dataset.spotTiktok);
        return;
      }

      const addSpot = e.target.closest("[data-spot-add]");
      if (addSpot) {
        addSpotToCurrentTrip(addSpot.dataset.spotAdd);
      }
    });

    root.addEventListener("input", (e) => {
      if (e.target && e.target.id === "disc-search-input") {
        DiscState.search = e.target.value;
        const pos = e.target.selectionStart;
        renderDiscoveryContent();
        const inp = document.getElementById("disc-search-input");
        if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (err) {} }
      }
    });

    root.addEventListener("change", (e) => {
      const id = e.target && e.target.id;
      if (id === "disc-f-dest") DiscState.destFilter = e.target.value;
      else if (id === "disc-f-dur") DiscState.durFilter = e.target.value;
      else if (id === "disc-f-budget") DiscState.budgetFilter = e.target.value;
      else if (id === "disc-s-city") DiscState.spotCity = e.target.value;
      else if (id === "disc-s-price") DiscState.spotPrice = e.target.value;
      else return;
      renderDiscoveryContent();
    });

    document.getElementById("disc-modal-body")?.addEventListener("click", (e) => {
      const dayBtn = e.target.closest("[data-disc-day]");
      if (dayBtn) {
        DiscState.activeDayIdx = Number(dayBtn.dataset.discDay);
        renderItinModal();
        return;
      }

      if (e.target.closest("#disc-copy-zalo")) {
        const it = ITINERARY_LIBRARY.find((x) => x.id === DiscState.activeItinId);
        if (!it) return;
        const text = [
          `${it.icon} LỊCH TRÌNH ${it.dest.toUpperCase()} ${it.duration} (${it.budgetLabel})`,
          `🚌 Di chuyển: ${it.transport}`,
          "",
          ...it.days.map((d, i) => `📅 NGÀY ${i + 1}: ${d.title}\n` + d.items.map((s) => `• ${s.time} - ${s.title} (${s.cost})`).join("\n")),
          "",
          `💡 Mẹo nhỏ: ${it.tips.join(" | ")}`
        ].join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => toast("Đã copy trọn bộ lịch trình — dán vào Zalo gửi Hỉu Dìa thôi! 💙", "success"));
        }
        return;
      }

      if (e.target.closest("#disc-review-tt")) {
        const it = ITINERARY_LIBRARY.find((x) => x.id === DiscState.activeItinId);
        if (it) openTikTokSmart(`review du lịch ${it.dest} ${it.duration}`);
      }
    });

    document.getElementById("disc-modal-body")?.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-disc-chk]");
      if (!cb || !DiscState.activeItinId) return;
      const idx = Number(cb.dataset.discChk);
      if (!DiscState.modalChecklistDone[DiscState.activeItinId]) DiscState.modalChecklistDone[DiscState.activeItinId] = {};
      DiscState.modalChecklistDone[DiscState.activeItinId][idx] = cb.checked;
      renderItinModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectDiscoveryStyles();
    loadSavedLocal();
    mountDiscoveryTab();
    setTimeout(mountDiscoveryTab, 500);

    if (typeof auth !== "undefined" && auth) {
      auth.onAuthStateChanged((user) => {
        if (user) subscribeSavedDiscovery();
        else if (DiscState.unsubSaved) { DiscState.unsubSaved(); DiscState.unsubSaved = null; }
      });
    }
  });
})();
