// =========================================================
// TRỢ LÝ CHUYẾN ĐI THỰC CHIẾN V2 (trip-pro.js v2)
// - Thẻ Dự báo Thời tiết tự động Open-Meteo (luôn hiện rõ, tự làm mới 30p, có nút làm mới)
// - Tự thêm hoạt động riêng / phát sinh kèm Link ghim Google Maps chính xác (như Tab Gửi thư)
// - Biến toàn bộ địa điểm trên Timeline thành link bấm thẳng sang Google Maps
// - Xem trước & Vẽ lộ trình cả ngày trên Google Maps ĐÚNG THỨ TỰ GIỜ SỚM -> MUỘN
//   (gom cả hoạt động gợi ý + hoạt động tự nhập + điểm xuất phát từ Homestay)
// - Giữ nguyên: Checklist đồng bộ 2 người, Vé & Đặt chỗ, Dời giờ hàng loạt, Chế độ Tối 🌙
// =========================================================

(() => {
  const DARK_STORAGE_KEY = "cx_hd_dark_mode";
  const WEATHER_TTL_MS = 30 * 60 * 1000; // Tự động làm mới thời tiết sau mỗi 30 phút

  const CITY_COORDS = [
    { kw: ["đà lạt", "da lat"], name: "Đà Lạt", lat: 11.9404, lng: 108.4583 },
    { kw: ["nha trang"], name: "Nha Trang", lat: 12.2388, lng: 109.1967 },
    { kw: ["vũng tàu", "vung tau"], name: "Vũng Tàu", lat: 10.3459, lng: 107.0843 },
    { kw: ["phan thiết", "mũi né", "mui ne"], name: "Mũi Né", lat: 10.9515, lng: 108.2345 },
    { kw: ["phú quốc", "phu quoc"], name: "Phú Quốc", lat: 10.2170, lng: 103.9575 },
    { kw: ["phú quý", "phu quy"], name: "Đảo Phú Quý", lat: 10.5280, lng: 108.9480 },
    { kw: ["đà nẵng", "da nang"], name: "Đà Nẵng", lat: 16.0544, lng: 108.2022 },
    { kw: ["hội an", "hoi an"], name: "Hội An", lat: 15.8801, lng: 108.3380 },
    { kw: ["quy nhơn", "quy nhon"], name: "Quy Nhơn", lat: 13.7820, lng: 109.2197 },
    { kw: ["huế", "hue"], name: "Huế", lat: 16.4637, lng: 107.5909 },
    { kw: ["cần thơ", "can tho"], name: "Cần Thơ", lat: 10.0452, lng: 105.7469 },
    { kw: ["phú yên", "tuy hòa", "tuy hoa"], name: "Phú Yên", lat: 13.0955, lng: 109.3209 },
    { kw: ["măng đen", "mang den"], name: "Măng Đen", lat: 14.5960, lng: 108.2930 },
    { kw: ["côn đảo", "con dao"], name: "Côn Đảo", lat: 8.6830, lng: 106.6060 },
    { kw: ["sa pa", "sapa"], name: "Sa Pa", lat: 22.3364, lng: 103.8438 },
    { kw: ["hà nội", "ha noi"], name: "Hà Nội", lat: 21.0285, lng: 105.8542 },
    { kw: ["ninh bình", "ninh binh"], name: "Ninh Bình", lat: 20.2506, lng: 105.9745 },
    { kw: ["hạ long", "ha long"], name: "Hạ Long", lat: 20.9517, lng: 107.0748 },
    { kw: ["hà giang", "ha giang"], name: "Hà Giang", lat: 22.8233, lng: 104.9836 },
    { kw: ["phong nha", "quảng bình", "quang binh"], name: "Quảng Bình", lat: 17.5912, lng: 106.2833 },
    { kw: ["tây ninh", "tay ninh"], name: "Tây Ninh", lat: 11.3352, lng: 106.1099 },
    { kw: ["hồ chí minh", "tphcm", "sài gòn", "sai gon", "noel"], name: "TP.HCM", lat: 10.7769, lng: 106.7009 }
  ];

  const CHECKLIST_PRESETS = {
    cold: [
      { text: "Áo khoác dày, khăn choàng & tất ấm", who: "Cả hai" },
      { text: "CCCD gốc + Bằng lái xe máy", who: "Cả hai" },
      { text: "Sạc dự phòng + Dây cáp sạc nhanh", who: "Chân Xìn" },
      { text: "Son dưỡng ẩm + Kem chống nắng", who: "Hỉu Dìa" },
      { text: "Giày thể thao êm chân đi bộ đồi dốc", who: "Cả hai" }
    ],
    sea: [
      { text: "Đồ bơi, kính râm & dép đi biển", who: "Cả hai" },
      { text: "Kem chống nắng SPF50+ & xịt khoáng", who: "Hỉu Dìa" },
      { text: "Túi chống nước điện thoại & khăn gọn", who: "Chân Xìn" },
      { text: "Thuốc say sóng / say xe + Băng cá nhân", who: "Cả hai" },
      { text: "CCCD gốc + Bằng lái xe máy", who: "Cả hai" }
    ],
    booking: [
      { text: "Chốt & cọc Homestay, lưu SĐT chủ nhà", who: "Chân Xìn" },
      { text: "Đặt vé xe giường nằm / tàu / máy bay khứ hồi", who: "Chân Xìn" },
      { text: "Hẹn chỗ thuê xe máy giao tận nơi", who: "Chân Xìn" },
      { text: "Phối sẵn outfit các ngày cho hợp màu nhau", who: "Hỉu Dìa" }
    ]
  };

  const BOOKING_TYPES = {
    homestay: { icon: "🏠", label: "Homestay / KS" },
    transport: { icon: "🚌", label: "Xe / Tàu / Bay" },
    rental: { icon: "🛵", label: "Thuê xe máy" },
    ticket: { icon: "🎟️", label: "Vé vui chơi / Tour" }
  };

  const ProState = {
    darkMode: false,
    openDrawer: "", // "" | "custom" | "tools" | "checklist" | "bookings"
    currentTripId: "",
    selectedToolDate: "",
    returnToHomestay: true,
    activities: [],
    unsubActivities: null,
    weatherCache: {}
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

  function getActiveTrip() {
    if (typeof AppState === "undefined" || !Array.isArray(AppState.trips) || AppState.trips.length === 0) return null;
    if (AppState.selectedTripId) {
      const hit = AppState.trips.find((t) => t.id === AppState.selectedTripId);
      if (hit) return hit;
    }
    return AppState.trips[0];
  }

  function getTripDates(trip) {
    if (!trip) return [];
    if (typeof getDateRange === "function" && trip.startDate && trip.endDate) {
      return getDateRange(trip.startDate, trip.endDate);
    }
    return [trip.startDate || new Date().toISOString().slice(0, 10)];
  }

  // Chuyển chuỗi giờ ("7:30", "08:15", "14h30") thành số phút để sắp xếp CHÍNH XÁC sớm -> muộn
  function parseTimeToMinutes(raw) {
    const m = String(raw || "").trim().match(/^(\d{1,2})\s*[:hH]\s*(\d{2})/);
    if (!m) return 9999;
    const hh = parseInt(m[1], 10);
    const mm = parseInt(m[2], 10);
    if (isNaN(hh) || isNaN(mm)) return 9999;
    return hh * 60 + mm;
  }

  function sortActivitiesChronologically(list) {
    return [...list].sort((a, b) => {
      const da = String(a.date || ""), dbStr = String(b.date || "");
      if (da !== dbStr) return da.localeCompare(dbStr);
      const ta = parseTimeToMinutes(a.startTime);
      const tb = parseTimeToMinutes(b.startTime);
      if (ta !== tb) return ta - tb;
      const ca = (a.createdAt && a.createdAt.seconds) || 0;
      const cb = (b.createdAt && b.createdAt.seconds) || 0;
      return ca - cb;
    });
  }

  function extractUrlClean(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    const m = s.match(/https?:\/\/[^\s"'<>]+/i);
    return m ? m[0].replace(/[),.;]+$/, "") : "";
  }

  function extractCoords(text) {
    const s = String(text || "").trim();
    if (!s) return null;
    for (const re of [
      /!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/,
      /@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/,
      /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/
    ]) {
      const m = s.match(re);
      if (m) {
        const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
        if (lat >= 8 && lat <= 24 && lng >= 102 && lng <= 110.5) return { lat, lng };
      }
    }
    return null;
  }

  function tryExtractPlaceNameFromMapsUrl(url) {
    const m = String(url || "").match(/\/maps\/place\/([^\/@?]+)/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1].replace(/\+/g, " ")).trim(); } catch (e) { return ""; }
  }

  function ensureDestinationInAddress(raw, trip) {
    const clean = String(raw || "").trim();
    if (!clean) return "";
    if (extractCoords(clean)) return clean;
    const dest = trip && trip.destination ? String(trip.destination).trim() : "";
    if (!dest) return clean;
    const baseDest = dest.split(",")[0].trim().toLowerCase();
    return clean.toLowerCase().includes(baseDest) ? clean : `${clean}, ${dest}`;
  }

  function getActivityDirectMapsHref(act, trip) {
    const exactUrl = extractUrlClean(act.mapsUrl);
    if (exactUrl) return exactUrl;
    if (typeof act.lat === "number" && typeof act.lng === "number") {
      return `https://www.google.com/maps/search/?api=1&query=${act.lat.toFixed(6)},${act.lng.toFixed(6)}`;
    }
    const q = ensureDestinationInAddress(act.location || act.title || "", trip);
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }

  function getActivityWaypointForDirections(act, trip) {
    if (typeof act.lat === "number" && typeof act.lng === "number") {
      return `${act.lat.toFixed(6)},${act.lng.toFixed(6)}`;
    }
    const fromUrl = extractCoords(act.mapsUrl || "");
    if (fromUrl) return `${fromUrl.lat.toFixed(6)},${fromUrl.lng.toFixed(6)}`;
    const fromLoc = extractCoords(act.location || "");
    if (fromLoc) return `${fromLoc.lat.toFixed(6)},${fromLoc.lng.toFixed(6)}`;
    return ensureDestinationInAddress(act.location || act.title || "", trip);
  }

  function getHomestayOrigin(trip) {
    if (!trip) return { label: "", param: "" };
    if (typeof trip.homestayLat === "number" && typeof trip.homestayLng === "number") {
      return {
        label: trip.homestayAddress || `Homestay (${trip.homestayLat.toFixed(4)}, ${trip.homestayLng.toFixed(4)})`,
        param: `${trip.homestayLat.toFixed(6)},${trip.homestayLng.toFixed(6)}`
      };
    }
    if (trip.homestayAddress && trip.homestayAddress.trim()) {
      return {
        label: trip.homestayAddress.trim(),
        param: ensureDestinationInAddress(trip.homestayAddress.trim(), trip)
      };
    }
    return { label: "", param: "" };
  }

  // =========================================================
  // 1. CSS TRỢ LÝ CHUYẾN ĐI V2 + THẺ THỜI TIẾT + DARK MODE 🌙
  // =========================================================

  function injectProStyles() {
    if (document.getElementById("trip-pro-v2-styles")) return;
    const style = document.createElement("style");
    style.id = "trip-pro-v2-styles";
    style.textContent = `
      #tp-dark-btn {
        border: 1.5px solid #cde5fd; background: rgba(255,255,255,0.92); color: #134a87;
        border-radius: 999px; padding: 6px 12px; font-family: 'Nunito', sans-serif;
        font-size: 0.8rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
      }
      #tp-dark-btn:hover { background: #e8f4ff; border-color: #60a5fa; }

      #tp-companion-box {
        margin: 12px 0 16px;
        padding: 14px 16px;
        border-radius: 16px;
        background: linear-gradient(135deg, #f1f8ff 0%, #ffffff 100%);
        border: 1.5px solid #c6e1fc;
        display: flex;
        flex-direction: column;
        gap: 12px;
        box-shadow: 0 4px 14px rgba(20, 98, 184, 0.06);
      }

      /* Thẻ Thời tiết tự động nổi bật */
      .tp-weather-card {
        background: linear-gradient(135deg, #e7f4ff 0%, #f5faff 100%);
        border: 1px solid #bdddfd;
        border-radius: 13px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .tp-w-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 0.78rem;
        font-weight: 800;
        color: #104985;
      }

      .tp-w-meta {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 0.72rem;
        color: #4f6f91;
        font-weight: 700;
      }

      .tp-w-refresh {
        border: 1px solid #b3d6fa; background: #ffffff; color: #155ca6;
        border-radius: 999px; padding: 2px 9px; font-family: 'Nunito', sans-serif;
        font-size: 0.72rem; font-weight: 800; cursor: pointer;
      }
      .tp-w-refresh:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }

      .tp-weather-strip {
        display: flex;
        align-items: stretch;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 2px;
      }

      .tp-w-chip {
        flex: 0 0 auto;
        min-width: 112px;
        padding: 7px 10px;
        border-radius: 11px;
        background: #ffffff;
        border: 1px solid #d1e6fc;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .tp-w-chip-top {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        font-size: 0.76rem; font-weight: 800; color: #0f2f54;
      }

      .tp-w-chip-temp { font-size: 0.84rem; font-weight: 900; color: #176fd0; }
      .tp-w-chip-sub { font-size: 0.71rem; color: #56728f; font-weight: 700; }

      .tp-w-note { font-size: 0.76rem; color: #4d6a88; font-weight: 700; line-height: 1.4; }

      /* Thanh 4 nút chức năng chính */
      .tp-pill-group { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }

      .tp-tab-pill {
        border: 1.5px solid #c6e1fc; background: #ffffff; color: #154e8c; border-radius: 999px;
        padding: 7px 13px; font-family: 'Nunito', sans-serif; font-size: 0.81rem; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.15s ease;
      }
      .tp-tab-pill:hover { border-color: #4aa3f7; background: #eff7ff; }
      .tp-tab-pill.active { background: linear-gradient(135deg, #1d84ec, #4aa5ff); border-color: #1d84ec; color: #ffffff; }
      .tp-tab-pill.primary-accent { border-color: #60a5fa; background: #edf6ff; color: #12549c; }
      .tp-tab-pill.primary-accent.active { background: linear-gradient(135deg, #1d84ec, #4aa5ff); color: #fff; }

      .tp-drawer {
        padding-top: 12px;
        border-top: 1px dashed #c8e2fc;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      /* Form thêm hoạt động riêng + Link ghim Maps */
      .tp-custom-form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9px;
      }

      .tp-custom-form .tp-span-2 { grid-column: 1 / -1; }

      .tp-custom-form label {
        display: block; font-size: 0.76rem; font-weight: 800; color: #244b75; margin-bottom: 4px;
      }

      .tp-custom-form input, .tp-custom-form select,
      .tp-inline-form input, .tp-inline-form select,
      .tp-book-form input, .tp-book-form select,
      .tp-tools-row select {
        width: 100%;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1.5px solid #d2e6fa;
        background: #ffffff;
        font-family: 'Nunito', sans-serif;
        font-size: 0.83rem;
        color: #123458;
        box-sizing: border-box;
      }

      .tp-custom-form input:focus, .tp-custom-form select:focus {
        outline: none; border-color: #2185ea;
      }

      .tp-label-flex {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; margin-bottom: 4px;
      }

      .tp-mini-link-btn {
        border: 1px solid #b5d9fc; background: #ffffff; color: #1460b3;
        border-radius: 999px; padding: 2px 9px; font-family: 'Nunito', sans-serif;
        font-size: 0.72rem; font-weight: 800; cursor: pointer;
      }
      .tp-mini-link-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }

      .tp-pin-feedback {
        margin-top: 5px; font-size: 0.74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px;
      }
      .tp-pin-feedback.exact { color: #15803d; }
      .tp-pin-feedback.info { color: #5b7591; }

      /* Khung xem trước lộ trình theo thứ tự giờ sớm -> muộn */
      .tp-route-preview {
        background: #ffffff;
        border: 1px solid #d4e8fb;
        border-radius: 12px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .tp-route-step {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 9px;
        background: #f6faff;
        border: 1px solid #e2effc;
        font-size: 0.81rem;
      }

      .tp-route-step-left {
        display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1;
      }

      .tp-route-num {
        width: 22px; height: 22px; border-radius: 50%;
        background: #1d84ec; color: #fff; font-size: 0.72rem; font-weight: 800;
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      }
      .tp-route-num.home { background: #10b981; }

      .tp-route-time {
        padding: 2px 7px; border-radius: 999px; background: #e0f2fe; color: #0369a1;
        font-size: 0.73rem; font-weight: 800; white-space: nowrap;
      }

      .tp-route-name {
        font-weight: 700; color: #0f2f54; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }

      .tp-route-map-a {
        font-size: 0.73rem; font-weight: 800; color: #176fd0; text-decoration: none; white-space: nowrap;
      }
      .tp-route-map-a:hover { text-decoration: underline; }

      /* Link Maps bấm thẳng ngay trên thẻ hoạt động trong Timeline */
      .tp-act-map-link {
        color: #176fd0 !important;
        text-decoration: none !important;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border-bottom: 1px dashed rgba(23, 111, 208, 0.45);
      }
      .tp-act-map-link:hover {
        color: #0d4f9c !important;
        border-bottom-color: #0d4f9c;
      }
      .tp-pinned-tag {
        display: inline-block; padding: 1px 6px; border-radius: 999px;
        background: #dcfce7; color: #15803d; font-size: 0.68rem; font-weight: 800; margin-left: 4px;
      }

      /* Checklist, Booking & Tools */
      .tp-progress-wrap { display: flex; align-items: center; gap: 10px; font-size: 0.8rem; font-weight: 800; color: #14569e; }
      .tp-progress-track { flex: 1; height: 8px; border-radius: 999px; background: #dcebfa; overflow: hidden; }
      .tp-progress-fill { height: 100%; background: linear-gradient(90deg, #10b981, #34d399); border-radius: 999px; transition: width 0.25s ease; }
      .tp-presets { display: flex; gap: 6px; flex-wrap: wrap; }
      .tp-preset-btn { border: 1px dashed #8bc3fb; background: #f4faff; color: #145da6; border-radius: 999px; padding: 4px 10px; font-family: 'Nunito', sans-serif; font-size: 0.75rem; font-weight: 800; cursor: pointer; }
      .tp-preset-btn:hover { background: #e1f0ff; }
      .tp-chk-list, .tp-book-list { display: flex; flex-direction: column; gap: 6px; }
      .tp-chk-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 10px; border-radius: 10px; background: #fff; border: 1px solid #deecfb; }
      .tp-chk-left { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; cursor: pointer; font-size: 0.84rem; color: #123458; font-weight: 700; }
      .tp-chk-left input { width: 16px; height: 16px; accent-color: #10b981; flex-shrink: 0; }
      .tp-chk-row.is-done .tp-chk-left span { text-decoration: line-through; opacity: 0.55; }
      .tp-who-badge { padding: 2px 8px; border-radius: 999px; font-size: 0.71rem; font-weight: 800; background: #edf6ff; color: #1562b5; white-space: nowrap; }
      .tp-del-x { border: none; background: transparent; color: #94a3b8; cursor: pointer; font-size: 0.85rem; padding: 2px 6px; border-radius: 6px; }
      .tp-del-x:hover { color: #dc2626; background: #fee2e2; }
      .tp-inline-form { display: grid; grid-template-columns: 1fr auto auto; gap: 7px; }
      .tp-book-form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .tp-book-card { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 10px 12px; border-radius: 12px; background: #fff; border: 1px solid #d7e8fb; }
      .tp-book-info { flex: 1; min-width: 200px; }
      .tp-book-title { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.92rem; color: #0f2f54; }
      .tp-book-sub { font-size: 0.79rem; color: #526f8c; margin-top: 2px; line-height: 1.4; }
      .tp-book-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .tp-tools-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .tp-tools-row select { width: auto; min-width: 170px; }

      @media (max-width: 768px) {
        .tabs-nav, .tab-bar, nav.tabs { gap: 2px !important; padding-left: 4px !important; padding-right: 4px !important; }
        .tab-btn { padding-left: 6px !important; padding-right: 6px !important; font-size: 0.74rem !important; }
        .tp-custom-form, .tp-inline-form, .tp-book-form { grid-template-columns: 1fr; }
      }

      /* DARK MODE 🌙 */
      html.dark-mode body { background: #0b1628 !important; color: #e2eeff !important; }
      html.dark-mode header, html.dark-mode .app-header, html.dark-mode .topbar, html.dark-mode .tabs-nav, html.dark-mode .tab-bar { background: rgba(15,29,51,0.96) !important; border-color: #20375a !important; }
      html.dark-mode .card, html.dark-mode .modal-box, html.dark-mode .disc-card, html.dark-mode .disc-day-block, html.dark-mode .sr-box, html.dark-mode .sr-item-card, html.dark-mode .em-history-item, html.dark-mode .alb-media-tile, html.dark-mode .tp-chk-row, html.dark-mode .tp-book-card, html.dark-mode .tp-w-chip, html.dark-mode .tp-route-preview, html.dark-mode .decor-popover { background: #132238 !important; border-color: #243b5e !important; color: #e2eeff !important; }
      html.dark-mode #tp-companion-box, html.dark-mode .tp-weather-card, html.dark-mode .tp-route-step, html.dark-mode .disc-filter-panel, html.dark-mode .disc-kpi-card, html.dark-mode .disc-sub-card, html.dark-mode .disc-summary-bar, html.dark-mode .disc-day-title, html.dark-mode .sr-homestay-box, html.dark-mode .em-sub-box, html.dark-mode .em-theme-bar, html.dark-mode .em-preview-meta, html.dark-mode .alb-folder-bar, html.dark-mode .ym-now { background: #182b47 !important; border-color: #29466e !important; color: #dbeafe !important; }
      html.dark-mode h1, html.dark-mode h2, html.dark-mode h3, html.dark-mode h4, html.dark-mode .tp-w-chip-top, html.dark-mode .tp-route-name, html.dark-mode .tp-book-title, html.dark-mode .tp-chk-left, html.dark-mode .disc-card-title, html.dark-mode .disc-step-title { color: #f0f7ff !important; }
      html.dark-mode p, html.dark-mode label, html.dark-mode .tp-w-note, html.dark-mode .tp-w-chip-sub, html.dark-mode .tp-book-sub, html.dark-mode .disc-card-desc { color: #a6bdd6 !important; }
      html.dark-mode input, html.dark-mode select, html.dark-mode textarea { background: #0e1b30 !important; border-color: #2a456b !important; color: #f0f7ff !important; }
      html.dark-mode .btn-soft, html.dark-mode .tp-tab-pill:not(.active), html.dark-mode .tp-w-refresh, html.dark-mode .tp-mini-link-btn, html.dark-mode .decor-pill-btn:not(.is-playing), html.dark-mode #tp-dark-btn { background: #1b3152 !important; border-color: #2e4d78 !important; color: #dbeafe !important; }
      html.dark-mode .tp-act-map-link, html.dark-mode .tp-route-map-a { color: #7dd3fc !important; }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. DARK MODE 🌙
  // =========================================================

  function applyDarkMode(enabled, save = true) {
    ProState.darkMode = Boolean(enabled);
    document.documentElement.classList.toggle("dark-mode", ProState.darkMode);
    if (save) { try { localStorage.setItem(DARK_STORAGE_KEY, ProState.darkMode ? "1" : "0"); } catch (e) {} }
    const btn = document.getElementById("tp-dark-btn");
    if (btn) {
      btn.innerHTML = ProState.darkMode
        ? `<i class="fa-solid fa-sun" style="color:#fbbf24;"></i> Sáng`
        : `<i class="fa-solid fa-moon"></i> Tối`;
    }
  }

  function mountDarkModeToggle() {
    if (document.getElementById("tp-dark-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tp-dark-btn";
    btn.title = "Chuyển giao diện Sáng / Tối";
    btn.addEventListener("click", () => applyDarkMode(!ProState.darkMode, true));

    const headerActions =
      document.querySelector(".header-actions") ||
      document.querySelector(".topbar-actions") ||
      document.querySelector("#logout-btn")?.parentNode ||
      document.querySelector("header");

    if (headerActions) {
      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn && logoutBtn.parentNode === headerActions) headerActions.insertBefore(btn, logoutBtn);
      else headerActions.appendChild(btn);
    }

    let saved = false;
    try { saved = localStorage.getItem(DARK_STORAGE_KEY) === "1"; } catch (e) {}
    applyDarkMode(saved, false);
  }

  // =========================================================
  // 3. THỜI TIẾT TỰ ĐỘNG OPEN-METEO (LUÔN HIỆN RÕ & TỰ CẬP NHẬT 30P)
  // =========================================================

  function weatherCodeInfo(code) {
    if (code === 0) return { icon: "☀️", label: "Nắng đẹp" };
    if (code <= 3) return { icon: "⛅", label: "Ít mây" };
    if (code <= 48) return { icon: "🌫️", label: "Sương mù" };
    if (code <= 67) return { icon: "🌧️", label: "Có mưa" };
    if (code <= 82) return { icon: "🌦️", label: "Mưa rào" };
    return { icon: "⛈️", label: "Dông" };
  }

  function findCoordsForTrip(trip) {
    if (typeof trip.homestayLat === "number" && typeof trip.homestayLng === "number") {
      return { name: trip.destination || "Homestay", lat: trip.homestayLat, lng: trip.homestayLng };
    }
    const text = `${trip.destination || ""} ${trip.name || ""}`.toLowerCase();
    return CITY_COORDS.find((c) => c.kw.some((k) => text.includes(k))) || null;
  }

  async function loadWeatherForTrip(trip, forceRefresh = false) {
    const host = document.getElementById("tp-weather-host");
    if (!host || !trip) return;

    const loc = findCoordsForTrip(trip);
    if (!loc) {
      host.innerHTML = `<div class="tp-weather-card"><span class="tp-w-note">🌤️ Chưa có tọa độ điểm đến "${esc(trip.destination || "")}" để xem thời tiết (bạn có thể khóa tọa độ Homestay để kích hoạt tự động).</span></div>`;
      return;
    }

    const cacheKey = `${loc.lat.toFixed(2)},${loc.lng.toFixed(2)}`;
    const cached = ProState.weatherCache[cacheKey];
    const isFresh = cached && !forceRefresh && Date.now() - cached.fetchedAt < WEATHER_TTL_MS;

    if (!isFresh) {
      host.innerHTML = `<div class="tp-weather-card"><span class="tp-w-note">🌤️ Đang tự động tải dự báo thời tiết ${esc(loc.name)} từ Open-Meteo...</span></div>`;
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lng}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max&timezone=Asia%2FHo_Chi_Minh&forecast_days=16`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.daily && Array.isArray(data.daily.time)) {
          ProState.weatherCache[cacheKey] = { daily: data.daily, fetchedAt: Date.now() };
        }
      } catch (err) {
        host.innerHTML = `<div class="tp-weather-card"><span class="tp-w-note">⚠️ Tạm thời không tải được thời tiết Open-Meteo (kiểm tra kết nối mạng).</span></div>`;
        return;
      }
    }

    const entry = ProState.weatherCache[cacheKey];
    if (!entry || !entry.daily) return;
    const daily = entry.daily;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tripDates = getTripDates(trip);
    const matchedTripDates = tripDates.filter((d) => daily.time.includes(d));
    const isExactTripForecast = matchedTripDates.length > 0;

    // Nếu ngày đi trong vòng 16 ngày -> hiện đúng ngày đi; nếu còn xa hơn -> hiện 5 ngày hiện tại tại điểm đến
    const datesToRender = isExactTripForecast ? matchedTripDates : daily.time.slice(0, 5);

    const startP = (trip.startDate || "").split("-").map(Number);
    const diffDays = startP.length === 3 ? Math.round((new Date(startP[0], startP[1] - 1, startP[2]) - today) / 86400000) : 0;

    const updatedTime = new Date(entry.fetchedAt);
    const timeLabel = `${String(updatedTime.getHours()).padStart(2, "0")}:${String(updatedTime.getMinutes()).padStart(2, "0")}`;

    const chips = datesToRender.map((dStr) => {
      const idx = daily.time.indexOf(dStr);
      if (idx === -1) return "";
      const info = weatherCodeInfo(daily.weathercode[idx]);
      const tMin = Math.round(daily.temperature_2m_min[idx]);
      const tMax = Math.round(daily.temperature_2m_max[idx]);
      const rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : 0;
      const wind = daily.windspeed_10m_max ? Math.round(daily.windspeed_10m_max[idx]) : 0;
      const shortD = `${dStr.slice(8, 10)}/${dStr.slice(5, 7)}`;
      return `
        <div class="tp-w-chip">
          <div class="tp-w-chip-top">
            <span>${info.icon} ${shortD}</span>
            <span style="font-size:0.69rem;color:#4f6f91;">${info.label}</span>
          </div>
          <div class="tp-w-chip-temp">${tMin}° – ${tMax}°C</div>
          <div class="tp-w-chip-sub">💧 Mưa ${rain}% · 💨 ${wind}km/h</div>
        </div>
      `;
    }).join("");

    const headText = isExactTripForecast
      ? `🌤️ Dự báo thời tiết ${esc(loc.name)} đúng ngày đi`
      : `🌤️ Thời tiết hiện tại ở ${esc(loc.name)} (còn ${diffDays} ngày nữa đi — tự chuyển sang dự báo đúng ngày khi còn ≤ 15 ngày)`;

    host.innerHTML = `
      <div class="tp-weather-card">
        <div class="tp-w-head">
          <span>${headText}</span>
          <span class="tp-w-meta">
            <span>Open-Meteo · Cập nhật ${timeLabel}</span>
            <button type="button" class="tp-w-refresh" id="tp-w-refresh-btn" title="Tải lại dữ liệu thời tiết mới nhất">🔄 Làm mới</button>
          </span>
        </div>
        <div class="tp-weather-strip">${chips}</div>
      </div>
    `;
  }

  // =========================================================
  // 4. ĐỒNG BỘ HOẠT ĐỘNG THỜI GIAN THỰC & GẮN LINK MAPS LÊN TIMELINE
  // =========================================================

  function subscribeActiveTripActivities(tripId) {
    if (!tripId || typeof db === "undefined" || !db) return;
    if (ProState.currentTripId === tripId && ProState.unsubActivities) return;

    if (ProState.unsubActivities) {
      ProState.unsubActivities();
      ProState.unsubActivities = null;
    }

    ProState.currentTripId = tripId;
    ProState.activities = [];

    ProState.unsubActivities = db
      .collection("trips")
      .doc(tripId)
      .collection("activities")
      .onSnapshot(
        (snap) => {
          ProState.activities = sortActivitiesChronologically(
            snap.docs.map((d) => ({ id: d.id, ...d.data() }))
          );
          if (ProState.openDrawer === "tools") renderCompanionBox();
          setTimeout(enhanceTimelineMapsLinks, 60);
        },
        () => {}
      );
  }

  // Biến địa điểm trên toàn bộ thẻ hoạt động ở Tab Lịch trình thành link mở thẳng Google Maps
  function enhanceTimelineMapsLinks() {
    const trip = getActiveTrip();
    const tab = document.getElementById("tab-itinerary");
    if (!trip || !tab) return;

    const actByTimeTitle = new Map();
    const actByLoc = new Map();
    ProState.activities.forEach((a) => {
      const k1 = `${String(a.startTime || "").trim()}|${String(a.title || "").trim().toLowerCase()}`;
      actByTimeTitle.set(k1, a);
      if (a.location) actByLoc.set(String(a.location).trim().toLowerCase(), a);
    });

    const locNodes = tab.querySelectorAll(".activity-location, .act-location, .timeline-location, [class*='location']");
    locNodes.forEach((el) => {
      if (el.closest("#tp-companion-box, .modal, form")) return;
      if (el.querySelector("a.tp-act-map-link")) return;

      const rawText = (el.textContent || "").trim();
      if (!rawText || rawText.length < 2) return;

      // Tìm hoạt động tương ứng trong Firestore để lấy mapsUrl chính xác nếu có
      let matched = null;
      const card = el.closest(".activity-card, .timeline-item, .act-item, .card, li");
      if (card) {
        const timeText = (card.querySelector(".activity-time, .time-badge, .act-time, [class*='time']")?.textContent || "").trim();
        const titleText = (card.querySelector(".activity-title, .act-title, h4, h5, strong")?.textContent || "").trim().toLowerCase();
        if (timeText && titleText) matched = actByTimeTitle.get(`${timeText}|${titleText}`) || null;
      }
      if (!matched) matched = actByLoc.get(rawText.toLowerCase()) || null;

      const href = matched
        ? getActivityDirectMapsHref(matched, trip)
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ensureDestinationInAddress(rawText, trip))}`;
      const isPinned = Boolean(matched && (extractUrlClean(matched.mapsUrl) || typeof matched.lat === "number"));

      el.innerHTML = `<a class="tp-act-map-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer" title="Nhấn để mở đúng địa điểm này trên Google Maps"><i class="fa-solid fa-location-dot"></i> ${esc(rawText)} ↗</a>${isPinned ? `<span class="tp-pinned-tag">🎯 Đã ghim</span>` : ""}`;
    });
  }

  // =========================================================
  // 5. VẼ LỘ TRÌNH THEO THỨ TỰ GIỜ SỚM -> MUỘN & DỜI GIỜ
  // =========================================================

  function getSortedDayActivities(dateVal) {
    return sortActivitiesChronologically(
      ProState.activities.filter((a) => String(a.date || "") === String(dateVal || ""))
    );
  }

  function buildDayRouteMapsUrl(trip, dateVal) {
    const dayActs = getSortedDayActivities(dateVal).filter((a) => (a.location || a.title || "").trim());
    if (dayActs.length === 0) return { url: "", count: 0, overflow: false };

    const home = getHomestayOrigin(trip);
    const hasHome = Boolean(home.param);

    // Google Maps Directions hỗ trợ tối đa 9 waypoints trung gian
    const maxStops = hasHome && ProState.returnToHomestay ? 9 : 10;
    const overflow = dayActs.length > maxStops;
    const used = dayActs.slice(0, maxStops);
    const stopParams = used.map((a) => getActivityWaypointForDirections(a, trip));

    let origin = "";
    let dest = "";
    let waypoints = [];

    if (hasHome) {
      origin = home.param;
      if (ProState.returnToHomestay) {
        dest = home.param;
        waypoints = stopParams;
      } else {
        dest = stopParams[stopParams.length - 1];
        waypoints = stopParams.slice(0, -1);
      }
    } else {
      origin = stopParams[0];
      dest = stopParams[stopParams.length - 1];
      waypoints = stopParams.slice(1, -1);
    }

    const wpQuery = waypoints.length ? `&waypoints=${encodeURIComponent(waypoints.join("|"))}` : "";
    const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}${wpQuery}&travelmode=driving`;
    return { url, count: used.length, overflow };
  }

  async function shiftDayActivitiesTime(trip, dateVal, deltaMinutes) {
    if (!navigator.onLine) { toast("Đang mất mạng, không thể dời giờ.", "error"); return; }
    if (!trip || !dateVal || !db) return;

    try {
      const snap = await db.collection("trips").doc(trip.id).collection("activities").where("date", "==", dateVal).get();
      if (snap.empty) { toast("Ngày này chưa có hoạt động nào.", "info"); return; }

      const batch = db.batch();
      let updated = 0;
      snap.docs.forEach((doc) => {
        const tm = String(doc.data().startTime || "");
        const m = tm.match(/^(\d{1,2}):(\d{2})$/);
        if (!m) return;
        let total = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + deltaMinutes;
        total = Math.max(0, Math.min(23 * 60 + 55, total));
        const hh = String(Math.floor(total / 60)).padStart(2, "0");
        const mm = String(total % 60).padStart(2, "0");
        batch.update(doc.ref, { startTime: `${hh}:${mm}`, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        updated += 1;
      });

      if (updated === 0) { toast("Không có hoạt động nào có giờ hợp lệ để dời.", "info"); return; }
      await batch.commit();
      toast(`Đã dời ${updated} hoạt động ${deltaMinutes > 0 ? `+${deltaMinutes}` : deltaMinutes} phút! ⏱️`, "success");
    } catch (err) {
      toast("Lỗi cập nhật khung giờ.", "error");
    }
  }

  async function updateTripArrayField(tripId, fieldName, newArray, successMsg) {
    if (!navigator.onLine) { toast("Đang mất mạng, không thể đồng bộ.", "error"); return; }
    try {
      await db.collection("trips").doc(tripId).set(
        { [fieldName]: newArray, updatedAt: firebase.firestore.FieldValue.serverTimestamp() },
        { merge: true }
      );
      if (successMsg) toast(successMsg, "success");
    } catch (err) {
      toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu dữ liệu.", "error");
    }
  }

  // =========================================================
  // 6. DỰNG KHỐI TRỢ LÝ CHUYẾN ĐI (THỜI TIẾT + 4 NGĂN CHỨC NĂNG)
  // =========================================================

  function renderCompanionBox() {
    const trip = getActiveTrip();
    const anchor =
      document.getElementById("open-smart-route-btn") ||
      document.getElementById("open-itinerary-planner-btn") ||
      document.getElementById("add-activity-btn");

    if (!trip || !anchor) {
      document.getElementById("tp-companion-box")?.remove();
      return;
    }

    subscribeActiveTripActivities(trip.id);

    const dates = getTripDates(trip);
    if (!ProState.selectedToolDate || !dates.includes(ProState.selectedToolDate)) {
      ProState.selectedToolDate = dates[0];
    }

    const checklist = Array.isArray(trip.tripChecklist) ? trip.tripChecklist : [];
    const bookings = Array.isArray(trip.tripBookings) ? trip.tripBookings : [];
    const doneCount = checklist.filter((c) => c.done).length;
    const pct = checklist.length ? Math.round((doneCount / checklist.length) * 100) : 0;

    let box = document.getElementById("tp-companion-box");
    if (!box) {
      box = document.createElement("div");
      box.id = "tp-companion-box";
      const toolbar = anchor.closest(".trip-detail-actions, .detail-actions, .section-header, .card-actions") || anchor.parentNode;
      if (toolbar && toolbar.parentNode) toolbar.parentNode.insertBefore(box, toolbar.nextSibling);
    }

    const dayOpts = dates
      .map((d, i) => `<option value="${esc(d)}" ${d === ProState.selectedToolDate ? "selected" : ""}>Ngày ${i + 1} (${esc(typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d)})</option>`)
      .join("");

    let drawerHtml = "";

    // NGĂN 1: TỰ THÊM HOẠT ĐỘNG RIÊNG / PHÁT SINH (CÓ GHIM GOOGLE MAPS)
    if (ProState.openDrawer === "custom") {
      drawerHtml = `
        <div class="tp-drawer">
          <div class="tp-w-note">✨ Tự thêm quán ăn, cà phê hoặc điểm đi chơi riêng — hệ thống tự xếp đúng vị trí theo khung giờ, bấm tên quán nhảy thẳng sang Google Maps và đưa luôn vào tuyến đường vẽ của ngày đó.</div>
          <form id="tp-custom-act-form" class="tp-custom-form">
            <div>
              <label for="tp-ca-date">Chọn ngày *</label>
              <select id="tp-ca-date">${dayOpts}</select>
            </div>
            <div>
              <label for="tp-ca-time">Khung giờ đi * (giờ sớm hơn tự xếp đi trước)</label>
              <input type="time" id="tp-ca-time" value="09:00" required>
            </div>
            <div>
              <label for="tp-ca-title">Tên hoạt động / Quán ăn *</label>
              <input type="text" id="tp-ca-title" placeholder="VD: Ăn sáng Bánh căn / Cà phê view đồi..." required>
            </div>
            <div>
              <label for="tp-ca-cat">Phân loại</label>
              <select id="tp-ca-cat">
                <option value="food">🍽️ Ăn uống / Cà phê</option>
                <option value="sightseeing">📸 Tham quan / Check-in</option>
                <option value="transport">🚌 Di chuyển / Nhận phòng</option>
                <option value="other">✨ Hoạt động khác</option>
              </select>
            </div>
            <div class="tp-span-2">
              <div class="tp-label-flex">
                <label for="tp-ca-loc" style="margin:0;">Tên quán &amp; Địa chỉ (bấm trên lịch sẽ mở thẳng Google Maps) *</label>
                <button type="button" id="tp-ca-find-maps" class="tp-mini-link-btn">🔍 Tìm quán này trên Maps</button>
              </div>
              <input type="text" id="tp-ca-loc" placeholder="VD: Quán Pizza A, 123 Đường B, P. 10, ${esc(trip.destination || "")}" required>
            </div>
            <div class="tp-span-2">
              <label for="tp-ca-maps-url">Link ghim Google Maps chính xác (tùy chọn — copy nút Chia sẻ trên Maps dán vào đây)</label>
              <input type="text" id="tp-ca-maps-url" placeholder="https://maps.app.goo.gl/... hoặc link https://www.google.com/maps/place/...">
              <div id="tp-ca-pin-msg" class="tp-pin-feedback info">💡 Dán link Maps máy tính (có @tọa độ) giúp cả nút mở quán lẫn vẽ lộ trình chính xác từng mét.</div>
            </div>
            <div class="tp-span-2">
              <label for="tp-ca-note">Ghi chú thêm (dự kiến chi phí, lưu ý đặt bàn...)</label>
              <input type="text" id="tp-ca-note" placeholder="VD: Đặt bàn trước 18h · Dự kiến ~300k / 2 người">
            </div>
            <div class="tp-span-2" style="display:flex;justify-content:flex-end;gap:8px;">
              <button type="submit" id="tp-ca-submit" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-plus"></i> Lưu hoạt động vào lịch &amp; tuyến đường
              </button>
            </div>
          </form>
        </div>
      `;
    }
    // NGĂN 2: XEM TRƯỚC & VẼ LỘ TRÌNH CẢ NGÀY THEO THỨ TỰ GIỜ SỚM -> MUỘN
    else if (ProState.openDrawer === "tools") {
      const dayActs = getSortedDayActivities(ProState.selectedToolDate);
      const home = getHomestayOrigin(trip);
      const routeInfo = buildDayRouteMapsUrl(trip, ProState.selectedToolDate);

      const previewRows = [];
      if (home.param) {
        previewRows.push(`
          <div class="tp-route-step">
            <div class="tp-route-step-left">
              <span class="tp-route-num home">🏠</span>
              <span class="tp-route-time">Xuất phát</span>
              <span class="tp-route-name">${esc(home.label)}</span>
            </div>
          </div>
        `);
      }

      dayActs.forEach((a, idx) => {
        const href = getActivityDirectMapsHref(a, trip);
        const isPinned = Boolean(extractUrlClean(a.mapsUrl) || typeof a.lat === "number");
        previewRows.push(`
          <div class="tp-route-step">
            <div class="tp-route-step-left">
              <span class="tp-route-num">${idx + 1}</span>
              <span class="tp-route-time">${esc(a.startTime || "--:--")}</span>
              <span class="tp-route-name" title="${esc(a.title)}">${esc(a.title)}${a.location ? ` · <span style="opacity:0.75;font-weight:600;">${esc(a.location)}</span>` : ""}</span>
            </div>
            <a class="tp-route-map-a" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${isPinned ? "🎯 Maps ↗" : "📍 Maps ↗"}</a>
          </div>
        `);
      });

      if (home.param && ProState.returnToHomestay && dayActs.length > 0) {
        previewRows.push(`
          <div class="tp-route-step">
            <div class="tp-route-step-left">
              <span class="tp-route-num home">🏠</span>
              <span class="tp-route-time">Về lại</span>
              <span class="tp-route-name">${esc(home.label)}</span>
            </div>
          </div>
        `);
      }

      drawerHtml = `
        <div class="tp-drawer">
          <div class="tp-tools-row">
            <select id="tp-tool-day" aria-label="Chọn ngày">${dayOpts}</select>
            ${
              routeInfo.url
                ? `<a class="btn btn-primary btn-sm" href="${esc(routeInfo.url)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-map-location-dot"></i> Vẽ lộ trình ${routeInfo.count} điểm trên Google Maps</a>`
                : `<button type="button" class="btn btn-soft btn-sm" disabled>Chưa có điểm nào trong ngày này</button>`
            }
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="-30">⏪ Sớm 30p</button>
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="30">⏩ Trễ +30p</button>
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="60">⏩ Trễ +1 giờ</button>
          </div>

          ${
            home.param
              ? `<label style="display:inline-flex;align-items:center;gap:7px;font-size:0.79rem;font-weight:800;color:#1b4f87;cursor:pointer;">
                  <input type="checkbox" id="tp-return-home-cb" ${ProState.returnToHomestay ? "checked" : ""} style="width:15px;height:15px;accent-color:#1d84ec;">
                  Vẽ đường quay về Homestay vào cuối ngày
                </label>`
              : `<div class="tp-w-note">💡 Chưa lưu Homestay cho chuyến này — tuyến đang bắt đầu từ điểm sớm nhất trong ngày (bạn có thể lưu Homestay ở nút <strong>Lộ trình từ Homestay</strong>).</div>`
          }

          ${routeInfo.overflow ? `<div class="tp-w-note" style="color:#b45309;">⚠️ Google Maps giới hạn tối đa 9 điểm dừng/tuyến — hệ thống đang vẽ ${routeInfo.count} điểm đầu tiên theo đúng thứ tự giờ.</div>` : ""}

          <div class="tp-route-preview">
            <div class="tp-w-note" style="margin-bottom:2px;"><strong>Thứ tự di chuyển tự động (giờ sớm đi trước → giờ muộn đi sau):</strong></div>
            ${
              dayActs.length === 0
                ? `<div class="tp-w-note">Ngày này chưa có hoạt động nào — bấm <strong>➕ Thêm hoạt động riêng</strong> để thêm điểm đi của bạn nhé.</div>`
                : previewRows.join("")
            }
          </div>
        </div>
      `;
    }
    // NGĂN 3: CHECKLIST ĐỒNG BỘ 2 NGƯỜI
    else if (ProState.openDrawer === "checklist") {
      drawerHtml = `
        <div class="tp-drawer">
          <div class="tp-progress-wrap">
            <span>Tiến độ chuẩn bị: ${doneCount}/${checklist.length} (${pct}%)</span>
            <div class="tp-progress-track"><div class="tp-progress-fill" style="width:${pct}%;"></div></div>
          </div>
          <div class="tp-presets">
            <button type="button" class="tp-preset-btn" data-tp-preset="cold">+ Bộ đồ đi núi lạnh</button>
            <button type="button" class="tp-preset-btn" data-tp-preset="sea">+ Bộ đồ đi biển/đảo</button>
            <button type="button" class="tp-preset-btn" data-tp-preset="booking">+ Việc chốt trước chuyến</button>
          </div>
          <div class="tp-chk-list">
            ${
              checklist.length === 0
                ? `<div class="tp-w-note">Chưa có mục nào — bấm bộ gợi ý nhanh phía trên hoặc tự thêm đồ cần mang bên dưới nhé!</div>`
                : checklist.map((it) => `
                    <div class="tp-chk-row ${it.done ? "is-done" : ""}">
                      <label class="tp-chk-left">
                        <input type="checkbox" data-tp-chk="${esc(it.id)}" ${it.done ? "checked" : ""}>
                        <span>${esc(it.text)}</span>
                      </label>
                      <span class="tp-who-badge">${esc(it.who || "Cả hai")}</span>
                      <button type="button" class="tp-del-x" data-tp-del-chk="${esc(it.id)}" title="Xóa">✕</button>
                    </div>
                  `).join("")
            }
          </div>
          <form id="tp-chk-form" class="tp-inline-form">
            <input type="text" id="tp-chk-text" placeholder="Thêm đồ cần mang / việc cần làm..." required>
            <select id="tp-chk-who">
              <option value="Cả hai">👫 Cả hai</option>
              <option value="Chân Xìn">💙 Chân Xìn</option>
              <option value="Hỉu Dìa">🌸 Hỉu Dìa</option>
            </select>
            <button type="submit" class="btn btn-primary btn-sm">+ Thêm</button>
          </form>
        </div>
      `;
    }
    // NGĂN 4: VÉ & ĐẶT CHỖ
    else if (ProState.openDrawer === "bookings") {
      drawerHtml = `
        <div class="tp-drawer">
          <div class="tp-book-list">
            ${
              bookings.length === 0
                ? `<div class="tp-w-note">Lưu sẵn mã vé xe/tàu, SĐT chủ Homestay, giờ check-in & chỗ thuê xe máy để lúc đi chơi không phải lục lại Zalo!</div>`
                : bookings.map((b) => {
                    const meta = BOOKING_TYPES[b.type] || BOOKING_TYPES.homestay;
                    return `
                      <div class="tp-book-card">
                        <div class="tp-book-info">
                          <div class="tp-book-title">${meta.icon} ${esc(b.title)}</div>
                          <div class="tp-book-sub">
                            ${b.code ? `<strong>Mã:</strong> ${esc(b.code)} · ` : ""}
                            ${b.timeInfo ? `⏰ ${esc(b.timeInfo)} · ` : ""}
                            ${b.phone ? `📞 ${esc(b.phone)}` : ""}
                          </div>
                        </div>
                        <div class="tp-book-actions">
                          ${b.code ? `<button type="button" class="btn btn-soft btn-sm" data-tp-copy="${esc(b.code)}">📋 Copy mã</button>` : ""}
                          ${b.phone ? `<a class="btn btn-soft btn-sm" href="tel:${esc(b.phone.replace(/\s+/g, ""))}">📞 Gọi</a>` : ""}
                          <button type="button" class="tp-del-x" data-tp-del-book="${esc(b.id)}" title="Xóa">✕</button>
                        </div>
                      </div>
                    `;
                  }).join("")
            }
          </div>
          <form id="tp-book-form" class="tp-book-form">
            <select id="tp-bk-type">
              <option value="homestay">🏠 Homestay / Khách sạn</option>
              <option value="transport">🚌 Vé xe / Tàu / Máy bay</option>
              <option value="rental">🛵 Chỗ thuê xe máy</option>
              <option value="ticket">🎟️ Vé vui chơi / Tour</option>
            </select>
            <input type="text" id="tp-bk-title" placeholder="Tên (VD: Homestay Mây / Xe Phương Trang)" required>
            <input type="text" id="tp-bk-code" placeholder="Mã đặt chỗ / Số ghế / Wifi">
            <input type="tel" id="tp-bk-phone" placeholder="SĐT liên hệ (để bấm gọi thẳng)">
            <input type="text" id="tp-bk-time" placeholder="Giờ (VD: Check-in 14h / Xe chạy 22h)">
            <button type="submit" class="btn btn-primary btn-sm">+ Lưu thông tin đặt chỗ</button>
          </form>
        </div>
      `;
    }

    box.innerHTML = `
      <div id="tp-weather-host"></div>
      <div class="tp-pill-group">
        <button type="button" class="tp-tab-pill primary-accent ${ProState.openDrawer === "custom" ? "active" : ""}" data-tp-drawer="custom">
          ➕ Thêm hoạt động riêng (có Maps)
        </button>
        <button type="button" class="tp-tab-pill ${ProState.openDrawer === "tools" ? "active" : ""}" data-tp-drawer="tools">
          🗺️ Lộ trình ngày (${ProState.activities.length}) &amp; Dời giờ
        </button>
        <button type="button" class="tp-tab-pill ${ProState.openDrawer === "checklist" ? "active" : ""}" data-tp-drawer="checklist">
          ✅ Checklist (${doneCount}/${checklist.length})
        </button>
        <button type="button" class="tp-tab-pill ${ProState.openDrawer === "bookings" ? "active" : ""}" data-tp-drawer="bookings">
          🎫 Vé &amp; Đặt chỗ (${bookings.length})
        </button>
      </div>
      ${drawerHtml}
    `;

    bindCompanionEvents(box);
    loadWeatherForTrip(trip, false);
    setTimeout(enhanceTimelineMapsLinks, 60);
  }

  function bindCompanionEvents(box) {
    if (box.dataset.bound) return;
    box.dataset.bound = "1";

    box.addEventListener("click", (e) => {
      const trip = getActiveTrip();
      if (!trip) return;

      if (e.target.closest("#tp-w-refresh-btn")) {
        loadWeatherForTrip(trip, true);
        toast("Đang cập nhật thời tiết mới nhất từ Open-Meteo...", "info");
        return;
      }

      const drawerBtn = e.target.closest("[data-tp-drawer]");
      if (drawerBtn) {
        const target = drawerBtn.dataset.tpDrawer;
        ProState.openDrawer = ProState.openDrawer === target ? "" : target;
        renderCompanionBox();
        return;
      }

      if (e.target.closest("#tp-ca-find-maps")) {
        const locVal = (document.getElementById("tp-ca-loc")?.value || document.getElementById("tp-ca-title")?.value || "").trim();
        const q = ensureDestinationInAddress(locVal || trip.destination || "TP. Hồ Chí Minh", trip);
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`, "_blank", "noopener,noreferrer");
        return;
      }

      const presetBtn = e.target.closest("[data-tp-preset]");
      if (presetBtn) {
        const items = CHECKLIST_PRESETS[presetBtn.dataset.tpPreset] || [];
        const cur = Array.isArray(trip.tripChecklist) ? [...trip.tripChecklist] : [];
        let added = 0;
        items.forEach((p, idx) => {
          if (!cur.some((x) => x.text.toLowerCase() === p.text.toLowerCase())) {
            cur.push({ id: `chk_${Date.now()}_${idx}`, text: p.text, who: p.who, done: false });
            added += 1;
          }
        });
        if (added > 0) updateTripArrayField(trip.id, "tripChecklist", cur, `Đã thêm ${added} mục vào Checklist!`);
        else toast("Các mục gợi ý này đã có sẵn rồi.", "info");
        return;
      }

      const delChk = e.target.closest("[data-tp-del-chk]");
      if (delChk) {
        updateTripArrayField(trip.id, "tripChecklist", (trip.tripChecklist || []).filter((x) => x.id !== delChk.dataset.tpDelChk));
        return;
      }

      const delBk = e.target.closest("[data-tp-del-book]");
      if (delBk) {
        updateTripArrayField(trip.id, "tripBookings", (trip.tripBookings || []).filter((x) => x.id !== delBk.dataset.tpDelBook), "Đã xóa mục đặt chỗ.");
        return;
      }

      const copyBtn = e.target.closest("[data-tp-copy]");
      if (copyBtn && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyBtn.dataset.tpCopy).then(() => toast(`Đã copy mã "${copyBtn.dataset.tpCopy}"! 📋`, "success"));
        return;
      }

      const shiftBtn = e.target.closest("[data-tp-shift]");
      if (shiftBtn) {
        const dVal = document.getElementById("tp-tool-day")?.value || ProState.selectedToolDate;
        shiftDayActivitiesTime(trip, dVal, Number(shiftBtn.dataset.tpShift));
      }
    });

    box.addEventListener("input", (e) => {
      if (e.target && e.target.id === "tp-ca-maps-url") {
        const raw = e.target.value;
        const cleanUrl = extractUrlClean(raw);
        const coords = extractCoords(raw);
        const msgEl = document.getElementById("tp-ca-pin-msg");
        const locEl = document.getElementById("tp-ca-loc");
        const titleEl = document.getElementById("tp-ca-title");

        if (cleanUrl && locEl && !locEl.value.trim()) {
          const autoName = tryExtractPlaceNameFromMapsUrl(cleanUrl);
          if (autoName) {
            locEl.value = autoName;
            if (titleEl && !titleEl.value.trim()) titleEl.value = autoName;
          }
        }

        if (msgEl) {
          if (coords) {
            msgEl.className = "tp-pin-feedback exact";
            msgEl.textContent = `🎯 Đã trích được tọa độ chính xác (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}) — vẽ lộ trình chuẩn từng mét!`;
          } else if (cleanUrl) {
            msgEl.className = "tp-pin-feedback exact";
            msgEl.textContent = "✅ Đã nhận link ghim Google Maps — bấm vào địa điểm sẽ mở thẳng đúng quán!";
          } else {
            msgEl.className = "tp-pin-feedback info";
            msgEl.textContent = "💡 Dán link Maps máy tính (có @tọa độ) giúp cả nút mở quán lẫn vẽ lộ trình chính xác từng mét.";
          }
        }
      }
    });

    box.addEventListener("change", (e) => {
      const trip = getActiveTrip();
      if (!trip) return;

      if (e.target && e.target.id === "tp-tool-day") {
        ProState.selectedToolDate = e.target.value;
        renderCompanionBox();
        return;
      }

      if (e.target && e.target.id === "tp-return-home-cb") {
        ProState.returnToHomestay = e.target.checked;
        renderCompanionBox();
        return;
      }

      const cb = e.target.closest("[data-tp-chk]");
      if (cb) {
        const next = (trip.tripChecklist || []).map((x) => (x.id === cb.dataset.tpChk ? { ...x, done: cb.checked } : x));
        updateTripArrayField(trip.id, "tripChecklist", next);
      }
    });

    box.addEventListener("submit", async (e) => {
      const trip = getActiveTrip();
      if (!trip) return;

      // Lưu hoạt động riêng phát sinh có link ghim Maps
      if (e.target && e.target.id === "tp-custom-act-form") {
        e.preventDefault();
        if (!navigator.onLine) { toast("Đang mất mạng, không thể lưu hoạt động.", "error"); return; }

        const date = document.getElementById("tp-ca-date").value || ProState.selectedToolDate;
        const startTime = (document.getElementById("tp-ca-time").value || "09:00").trim();
        const title = (document.getElementById("tp-ca-title").value || "").trim();
        const category = document.getElementById("tp-ca-cat").value || "food";
        const location = (document.getElementById("tp-ca-loc").value || "").trim();
        const rawMaps = (document.getElementById("tp-ca-maps-url").value || "").trim();
        const note = (document.getElementById("tp-ca-note").value || "").trim();

        if (!title || !location) {
          toast("Vui lòng nhập tên hoạt động và tên quán/địa chỉ.", "error");
          return;
        }

        const mapsUrl = extractUrlClean(rawMaps);
        const coords = extractCoords(rawMaps) || extractCoords(location);
        const submitBtn = document.getElementById("tp-ca-submit");
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Đang lưu..."; }

        try {
          const payload = {
            date,
            startTime,
            title,
            location,
            category,
            note,
            mapsUrl: mapsUrl || "",
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          if (coords) {
            payload.lat = coords.lat;
            payload.lng = coords.lng;
          }

          await db.collection("trips").doc(trip.id).collection("activities").add(payload);
          ProState.selectedToolDate = date;
          ProState.openDrawer = "tools"; // Tự chuyển sang xem trước lộ trình đã sắp theo thứ tự giờ!
          toast(`Đã thêm "${title}" lúc ${startTime} và tự xếp vào tuyến đường! 🗺️`, "success");
          renderCompanionBox();
        } catch (err) {
          toast(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu hoạt động.", "error");
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = `<i class="fa-solid fa-plus"></i> Lưu hoạt động vào lịch &amp; tuyến đường`; }
        }
        return;
      }

      if (e.target && e.target.id === "tp-chk-form") {
        e.preventDefault();
        const txtEl = document.getElementById("tp-chk-text");
        const whoEl = document.getElementById("tp-chk-who");
        const text = (txtEl.value || "").trim();
        if (!text) return;
        const cur = Array.isArray(trip.tripChecklist) ? [...trip.tripChecklist] : [];
        cur.push({ id: `chk_${Date.now()}`, text, who: whoEl.value || "Cả hai", done: false });
        txtEl.value = "";
        updateTripArrayField(trip.id, "tripChecklist", cur, "Đã thêm vào Checklist! ✅");
      } else if (e.target && e.target.id === "tp-book-form") {
        e.preventDefault();
        const titleEl = document.getElementById("tp-bk-title");
        const title = (titleEl.value || "").trim();
        if (!title) return;
        const cur = Array.isArray(trip.tripBookings) ? [...trip.tripBookings] : [];
        cur.push({
          id: `bk_${Date.now()}`,
          type: document.getElementById("tp-bk-type").value || "homestay",
          title,
          code: (document.getElementById("tp-bk-code").value || "").trim(),
          phone: (document.getElementById("tp-bk-phone").value || "").trim(),
          timeInfo: (document.getElementById("tp-bk-time").value || "").trim()
        });
        e.target.reset();
        updateTripArrayField(trip.id, "tripBookings", cur, "Đã lưu thông tin đặt chỗ! 🎫");
      }
    });
  }

  function installTripHooks() {
    if (typeof window.renderTripDetail === "function" && !window._tripProV2Wrapped) {
      window._tripProV2Wrapped = true;
      const _orig = window.renderTripDetail;
      window.renderTripDetail = function () {
        _orig();
        setTimeout(renderCompanionBox, 25);
      };
    }

    window.Stage3Hooks = window.Stage3Hooks || [];
    window.Stage3Hooks.push(() => setTimeout(renderCompanionBox, 40));

    // Theo dõi nhẹ vùng Tab Lịch trình để tự gắn link Google Maps ngay khi Timeline vẽ lại
    let obsTimer = null;
    const obs = new MutationObserver(() => {
      clearTimeout(obsTimer);
      obsTimer = setTimeout(enhanceTimelineMapsLinks, 90);
    });
    const itinTab = document.getElementById("tab-itinerary");
    if (itinTab) obs.observe(itinTab, { childList: true, subtree: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectProStyles();
    mountDarkModeToggle();
    installTripHooks();
    setTimeout(() => {
      mountDarkModeToggle();
      renderCompanionBox();
    }, 650);

    if (typeof auth !== "undefined" && auth) {
      auth.onAuthStateChanged((user) => {
        if (!user && ProState.unsubActivities) {
          ProState.unsubActivities();
          ProState.unsubActivities = null;
          ProState.activities = [];
        }
      });
    }
  });
})();
