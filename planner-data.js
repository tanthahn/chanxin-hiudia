// =========================================================
// DỮ LIỆU SO SÁNH PHƯƠNG TIỆN (TỪ Q. BÌNH TÂN / BX MIỀN TÂY)
// & ĐỊNH MỨC CHI PHÍ THỰC TẾ 12/2026 (planner-data.js)
// =========================================================

window.TRAVEL_COST_UPDATED = "12/2026";
window.USER_HOME_ORIGIN = "Quận Bình Tân (gần Bến xe Miền Tây), TP.HCM";

window.TRAVEL_PLANNER_DATA = {
  nhatrang: {
    id: "nhatrang",
    name: "Nha Trang, Khánh Hòa",
    distanceNote: "Cách TP.HCM ~410–430 km",
    transports: [
      {
        id: "bus-sleeper",
        type: "Xe giường nằm / Limousine đêm",
        providers: "Liên Hưng, Thịnh Phát (VP Sư Vạn Hạnh Q5), Trà Lan Viên (Q1), Phương Trang",
        pickupNote: "Gần Bình Tân nhất: bắt xe VP Quận 5 (Thịnh Phát) hoặc Quận 1 (~20–30p Grab từ Bình Tân). Tránh đón ở BX Miền Đông mới (Thủ Đức) vì tốn thêm 1 tiếng + ~350k Grab 2 chiều.",
        oneWayMin: 270000,
        oneWayMax: 450000,
        typicalOneWay: 350000,
        transferRoundTripFor2: 200000,
        duration: "7 – 8 tiếng (cao tốc đêm)",
        pros: "Rẻ nhất, đi chuyến 22h ngủ 1 giấc tới nơi ~5h30–6h sáng, tiết kiệm 1 đêm khách sạn.",
        cons: "Hơi lắc nhẹ nếu dễ say xe; xe limousine phòng đôi/cabin giá ~420k–450k êm hơn hẳn.",
        convenienceScore: 2
      },
      {
        id: "train-snt2",
        type: "Tàu hỏa đêm SNT2 / Tàu SE (Ga Sài Gòn)",
        providers: "Đường sắt Việt Nam — Tàu SNT2 (21:45–05:40), SE6/SE8",
        pickupNote: "Ra Ga Sài Gòn (Quận 3) cách Bình Tân ~25–35 phút (Grab ~100k–130k/lượt). Ga Nha Trang nằm ngay trung tâm thành phố.",
        oneWayMin: 404000,
        oneWayMax: 730000,
        typicalOneWay: 511000,
        transferRoundTripFor2: 260000,
        duration: "7,5 – 8 tiếng",
        pros: "Cực kỳ êm, không say xe, giường nằm khoang 4 (SNT2 từ 511k/chiều) ngủ rất đã, tới thẳng trung tâm lúc 5h40 sáng.",
        cons: "Cuối tuần/lễ giá thường tăng 20–40%; nên đặt trước 15–30 ngày trên Vexere/dsvn.vn.",
        convenienceScore: 3
      },
      {
        id: "flight-cxr",
        type: "Máy bay (Tân Sơn Nhất -> Cam Ranh)",
        providers: "Vietjet Air, Vietnam Airlines",
        pickupNote: "Ra Tân Sơn Nhất (~30–40p từ Bình Tân). Lưu ý sân bay Cam Ranh cách trung tâm Nha Trang ~35 km (bus 65k/người hoặc taxi ~280k–350k/lượt).",
        oneWayMin: 620000,
        oneWayMax: 1200000,
        typicalOneWay: 750000,
        transferRoundTripFor2: 650000,
        duration: "1g10p bay (+ ~2,5 tiếng thủ tục & di chuyển sân bay)",
        pros: "Bay nhanh, không mệt vì đi đêm.",
        cons: "Tổng 2 người khứ hồi + trung chuyển Cam Ranh thường từ 3,4 – 4,5 triệu -> dễ làm ngân sách 6tr bị căng.",
        convenienceScore: 1
      }
    ],
    localRental: {
      motorbikePerDay: 140000,
      gasPerDay: 40000,
      note: "Thuê xe tay ga giao tận khách sạn 120k–150k/ngày (xe số ~100k–120k). Đi 2 người thuê xe máy lợi hơn đi Grab rất nhiều."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS 2 sao sạch gần biển", perNight: 450000, note: "Khu hẻm Trần Phú / Nguyễn Thiện Thuật, sạch sẽ, dễ đi bộ ra biển." },
      { id: "standard", label: "Khách sạn 3 sao trung tâm", perNight: 700000, note: "Có thang máy, phòng rộng, nhiều chỗ kèm ăn sáng." },
      { id: "comfort", label: "KS 4 sao view biển / có hồ bơi", perNight: 1250000, note: "View biển đẹp, phù hợp nếu ngân sách từ 8tr trở lên." }
    ],
    foodTiers: [
      { id: "budget", label: "Đặc sản bình dân (ngon & tiết kiệm)", perDayFor2: 420000, note: "Sáng bún cá/bánh căn (90k) + Trưa cơm gà (110k) + Chiều cà phê (70k) + Tối nem nướng/hải sản nhẹ (150k)." },
      { id: "standard", label: "Thoải mái + có bữa hải sản Bờ Kè", perDayFor2: 620000, note: "Đủ đặc sản địa phương + 1 bữa hải sản tươi ngon cho 2 người (~350k–450k)." },
      { id: "comfort", label: "Ăn thả ga hải sản & quán đẹp", perDayFor2: 900000, note: "Tôm hùm/nhum/ốc hương thoải mái + lounge Sailing Club." }
    ],
    foodSpotsRef: [
      { name: "Bún cá Nguyên Loan / Năm Beo", priceRange: "35k – 50k/tô", note: "Sáng ăn nóng hổi, nước dùng thanh" },
      { name: "Bánh căn mực 51 Tô Hiến Thành", priceRange: "50k – 80k/2 người", note: "Mực tươi đổ nóng, chấm mắm xoài" },
      { name: "Nem nướng Đặng Văn Quyên", priceRange: "60k – 70k/phần", note: "2 phần + nước ~150k no căng" },
      { name: "Cơm gà Hà / Trâm Anh", priceRange: "50k – 65k/đĩa", note: "Gà ta chắc thịt, ăn trưa gọn" },
      { name: "Hải sản khu Tháp Bà / Bờ Kè", priceRange: "350k – 550k/2 người", note: "Nhớ hỏi giá trước khi cân" }
    ],
    activityPackages: [
      { id: "act-free", label: "Khám phá biển & phố tự do (siêu tiết kiệm)", costFor2: 180000, summary: "Tháp Bà Ponagar (30k) + Viện Hải Dương Học (40k) + Hòn Chồng (30k) + Đèo Lương Sơn & tắm biển miễn phí.", linkedThemeId: "nt-citychill" },
      { id: "act-island-mud", label: "Tour 3 đảo cano + Tắm bùn I-Resort (cân bằng)", costFor2: 1450000, summary: "Tour 3 đảo ghép cano kèm ăn trưa (~380k–450k/người) + Tắm bùn bồn riêng I-Resort (350k–400k/người).", linkedThemeId: "nt-islands-night" },
      { id: "act-vin-after16", label: "VinWonders sau 16h + Tắm bùn khoáng (mẹo tiết kiệm)", costFor2: 1850000, summary: "Vé VinWonders sau 16:00 + cáp treo 2 chiều (700k/người, vẫn kịp ngắm hoàng hôn & xem Tata Show) + tắm khoáng I-Resort (~200k/người).", linkedThemeId: "nt-vinwonders" },
      { id: "act-vin-full", label: "VinWonders trọn ngày (vé tiêu chuẩn 1.050k/người)", costFor2: 2250000, summary: "Vé VinWonders tiêu chuẩn 2026 (1.050k x 2 = 2.100k) + vé lẻ Tháp Bà/Hòn Chồng (~150k). Nên đi ngày thường.", linkedThemeId: "nt-vinwonders" }
    ],
    checkLinks: [
      { label: "Tra vé xe Vexere", url: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-nha-trang-khanh-hoa-129t23591.html" },
      { label: "Tra vé tàu Ga SG - Nha Trang", url: "https://dsvn.vn/" },
      { label: "Giá vé VinWonders chính thức", url: "https://vinpearl.com/vi/gia-ve-vinwonders-nha-trang" }
    ]
  },

  dalat: {
    id: "dalat",
    name: "Đà Lạt, Lâm Đồng",
    distanceNote: "Cách TP.HCM ~305 km",
    transports: [
      {
        id: "futa-bxmt",
        type: "Xe Phương Trang (đón thẳng BX Miền Tây)",
        providers: "FUTA Bus Lines — Bến xe Miền Tây (An Lạc, Bình Tân)",
        pickupNote: "Cực tiện từ Bình Tân: cách nhà chỉ 5–10 phút! Lên xe thẳng tại BX Miền Tây, có xe trung chuyển miễn phí tận homestay ở Đà Lạt.",
        oneWayMin: 245000,
        oneWayMax: 290000,
        typicalOneWay: 290000,
        transferRoundTripFor2: 80000,
        duration: "6,5 – 7,5 tiếng",
        pros: "Tiết kiệm và tiện nhất cho người ở Bình Tân, chạy 24/24, có trung chuyển miễn phí tại Đà Lạt.",
        cons: "Giường nằm phổ thông, nếu thích phòng đôi riêng tư hãy xem mục Limousine cabin.",
        convenienceScore: 3
      },
      {
        id: "limo-cabin",
        type: "Xe Limousine phòng đôi / Cabin VIP",
        providers: "Long Vân, Nguyễn Kim, Trọng Minh, Phong Phú",
        pickupNote: "Đón ở khu vực Quận 5 / Quận 10 / Bến xe Miền Tây tùy hãng (~15–25p từ Bình Tân).",
        oneWayMin: 350000,
        oneWayMax: 480000,
        typicalOneWay: 400000,
        transferRoundTripFor2: 140000,
        duration: "6 – 7 tiếng",
        pros: "Cabin riêng tư có rèm che, cổng sạc, có loại phòng đôi cho 2 người (~750k–800k/phòng/lượt) cực hợp cặp đôi.",
        cons: "Cao hơn Phương Trang ~200k–250k/người khứ hồi; cuối tuần cần đặt sớm.",
        convenienceScore: 2
      },
      {
        id: "flight-dli",
        type: "Máy bay (Tân Sơn Nhất -> Liên Khương)",
        providers: "Vietjet Air, Vietnam Airlines",
        pickupNote: "Sân bay Liên Khương cách trung tâm Đà Lạt ~30 km (xe bus sân bay 50k/người hoặc taxi ~250k/lượt).",
        oneWayMin: 717000,
        oneWayMax: 1500000,
        typicalOneWay: 950000,
        transferRoundTripFor2: 500000,
        duration: "55 phút bay (+ ~2,5 tiếng thủ tục & di chuyển)",
        pros: "Không phải đi xe đèo ban đêm.",
        cons: "Tổng chi phí cao gấp 3–4 lần đi xe khách, kém tối ưu với chặng chỉ ~300km.",
        convenienceScore: 1
      }
    ],
    localRental: {
      motorbikePerDay: 140000,
      gasPerDay: 45000,
      note: "Xe tay ga khỏe leo dốc ~130k–150k/ngày (xe số ~100k–120k). Nhớ kiểm tra phanh trước khi chạy đèo."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay xinh gần trung tâm", perNight: 450000, note: "Phòng sạch đẹp, dễ đi bộ ra Chợ đêm và Hồ Xuân Hương." },
      { id: "standard", label: "Homestay view đồi / KS 3 sao", perNight: 750000, note: "Ban công thoáng, chụp ảnh đẹp ngay tại phòng." },
      { id: "comfort", label: "Boutique Villa / View rừng thông", perNight: 1300000, note: "Riêng tư lãng mạn, phù hợp ngân sách dư dả." }
    ],
    foodTiers: [
      { id: "budget", label: "Ăn đặc sản & cà phê tiết kiệm", perDayFor2: 400000, note: "Bánh ướt lòng gà / bánh căn (90k) + cơm/nem nướng (110k) + 1 quán cà phê view đẹp (120k) + lẩu/đồ ăn vặt (180k)." },
      { id: "standard", label: "Ăn ngon đủ món + 2 quán cà phê đẹp", perDayFor2: 600000, note: "Có lẩu gà lá é / lẩu bò Ba Toa / BBQ nướng ngói thoải mái mỗi tối." },
      { id: "comfort", label: "BBQ view đồi + Acoustic & quán sang", perDayFor2: 900000, note: "Thưởng thức đầy đủ nhà hàng view thung lũng và đêm nhạc." }
    ],
    foodSpotsRef: [
      { name: "Bánh ướt lòng gà Long / Trang", priceRange: "45k – 60k/phần", note: "Ăn sáng nóng hổi" },
      { name: "Bánh căn Nhà Chung / Tăng Bạt Hổ", priceRange: "40k – 60k/phần", note: "Ăn sáng hoặc xế chiều" },
      { name: "Lẩu gà lá é Tao Ngộ", priceRange: "250k – 300k/nồi nhỏ", note: "2 người ăn no căng" },
      { name: "Lẩu bò Ba Toa (Quán Gỗ)", priceRange: "250k – 350k/nồi", note: "Đi trước 18h30 đỡ chờ bàn" },
      { name: "Tiệm cà phê Túi Mơ To / Bình Minh Ơi", priceRange: "60k – 80k/ly", note: "Nước uống đã gồm chụp ảnh" }
    ],
    activityPackages: [
      { id: "dl-chill", label: "Săn mây Cầu Đất + Hồ Tuyền Lâm + Xóm Lèo (tối ưu)", costFor2: 200000, summary: "Đồi chè Cầu Đất, Hồ Tuyền Lâm, Xóm Lèo, Ga Đà Lạt (50k/người) — chi phí vé cực thấp, dành ngân sách ăn ngon & ở đẹp.", linkedThemeId: "dl-chill" },
      { id: "dl-full", label: "Thêm Nông trại Cún / Vườn hoa / Đạp vịt / Nhạc Acoustic", costFor2: 650000, summary: "Puppy Farm (~100k/người) + Đạp vịt Hồ Xuân Hương (~120k) + Đêm nhạc Acoustic (~150k/người).", linkedThemeId: "dl-caudat" }
    ],
    checkLinks: [
      { label: "Đặt xe Phương Trang (BX Miền Tây)", url: "https://futabus.vn/" },
      { label: "So sánh xe Limousine Vexere", url: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-da-lat-lam-dong-129t23991.html" }
    ]
  },

  vungtau: {
    id: "vungtau",
    name: "Vũng Tàu, Bà Rịa - Vũng Tàu",
    distanceNote: "Cách Bình Tân ~110 – 120 km",
    transports: [
      {
        id: "motorbike-self",
        type: "Tự chạy xe máy (phà Cát Lái hoặc QL51)",
        providers: "Xe máy cá nhân từ Quận Bình Tân",
        pickupNote: "Chủ động giờ đi 6h00 sáng từ Bình Tân, tới nơi ~9h00, không tốn tiền thuê xe máy tại Vũng Tàu.",
        oneWayMin: 60000,
        oneWayMax: 80000,
        typicalOneWay: 40000,
        transferRoundTripFor2: 0,
        duration: "2,5 – 3 tiếng",
        pros: "Rẻ nhất tuyệt đối (~150k tiền xăng 2 chiều cho cả 2 người) và sẵn xe đi biển, Phước Hải, Hải Đăng.",
        cons: "Khúc QL51 hơi nhiều xe tải, nắng bụi nếu đi trưa; nên mặc áo khoác kỹ và đi sớm.",
        convenienceScore: 2
      },
      {
        id: "bus-bxmt",
        type: "Xe 16 chỗ / Limousine đón ngay BX Miền Tây",
        providers: "Toàn Thắng (180k xe 16 chỗ / 230k Limo), Hoa Mai (170k / 220k)",
        pickupNote: "Xuất phát thẳng tại Bến xe Miền Tây (An Lạc, Bình Tân) — cách nhà 5–10 phút, cực kỳ khỏe!",
        oneWayMin: 170000,
        oneWayMax: 230000,
        typicalOneWay: 200000,
        transferRoundTripFor2: 80000,
        duration: "2,5 – 3 tiếng",
        pros: "Ngồi máy lạnh mát rượi, không lo nắng bụi hay mệt tay lái, trả tận nơi khu trung tâm Vũng Tàu.",
        cons: "Xuống tới Vũng Tàu cần thuê thêm xe máy (~130k/ngày) để đi chơi.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 130000,
      gasPerDay: 35000,
      note: "Nếu tự chạy xe máy từ TP.HCM xuống thì nhập 0₫ mục thuê xe khi đẩy sang Tab Chi phí."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch gần Bãi Sau", perNight: 450000, note: "Ngày thường ~350k–450k; thứ 7 thường tăng lên ~600k–700k." },
      { id: "standard", label: "Căn hộ view biển / KS 3 sao", perNight: 750000, note: "Rộng đẹp, đi bộ vài phút ra biển." },
      { id: "comfort", label: "Khách sạn 4 sao / Resort sát biển", perNight: 1400000, note: "Có hồ bơi vô cực và buffet sáng." }
    ],
    foodTiers: [
      { id: "budget", label: "Đặc sản Vũng Tàu tiết kiệm", perDayFor2: 400000, note: "Bánh khọt (120k) + Lẩu cá đuối (230k) + Yaourt/cà phê (80k)." },
      { id: "standard", label: "Đủ món ngon + Hải sản Chợ Xóm Lưới", perDayFor2: 650000, note: "Tự mua tôm, ghẹ, ốc Chợ Xóm Lưới hấp ăn cực đã." },
      { id: "comfort", label: "Hải sản nhà hàng + Beach bar", perDayFor2: 950000, note: "Ăn uống thoải mái sát biển." }
    ],
    foodSpotsRef: [
      { name: "Bánh khọt Gốc Vú Sữa / Cô Ba", priceRange: "55k – 70k/đĩa", note: "Đi sáng sớm cuối tuần đỡ đợi" },
      { name: "Lẩu cá đuối Hoàng Minh (Trương Công Định)", priceRange: "220k – 280k/nồi nhỏ", note: "Đủ 2 người ăn no" },
      { name: "Chợ Xóm Lưới (mua hải sản chế biến)", priceRange: "300k – 450k/2 người", note: "Tươi sống, công chế biến ~30k–40k/món" },
      { name: "Yaourt Cô Tiên & Trứng lòng đào", priceRange: "30k – 50k/2 người", note: "Nằm trên đường lên Hải Đăng" },
      { name: "Bánh bông lan trứng muối Gốc Cột Điện", priceRange: "65k – 75k/hộp", note: "Mua làm quà mang về" }
    ],
    activityPackages: [
      { id: "vt-free", label: "Hải Đăng, Mũi Nghinh Phong, Bạch Dinh & Tắm biển", costFor2: 120000, summary: "Bạch Dinh (15k/người), gửi xe, ghế tắm biển — hầu hết cảnh đẹp Vũng Tàu đều miễn phí.", linkedThemeId: "vt-chill" },
      { id: "vt-hohay", label: "Thêm Cáp treo Hồ Mây Park", costFor2: 800000, summary: "Vé cáp treo & vui chơi Hồ Mây (~400k/người) ngắm toàn cảnh Vũng Tàu từ đỉnh núi Lớn.", linkedThemeId: "vt-classic" }
    ],
    checkLinks: [
      { label: "Xe Toàn Thắng (BX Miền Tây)", url: "https://toanthangcar.com/" },
      { label: "So sánh xe Hoa Mai / Toàn Thắng", url: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-vung-tau-ba-ria-vung-tau-129t2131.html" }
    ]
  },

  phanthiet: {
    id: "phanthiet",
    name: "Phan Thiết - Mũi Né, Bình Thuận",
    distanceNote: "Cách TP.HCM ~185 km (cao tốc cực nhanh)",
    transports: [
      {
        id: "futa-pt",
        type: "Xe Phương Trang (đón thẳng BX Miền Tây)",
        providers: "FUTA Bus Lines — BX Miền Tây đi Phan Thiết / Mũi Né",
        pickupNote: "Đón ngay Bến xe Miền Tây (Bình Tân): chiều đi 230k–240k, chiều về BXMT từ 170k–240k, chạy cao tốc chỉ ~3–3,5 tiếng.",
        oneWayMin: 170000,
        oneWayMax: 240000,
        typicalOneWay: 230000,
        transferRoundTripFor2: 80000,
        duration: "3 – 3,5 tiếng",
        pros: "Nhanh, rẻ và tiện nhất từ Bình Tân; có trung chuyển ra tận khu resort Mũi Né.",
        cons: "Cuối tuần có thể hơi đông khúc cửa ngõ cao tốc.",
        convenienceScore: 3
      },
      {
        id: "train-spt2",
        type: "Tàu hỏa 5 sao SPT2 / Tàu SE (Ga Sài Gòn)",
        providers: "Tàu SPT2 (06:45–10:42, chạy T6–CN) hoặc Tàu SE xuống ga Bình Thuận",
        pickupNote: "Ra Ga Sài Gòn (Quận 3) cách Bình Tân ~25–35p. Tàu SPT2 dừng thẳng trung tâm Phan Thiết; tàu SE dừng ga Bình Thuận (cách trung tâm 12km).",
        oneWayMin: 134000,
        oneWayMax: 331000,
        typicalOneWay: 210000,
        transferRoundTripFor2: 260000,
        duration: "3,5 – 4 tiếng",
        pros: "Không kẹt xe, không say xe, trải nghiệm tàu 5 sao SPT2 ngồi ngắm cảnh rất chill.",
        cons: "Tàu SPT2 chỉ chạy T6–CN (1 chuyến/ngày); từ ga ra Mũi Né tốn thêm taxi ~200k hoặc thuê xe máy.",
        convenienceScore: 2
      },
      {
        id: "limo-muine",
        type: "Xe Limousine / Giường nằm trả tận resort Mũi Né",
        providers: "Hạnh Cafe, Tâm Hạnh, G5Car, Kumho",
        pickupNote: "Đón khu Quận 1 / Phạm Ngũ Lão (~25p từ Bình Tân), trả thẳng trước cửa resort dọc đường Nguyễn Đình Chiểu.",
        oneWayMin: 200000,
        oneWayMax: 360000,
        typicalOneWay: 260000,
        transferRoundTripFor2: 160000,
        duration: "3 – 3,5 tiếng",
        pros: "Trả thẳng tận cửa resort Mũi Né không phải đổi xe trung chuyển.",
        cons: "Phải di chuyển lên Quận 1 để lên xe.",
        convenienceScore: 2
      }
    ],
    localRental: {
      motorbikePerDay: 140000,
      gasPerDay: 40000,
      note: "Xe tay ga thuê tại Phan Thiết / Mũi Né ~130k–150k/ngày."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / Resort mini có hồ bơi", perNight: 550000, note: "Nhiều homestay xinh gần biển Nguyễn Đình Chiểu." },
      { id: "standard", label: "Resort 3–4 sao sát biển Mũi Né", perNight: 950000, note: "Có bãi biển riêng, hồ bơi và buffet sáng." },
      { id: "comfort", label: "Resort 4–5 sao cao cấp", perNight: 1600000, note: "Nghỉ dưỡng trọn vẹn tại bãi biển đẹp nhất." }
    ],
    foodTiers: [
      { id: "budget", label: "Đặc sản Phan Thiết tiết kiệm", perDayFor2: 400000, note: "Bánh căn (70k) + mì quảng vịt/bánh hỏi (100k) + răng mực & hải sản nhẹ (230k)." },
      { id: "standard", label: "Có Lẩu thả & Hải sản Bờ Kè", perDayFor2: 620000, note: "Đủ đặc sản + 1 bữa hải sản sát biển Bờ Kè." },
      { id: "comfort", label: "Hải sản cao cấp & Beach Club", perDayFor2: 900000, note: "Tôm hùm/cua + đồ uống beach bar ngắm hoàng hôn." }
    ],
    foodSpotsRef: [
      { name: "Bánh căn Phan Thiết & Bánh quai vạc", priceRange: "35k – 50k/phần", note: "Món sáng/xế cực ngon" },
      { name: "Lẩu thả Mũi Né (Sóc Nâu / Seahorse)", priceRange: "280k – 380k/phần 2 người", note: "Đặc sản đẹp mắt, tươi ngon" },
      { name: "Răng mực nướng (đường Nguyễn Tất Thành)", priceRange: "80k – 120k/2 người", note: "Ăn vặt tối nhất định phải thử" },
      { name: "Hải sản Bờ Kè Nguyễn Đình Chiểu", priceRange: "350k – 500k/2 người", note: "Ngồi ngay sát sóng biển" }
    ],
    activityPackages: [
      { id: "pt-free", label: "Tự chạy xe Suối Tiên, Làng Chài, Bãi đá & Tắm biển", costFor2: 180000, summary: "Suối Tiên (15k/người) + Mango Beach (~100k/người kèm nước) — siêu tiết kiệm.", linkedThemeId: "pt-chill" },
      { id: "pt-jeep", label: "Tour xe Jeep riêng Bàu Trắng + Suối Tiên + Làng Chài", costFor2: 750000, summary: "Thuê nguyên xe Jeep riêng (~550k/xe cho 2 người, đi 4h45 sáng) + vé xe địa hình lên đồi cát/đồ uống.", linkedThemeId: "pt-jeep" }
    ],
    checkLinks: [
      { label: "Đặt xe Phương Trang (BX Miền Tây)", url: "https://futabus.vn/" },
      { label: "Tra tàu 5 sao SPT2 (Ga Sài Gòn)", url: "https://dsvn.vn/" }
    ]
  },

  phuquy: {
    id: "phuquy",
    name: "Đảo Phú Quý, Bình Thuận",
    distanceNote: "TP.HCM -> Phan Thiết (~185 km) + Tàu cao tốc 2,5 tiếng",
    transports: [
      {
        id: "bus-fastferry",
        type: "Xe Phương Trang BX Miền Tây + Tàu cao tốc (Superdong / Phú Quý Express)",
        providers: "FUTA BX Miền Tây (~230k) + Tàu Superdong (344k) / Phú Quý Express (345k–395k)",
        pickupNote: "Đi chuyến đêm ~23h30 từ BX Miền Tây ra Phan Thiết sáng sớm, lên thẳng tàu cao tốc 6h30–7h30 ra đảo (tổng ~580k–635k/người/chiều).",
        oneWayMin: 575000,
        oneWayMax: 640000,
        typicalOneWay: 600000,
        transferRoundTripFor2: 120000,
        duration: "3 tiếng xe + 2,5 tiếng tàu cao tốc",
        pros: "Cách đi chuẩn và tối ưu duy nhất từ Bình Tân; tàu 2 thân Phú Quý Express / Trưng Trắc êm, ít say sóng hơn tàu 1 thân.",
        cons: "Phụ thuộc thời tiết biển (cần xem dự báo gió/sóng trước 3–5 ngày). Nhớ uống thuốc say sóng trước 30 phút.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 120000,
      gasPerDay: 30000,
      note: "Thuê trực tiếp tại homestay ~100k–120k/ngày (đảo nhỏ đi rất ít xăng). Không cần gửi xe máy từ đất liền vì cước gửi khá cao."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / Nhà nghỉ sạch gần cảng", perNight: 380000, note: "Chủ nhà nhiệt tình, hỗ trợ đón cảng và đặt tour cano." },
      { id: "standard", label: "Homestay decor đẹp / View biển", perNight: 650000, note: "Phòng mới, góc sống ảo đẹp ngay khuôn viên." },
      { id: "comfort", label: "Villa / Phòng hướng biển cao cấp", perNight: 1100000, note: "Số lượng ít, cần đặt sớm 2–3 tuần." }
    ],
    foodTiers: [
      { id: "budget", label: "Bò nóng & Cơm/Hải sản bình dân", perDayFor2: 420000, note: "Bún bò/bánh căn (80k) + cơm trưa (110k) + bò nóng tối (230k)." },
      { id: "standard", label: "Đủ Bò nóng + Hải sản Làng bè tươi", perDayFor2: 650000, note: "Ăn ngon cả bò nóng Hòa Thướng lẫn hải sản tươi tại bè." },
      { id: "comfort", label: "Thưởng thức thêm Cua Huỳnh Đế", perDayFor2: 1050000, note: "Cua huỳnh đế đặc sản đảo giá ~1tr–1,3tr/kg tùy mùa." }
    ],
    foodSpotsRef: [
      { name: "Bò nóng Hòa Thướng / Ngọc Tình", priceRange: "220k – 280k/2 người", note: "Thịt bò tơ mềm ngọt cực đỉnh" },
      { name: "Hải sản Làng bè Làng Chài", priceRange: "350k – 500k/2 người", note: "Chọn cá mú, ốc nhảy, nhum tươi tại bè" },
      { name: "Cháo nhum & Gỏi ốc giác", priceRange: "100k – 150k/2 người", note: "Đồ biển tươi rói, giá bình dân" }
    ],
    activityPackages: [
      { id: "pq-free", label: "Khám phá vòng quanh đảo tự do (Dốc Phượt, Gành Hang, Quạt gió)", costFor2: 100000, summary: "Tất cả điểm check-in trên đảo Phú Quý đều miễn phí vào cổng.", linkedThemeId: "pq-chill" },
      { id: "pq-cano", label: "Tour Cano Hòn Tranh + Chèo SUP + Lặn ngắm san hô", costFor2: 550000, summary: "Tour ghép cano ~250k–280k/người (có chụp ảnh flycam SUP cực đẹp).", linkedThemeId: "pq-hontranh" }
    ],
    checkLinks: [
      { label: "Tra tàu cao tốc Phan Thiết - Phú Quý", url: "https://vetaucaotoc.net/product/ve-tau-phan-thiet-phu-quy/" },
      { label: "Đặt xe Phương Trang (BX Miền Tây)", url: "https://futabus.vn/" }
    ]
  },

  phuquoc: {
    id: "phuquoc",
    name: "Phú Quốc, Kiên Giang",
    distanceNote: "Bay ~1 tiếng hoặc Xe BX Miền Tây + Tàu cao tốc",
    transports: [
      {
        id: "bus-ferry-hatien",
        type: "Xe Phương Trang BX Miền Tây + Tàu Superdong (Tiết kiệm nhất)",
        providers: "FUTA BX Miền Tây -> Kiên Giang (260k) + Tàu Superdong Hà Tiên (230k) / Rạch Giá (~330k)",
        pickupNote: "Cực lợi thế cho người ở Bình Tân! Lên xe giường nằm đêm 22h ngay tại BX Miền Tây -> sáng tới bến tàu ra đảo (tổng ~490k–590k/người/chiều).",
        oneWayMin: 490000,
        oneWayMax: 590000,
        typicalOneWay: 520000,
        transferRoundTripFor2: 200000,
        duration: "6 – 7 tiếng xe đêm + 1,5 – 2,5 tiếng tàu cao tốc",
        pros: "Tiết kiệm được 1,5 – 2,5 triệu cho 2 người so với bay -> cực hợp ngân sách 6 triệu để còn tiền đi Hòn Thơm / ăn ghẹ Hàm Ninh.",
        cons: "Mất thời gian di chuyển hơn bay; nhớ cộng ~70k/người xe trung chuyển từ cảng Bãi Vòng về Dương Đông.",
        convenienceScore: 3
      },
      {
        id: "flight-pqc",
        type: "Máy bay (Tân Sơn Nhất -> Phú Quốc)",
        providers: "Vietjet Air, Vietnam Airlines",
        pickupNote: "Bay thẳng 1 tiếng từ Tân Sơn Nhất (~30–40p Grab từ Bình Tân). Sân bay Phú Quốc cách Dương Đông chỉ ~10 km.",
        oneWayMin: 670000,
        oneWayMax: 1200000,
        typicalOneWay: 950000,
        transferRoundTripFor2: 350000,
        duration: "1 tiếng bay (+ ~2 tiếng thủ tục)",
        pros: "Nhanh, khỏe, giữ trọn sức đi chơi ngay ngày đầu.",
        cons: "Vé khứ hồi 2 người thường ~3,4 – 4,4 triệu (đã chiếm hơn nửa ngân sách 6tr).",
        convenienceScore: 2
      }
    ],
    localRental: {
      motorbikePerDay: 150000,
      gasPerDay: 50000,
      note: "Đảo Phú Quốc khá rộng (Bắc Đảo – Dương Đông – Nam Đảo ~25km mỗi đầu), thuê xe tay ga ~130k–150k/ngày rất kinh tế."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch khu Dương Đông", perNight: 480000, note: "Gần Chợ đêm và trung tâm ăn uống." },
      { id: "standard", label: "Resort mini / KS 3 sao có hồ bơi", perNight: 850000, note: "Khu Trần Hưng Đạo hoặc Sunset Town." },
      { id: "comfort", label: "Resort 4–5 sao bãi biển riêng", perNight: 1600000, note: "Trải nghiệm nghỉ dưỡng cao cấp." }
    ],
    foodTiers: [
      { id: "budget", label: "Đặc sản địa phương tiết kiệm", perDayFor2: 450000, note: "Bún quậy Kiến Xây (120k) + Bún kèn/cơm (110k) + Gỏi cá trích/chợ đêm (220k)." },
      { id: "standard", label: "Có Ghẹ Hàm Ninh & Hải sản ngon", perDayFor2: 700000, note: "Ăn thoải mái cả ghẹ hấp nhà bè Hàm Ninh và chợ đêm." },
      { id: "comfort", label: "Hải sản cao cấp & Nhà hàng view hoàng hôn", perDayFor2: 1050000, note: "Ăn tối sát biển Sunset Town / Dương Đông." }
    ],
    foodSpotsRef: [
      { name: "Bún quậy Kiến Xây (Dương Đông)", priceRange: "55k – 85k/tô", note: "Tự pha nước chấm tắc ớt rất cuốn" },
      { name: "Gỏi cá trích (Vườn Táo / Xin Chào)", priceRange: "150k – 200k/đĩa", note: "Cuốn bánh tráng rau rừng đủ 2 người" },
      { name: "Làng chài Hàm Ninh (Ghẹ hấp)", priceRange: "400k – 550k/2 người", note: "Chọn ghẹ chắc thịt tươi sống" },
      { name: "Bún kèn Út Lượm", priceRange: "35k – 45k/tô", note: "Ăn sáng đặc sản đảo Ngọc" }
    ],
    activityPackages: [
      { id: "pq-chill", label: "Bãi Khem, Sunset Town, Grand World (vào cửa miễn phí)", costFor2: 260000, summary: "Grand World vào cửa miễn phí + Cầu Hôn (50k–100k/người) + Suối Tranh (30k/người) -> tối ưu ngân sách 6tr.", linkedThemeId: "pq-chill" },
      { id: "pq-honthom", label: "Cáp treo Hòn Thơm + Công viên nước Aquatopia", costFor2: 1500000, summary: "Vé cáp treo khứ hồi + Aquatopia (~650k–850k/người; nếu thêm buffet trưa khoảng 850k–1.150k/người).", linkedThemeId: "pq-namdao" },
      { id: "pq-vin", label: "VinWonders Phú Quốc hoặc Combo Safari", costFor2: 1900000, summary: "VinWonders lẻ 950k/người (1,9tr/2 người); nếu đi Combo VinWonders + Safari là 1.500k/người (3,0tr/2 người).", linkedThemeId: "pq-bacdao" }
    ],
    checkLinks: [
      { label: "Đặt xe Phương Trang đi Kiên Giang", url: "https://futabus.vn/" },
      { label: "Giá vé tàu Superdong Phú Quốc", url: "https://superdong.com.vn/" },
      { label: "Tra giá vé máy bay SGN - PQC", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Phu+Quoc" }
    ]
  },

  cantho: {
    id: "cantho",
    name: "Cần Thơ",
    distanceNote: "Cách Bình Tân ~165 km (cao tốc thẳng tắp)",
    transports: [
      {
        id: "futa-ct",
        type: "Xe Phương Trang (đón thẳng BX Miền Tây)",
        providers: "FUTA Bus Lines — BX Miền Tây đi Cần Thơ",
        pickupNote: "Chỉ cách nhà 5–10 phút tại BX Miền Tây! Xe chạy liên tục 15–30 phút/chuyến, 200k/vé, có xe trung chuyển tận khách sạn Ninh Kiều.",
        oneWayMin: 195000,
        oneWayMax: 210000,
        typicalOneWay: 200000,
        transferRoundTripFor2: 70000,
        duration: "2,5 – 3 tiếng",
        pros: "Nhanh, cực rẻ, tiện nhất cho người ở Bình Tân, không mệt tay lái.",
        cons: "Cần thuê xe máy (~120k/ngày) ở Cần Thơ nếu muốn đi Phong Điền / Cồn Sơn.",
        convenienceScore: 3
      },
      {
        id: "motorbike-ct",
        type: "Tự chạy xe máy từ Bình Tân",
        providers: "Xe máy cá nhân",
        pickupNote: "Từ Bình Tân ra Quốc lộ 1A đi thẳng miền Tây rất gần cửa ngõ, không kẹt nội đô.",
        oneWayMin: 90000,
        oneWayMax: 110000,
        typicalOneWay: 50000,
        transferRoundTripFor2: 0,
        duration: "3,5 – 4 tiếng",
        pros: "Tiết kiệm tối đa (~200k xăng 2 chiều cả 2 người) và chủ động đi miệt vườn.",
        cons: "Quốc lộ 1A xe lớn hơi đông và nắng.",
        convenienceScore: 2
      }
    ],
    localRental: {
      motorbikePerDay: 120000,
      gasPerDay: 35000,
      note: "Xe máy tại Ninh Kiều ~100k–120k/ngày."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch khu Ninh Kiều", perNight: 380000, note: "Đi bộ ra Bến Ninh Kiều và chợ đêm." },
      { id: "standard", label: "Khách sạn 3–4 sao view sông Hậu", perNight: 700000, note: "Phòng rộng đẹp, gần trung tâm." },
      { id: "comfort", label: "Resort sinh thái miệt vườn", perNight: 1300000, note: "Yên bình giữa vườn cây xanh mát." }
    ],
    foodTiers: [
      { id: "budget", label: "Ăn no nê đặc sản miền Tây", perDayFor2: 350000, note: "Đồ ăn Cần Thơ cực ngon và rẻ: bánh cống, nem nướng, hủ tiếu, bánh xèo." },
      { id: "standard", label: "Đủ Vịt nấu chao + Lẩu mắm + Ăn vặt", perDayFor2: 520000, note: "Ăn trọn danh sách đặc sản nổi tiếng nhất Tây Đô." },
      { id: "comfort", label: "Ăn thả ga + Du thuyền ăn tối sông Hậu", perDayFor2: 800000, note: "Trải nghiệm nhà hàng du thuyền nghe đờn ca tài tử." }
    ],
    foodSpotsRef: [
      { name: "Vịt nấu chao Thành Giao", priceRange: "200k – 250k/nồi nhỏ", note: "Ngon trứ danh, đi trước 19h đỡ đợi" },
      { name: "Bánh xèo 7 Tới", priceRange: "70k – 100k/2 người", note: "Củ hủ dừa giòn, rau rừng ngập bàn" },
      { name: "Lẩu mắm Dạ Lý", priceRange: "250k – 350k/nồi", note: "Đậm vị miền Tây sông nước" },
      { name: "Nem nướng Thanh Vân", priceRange: "60k – 70k/phần", note: "Ăn tối rất bắt miệng" }
    ],
    activityPackages: [
      { id: "ct-classic", label: "Thuyền Chợ nổi Cái Răng + Cồn Sơn + Vườn ca cao", costFor2: 450000, summary: "Ghép tàu Chợ nổi (~100k–150k/người) + đò & tham quan Cồn Sơn (~100k–120k/người).", linkedThemeId: "ct-chonoimietvuon" },
      { id: "ct-chill", label: "Thiền Viện Trúc Lâm + Chèo xuồng Phong Điền", costFor2: 280000, summary: "Khu sinh thái Ông Đề / Mỹ Khánh (~100k–140k/người).", linkedThemeId: "ct-chill" }
    ],
    checkLinks: [
      { label: "Đặt xe Phương Trang (BX Miền Tây)", url: "https://futabus.vn/" }
    ]
  },

  quynhon: {
    id: "quynhon",
    name: "Quy Nhơn, Bình Định",
    distanceNote: "Cách TP.HCM ~650 km",
    transports: [
      {
        id: "bus-qn",
        type: "Xe giường nằm / Cabin đêm",
        providers: "Phương Trang, Chín Nghĩa, Phương Hồng Linh, Mạnh Mùi",
        pickupNote: "Đón ở BX Miền Đông mới hoặc VP trung tâm (~30–50p từ Bình Tân). Đi tối ~18h–19h sáng hôm sau tới Quy Nhơn.",
        oneWayMin: 350000,
        oneWayMax: 480000,
        typicalOneWay: 400000,
        transferRoundTripFor2: 260000,
        duration: "11 – 12 tiếng",
        pros: "Tiết kiệm được ~1,2 – 1,8 triệu so với bay -> giữ trọn chuyến trong mức 6 triệu.",
        cons: "Ngồi xe 11–12 tiếng hơi dài nếu chỉ đi 3 ngày.",
        convenienceScore: 2
      },
      {
        id: "flight-uih",
        type: "Máy bay (Tân Sơn Nhất -> Phù Cát)",
        providers: "Vietjet Air, Vietnam Airlines",
        pickupNote: "Bay 1g10p. Sân bay Phù Cát cách trung tâm Quy Nhơn ~35 km (xe bus sân bay 50k/người hoặc taxi ~250k/lượt).",
        oneWayMin: 658000,
        oneWayMax: 1150000,
        typicalOneWay: 800000,
        transferRoundTripFor2: 500000,
        duration: "1g10p bay (+ ~2,5 tiếng thủ tục & di chuyển)",
        pros: "Nhanh và giữ sức nhất cho chuyến 3N2Đ; nếu săn sớm có vé khứ hồi từ ~1,32tr/người.",
        cons: "Nếu đặt cận ngày, riêng tiền vé bay 2 người dễ lên ~3,5 – 4,5tr.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 130000,
      gasPerDay: 45000,
      note: "Thuê xe tay ga ~120k–140k/ngày (cung Nhơn Lý / Kỳ Co dài ~25km đường rất đẹp)."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch gần biển Xuân Diệu", perNight: 420000, note: "Giá phòng Quy Nhơn rất mềm so với Nha Trang." },
      { id: "standard", label: "Khách sạn 3–4 sao trung tâm", perNight: 700000, note: "Đi bộ ra biển và phố ẩm thực." },
      { id: "comfort", label: "KS 4–5 sao mặt biển Xuân Diệu", perNight: 1250000, note: "View biển trực diện." }
    ],
    foodTiers: [
      { id: "budget", label: "Đồ ăn Quy Nhơn cực ngon & rẻ", perDayFor2: 360000, note: "Bánh hỏi cháo lòng (70k) + bún chả cá (70k) + bánh xèo tôm nhảy (120k) + ốc/chè (100k)." },
      { id: "standard", label: "Đủ đặc sản + Hải sản Nhơn Lý / Ốc đêm", perDayFor2: 550000, note: "Ăn hải sản tươi ngon giá rất bình dân." },
      { id: "comfort", label: "Hải sản cao cấp + Cà phê Surf Bar", perDayFor2: 850000, note: "Ăn uống thoải mái cả ngày." }
    ],
    foodSpotsRef: [
      { name: "Bánh xèo tôm nhảy Gia Vỹ", priceRange: "100k – 140k/2 người", note: "Tôm tươi vỏ giòn rụm" },
      { name: "Bánh hỏi cháo lòng Mẫn", priceRange: "35k – 45k/phần", note: "Bữa sáng chuẩn Bình Định" },
      { name: "Bún chả cá Phượng Tèo", priceRange: "35k – 45k/tô", note: "Chả cá dai thơm" },
      { name: "Phố ốc Ngọc Hân Công Chúa", priceRange: "150k – 220k/2 người", note: "Ốc cực rẻ, đồng giá ~30k–40k/đĩa" }
    ],
    activityPackages: [
      { id: "qn-chill", label: "Eo Gió, Hòn Khô, Đồi cát & Ghềnh Ráng (tiết kiệm)", costFor2: 380000, summary: "Eo Gió (25k/người) + thuyền qua Hòn Khô (~120k/người) + Tháp Đôi (20k).", linkedThemeId: "qn-chill" },
      { id: "qn-kyco", label: "Combo trọn ngày Kỳ Co + Cano lặn san hô + Ăn trưa hải sản", costFor2: 1100000, summary: "Tour ghép Kỳ Co – Eo Gió – Bãi Dứa (~550k/người đã gồm cano, vé biển và bữa trưa hải sản).", linkedThemeId: "qn-kyco" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Quy Nhơn", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Quy+Nhon" },
      { label: "Tra xe giường nằm Vexere", url: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-quy-nhon-binh-dinh-129t2521.html" }
    ]
  },

  danang: {
    id: "danang",
    name: "Đà Nẵng",
    distanceNote: "Cách TP.HCM ~850 km (ưu tiên máy bay)",
    transports: [
      {
        id: "flight-dad",
        type: "Máy bay (Tân Sơn Nhất -> Đà Nẵng)",
        providers: "Vietjet Air, Vietnam Airlines, Sun PhuQuoc Airways",
        pickupNote: "Bay ~1g20p. Sân bay Đà Nẵng nằm ngay trong thành phố (Grab về khách sạn chỉ ~50k–80k/lượt).",
        oneWayMin: 680000,
        oneWayMax: 1150000,
        typicalOneWay: 890000,
        transferRoundTripFor2: 380000,
        duration: "1g20p bay",
        pros: "Nhanh, tiện nhất vì sân bay ở ngay trung tâm. Nếu săn sớm có vé khứ hồi từ ~1,35tr – 1,8tr/người.",
        cons: "Riêng vé máy bay 2 người đã ~3,2 – 3,8tr -> cần cân nhắc nếu muốn giữ tổng dưới 6tr.",
        convenienceScore: 3
      },
      {
        id: "train-dad",
        type: "Tàu hỏa Thống Nhất (Ga Sài Gòn -> Đà Nẵng)",
        providers: "Đường sắt Việt Nam (SE2, SE4, SE6, SE8)",
        pickupNote: "Ra Ga Sài Gòn (Q3) ~25–35p từ Bình Tân. Ga Đà Nẵng ngay trung tâm.",
        oneWayMin: 650000,
        oneWayMax: 1150000,
        typicalOneWay: 800000,
        transferRoundTripFor2: 260000,
        duration: "16 – 17 tiếng",
        pros: "Trải nghiệm ngắm cảnh đèo Hải Vân đẹp mê hồn.",
        cons: "Thời gian đi quá dài (mất 2 ngày đi về), giá giường nằm đôi khi ngang vé máy bay săn sớm.",
        convenienceScore: 1
      }
    ],
    localRental: {
      motorbikePerDay: 130000,
      gasPerDay: 45000,
      note: "Nếu lên Bán đảo Sơn Trà / Đỉnh Bàn Cờ bắt buộc thuê xe số (~100k–120k/ngày) để an toàn đổ dốc."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch gần biển Mỹ Khê", perNight: 450000, note: "Rất nhiều khách sạn mới đẹp giá mềm gần biển." },
      { id: "standard", label: "Khách sạn 3–4 sao có hồ bơi", perNight: 750000, note: "Tiện nghi đầy đủ, kèm ăn sáng." },
      { id: "comfort", label: "KS 4–5 sao mặt biển Võ Nguyên Giáp", perNight: 1350000, note: "View trực diện Mỹ Khê." }
    ],
    foodTiers: [
      { id: "budget", label: "Ẩm thực Đà Nẵng siêu dễ chịu", perDayFor2: 380000, note: "Mì Quảng (80k) + Bánh tráng thịt heo (140k) + Chợ Cồn/Kem bơ (80k) + Bún chả cá (80k)." },
      { id: "standard", label: "Đủ đặc sản + Hải sản Mỹ Khê", perDayFor2: 600000, note: "Có thêm bữa hải sản tươi ngon đường Võ Nguyên Giáp." },
      { id: "comfort", label: "Hải sản cao cấp + Du thuyền sông Hàn", perDayFor2: 900000, note: "Ăn uống thoải mái + ngắm cầu phun lửa." }
    ],
    foodSpotsRef: [
      { name: "Mì Quảng Bà Mua / Ếch Bếp Trang", priceRange: "40k – 60k/tô", note: "Đậm đà chuẩn vị Quảng" },
      { name: "Bánh tráng cuốn thịt heo Quán Trần", priceRange: "140k – 180k/2 người", note: "Mắm nêm thơm, rau tươi" },
      { name: "Kem bơ Cô Vân (Chợ Bắc Mỹ An)", priceRange: "20k – 25k/ly", note: "Rẻ mà siêu béo ngon" },
      { name: "Bún chả cá Bà Lữ / Ông Tạ", priceRange: "35k – 45k/tô", note: "Bữa sáng/tối gọn ngon" }
    ],
    activityPackages: [
      { id: "dn-free", label: "Sơn Trà, Đèo Hải Vân, Mỹ Khê, Ngũ Hành Sơn (tiết kiệm)", costFor2: 180000, summary: "Ngũ Hành Sơn (40k/người) + cầu Rồng, Sơn Trà, biển Mỹ Khê miễn phí -> giữ tốt trong tầm 6tr.", linkedThemeId: "dn-sontra-haivan" },
      { id: "dn-bana", label: "Trọn ngày Bà Nà Hills (vé 2026 từ 1.000k/người)", costFor2: 2050000, summary: "Vé Bà Nà Hills ~1.000k/người (2 người = 2.000k; nếu thêm buffet trưa ~1.250k–1.300k/người).", linkedThemeId: "dn-bana" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Đà Nẵng", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Da+Nang" },
      { label: "Tham khảo vé Bà Nà Hills 2026", url: "https://banahills.sunworld.vn/" }
    ]
  },

  hoian: {
    id: "hoian",
    name: "Hội An, Quảng Nam",
    distanceNote: "Bay tới Đà Nẵng + Xe ghép 45 phút (~30 km)",
    transports: [
      {
        id: "flight-dad-ha",
        type: "Máy bay tới Đà Nẵng + Xe ghép về Hội An",
        providers: "Vietjet / VNA -> Xe ghép Đà Nẵng - Hội An (~120k/người/lượt)",
        pickupNote: "Bay từ Tân Sơn Nhất tới Đà Nẵng, đặt xe ghép đón tận sân bay về thẳng homestay Hội An (~240k/2 người/lượt).",
        oneWayMin: 800000,
        oneWayMax: 1250000,
        typicalOneWay: 1000000,
        transferRoundTripFor2: 320000,
        duration: "1g20p bay + 45p xe",
        pros: "Nhanh và tiện nhất; nên kết hợp ở 1–2 đêm Đà Nẵng + 1 đêm Hội An.",
        cons: "Vé bay chiếm tỷ trọng lớn trong ngân sách 6tr.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 130000,
      gasPerDay: 30000,
      note: "Nhiều homestay Hội An cho mượn xe đạp miễn phí để đi phố cổ & đồng lúa Trà Quế."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay xinh có hồ bơi gần phố cổ", perNight: 500000, note: "Khu Cẩm Châu / Minh An rất yên bình và đẹp." },
      { id: "standard", label: "Boutique Hotel / Villa 3–4 sao", perNight: 850000, note: "Kiến trúc phố cổ ấm cúng, kèm ăn sáng." },
      { id: "comfort", label: "Resort ven biển An Bàng / Cửa Đại", perNight: 1500000, note: "Nghỉ dưỡng yên tĩnh sát biển." }
    ],
    foodTiers: [
      { id: "budget", label: "Ẩm thực phố cổ bình dân", perDayFor2: 380000, note: "Bánh mì Phượng (70k) + Cao lầu/Cơm gà (130k) + Nước Mót/Chè (60k) + Bánh đập hến xào (120k)." },
      { id: "standard", label: "Đủ đặc sản + Hải sản biển An Bàng", perDayFor2: 580000, note: "Thoải mái ăn cả phố cổ lẫn quán đẹp ven biển." },
      { id: "comfort", label: "Nhà hàng sân vườn + Cà phê rooftop", perDayFor2: 850000, note: "Trải nghiệm không gian cổ điển." }
    ],
    foodSpotsRef: [
      { name: "Cơm gà Bà Buội & Cao lầu", priceRange: "45k – 65k/phần", note: "Đi trước 11h45 đỡ xếp hàng" },
      { name: "Bánh mì Phượng / Madam Khánh", priceRange: "30k – 40k/ổ", note: "Ăn sáng hoặc xế chiều" },
      { name: "Nước Mót thảo mộc & Chè bắp", priceRange: "18k – 25k/ly", note: "Thanh mát khi dạo phố" }
    ],
    activityPackages: [
      { id: "ha-chill", label: "Phố cổ, Thả hoa đăng & Làng gốm / Trà Quế", costFor2: 360000, summary: "Vé tham quan phố cổ (80k/người) + thuyền thả hoa đăng (~150k/2 người) + Làng gốm (35k/người).", linkedThemeId: "ha-chill" },
      { id: "ha-rungdua", label: "Thêm thuyền thúng Rừng Dừa Bảy Mẫu", costFor2: 650000, summary: "Vé phố cổ + thuyền hoa đăng + thuyền thúng Rừng Dừa (~150k/người).", linkedThemeId: "ha-rungdua" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Đà Nẵng", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Da+Nang" }
    ]
  },

  hue: {
    id: "hue",
    name: "Huế, Thừa Thiên Huế",
    distanceNote: "Cách TP.HCM ~950 km (ưu tiên máy bay)",
    transports: [
      {
        id: "flight-hui",
        type: "Máy bay (Tân Sơn Nhất -> Phú Bài, Huế)",
        providers: "Vietjet Air, Vietnam Airlines",
        pickupNote: "Bay ~1g25p. Sân bay Phú Bài cách trung tâm Huế ~15 km (taxi/xe ghép ~150k–200k/lượt).",
        oneWayMin: 750000,
        oneWayMax: 1250000,
        typicalOneWay: 950000,
        transferRoundTripFor2: 450000,
        duration: "1g25p bay",
        pros: "Nhanh, giữ sức đi tham quan Đại Nội & lăng tẩm.",
        cons: "Vé bay 2 người khứ hồi thường ~3,5 – 4,5tr, nên săn trước 1 tháng.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 120000,
      gasPerDay: 40000,
      note: "Xe máy ở Huế giá rất mềm (~100k–120k/ngày), đường đi các lăng thoáng và đẹp."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch khu trung tâm", perNight: 420000, note: "Gần phố đi bộ và cầu Trường Tiền." },
      { id: "standard", label: "Khách sạn 3–4 sao trung tâm", perNight: 700000, note: "Rộng đẹp, tiện đi bộ tối." },
      { id: "comfort", label: "Resort / KS 5 sao bên sông Hương", perNight: 1400000, note: "Sang trọng, view sông Hương thơ mộng." }
    ],
    foodTiers: [
      { id: "budget", label: "Ẩm thực cố đô siêu rẻ & ngon", perDayFor2: 320000, note: "Huế là thiên đường ăn ngon giá mềm: bún bò, cơm hến, bánh bèo nậm lọc, chè hẻm, cà phê muối." },
      { id: "standard", label: "Ăn đủ món + Hải sản Đầm Chuồn", perDayFor2: 500000, note: "Thêm bữa bánh xèo cá kình & hải sản Phá Tam Giang." },
      { id: "comfort", label: "Cơm cung đình & Ca Huế sông Hương", perDayFor2: 800000, note: "Trải nghiệm nhà hàng không gian xưa." }
    ],
    foodSpotsRef: [
      { name: "Bún bò Huế Bà Tuyết / Mệ Kéo", priceRange: "35k – 50k/tô", note: "Chuẩn vị ruốc Huế đậm đà" },
      { name: "Cơm hến Cồn Hến", priceRange: "20k – 25k/tô", note: "Rẻ bất ngờ mà cực cuốn" },
      { name: "Cà phê muối 142 Đặng Thái Thân", priceRange: "20k – 25k/ly", note: "Béo thơm chính gốc Huế" },
      { name: "Bánh bèo nậm lọc Bà Đỏ & Chè Hẻm", priceRange: "100k – 140k/2 người", note: "Đủ món bánh và chè bột lọc heo quay" }
    ],
    activityPackages: [
      { id: "hue-light", label: "Đại Nội + Đầm Chuồn + Chùa Thiên Mụ (vừa sức)", costFor2: 450000, summary: "Vé Đại Nội 2026 (200k/người) + Chùa Thiên Mụ, Đồi Vọng Cảnh, Đầm Chuồn miễn phí.", linkedThemeId: "hue-tamgiang" },
      { id: "hue-combo3", label: "Tuyến 3 điểm Di sản (Đại Nội + 2 Lăng Vua)", costFor2: 880000, summary: "Vé tuyến 3 điểm chính thức 2026: 420k/người (tiết kiệm 80k so với mua lẻ 200k + 150k + 150k).", linkedThemeId: "hue-disan" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Huế", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Hue" }
    ]
  },

  hanoi: {
    id: "hanoi",
    name: "Hà Nội",
    distanceNote: "Cách TP.HCM ~1.700 km (bắt buộc bay cho chuyến ngắn)",
    transports: [
      {
        id: "flight-han",
        type: "Máy bay (Tân Sơn Nhất -> Nội Bài)",
        providers: "Vietjet Air, Vietnam Airlines, Bamboo Airways",
        pickupNote: "Bay ~2g05p. Sân bay Nội Bài cách Phố Cổ ~30 km (bus 86 giá 45k/người hoặc taxi ~280k–350k/lượt).",
        oneWayMin: 1100000,
        oneWayMax: 1850000,
        typicalOneWay: 1350000,
        transferRoundTripFor2: 500000,
        duration: "2g05p bay (+ ~3 tiếng thủ tục & vào phố)",
        pros: "Nhanh nhất cho chặng Bắc – Nam.",
        cons: "Riêng tiền bay khứ hồi 2 người đã ~5,0 – 7,0 triệu -> ngân sách 6tr sẽ không đủ (nên dự trù 8,5 – 11tr).",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 140000,
      gasPerDay: 40000,
      note: "Khu Phố Cổ có thể đi bộ + Grab xe máy ngắn cho khỏi lo chỗ gửi xe."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS nhỏ khu Hoàn Kiếm – Ba Đình", perNight: 550000, note: "Tiện đi bộ Hồ Gươm & ăn uống Phố Cổ." },
      { id: "standard", label: "Boutique Hotel 3–4 sao Phố Cổ", perNight: 950000, note: "Phòng đẹp, kèm ăn sáng." },
      { id: "comfort", label: "KS 4–5 sao view Hồ Tây / Trung tâm", perNight: 1600000, note: "Không gian yên tĩnh, sang trọng." }
    ],
    foodTiers: [
      { id: "budget", label: "Foodtour Phố Cổ tiết kiệm", perDayFor2: 450000, note: "Phở (100k) + Bún chả (110k) + Cà phê trứng (80k) + Ốc/nộm/bún đậu (160k)." },
      { id: "standard", label: "Đủ đặc sản + Chả cá Lã Vọng", perDayFor2: 700000, note: "Thoải mái thử hết danh sách ẩm thực Hà Nội." },
      { id: "comfort", label: "Nhà hàng Michelin / Rooftop Hồ Tây", perDayFor2: 1100000, note: "Trải nghiệm ẩm thực cao cấp." }
    ],
    foodSpotsRef: [
      { name: "Phở Bát Đàn / Phở Thìn", priceRange: "55k – 75k/tô", note: "Đậm vị phở Bắc" },
      { name: "Bún chả Đắc Kim / Hàng Quạt", priceRange: "50k – 70k/suất", note: "Thịt nướng than thơm lừng" },
      { name: "Cà phê trứng Giảng", priceRange: "35k – 45k/ly", note: "Nên thử bản nóng" }
    ],
    activityPackages: [
      { id: "hn-classic", label: "Lăng Bác, Văn Miếu, Hoàng Thành, Hồ Gươm & Hồ Tây", costFor2: 320000, summary: "Văn Miếu (70k/người) + Hoàng Thành (70k/người) + Bảo tàng (~40k). Lăng Bác & Hồ Gươm miễn phí.", linkedThemeId: "hn-disan" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Hà Nội", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Hanoi" }
    ]
  },

  sapa: {
    id: "sapa",
    name: "Sa Pa, Lào Cai",
    distanceNote: "Bay ra Nội Bài + Xe cabin 5 tiếng lên Sa Pa",
    transports: [
      {
        id: "flight-cabin-sp",
        type: "Máy bay ra Nội Bài + Xe cabin đêm/ngày lên Sa Pa",
        providers: "Vietjet/VNA -> Xe cabin G8 / Interbus / Sao Việt đón thẳng sảnh Nội Bài (~350k–420k/người/lượt)",
        pickupNote: "Bay từ Tân Sơn Nhất ra Nội Bài rồi lên thẳng xe cabin tại sân bay đi Sa Pa (~5 tiếng cao tốc).",
        oneWayMin: 1450000,
        oneWayMax: 2250000,
        typicalOneWay: 1700000,
        transferRoundTripFor2: 260000,
        duration: "2 tiếng bay + 5 tiếng xe cabin",
        pros: "Đón thẳng tại Nội Bài không cần vòng vào trung tâm Hà Nội.",
        cons: "Tổng chi phí di chuyển 2 người đã ~6,5 – 8,5 triệu -> ngân sách thực tế nên từ 10 – 13 triệu.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 140000,
      gasPerDay: 45000,
      note: "Đường bản Tả Van / Ô Quy Hồ nhiều dốc, kiểm tra phanh và sương mù trước khi chạy."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / KS sạch khu trung tâm", perNight: 550000, note: "Gần Nhà thờ Đá, tiện đi bộ ăn tối." },
      { id: "standard", label: "Homestay / KS view thung lũng Mường Hoa", perNight: 950000, note: "Sáng mở cửa sổ ngắm mây cực đẹp." },
      { id: "comfort", label: "Resort 4–5 sao săn mây", perNight: 1800000, note: "View núi non trọn vẹn." }
    ],
    foodTiers: [
      { id: "budget", label: "Cốn sủi, Cơm bản & Đồ nướng chợ đêm", perDayFor2: 480000, note: "Ấm bụng, hợp trời lạnh." },
      { id: "standard", label: "Đủ Lẩu cá hồi / cá tầm + Lẩu gà đen", perDayFor2: 750000, note: "Thưởng thức trọn đặc sản Tây Bắc." },
      { id: "comfort", label: "Nhà hàng view núi + Tắm lá Dao Đỏ", perDayFor2: 1100000, note: "Ăn ngon + spa thư giãn." }
    ],
    foodSpotsRef: [
      { name: "Lẩu cá hồi / cá tầm tươi Sa Pa", priceRange: "400k – 550k/nồi 2 người", note: "Ăn kèm rau cải mèo cực ngọt" },
      { name: "Cốn sủi Ông Há", priceRange: "45k – 55k/tô", note: "Bữa sáng nóng đặc sản" },
      { name: "Đồ nướng Sa Pa", priceRange: "150k – 250k/2 người", note: "Xiên cuốn cải mèo, cơm lam" }
    ],
    activityPackages: [
      { id: "sp-chill", label: "Bản Tả Van, Cát Cát, Ô Quy Hồ & Tắm lá Dao Đỏ", costFor2: 750000, summary: "Bản Cát Cát (150k/người) + Tả Van (75k) + Tắm lá thuốc (~150k/người).", linkedThemeId: "sp-tavan-chill" },
      { id: "sp-fansipan", label: "Chinh phục Đỉnh Fansipan (Cáp treo 2026: 850k/người)", costFor2: 2100000, summary: "Vé cáp treo khứ hồi 850k/người + Tàu leo núi Mường Hoa 200k/người (Combo kèm buffet trưa 1.250k/người).", linkedThemeId: "sp-fansipan" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Nội Bài", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Hanoi" },
      { label: "Giá vé cáp treo Fansipan 2026", url: "https://fansipanlegend.sunworld.vn/" }
    ]
  },

  ninhbinh: {
    id: "ninhbinh",
    name: "Ninh Bình",
    distanceNote: "Bay ra Nội Bài + Xe Limousine 2,5 tiếng",
    transports: [
      {
        id: "flight-limo-nb",
        type: "Máy bay ra Nội Bài + Limousine thẳng về Ninh Bình",
        providers: "Vietjet/VNA -> Limousine Tràng An / X.E Việt Nam (~250k–300k/người/lượt)",
        pickupNote: "Đặt limousine đón tại sân bay Nội Bài về thẳng homestay khu Tam Cốc / Tràng An (~2,5 tiếng).",
        oneWayMin: 1350000,
        oneWayMax: 2100000,
        typicalOneWay: 1600000,
        transferRoundTripFor2: 260000,
        duration: "2 tiếng bay + 2,5 tiếng limousine",
        pros: "Về thẳng cửa homestay, tiện kết hợp chuyến Hà Nội – Ninh Bình.",
        cons: "Vé bay chiếm lớn -> tổng thực tế cho 2 người từ TP.HCM nên dự trù 9,5 – 12 triệu.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 130000,
      gasPerDay: 40000,
      note: "Đường Ninh Bình phẳng, đồng lúa hai bên chạy xe máy cực thích."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay xinh khu Tam Cốc / Tràng An", perNight: 550000, note: "Nhiều homestay có hồ bơi view núi đá rất đẹp." },
      { id: "standard", label: "Bungalow view đồng lúa / núi đá", perNight: 950000, note: "Yên bình, không khí trong lành." },
      { id: "comfort", label: "Resort sinh thái cao cấp", perNight: 1700000, note: "Nghỉ dưỡng trọn vẹn giữa thiên nhiên." }
    ],
    foodTiers: [
      { id: "budget", label: "Đặc sản địa phương tiết kiệm", perDayFor2: 420000, note: "Bún chả quạt/miến lươn + 1 bữa dê tái chanh cơm cháy." },
      { id: "standard", label: "Đủ món Dê núi + Ốc núi + Lẩu dê", perDayFor2: 650000, note: "Thưởng thức trọn vẹn đặc sản Ninh Bình." },
      { id: "comfort", label: "Nhà hàng sân vườn sang trọng", perDayFor2: 950000, note: "Ăn uống thoải mái." }
    ],
    foodSpotsRef: [
      { name: "Thịt dê Chính Thư / Đức Dê", priceRange: "300k – 450k/2 người", note: "Gọi dê tái chanh + cơm cháy sốt dê" },
      { name: "Bún chả quạt & Miến lươn Bà Phấn", priceRange: "40k – 50k/phần", note: "Bữa sáng ngon rẻ" }
    ],
    activityPackages: [
      { id: "nb-trangan", label: "Đò Tràng An (250k) + Hang Múa (100k) + Tuyệt Tịnh Cốc (50k)", costFor2: 850000, summary: "Trọn bộ điểm đẹp nhất Ninh Bình (Phố cổ Hoa Lư miễn phí).", linkedThemeId: "nb-trangan" },
      { id: "nb-chill", label: "Đầm Vân Long (80k) + Tam Cốc (250k) né đông", costFor2: 700000, summary: "Êm ả, ít khách đoàn dịp cuối tuần.", linkedThemeId: "nb-vanlong-chill" }
    ],
    checkLinks: [
      { label: "Tra vé máy bay SGN - Nội Bài", url: "https://www.google.com/travel/flights?q=Ho+Chi+Minh+to+Hanoi" }
    ]
  },

  tphcm: {
    id: "tphcm",
    name: "TP. Hồ Chí Minh (Staycation / Đổi gió)",
    distanceNote: "Di chuyển ngay trong thành phố từ Quận Bình Tân",
    transports: [
      {
        id: "hcm-local",
        type: "Xe máy cá nhân / Grab từ Bình Tân vào Quận 1 – Thảo Điền",
        providers: "Xe cá nhân hoặc GrabBike / GrabCar",
        pickupNote: "Đi thẳng đại lộ Võ Văn Kiệt từ Bình Tân vào Quận 1 chỉ ~25–30 phút, cực nhanh và thoáng.",
        oneWayMin: 15000,
        oneWayMax: 120000,
        typicalOneWay: 40000,
        transferRoundTripFor2: 0,
        duration: "25 – 35 phút",
        pros: "Hầu như không tốn chi phí di chuyển, dồn toàn bộ ngân sách để ở khách sạn đẹp, ăn ngon và đi workshop.",
        cons: "Tránh khung giờ cao điểm 17h–18h30.",
        convenienceScore: 3
      }
    ],
    localRental: {
      motorbikePerDay: 0,
      gasPerDay: 30000,
      note: "Dùng xe máy cá nhân (chỉ tốn tiền xăng & gửi xe ~30k–50k/ngày)."
    },
    lodgingTiers: [
      { id: "budget", label: "Homestay / Boutique xinh Q1 – Q3 – Phú Nhuận", perNight: 650000, note: "Có máy chiếu xem phim, gần quán ăn." },
      { id: "standard", label: "Khách sạn 4 sao có hồ bơi trung tâm", perNight: 1250000, note: "Đổi gió sang chảnh ngay Sài Gòn." },
      { id: "comfort", label: "Khách sạn 5 sao / View sông Sài Gòn", perNight: 2400000, note: "Dành cho dịp kỷ niệm đặc biệt." }
    ],
    foodTiers: [
      { id: "budget", label: "Ăn vặt Hồ Thị Kỷ, Cơm tấm & Cà phê", perDayFor2: 450000, note: "Đủ món ngon đường phố Sài Gòn." },
      { id: "standard", label: "Dimsum, Ốc Vĩnh Khánh & Quán đẹp Thảo Điền", perDayFor2: 750000, note: "Thoải mái ăn ngon và đi cà phê." },
      { id: "comfort", label: "Fine dining / Rooftop bar Quận 1", perDayFor2: 1400000, note: "Hẹn hò lãng mạn." }
    ],
    foodSpotsRef: [
      { name: "Phố ẩm thực Hồ Thị Kỷ / Ốc Vĩnh Khánh", priceRange: "200k – 350k/2 người", note: "Thiên đường ăn tối" },
      { name: "Dimsum Chợ Lớn (Q5)", priceRange: "180k – 250k/2 người", note: "Rất gần hướng từ Bình Tân vào" }
    ],
    activityPackages: [
      { id: "hcm-chill", label: "Waterbus (30k) + Bảo tàng (30k) + Workshop gốm/vẽ tranh", costFor2: 550000, summary: "Saigon Waterbus khứ hồi 30k/người + Workshop làm gốm/vẽ tranh cặp đôi (~200k–250k/người).", linkedThemeId: "hcm-chill" }
    ],
    checkLinks: [
      { label: "Đặt vé Saigon Waterbus online", url: "https://saigonwaterbus.com/" }
    ]
  }
};
