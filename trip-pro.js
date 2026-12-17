// =========================================================
// TRỢ LÝ CHUYẾN ĐI THỰC CHIẾN V3 (trip-pro.js v3)
// - Đưa khung Thời tiết + 4 ngăn chức năng ra đúng vị trí rộng 100% dưới .trip-banner
// - Sửa dứt điểm lỗi lồng thẻ <a> trong <a> trên Timeline (khớp chính xác theo act.id)
// - Bỏ listener Firestore trùng (đọc thẳng AppState.activities của app.js)
// - Gom nút Dark Mode gọn cạnh nút "Khóa lại" bên phải Header
// - Phủ Dark Mode trọn bộ web (.tab-nav, style.css, suggestions, budget-planner, decorations, Chart.js)
// =========================================================

(() => {
  const DARK_STORAGE_KEY = "cx_hd_dark_mode";
  const WEATHER_TTL_MS = 30 * 60 * 1000;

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
    selectedToolDate: "",
    returnToHomestay: true,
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
    if (!AppState.selectedTripId) return null;
    return AppState.trips.find((t) => t.id === AppState.selectedTripId) || null;
  }

  function getActiveActivities() {
    if (typeof AppState === "undefined" || !Array.isArray(AppState.activities)) return [];
    return sortActivitiesChronologically(AppState.activities);
  }

  function getTripDates(trip) {
    if (!trip) return [];
    const base =
      typeof getDateRange === "function" && trip.startDate && trip.endDate
        ? getDateRange(trip.startDate, trip.endDate)
        : [trip.startDate || new Date().toISOString().slice(0, 10)];
    const set = new Set(base);
    getActiveActivities().forEach((a) => { if (a.date) set.add(a.date); });
    return Array.from(set).sort();
  }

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
  // 1. CSS TRỢ LÝ CHUYẾN ĐI V3 + DARK MODE TOÀN BỘ WEB 🌙
  // =========================================================

  function injectProStyles() {
    if (document.getElementById("trip-pro-v3-styles")) return;
    const style = document.createElement("style");
    style.id = "trip-pro-v3-styles";
    style.textContent = `
      .tp-header-right {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      #tp-dark-btn {
        border: 1px solid rgba(255, 255, 255, 0.38);
        background: rgba(255, 255, 255, 0.2);
        color: #ffffff;
        border-radius: 999px;
        padding: 7px 13px;
        font-family: 'Quicksand', sans-serif;
        font-size: 0.84rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: background-color 0.2s ease;
      }
      #tp-dark-btn:hover { background: rgba(255, 255, 255, 0.32); }

      #tp-companion-box {
        width: 100%;
        margin: 0 0 16px;
        padding: 14px 16px;
        border-radius: 16px;
        background: linear-gradient(135deg, #f1f8ff 0%, #ffffff 100%);
        border: 1.5px solid #c6e1fc;
        display: flex;
        flex-direction: column;
        gap: 12px;
        box-shadow: 0 4px 14px rgba(20, 98, 184, 0.06);
      }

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
        font-size: 0.79rem;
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
      .tp-w-note { font-size: 0.77rem; color: #4d6a88; font-weight: 700; line-height: 1.4; }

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

      .tp-custom-form { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
      .tp-custom-form .tp-span-2 { grid-column: 1 / -1; }
      .tp-custom-form label { display: block; font-size: 0.76rem; font-weight: 800; color: #244b75; margin-bottom: 4px; }

      .tp-custom-form input, .tp-custom-form select,
      .tp-inline-form input, .tp-inline-form select,
      .tp-book-form input, .tp-book-form select,
      .tp-tools-row select {
        width: 100%; padding: 8px 10px; border-radius: 10px; border: 1.5px solid #d2e6fa;
        background: #ffffff; font-family: 'Nunito', sans-serif; font-size: 0.83rem; color: #123458; box-sizing: border-box;
      }
      .tp-custom-form input:focus, .tp-custom-form select:focus { outline: none; border-color: #2185ea; }

      .tp-label-flex { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
      .tp-mini-link-btn {
        border: 1px solid #b5d9fc; background: #ffffff; color: #1460b3;
        border-radius: 999px; padding: 2px 9px; font-family: 'Nunito', sans-serif;
        font-size: 0.72rem; font-weight: 800; cursor: pointer;
      }
      .tp-mini-link-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }

      .tp-pin-feedback { margin-top: 5px; font-size: 0.74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; }
      .tp-pin-feedback.exact { color: #15803d; }
      .tp-pin-feedback.info { color: #5b7591; }

      .tp-route-preview {
        background: #ffffff; border: 1px solid #d4e8fb; border-radius: 12px;
        padding: 10px 12px; display: flex; flex-direction: column; gap: 6px;
      }
      .tp-route-step {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 6px 8px; border-radius: 9px; background: #f6faff; border: 1px solid #e2effc; font-size: 0.81rem;
      }
      .tp-route-step-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
      .tp-route-num {
        width: 22px; height: 22px; border-radius: 50%; background: #1d84ec; color: #fff;
        font-size: 0.72rem; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      }
      .tp-route-num.home { background: #10b981; }
      .tp-route-time { padding: 2px 7px; border-radius: 999px; background: #e0f2fe; color: #0369a1; font-size: 0.73rem; font-weight: 800; white-space: nowrap; }
      .tp-route-name { font-weight: 700; color: #0f2f54; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tp-route-map-a { font-size: 0.73rem; font-weight: 800; color: #176fd0; text-decoration: none; white-space: nowrap; }
      .tp-route-map-a:hover { text-decoration: underline; }

      .activity-location.tp-act-map-link {
        border-bottom: 1px dashed rgba(23, 111, 208, 0.45);
      }
      .tp-pinned-tag {
        display: inline-block; padding: 1px 7px; border-radius: 999px;
        background: #dcfce7; color: #15803d; font-size: 0.69rem; font-weight: 800; margin-left: 6px; vertical-align: middle;
      }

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
        .tp-header-right { gap: 6px; }
        #tp-dark-btn { padding: 6px 10px; font-size: 0.78rem; }
        .tp-custom-form, .tp-inline-form, .tp-book-form { grid-template-columns: 1fr; }
      }

      /* ========================================================
         DARK MODE TOÀN BỘ WEB 🌙 (KHỚP ĐÚNG CLASS THẬT CỦA index.html)
         ======================================================== */
      html.dark-mode body { background: #0b1628 !important; color: #e2eeff !important; }
      html.dark-mode .center-screen { background: radial-gradient(circle at top right, #162b4a 0%, #0b1628 65%) !important; }
      html.dark-mode .app-header { background: linear-gradient(135deg, #0f294d 0%, #174075 100%) !important; box-shadow: 0 4px 18px rgba(0,0,0,0.35) !important; }
      html.dark-mode .tab-nav { background: rgba(15, 29, 51, 0.97) !important; border-color: #20375a !important; }
      html.dark-mode .tab-btn:not(.active) { color: #94b2d4 !important; }
      html.dark-mode .tab-btn:hover { background: #1a3052 !important; color: #dbeafe !important; }
      html.dark-mode .tab-btn.active { background: #1e4273 !important; color: #7dd3fc !important; }

      html.dark-mode .card,
      html.dark-mode .auth-card,
      html.dark-mode .trips-sidebar,
      html.dark-mode .activity-card,
      html.dark-mode .view-switcher,
      html.dark-mode .modal-box,
      html.dark-mode .toast,
      html.dark-mode .disc-card,
      html.dark-mode .disc-day-block,
      html.dark-mode .sr-item-card,
      html.dark-mode .em-history-item,
      html.dark-mode .tp-chk-row,
      html.dark-mode .tp-book-card,
      html.dark-mode .tp-w-chip,
      html.dark-mode .tp-route-preview,
      html.dark-mode .decor-popover,
      html.dark-mode .decor-speech,
      html.dark-mode .bp-section,
      html.dark-mode .bp-updated-pill,
      html.dark-mode .bp-food-ref-item,
      html.dark-mode #suggest-modal .sv3-item {
        background: #132238 !important;
        border-color: #243b5e !important;
        color: #e2eeff !important;
      }

      html.dark-mode #tp-companion-box,
      html.dark-mode .tp-weather-card,
      html.dark-mode .tp-route-step,
      html.dark-mode .trip-banner,
      html.dark-mode .trip-item,
      html.dark-mode .trip-note-box,
      html.dark-mode .cal-cell,
      html.dark-mode .place-review-box,
      html.dark-mode .suggest-quick-explore,
      html.dark-mode .suggest-item,
      html.dark-mode .disc-filter-panel,
      html.dark-mode .disc-kpi-card,
      html.dark-mode .disc-sub-card,
      html.dark-mode .disc-summary-bar,
      html.dark-mode .disc-day-title,
      html.dark-mode .em-sub-box,
      html.dark-mode .em-theme-bar,
      html.dark-mode .em-preview-meta,
      html.dark-mode .em-group-tabs,
      html.dark-mode .em-tpl-card,
      html.dark-mode .em-confirm-summary,
      html.dark-mode .ym-now,
      html.dark-mode .ym-item,
      html.dark-mode .bp-origin-banner,
      html.dark-mode .bp-top-controls,
      html.dark-mode .bp-opt-card,
      html.dark-mode .bp-rental-bar,
      html.dark-mode #suggest-modal .sv3-day-tab:not(.active),
      html.dark-mode #suggest-modal .sv3-day-hero,
      html.dark-mode #suggest-modal .sv3-switcher {
        background: #182b47 !important;
        border-color: #29466e !important;
        color: #dbeafe !important;
      }

      html.dark-mode .trip-item.active,
      html.dark-mode .cal-cell.today,
      html.dark-mode .bp-opt-card.selected,
      html.dark-mode .em-tpl-card.active,
      html.dark-mode .ym-item.active {
        background: #1d3a63 !important;
        border-color: #60a5fa !important;
      }

      html.dark-mode .cal-cell.other-month,
      html.dark-mode .suggest-item.is-added,
      html.dark-mode #suggest-modal .sv3-item.is-added {
        background: #0f1c30 !important;
        opacity: 0.65;
      }

      html.dark-mode .bp-opt-pickup {
        background: #132845 !important;
        color: #93c5fd !important;
      }
      html.dark-mode .bp-advice-box {
        background: #2b2314 !important;
        border-color: #78531b !important;
        color: #fde68a !important;
      }
      html.dark-mode .bp-advice-box.is-danger {
        background: #2f161c !important;
        border-color: #7f2936 !important;
        color: #fecaca !important;
      }
      html.dark-mode .bp-fix-btn {
        background: #132238 !important;
        color: inherit !important;
      }
      html.dark-mode .disc-tips-box {
        background: #2b2314 !important;
        border-color: #78531b !important;
        color: #fde68a !important;
      }

      html.dark-mode h1, html.dark-mode h2, html.dark-mode h3, html.dark-mode h4,
      html.dark-mode .trip-item-title, html.dark-mode .activity-title, html.dark-mode .day-group-title,
      html.dark-mode .cal-title, html.dark-mode .cal-day-num,
      html.dark-mode .stat-card:not(.stat-highlight) .stat-value,
      html.dark-mode .expense-name, html.dark-mode .place-name,
      html.dark-mode .tp-w-chip-top, html.dark-mode .tp-w-head, html.dark-mode .tp-route-name,
      html.dark-mode .tp-book-title, html.dark-mode .tp-chk-left,
      html.dark-mode .disc-card-title, html.dark-mode .disc-step-title, html.dark-mode .disc-kpi-val,
      html.dark-mode .disc-sub-head, html.dark-mode .disc-budget-row strong,
      html.dark-mode .bp-opt-title, html.dark-mode .bp-rental-toggle, html.dark-mode .bp-food-ref-item strong,
      html.dark-mode .bp-food-ref-title, html.dark-mode .bp-origin-banner strong,
      html.dark-mode #suggest-modal .sv3-hero-title, html.dark-mode #suggest-modal .sv3-item-title,
      html.dark-mode .suggest-item-title, html.dark-mode .em-tpl-name, html.dark-mode .em-status-title,
      html.dark-mode .em-panel-title, html.dark-mode .em-history-subject,
      html.dark-mode .ym-now-title, html.dark-mode .ym-item-title, html.dark-mode .decor-opt-btn:not(.active) {
        color: #f0f7ff !important;
      }

      html.dark-mode p, html.dark-mode label, html.dark-mode .trip-meta, html.dark-mode .trip-banner-info,
      html.dark-mode .activity-note, html.dark-mode .stat-card:not(.stat-highlight) .stat-label,
      html.dark-mode .stat-card:not(.stat-highlight) .stat-sub, html.dark-mode .expense-meta-line,
      html.dark-mode .expense-note, html.dark-mode .expenses-hint, html.dark-mode .calendar-hint,
      html.dark-mode .place-note, html.dark-mode .tp-w-note, html.dark-mode .tp-w-chip-sub,
      html.dark-mode .tp-w-meta, html.dark-mode .tp-book-sub, html.dark-mode .disc-card-desc,
      html.dark-mode .disc-summary-text, html.dark-mode .disc-budget-row, html.dark-mode .disc-chk-item,
      html.dark-mode .bp-opt-meta, html.dark-mode .bp-sec-sub,
      html.dark-mode #suggest-modal .sv3-hero-desc, html.dark-mode #suggest-modal .sv3-item-note,
      html.dark-mode #suggest-modal .sv3-tab-role, html.dark-mode .suggest-item-note,
      html.dark-mode .em-tpl-desc, html.dark-mode .em-status-sub, html.dark-mode .em-history-sub,
      html.dark-mode .ym-note {
        color: #a6bdd6 !important;
      }

      html.dark-mode input, html.dark-mode select, html.dark-mode textarea,
      html.dark-mode .filter-select, html.dark-mode .inline-price-input, html.dark-mode .bp-push-select {
        background: #0e1b30 !important;
        border-color: #2a456b !important;
        color: #f0f7ff !important;
      }

      html.dark-mode .btn-soft,
      html.dark-mode .day-pill:not(.active),
      html.dark-mode .view-btn:not(.active),
      html.dark-mode .explore-chip,
      html.dark-mode .bp-chip:not(.active),
      html.dark-mode .disc-cat-chip:not(.active),
      html.dark-mode .disc-card-btn:not(.primary),
      html.dark-mode .em-group-btn:not(.active),
      html.dark-mode .em-theme-pill:not(.active),
      html.dark-mode .em-mini-action,
      html.dark-mode .em-chip-btn,
      html.dark-mode .em-album-pick-btn,
      html.dark-mode #suggest-modal .sv3-switch-btn:not(.active),
      html.dark-mode #suggest-modal .sv3-badge.role,
      html.dark-mode .tp-tab-pill:not(.active),
      html.dark-mode .tp-w-refresh,
      html.dark-mode .tp-mini-link-btn,
      html.dark-mode .tp-preset-btn,
      html.dark-mode .ym-btn:not(.play-main):not(.is-on),
      html.dark-mode .decor-pill-btn:not(.is-playing),
      html.dark-mode .place-cat-pill,
      html.dark-mode .place-tool-btn {
        background: #1b3152 !important;
        border-color: #2e4d78 !important;
        color: #dbeafe !important;
      }

      html.dark-mode .activity-location,
      html.dark-mode .tp-route-map-a,
      html.dark-mode .disc-step-loc,
      html.dark-mode .place-contact-link,
      html.dark-mode .place-price,
      html.dark-mode .stat-value.text-ocean,
      html.dark-mode .bp-opt-price,
      html.dark-mode .bp-food-ref-price,
      html.dark-mode #suggest-modal .sv3-item-loc {
        color: #7dd3fc !important;
      }

      html.dark-mode .timeline-list::before { background: #29466e !important; }
      html.dark-mode .icon-btn:hover { background: #1e3557 !important; color: #7dd3fc !important; }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. DARK MODE 🌙 (ĐỒNG BỘ CẢ BIỂU ĐỒ CHART.JS)
  // =========================================================

  function syncChartDarkColors() {
    if (typeof Chart === "undefined") return;
    Chart.defaults.color = ProState.darkMode ? "#cbd5e1" : "#5a7493";
    Chart.defaults.borderColor = ProState.darkMode ? "rgba(148, 163, 184, 0.16)" : "rgba(24, 50, 82, 0.08)";
    if (typeof BudgetState !== "undefined" && BudgetState.chartInstance && typeof renderBudgetView === "function") {
      try { renderBudgetView(); } catch (e) {}
    }
  }

  function applyDarkMode(enabled, save = true) {
    ProState.darkMode = Boolean(enabled);
    document.documentElement.classList.toggle("dark-mode", ProState.darkMode);
    if (save) { try { localStorage.setItem(DARK_STORAGE_KEY, ProState.darkMode ? "1" : "0"); } catch (e) {} }
    const btn = document.getElementById("tp-dark-btn");
    if (btn) {
      btn.innerHTML = ProState.darkMode
        ? `<i class="fa-solid fa-sun" style="color:#fde047;"></i><span>Sáng</span>`
        : `<i class="fa-solid fa-moon"></i><span>Tối</span>`;
    }
    syncChartDarkColors();
  }

  function mountDarkModeToggle() {
    if (document.getElementById("tp-dark-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tp-dark-btn";
    btn.title = "Chuyển giao diện Sáng / Tối";
    btn.addEventListener("click", () => applyDarkMode(!ProState.darkMode, true));

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn && logoutBtn.parentNode) {
      let rightGroup = document.getElementById("tp-header-right");
      if (!rightGroup) {
        rightGroup = document.createElement("div");
        rightGroup.id = "tp-header-right";
        rightGroup.className = "tp-header-right";
        logoutBtn.parentNode.insertBefore(rightGroup, logoutBtn);
        rightGroup.appendChild(btn);
        rightGroup.appendChild(logoutBtn);
      } else {
        rightGroup.insertBefore(btn, logoutBtn);
      }
    }

    let saved = false;
    try { saved = localStorage.getItem(DARK_STORAGE_KEY) === "1"; } catch (e) {}
    applyDarkMode(saved, false);
  }

  // =========================================================
  // 3. THỜI TIẾT TỰ ĐỘNG OPEN-METEO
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

    let headText = `🌤️ Dự báo thời tiết ${esc(loc.name)} đúng ngày đi`;
    if (!isExactTripForecast) {
      headText = diffDays > 0
        ? `🌤️ Thời tiết hiện tại ở ${esc(loc.name)} (còn ${diffDays} ngày nữa đi — tự chuyển đúng ngày khi còn ≤ 15 ngày)`
        : `🌤️ Thời tiết hiện tại ở ${esc(loc.name)} (5 ngày tới)`;
    }

    host.innerHTML = `
      <div class="tp-weather-card">
        <div class="tp-w-head">
          <span>${headText}</span>
          <span class="tp-w-meta">
            <span>Open-Meteo · ${timeLabel}</span>
            <button type="button" class="tp-w-refresh" id="tp-w-refresh-btn" title="Tải lại dữ liệu thời tiết mới nhất">🔄 Làm mới</button>
          </span>
        </div>
        <div class="tp-weather-strip">${chips}</div>
      </div>
    `;
  }

  // =========================================================
  // 4. CẬP NHẬT LINK MAPS TRỰC TIẾP TRÊN TIMELINE (KHÔNG LỒNG <a>)
  // =========================================================

  function enhanceTimelineMapsLinks() {
    const trip = getActiveTrip();
    const area = document.getElementById("trip-detail-area");
    if (!trip || !area) return;

    const acts = getActiveActivities();
    const actById = new Map(acts.map((a) => [a.id, a]));

    area.querySelectorAll(".activity-card").forEach((card) => {
      const locEl = card.querySelector("a.activity-location");
      if (!locEl || locEl.dataset.tpEnhanced === "1") return;

      const editBtn = card.querySelector("[data-edit-act]");
      const act = editBtn ? actById.get(editBtn.dataset.editAct) : null;
      const rawText = (locEl.textContent || "").trim();
      if (!rawText) return;

      const href = act
        ? getActivityDirectMapsHref(act, trip)
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ensureDestinationInAddress(rawText, trip))}`;
      const isPinned = Boolean(act && (extractUrlClean(act.mapsUrl) || typeof act.lat === "number"));

      locEl.href = href;
      locEl.title = "Nhấn để mở đúng địa điểm này trên Google Maps";
      locEl.classList.add("tp-act-map-link");
      locEl.dataset.tpEnhanced = "1";
      if (!locEl.textContent.includes("↗")) {
        locEl.insertAdjacentText("beforeend", " ↗");
      }

      if (isPinned && !(locEl.nextElementSibling && locEl.nextElementSibling.classList.contains("tp-pinned-tag"))) {
        const tag = document.createElement("span");
        tag.className = "tp-pinned-tag";
        tag.textContent = "🎯 Đã ghim";
        locEl.insertAdjacentElement("afterend", tag);
      }
    });
  }

  // =========================================================
  // 5. VẼ LỘ TRÌNH THEO THỨ TỰ GIỜ SỚM -> MUỘN & DỜI GIỜ
  // =========================================================

  function getSortedDayActivities(dateVal) {
    return getActiveActivities().filter((a) => String(a.date || "") === String(dateVal || ""));
  }

  function buildDayRouteMapsUrl(trip, dateVal) {
    const dayActs = getSortedDayActivities(dateVal).filter((a) => (a.location || a.title || "").trim());
    if (dayActs.length === 0) return { url: "", count: 0, overflow: false };

    const home = getHomestayOrigin(trip);
    const hasHome = Boolean(home.param);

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
  // 6. DỰNG KHỐI TRỢ LÝ CHUYẾN ĐI (ĐẶT ĐÚNG NGAY DƯỚI .trip-banner)
  // =========================================================

  function renderCompanionBox() {
    const trip = getActiveTrip();
    const detailArea = document.getElementById("trip-detail-area");
    const banner = detailArea ? detailArea.querySelector(".trip-banner") : null;

    if (!trip || !detailArea || !banner) {
      document.getElementById("tp-companion-box")?.remove();
      return;
    }

    const dates = getTripDates(trip);
    if (!ProState.selectedToolDate || !dates.includes(ProState.selectedToolDate)) {
      ProState.selectedToolDate =
        typeof AppState !== "undefined" && AppState.selectedDayFilter && dates.includes(AppState.selectedDayFilter)
          ? AppState.selectedDayFilter
          : dates[0];
    }

    const allActs = getActiveActivities();
    const checklist = Array.isArray(trip.tripChecklist) ? trip.tripChecklist : [];
    const bookings = Array.isArray(trip.tripBookings) ? trip.tripBookings : [];
    const doneCount = checklist.filter((c) => c.done).length;
    const pct = checklist.length ? Math.round((doneCount / checklist.length) * 100) : 0;

    let box = document.getElementById("tp-companion-box");
    if (!box) {
      box = document.createElement("div");
      box.id = "tp-companion-box";
      detailArea.insertBefore(box, banner.nextSibling);
    }

    const dayOpts = dates
      .map((d, i) => `<option value="${esc(d)}" ${d === ProState.selectedToolDate ? "selected" : ""}>Ngày ${i + 1} (${esc(typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d)})</option>`)
      .join("");

    let drawerHtml = "";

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
    } else if (ProState.openDrawer === "tools") {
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
              ? `<label style="display:inline-flex;align-items:center;gap:7px;font-size:0.79rem;font-weight:800;cursor:pointer;">
                  <input type="checkbox" id="tp-return-home-cb" ${ProState.returnToHomestay ? "checked" : ""} style="width:15px;height:15px;accent-color:#1d84ec;">
                  Vẽ đường quay về Homestay vào cuối ngày
                </label>`
              : `<div class="tp-w-note">💡 Chưa lưu Homestay cho chuyến này — tuyến đang bắt đầu từ điểm sớm nhất trong ngày (bạn có thể lưu Homestay ở nút <strong>Lộ trình từ Homestay</strong>).</div>`
          }

          ${routeInfo.overflow ? `<div class="tp-w-note" style="color:#d97706;">⚠️ Google Maps giới hạn tối đa 9 điểm dừng/tuyến — hệ thống đang vẽ ${routeInfo.count} điểm đầu tiên theo đúng thứ tự giờ.</div>` : ""}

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
    } else if (ProState.openDrawer === "checklist") {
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
    } else if (ProState.openDrawer === "bookings") {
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
          🗺️ Lộ trình ngày (${allActs.length}) &amp; Dời giờ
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
    enhanceTimelineMapsLinks();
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
          ProState.openDrawer = "tools";
          toast(`Đã thêm "${title}" lúc ${startTime} và tự xếp vào tuyến đường! 🗺️`, "success");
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
    if (typeof window.renderTripDetail === "function" && !window._tripProV3Wrapped) {
      window._tripProV3Wrapped = true;
      const _orig = window.renderTripDetail;
      window.renderTripDetail = function () {
        _orig();
        renderCompanionBox();
      };
    }

    window.Stage3Hooks = window.Stage3Hooks || [];
    window.Stage3Hooks.push(() => setTimeout(renderCompanionBox, 40));
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectProStyles();
    mountDarkModeToggle();
    installTripHooks();
    setTimeout(() => {
      mountDarkModeToggle();
      renderCompanionBox();
    }, 500);
  });
})();
