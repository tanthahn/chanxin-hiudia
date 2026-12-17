// =========================================================
// TRỢ LÝ CHUYẾN ĐI THỰC CHIẾN & CHẾ ĐỘ TỐI (trip-pro.js v1)
// - Chế độ Tối (Dark Mode 🌙) toàn web (giữ nguyên nền sáng cho khung xem trước Gmail)
// - Checklist chuẩn bị đồng bộ 2 người (Chân Xìn / Hỉu Dìa / Cả hai) ngay trong chuyến đi
// - Hộp Vé & Đặt chỗ (Homestay, vé xe/tàu, SĐT gọi thẳng, copy mã 1 chạm)
// - Dự báo thời tiết thực tế (Open-Meteo miễn phí trong vòng 16 ngày tới)
// - Vẽ lộ trình cả ngày trên Google Maps & Dời giờ hàng loạt (+30p / +1h / -30p)
// =========================================================

(() => {
  const DARK_STORAGE_KEY = "cx_hd_dark_mode";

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
    { kw: ["hồ chí minh", "tphcm", "sài gòn", "noel", "neol"], name: "TP.HCM", lat: 10.7769, lng: 106.7009 }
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
    openDrawer: "", // "" | "checklist" | "bookings" | "tools"
    currentTripId: "",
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

  // =========================================================
  // 1. CSS TRỢ LÝ CHUYẾN ĐI + CHẾ ĐỘ TỐI (DARK MODE 🌙) + POLISH MOBILE
  // =========================================================

  function injectProStyles() {
    if (document.getElementById("trip-pro-styles")) return;
    const style = document.createElement("style");
    style.id = "trip-pro-styles";
    style.textContent = `
      /* Nút Dark Mode gọn trên thanh tiêu đề */
      #tp-dark-btn {
        border: 1.5px solid #cde5fd;
        background: rgba(255, 255, 255, 0.9);
        color: #134a87;
        border-radius: 999px;
        padding: 6px 12px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.8rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: all 0.18s ease;
      }
      #tp-dark-btn:hover { background: #e8f4ff; border-color: #60a5fa; }

      /* Khối Trợ lý Chuyến đi trong Tab Lịch trình */
      #tp-companion-box {
        margin: 12px 0 14px;
        padding: 13px 15px;
        border-radius: 16px;
        background: linear-gradient(135deg, #f3f9ff 0%, #ffffff 100%);
        border: 1.5px solid #cfe5fc;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }

      .tp-top-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }

      .tp-pill-group {
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
      }

      .tp-tab-pill {
        border: 1.5px solid #c6e1fc;
        background: #ffffff;
        color: #154e8c;
        border-radius: 999px;
        padding: 6px 13px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.81rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: all 0.15s ease;
      }

      .tp-tab-pill:hover { border-color: #4aa3f7; background: #eff7ff; }
      .tp-tab-pill.active {
        background: linear-gradient(135deg, #1d84ec, #4aa5ff);
        border-color: #1d84ec;
        color: #ffffff;
      }

      /* Thanh thời tiết ngang gọn gàng */
      .tp-weather-strip {
        display: flex;
        align-items: center;
        gap: 7px;
        overflow-x: auto;
        padding-bottom: 2px;
      }

      .tp-w-chip {
        flex: 0 0 auto;
        padding: 5px 10px;
        border-radius: 10px;
        background: #ffffff;
        border: 1px solid #d7e8fb;
        font-size: 0.76rem;
        font-weight: 700;
        color: #1a3f66;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .tp-w-note {
        font-size: 0.77rem;
        color: #5c7691;
        font-weight: 700;
      }

      /* Ngăn kéo Checklist / Vé / Công cụ ngày */
      .tp-drawer {
        padding-top: 10px;
        border-top: 1px dashed #c8e2fc;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .tp-progress-wrap {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.8rem;
        font-weight: 800;
        color: #14569e;
      }

      .tp-progress-track {
        flex: 1;
        height: 8px;
        border-radius: 999px;
        background: #dcebfa;
        overflow: hidden;
      }

      .tp-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #10b981, #34d399);
        border-radius: 999px;
        transition: width 0.25s ease;
      }

      .tp-presets {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .tp-preset-btn {
        border: 1px dashed #8bc3fb;
        background: #f4faff;
        color: #145da6;
        border-radius: 999px;
        padding: 4px 10px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.75rem;
        font-weight: 800;
        cursor: pointer;
      }
      .tp-preset-btn:hover { background: #e1f0ff; }

      .tp-chk-list, .tp-book-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .tp-chk-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 10px;
        border-radius: 10px;
        background: #ffffff;
        border: 1px solid #deecfb;
      }

      .tp-chk-left {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 0;
        cursor: pointer;
        font-size: 0.84rem;
        color: #123458;
        font-weight: 700;
      }

      .tp-chk-left input { width: 16px; height: 16px; accent-color: #10b981; flex-shrink: 0; }
      .tp-chk-row.is-done .tp-chk-left span { text-decoration: line-through; opacity: 0.55; }

      .tp-who-badge {
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.71rem;
        font-weight: 800;
        background: #edf6ff;
        color: #1562b5;
        white-space: nowrap;
      }

      .tp-del-x {
        border: none;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
        font-size: 0.85rem;
        padding: 2px 6px;
        border-radius: 6px;
      }
      .tp-del-x:hover { color: #dc2626; background: #fee2e2; }

      .tp-inline-form {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 7px;
      }

      .tp-inline-form input, .tp-inline-form select,
      .tp-book-form input, .tp-book-form select,
      .tp-tools-row select {
        padding: 8px 10px;
        border-radius: 10px;
        border: 1.5px solid #d2e6fa;
        background: #ffffff;
        font-family: 'Nunito', sans-serif;
        font-size: 0.82rem;
        color: #123458;
        box-sizing: border-box;
      }

      .tp-book-form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .tp-book-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 10px 12px;
        border-radius: 12px;
        background: #ffffff;
        border: 1px solid #d7e8fb;
      }

      .tp-book-info { flex: 1; min-width: 200px; }
      .tp-book-title { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.92rem; color: #0f2f54; }
      .tp-book-sub { font-size: 0.79rem; color: #526f8c; margin-top: 2px; line-height: 1.4; }
      .tp-book-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

      .tp-tools-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      /* Tối ưu 5 tab trên thanh đáy điện thoại gọn không tràn */
      @media (max-width: 768px) {
        .tabs-nav, .tab-bar, nav.tabs {
          gap: 2px !important;
          padding-left: 4px !important;
          padding-right: 4px !important;
        }
        .tab-btn {
          padding-left: 6px !important;
          padding-right: 6px !important;
          font-size: 0.74rem !important;
        }
        .tp-inline-form, .tp-book-form { grid-template-columns: 1fr; }
      }

      /* ========================================================
         CHẾ ĐỘ TỐI (DARK MODE 🌙) — TÔNG XANH ĐẠI DƯƠNG ĐÊM DỊU MẮT
         ======================================================== */
      html.dark-mode body {
        background: #0b1628 !important;
        color: #e2eeff !important;
      }

      html.dark-mode header,
      html.dark-mode .app-header,
      html.dark-mode .topbar,
      html.dark-mode .tabs-nav,
      html.dark-mode .tab-bar {
        background: rgba(15, 29, 51, 0.96) !important;
        border-color: #20375a !important;
      }

      html.dark-mode .card,
      html.dark-mode .modal-box,
      html.dark-mode .disc-card,
      html.dark-mode .disc-day-block,
      html.dark-mode .sr-box,
      html.dark-mode .sr-item-card,
      html.dark-mode .sr-inline-card,
      html.dark-mode .em-history-item,
      html.dark-mode .alb-media-tile,
      html.dark-mode .tp-chk-row,
      html.dark-mode .tp-book-card,
      html.dark-mode .tp-w-chip,
      html.dark-mode .decor-popover {
        background: #132238 !important;
        border-color: #243b5e !important;
        color: #e2eeff !important;
      }

      html.dark-mode #tp-companion-box,
      html.dark-mode .disc-filter-panel,
      html.dark-mode .disc-kpi-card,
      html.dark-mode .disc-sub-card,
      html.dark-mode .disc-summary-bar,
      html.dark-mode .disc-day-title,
      html.dark-mode .sr-homestay-box,
      html.dark-mode .sr-inline-wrap,
      html.dark-mode .em-sub-box,
      html.dark-mode .em-theme-bar,
      html.dark-mode .em-preview-meta,
      html.dark-mode .alb-folder-bar,
      html.dark-mode .alb-tip-box,
      html.dark-mode .ym-now {
        background: #182b47 !important;
        border-color: #29466e !important;
        color: #dbeafe !important;
      }

      html.dark-mode h1, html.dark-mode h2, html.dark-mode h3, html.dark-mode h4,
      html.dark-mode .disc-card-title, html.dark-mode .disc-step-title, html.dark-mode .disc-kpi-val,
      html.dark-mode .tp-book-title, html.dark-mode .sr-item-name, html.dark-mode .alb-card-title,
      html.dark-mode .alb-detail-title, html.dark-mode .em-status-title, html.dark-mode .em-history-subject,
      html.dark-mode .ym-now-title, html.dark-mode .ym-item-title, html.dark-mode .tp-chk-left {
        color: #f0f7ff !important;
      }

      html.dark-mode p, html.dark-mode label, html.dark-mode .disc-card-desc,
      html.dark-mode .disc-kpi-sub, html.dark-mode .disc-step-tip, html.dark-mode .disc-budget-row,
      html.dark-mode .disc-chk-item, html.dark-mode .tp-book-sub, html.dark-mode .tp-w-note,
      html.dark-mode .sr-item-tip, html.dark-mode .em-status-sub, html.dark-mode .em-history-sub {
        color: #a6bdd6 !important;
      }

      html.dark-mode input, html.dark-mode select, html.dark-mode textarea {
        background: #0e1b30 !important;
        border-color: #2a456b !important;
        color: #f0f7ff !important;
      }

      html.dark-mode .btn-soft,
      html.dark-mode .disc-card-btn:not(.primary),
      html.dark-mode .disc-cat-chip:not(.active),
      html.dark-mode .tp-tab-pill:not(.active),
      html.dark-mode .sr-zone-btn:not(.active),
      html.dark-mode .sr-mini-btn,
      html.dark-mode .decor-pill-btn:not(.is-playing),
      html.dark-mode #tp-dark-btn {
        background: #1b3152 !important;
        border-color: #2e4d78 !important;
        color: #dbeafe !important;
      }

      html.dark-mode .disc-mini-tag,
      html.dark-mode .tp-who-badge,
      html.dark-mode .disc-cost-pill {
        background: #1d3557 !important;
        border-color: #2f5282 !important;
        color: #93c5fd !important;
      }

      html.dark-mode .disc-tips-box {
        background: #2b2310 !important;
        border-color: #6b531b !important;
        color: #fde68a !important;
      }

      html.dark-mode .tab-btn:not(.active) {
        color: #9db7d4 !important;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. CHẾ ĐỘ TỐI (DARK MODE 🌙)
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
      if (logoutBtn && logoutBtn.parentNode === headerActions) {
        headerActions.insertBefore(btn, logoutBtn);
      } else {
        headerActions.appendChild(btn);
      }
    }

    let saved = false;
    try { saved = localStorage.getItem(DARK_STORAGE_KEY) === "1"; } catch (e) {}
    applyDarkMode(saved, false);
  }

  // =========================================================
  // 3. THỜI TIẾT THỰC TẾ OPEN-METEO (TRONG VÒNG 16 NGÀY TỚI)
  // =========================================================

  function weatherCodeToIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 82) return "🌦️";
    return "⛈️";
  }

  function findCoordsForTrip(trip) {
    if (typeof trip.homestayLat === "number" && typeof trip.homestayLng === "number") {
      return { name: trip.destination || "Homestay", lat: trip.homestayLat, lng: trip.homestayLng };
    }
    const text = `${trip.destination || ""} ${trip.name || ""}`.toLowerCase();
    return CITY_COORDS.find((c) => c.kw.some((k) => text.includes(k))) || null;
  }

  async function loadWeatherForTrip(trip) {
    const host = document.getElementById("tp-weather-host");
    if (!host || !trip || !trip.startDate) return;

    const loc = findCoordsForTrip(trip);
    if (!loc) { host.innerHTML = ""; return; }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startP = trip.startDate.split("-").map(Number);
    const startObj = new Date(startP[0], startP[1] - 1, startP[2]);
    const diffDays = Math.round((startObj - today) / 86400000);

    if (diffDays > 15) {
      host.innerHTML = `<span class="tp-w-note">🌤️ Thời tiết ${esc(loc.name)}: còn ${diffDays} ngày nữa mới đi (tự hiện dự báo chi tiết khi còn ≤ 15 ngày).</span>`;
      return;
    }
    if (diffDays < -5) {
      host.innerHTML = "";
      return;
    }

    const cacheKey = `${loc.lat.toFixed(2)},${loc.lng.toFixed(2)}`;
    if (!ProState.weatherCache[cacheKey]) {
      host.innerHTML = `<span class="tp-w-note">🌤️ Đang xem dự báo thời tiết ${esc(loc.name)}...</span>`;
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lng}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FHo_Chi_Minh&forecast_days=16`;
        const res = await fetch(url);
        const data = await res.json();
        ProState.weatherCache[cacheKey] = data && data.daily ? data.daily : null;
      } catch (err) {
        host.innerHTML = "";
        return;
      }
    }

    const daily = ProState.weatherCache[cacheKey];
    if (!daily || !Array.isArray(daily.time)) { host.innerHTML = ""; return; }

    const dates = typeof getDateRange === "function" && trip.endDate
      ? getDateRange(trip.startDate, trip.endDate)
      : [trip.startDate];

    const chips = dates
      .map((dStr) => {
        const idx = daily.time.indexOf(dStr);
        if (idx === -1) return "";
        const icon = weatherCodeToIcon(daily.weathercode[idx]);
        const tMin = Math.round(daily.temperature_2m_min[idx]);
        const tMax = Math.round(daily.temperature_2m_max[idx]);
        const rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : 0;
        const shortD = dStr.slice(8, 10) + "/" + dStr.slice(5, 7);
        return `<span class="tp-w-chip">${icon} <strong>${shortD}</strong> ${tMin}°–${tMax}° · 💧${rain}%</span>`;
      })
      .filter(Boolean);

    host.innerHTML = chips.length
      ? `<div class="tp-weather-strip"><span class="tp-w-note" style="flex-shrink:0;">Thời tiết ${esc(loc.name)}:</span>${chips.join("")}</div>`
      : "";
  }

  // =========================================================
  // 4. CHECKLIST ĐỒNG BỘ, VÉ & ĐẶT CHỖ, VẼ ĐƯỜNG & DỜI GIỜ
  // =========================================================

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

  async function openDayRouteOnMaps(trip, dateVal) {
    if (!trip || !dateVal || !db) return;
    try {
      const snap = await db.collection("trips").doc(trip.id).collection("activities").where("date", "==", dateVal).get();
      const acts = snap.docs.map((d) => d.data() || {});
      acts.sort((a, b) => String(a.startTime || "").localeCompare(String(b.startTime || "")));
      const stops = acts.map((a) => (a.location || a.title || "").trim()).filter(Boolean);

      if (stops.length === 0) {
        toast("Ngày này chưa có hoạt động nào để vẽ đường.", "info");
        return;
      }

      const citySuffix = trip.destination ? `, ${trip.destination}` : "";
      const normStop = (s) => (trip.destination && !s.toLowerCase().includes(trip.destination.toLowerCase()) ? s + citySuffix : s);
      const cleanStops = stops.slice(0, 8).map(normStop);

      const hasHome = Boolean(trip.homestayAddress && trip.homestayAddress.trim());
      const homeOrigin =
        typeof trip.homestayLat === "number" && typeof trip.homestayLng === "number"
          ? `${trip.homestayLat.toFixed(6)},${trip.homestayLng.toFixed(6)}`
          : hasHome
            ? normStop(trip.homestayAddress.trim())
            : "";

      const origin = homeOrigin || cleanStops[0];
      const dest = homeOrigin ? homeOrigin : cleanStops[cleanStops.length - 1];
      const waypoints = homeOrigin ? cleanStops : cleanStops.slice(1, -1);
      const wpParam = waypoints.length ? `&waypoints=${encodeURIComponent(waypoints.join("|"))}` : "";
      const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}${wpParam}&travelmode=driving`;
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      toast("Không đọc được lịch trình ngày này.", "error");
    }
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

    if (ProState.currentTripId !== trip.id) {
      ProState.currentTripId = trip.id;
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
      if (toolbar && toolbar.parentNode) {
        toolbar.parentNode.insertBefore(box, toolbar.nextSibling);
      }
    }

    const dates = typeof getDateRange === "function" && trip.startDate && trip.endDate
      ? getDateRange(trip.startDate, trip.endDate)
      : [trip.startDate || new Date().toISOString().slice(0, 10)];

    const dayOpts = dates
      .map((d, i) => `<option value="${esc(d)}">Ngày ${i + 1} (${esc(typeof formatDateShortVN === "function" ? formatDateShortVN(d) : d)})</option>`)
      .join("");

    let drawerHtml = "";

    if (ProState.openDrawer === "checklist") {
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
                : checklist
                    .map(
                      (it) => `
                        <div class="tp-chk-row ${it.done ? "is-done" : ""}">
                          <label class="tp-chk-left">
                            <input type="checkbox" data-tp-chk="${esc(it.id)}" ${it.done ? "checked" : ""}>
                            <span>${esc(it.text)}</span>
                          </label>
                          <span class="tp-who-badge">${esc(it.who || "Cả hai")}</span>
                          <button type="button" class="tp-del-x" data-tp-del-chk="${esc(it.id)}" title="Xóa">✕</button>
                        </div>
                      `
                    )
                    .join("")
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
                : bookings
                    .map((b) => {
                      const meta = BOOKING_TYPES[b.type] || BOOKING_TYPES.homestay;
                      return `
                        <div class="tp-book-card">
                          <div class="tp-book-info">
                            <div class="tp-book-title">${meta.icon} ${esc(b.title)}</div>
                            <div class="tp-book-sub">
                              ${b.code ? `<strong>Mã:</strong> ${esc(b.code)} · ` : ""}
                              ${b.timeInfo ? `⏰ ${esc(b.timeInfo)} · ` : ""}
                              ${b.phone ? `📞 ${esc(b.phone)}` : ""}
                              ${b.note ? `<br>${esc(b.note)}` : ""}
                            </div>
                          </div>
                          <div class="tp-book-actions">
                            ${b.code ? `<button type="button" class="btn btn-soft btn-sm" data-tp-copy="${esc(b.code)}">📋 Copy mã</button>` : ""}
                            ${b.phone ? `<a class="btn btn-soft btn-sm" href="tel:${esc(b.phone.replace(/\s+/g, ""))}">📞 Gọi</a>` : ""}
                            <button type="button" class="tp-del-x" data-tp-del-book="${esc(b.id)}" title="Xóa">✕</button>
                          </div>
                        </div>
                      `;
                    })
                    .join("")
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
            <input type="text" id="tp-bk-code" placeholder="Mã đặt chỗ / Số ghế / Mật khẩu Wifi">
            <input type="tel" id="tp-bk-phone" placeholder="SĐT liên hệ (để bấm gọi thẳng)">
            <input type="text" id="tp-bk-time" placeholder="Giờ (VD: Check-in 14h / Xe chạy 22h)">
            <button type="submit" class="btn btn-primary btn-sm">+ Lưu thông tin đặt chỗ</button>
          </form>
        </div>
      `;
    } else if (ProState.openDrawer === "tools") {
      drawerHtml = `
        <div class="tp-drawer">
          <div class="tp-tools-row">
            <select id="tp-tool-day" aria-label="Chọn ngày">${dayOpts}</select>
            <button type="button" class="btn btn-primary btn-sm" id="tp-map-day-btn">
              <i class="fa-solid fa-map-location-dot"></i> Vẽ lộ trình ngày này trên Maps
            </button>
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="-30">⏪ Sớm 30p</button>
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="30">⏩ Trễ +30p</button>
            <button type="button" class="btn btn-soft btn-sm" data-tp-shift="60">⏩ Trễ +1 giờ</button>
          </div>
          <div class="tp-w-note">Mẹo: Gặp mưa hoặc xe tới trễ chỉ cần chọn ngày và bấm <strong>Trễ +30p / +1 giờ</strong> — web tự dời toàn bộ khung giờ trong ngày đó!</div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="tp-top-row">
        <div class="tp-pill-group">
          <button type="button" class="tp-tab-pill ${ProState.openDrawer === "checklist" ? "active" : ""}" data-tp-drawer="checklist">
            ✅ Checklist (${doneCount}/${checklist.length})
          </button>
          <button type="button" class="tp-tab-pill ${ProState.openDrawer === "bookings" ? "active" : ""}" data-tp-drawer="bookings">
            🎫 Vé &amp; Đặt chỗ (${bookings.length})
          </button>
          <button type="button" class="tp-tab-pill ${ProState.openDrawer === "tools" ? "active" : ""}" data-tp-drawer="tools">
            🗺️ Lộ trình ngày &amp; Dời giờ
          </button>
        </div>
      </div>
      <div id="tp-weather-host"></div>
      ${drawerHtml}
    `;

    bindCompanionEvents(box);
    loadWeatherForTrip(trip);
  }

  function bindCompanionEvents(box) {
    if (box.dataset.bound) return;
    box.dataset.bound = "1";

    box.addEventListener("click", (e) => {
      const trip = getActiveTrip();
      if (!trip) return;

      const drawerBtn = e.target.closest("[data-tp-drawer]");
      if (drawerBtn) {
        const target = drawerBtn.dataset.tpDrawer;
        ProState.openDrawer = ProState.openDrawer === target ? "" : target;
        renderCompanionBox();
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
        else toast("Các mục gợi ý này đã có sẵn trong Checklist rồi.", "info");
        return;
      }

      const delChk = e.target.closest("[data-tp-del-chk]");
      if (delChk) {
        const next = (trip.tripChecklist || []).filter((x) => x.id !== delChk.dataset.tpDelChk);
        updateTripArrayField(trip.id, "tripChecklist", next);
        return;
      }

      const delBk = e.target.closest("[data-tp-del-book]");
      if (delBk) {
        const next = (trip.tripBookings || []).filter((x) => x.id !== delBk.dataset.tpDelBook);
        updateTripArrayField(trip.id, "tripBookings", next, "Đã xóa mục đặt chỗ.");
        return;
      }

      const copyBtn = e.target.closest("[data-tp-copy]");
      if (copyBtn) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(copyBtn.dataset.tpCopy).then(() => toast(`Đã copy mã "${copyBtn.dataset.tpCopy}"! 📋`, "success"));
        }
        return;
      }

      if (e.target.closest("#tp-map-day-btn")) {
        const dVal = document.getElementById("tp-tool-day")?.value;
        openDayRouteOnMaps(trip, dVal);
        return;
      }

      const shiftBtn = e.target.closest("[data-tp-shift]");
      if (shiftBtn) {
        const dVal = document.getElementById("tp-tool-day")?.value;
        shiftDayActivitiesTime(trip, dVal, Number(shiftBtn.dataset.tpShift));
      }
    });

    box.addEventListener("change", (e) => {
      const trip = getActiveTrip();
      if (!trip) return;
      const cb = e.target.closest("[data-tp-chk]");
      if (cb) {
        const next = (trip.tripChecklist || []).map((x) => (x.id === cb.dataset.tpChk ? { ...x, done: cb.checked } : x));
        updateTripArrayField(trip.id, "tripChecklist", next);
      }
    });

    box.addEventListener("submit", (e) => {
      const trip = getActiveTrip();
      if (!trip) return;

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
    if (typeof window.renderTripDetail === "function" && !window._tripProWrapped) {
      window._tripProWrapped = true;
      const _orig = window.renderTripDetail;
      window.renderTripDetail = function () {
        _orig();
        setTimeout(renderCompanionBox, 20);
      };
    }

    window.Stage3Hooks = window.Stage3Hooks || [];
    window.Stage3Hooks.push(() => setTimeout(renderCompanionBox, 30));
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectProStyles();
    mountDarkModeToggle();
    installTripHooks();
    setTimeout(() => {
      mountDarkModeToggle();
      renderCompanionBox();
    }, 650);
  });
})();
