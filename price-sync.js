// =========================================================
// QUẢN LÝ BẢNG GIÁ CHUẨN & ĐỒNG BỘ CHI PHÍ ĐỊNH KỲ (price-sync.js v1)
// - Gắn gọn trong Tab Chi phí (không đụng app.js hay budget-planner.js)
// - Hỗ trợ tự động kéo giá từ Google Sheet (CSV) theo chu kỳ 3 / 4 / 7 ngày
// - Cho chỉnh trực tiếp đơn giá 12 tỉnh, tính tổng 2 người & so với mốc 6tr
// - Đối chiếu Dự trù vs Thực chi từ dữ liệu Firestore của chuyến đang mở
// =========================================================

(() => {
  const LOCAL_CATALOG_KEY = "cx_hd_price_catalog_v1";
  const LOCAL_CFG_KEY = "cx_hd_price_sync_cfg_v1";

  // Bảng giá tham khảo mặc định cho 2 người (xuất phát từ TP.HCM)
  const DEFAULT_PRICES = {
    dalat: {
      id: "dalat", name: "Đà Lạt", days: 3,
      transport2: 1200000, roomPerNight: 600000, bikePerDay: 150000, foodPerDay: 550000, tickets2: 750000,
      note: "Xe giường nằm khứ hồi + Homestay trung tâm/gần đồi"
    },
    nhatrang: {
      id: "nhatrang", name: "Nha Trang", days: 3,
      transport2: 1300000, roomPerNight: 550000, bikePerDay: 150000, foodPerDay: 500000, tickets2: 1550000,
      note: "Xe cao tốc / Tàu SNT2 + Cano 3 đảo + Tắm bùn I-Resort"
    },
    vungtau: {
      id: "vungtau", name: "Vũng Tàu", days: 2,
      transport2: 720000, roomPerNight: 650000, bikePerDay: 130000, foodPerDay: 600000, tickets2: 150000,
      note: "Limousine khứ hồi + Hải sản Chợ Xóm Lưới"
    },
    phanthiet: {
      id: "phanthiet", name: "Phan Thiết - Mũi Né", days: 2,
      transport2: 880000, roomPerNight: 850000, bikePerDay: 180000, foodPerDay: 650000, tickets2: 650000,
      note: "Limousine cao tốc + Tour xe Jeep bình minh Bàu Trắng"
    },
    phuquy: {
      id: "phuquy", name: "Đảo Phú Quý", days: 3,
      transport2: 2160000, roomPerNight: 450000, bikePerDay: 120000, foodPerDay: 450000, tickets2: 650000,
      note: "Xe TP.HCM–Phan Thiết + Tàu cao tốc + Cano Hòn Tranh"
    },
    phuquoc: {
      id: "phuquoc", name: "Phú Quốc", days: 3,
      transport2: 1500000, roomPerNight: 550000, bikePerDay: 150000, foodPerDay: 500000, tickets2: 1300000,
      note: "Xe + Tàu Hà Tiên (nếu bay thẳng cộng thêm ~2tr/2 người)"
    },
    danang: {
      id: "danang", name: "Đà Nẵng - Hội An", days: 4,
      transport2: 3200000, roomPerNight: 550000, bikePerDay: 140000, foodPerDay: 450000, tickets2: 2350000,
      note: "Vé bay khứ hồi săn sớm + Bà Nà Hills + Rừng dừa"
    },
    quynhon: {
      id: "quynhon", name: "Quy Nhơn", days: 3,
      transport2: 1400000, roomPerNight: 500000, bikePerDay: 140000, foodPerDay: 400000, tickets2: 1100000,
      note: "Xe giường nằm / Tàu + Tour Cano Kỳ Co – Eo Gió"
    },
    hue: {
      id: "hue", name: "Huế", days: 3,
      transport2: 2800000, roomPerNight: 450000, bikePerDay: 130000, foodPerDay: 350000, tickets2: 840000,
      note: "Vé bay khứ hồi săn sớm + Tuyến Đại Nội & 2 Lăng"
    },
    cantho: {
      id: "cantho", name: "Cần Thơ", days: 2,
      transport2: 660000, roomPerNight: 550000, bikePerDay: 130000, foodPerDay: 420000, tickets2: 600000,
      note: "Xe Phương Trang BX Miền Tây + Ghe chợ nổi + Cồn Sơn"
    },
    phuyen: {
      id: "phuyen", name: "Phú Yên", days: 3,
      transport2: 1350000, roomPerNight: 480000, bikePerDay: 140000, foodPerDay: 380000, tickets2: 500000,
      note: "Xe giường nằm / Tàu + Tuyến Bắc & Nam Tuy Hòa"
    },
    ninhbinh: {
      id: "ninhbinh", name: "Ninh Bình", days: 3,
      transport2: 3400000, roomPerNight: 550000, bikePerDay: 140000, foodPerDay: 450000, tickets2: 900000,
      note: "Bay Hà Nội + Limousine Ninh Bình + Thuyền Tràng An"
    }
  };

  const PriceState = {
    expanded: false,
    activeSubTab: "catalog", // "catalog" | "actual" | "sync"
    selectedDestId: "dalat",
    daysOverride: null,
    targetCap: 6000000,
    prices: JSON.parse(JSON.stringify(DEFAULT_PRICES)),
    config: {
      sheetCsvUrl: "",
      cycleDays: 4, // Chu kỳ kiểm tra / nhắc rà giá: 3, 4 hoặc 7 ngày
      lastUpdatedAt: 0,
      lastSource: "Mặc định"
    },
    actualBreakdown: null,
    actualTripName: "",
    isSyncing: false,
    unsubCatalog: null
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

  function fmtVnd(n) {
    const num = Math.round(Number(n) || 0);
    return num.toLocaleString("vi-VN") + "đ";
  }

  function fmtDateTime(ms) {
    if (!ms) return "Chưa cập nhật";
    const d = new Date(ms);
    const pad = (x) => String(x).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} lúc ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function daysSince(ms) {
    if (!ms) return 999;
    return Math.floor((Date.now() - ms) / 86400000);
  }

  function detectDestId(text) {
    const t = String(text || "").toLowerCase();
    if (t.includes("đà lạt") || t.includes("da lat")) return "dalat";
    if (t.includes("nha trang")) return "nhatrang";
    if (t.includes("vũng tàu") || t.includes("vung tau")) return "vungtau";
    if (t.includes("phan thiết") || t.includes("mũi né") || t.includes("mui ne")) return "phanthiet";
    if (t.includes("phú quý") || t.includes("phu quy")) return "phuquy";
    if (t.includes("phú quốc") || t.includes("phu quoc")) return "phuquoc";
    if (t.includes("đà nẵng") || t.includes("da nang") || t.includes("hội an") || t.includes("hoi an")) return "danang";
    if (t.includes("quy nhơn") || t.includes("quy nhon")) return "quynhon";
    if (t.includes("huế") || t.includes("hue")) return "hue";
    if (t.includes("cần thơ") || t.includes("can tho")) return "cantho";
    if (t.includes("phú yên") || t.includes("phu yen") || t.includes("tuy hòa")) return "phuyen";
    if (t.includes("ninh bình") || t.includes("ninh binh")) return "ninhbinh";
    return "dalat";
  }

  function getActiveTrip() {
    if (typeof AppState === "undefined" || !Array.isArray(AppState.trips) || AppState.trips.length === 0) return null;
    if (AppState.selectedTripId) {
      const hit = AppState.trips.find((t) => t.id === AppState.selectedTripId);
      if (hit) return hit;
    }
    return AppState.trips[0];
  }

  function computeTotalForItem(item, days) {
    const d = Math.max(1, Number(days || item.days || 2));
    const nights = Math.max(0, d - 1);
    const transport = Number(item.transport2) || 0;
    const room = (Number(item.roomPerNight) || 0) * nights;
    const bike = (Number(item.bikePerDay) || 0) * d;
    const food = (Number(item.foodPerDay) || 0) * d;
    const tickets = Number(item.tickets2) || 0;
    return {
      days: d,
      nights,
      transport,
      room,
      bike,
      food,
      tickets,
      total: transport + room + bike + food + tickets
    };
  }

  // =========================================================
  // 1. LƯU TRỮ FIRESTORE + PHÂN TÍCH CSV GOOGLE SHEET
  // =========================================================

  function loadLocalData() {
    try {
      const p = JSON.parse(localStorage.getItem(LOCAL_CATALOG_KEY) || "null");
      if (p && typeof p === "object") {
        Object.keys(DEFAULT_PRICES).forEach((k) => {
          if (p[k]) PriceState.prices[k] = { ...DEFAULT_PRICES[k], ...p[k] };
        });
      }
      const c = JSON.parse(localStorage.getItem(LOCAL_CFG_KEY) || "null");
      if (c && typeof c === "object") {
        PriceState.config = { ...PriceState.config, ...c };
      }
    } catch (e) {}
  }

  async function saveCatalogEverywhere(sourceLabel = "Chỉnh tay trên web") {
    PriceState.config.lastUpdatedAt = Date.now();
    PriceState.config.lastSource = sourceLabel;

    try {
      localStorage.setItem(LOCAL_CATALOG_KEY, JSON.stringify(PriceState.prices));
      localStorage.setItem(LOCAL_CFG_KEY, JSON.stringify(PriceState.config));
    } catch (e) {}

    if (typeof auth !== "undefined" && auth && auth.currentUser && typeof db !== "undefined" && db && navigator.onLine) {
      try {
        await db.collection("settings").doc("priceCatalog").set(
          {
            prices: PriceState.prices,
            config: PriceState.config,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        );
      } catch (err) {}
    }
  }

  function subscribeFirestorePrices() {
    if (typeof db === "undefined" || !db) return;
    if (PriceState.unsubCatalog) PriceState.unsubCatalog();

    PriceState.unsubCatalog = db.collection("settings").doc("priceCatalog").onSnapshot(
      (doc) => {
        if (doc.exists && doc.data()) {
          const d = doc.data();
          if (d.prices && typeof d.prices === "object") {
            Object.keys(DEFAULT_PRICES).forEach((k) => {
              if (d.prices[k]) PriceState.prices[k] = { ...DEFAULT_PRICES[k], ...d.prices[k] };
            });
            try { localStorage.setItem(LOCAL_CATALOG_KEY, JSON.stringify(PriceState.prices)); } catch (e) {}
          }
          if (d.config && typeof d.config === "object") {
            PriceState.config = { ...PriceState.config, ...d.config };
            try { localStorage.setItem(LOCAL_CFG_KEY, JSON.stringify(PriceState.config)); } catch (e) {}
          }
          renderPriceWidget();
          maybeAutoSyncFromSheet();
        }
      },
      () => {}
    );
  }

  function normalizeSheetCsvUrl(rawUrl) {
    const s = String(rawUrl || "").trim();
    if (!s) return "";
    if (/output=csv|format=csv/i.test(s)) return s;
    const m = s.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
    if (m) {
      const gidMatch = s.match(/[?&#]gid=(\d+)/);
      const gid = gidMatch ? gidMatch[1] : "0";
      return `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv&gid=${gid}`;
    }
    return s;
  }

  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { field += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else field += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ",") { row.push(field.trim()); field = ""; }
        else if (ch === "\n") { row.push(field.trim()); if (row.some(Boolean)) rows.push(row); row = []; field = ""; }
        else if (ch !== "\r") field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
    }
    return rows;
  }

  function parseMoneyCell(val) {
    const digits = String(val || "").replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  async function syncPricesFromGoogleSheet(silent = false) {
    const rawUrl = (PriceState.config.sheetCsvUrl || "").trim();
    if (!rawUrl) {
      if (!silent) toast("Chưa dán link Google Sheet CSV.", "error");
      return;
    }
    if (!navigator.onLine) {
      if (!silent) toast("Đang mất mạng, không thể đồng bộ Google Sheet.", "error");
      return;
    }
    if (PriceState.isSyncing) return;

    PriceState.isSyncing = true;
    renderPriceWidget();

    try {
      const url = normalizeSheetCsvUrl(rawUrl);
      const sep = url.includes("?") ? "&" : "?";
      const res = await fetch(`${url}${sep}_t=${Date.now()}`);
      if (!res.ok) throw new Error(`Không tải được bảng giá (HTTP ${res.status}). Hãy đảm bảo đã bật "Xuất bản lên web" hoặc chia sẻ công khai.`);

      const csvText = await res.text();
      if (csvText.trim().startsWith("<!DOCTYPE") || csvText.trim().startsWith("<html")) {
        throw new Error("Link trả về trang HTML thay vì CSV — hãy vào Google Sheets → Tệp → Chia sẻ → Xuất bản lên web → chọn định dạng CSV.");
      }

      const rows = parseCsvRows(csvText);
      if (rows.length < 2) throw new Error("File CSV trống hoặc chưa có dữ liệu bảng giá.");

      let updatedCount = 0;
      for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const rawKey = (r[0] || "").trim().toLowerCase();
        const key = DEFAULT_PRICES[rawKey] ? rawKey : detectDestId(r[1] || r[0] || "");
        if (!PriceState.prices[key]) continue;

        const transport2 = parseMoneyCell(r[3]);
        const roomPerNight = parseMoneyCell(r[4]);
        const bikePerDay = parseMoneyCell(r[5]);
        const foodPerDay = parseMoneyCell(r[6]);
        const tickets2 = parseMoneyCell(r[7]);
        const days = Math.max(1, parseInt(r[2], 10) || PriceState.prices[key].days);

        if (transport2 + roomPerNight + foodPerDay > 0) {
          PriceState.prices[key] = {
            ...PriceState.prices[key],
            name: (r[1] || PriceState.prices[key].name).trim(),
            days,
            transport2: transport2 || PriceState.prices[key].transport2,
            roomPerNight: roomPerNight || PriceState.prices[key].roomPerNight,
            bikePerDay: bikePerDay || PriceState.prices[key].bikePerDay,
            foodPerDay: foodPerDay || PriceState.prices[key].foodPerDay,
            tickets2,
            note: (r[8] || PriceState.prices[key].note || "").trim()
          };
          updatedCount += 1;
        }
      }

      if (updatedCount === 0) throw new Error("Không đọc được dòng dữ liệu tỉnh nào khớp mẫu CSV.");

      await saveCatalogEverywhere(`Google Sheet (${updatedCount} tỉnh)`);
      toast(`Đã đồng bộ bảng giá mới cho ${updatedCount} tỉnh từ Google Sheet! 📊`, "success");
    } catch (err) {
      if (!silent) toast(err && err.message ? err.message : "Lỗi đồng bộ Google Sheet.", "error");
    } finally {
      PriceState.isSyncing = false;
      renderPriceWidget();
    }
  }

  function maybeAutoSyncFromSheet() {
    if (!PriceState.config.sheetCsvUrl || !navigator.onLine || PriceState.isSyncing) return;
    const cycle = Math.max(1, Number(PriceState.config.cycleDays) || 4);
    const elapsedDays = (Date.now() - (PriceState.config.lastUpdatedAt || 0)) / 86400000;
    if (elapsedDays >= cycle) {
      syncPricesFromGoogleSheet(true);
    }
  }

  // =========================================================
  // 2. ĐỌC CHI TIÊU THỰC TẾ CỦA CHUYẾN ĐANG MỞ ĐỂ ĐỐI CHIẾU
  // =========================================================

  async function loadActualExpensesForActiveTrip() {
    const trip = getActiveTrip();
    if (!trip || typeof db === "undefined" || !db) {
      PriceState.actualBreakdown = null;
      PriceState.actualTripName = "";
      return;
    }

    PriceState.actualTripName = trip.name || trip.destination || "Chuyến hiện tại";
    const destId = detectDestId(`${trip.destination || ""} ${trip.name || ""}`);
    PriceState.selectedDestId = destId;

    let docs = [];
    try {
      const subSnap = await db.collection("trips").doc(trip.id).collection("expenses").get();
      docs = subSnap.docs.map((d) => d.data() || {});
    } catch (e) {}

    if (docs.length === 0) {
      try {
        const topSnap = await db.collection("expenses").where("tripId", "==", trip.id).get();
        docs = topSnap.docs.map((d) => d.data() || {});
      } catch (e) {}
    }

    const sums = { transport: 0, room: 0, bike: 0, food: 0, tickets: 0, other: 0, total: 0, count: docs.length };
    docs.forEach((ex) => {
      const amt = Number(ex.amount || ex.cost || 0) || 0;
      if (amt <= 0) return;
      sums.total += amt;
      const cat = `${ex.category || ""} ${ex.title || ""} ${ex.name || ""}`.toLowerCase();
      if (cat.match(/homestay|hotel|khách sạn|phòng|lưu trú|accommodation|lodging/)) sums.room += amt;
      else if (cat.match(/thuê xe|xăng|xe máy|bike/)) sums.bike += amt;
      else if (cat.match(/vé xe|tàu|máy bay|bay|limousine|transport|di chuyển|grab|taxi/)) sums.transport += amt;
      else if (cat.match(/ăn|uống|lẩu|nướng|cafe|cà phê|bún|phở|hải sản|food|drink|quán/)) sums.food += amt;
      else if (cat.match(/vé|tour|cáp treo|cano|tắm bùn|ticket|vui chơi|tham quan/)) sums.tickets += amt;
      else sums.other += amt;
    });

    const dates = typeof getDateRange === "function" && trip.startDate && trip.endDate
      ? getDateRange(trip.startDate, trip.endDate)
      : [trip.startDate];
    sums.days = Math.max(1, dates.length);
    sums.nights = Math.max(1, sums.days - 1);
    PriceState.actualBreakdown = sums;
  }

  function buildSampleCsvTemplate() {
    const header = "id,tinh_thanh,so_ngay,di_chuyen_2nguoi,phong_moi_dem,xe_xang_moi_ngay,an_uong_moi_ngay,ve_tour_2nguoi,ghi_chu";
    const lines = Object.values(PriceState.prices).map((p) =>
      [p.id, `"${p.name}"`, p.days, p.transport2, p.roomPerNight, p.bikePerDay, p.foodPerDay, p.tickets2, `"${(p.note || "").replace(/"/g, '""')}"`].join(",")
    );
    return [header, ...lines].join("\n");
  }

  // =========================================================
  // 3. CSS & GIAO DIỆN GỌN TRONG TAB CHI PHÍ
  // =========================================================

  function injectPriceStyles() {
    if (document.getElementById("price-sync-v1-styles")) return;
    const style = document.createElement("style");
    style.id = "price-sync-v1-styles";
    style.textContent = `
      #ps-card {
        margin-bottom: 16px;
        padding: 15px 18px;
        border-radius: 16px;
        border: 1.5px solid #c9e2fc;
        background: linear-gradient(135deg, #f3f9ff 0%, #ffffff 100%);
      }

      .ps-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .ps-head-left { display: flex; flex-direction: column; gap: 4px; }
      .ps-title { font-family: 'Quicksand', sans-serif; font-size: 1.02rem; font-weight: 700; color: #0f2f54; display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .ps-sub { font-size: 0.79rem; color: #52708f; font-weight: 700; }

      .ps-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px; border-radius: 999px; font-size: 0.71rem; font-weight: 800; }
      .ps-badge.fresh { background: #dcfce7; color: #15803d; }
      .ps-badge.stale { background: #fef3c7; color: #b45309; }

      .ps-head-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }

      .ps-body { margin-top: 14px; padding-top: 14px; border-top: 1px dashed #c6e0fb; display: flex; flex-direction: column; gap: 12px; }

      .ps-subtabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: #eaf4fe; padding: 4px; border-radius: 12px; border: 1px solid #d1e6fb; }
      .ps-subtab { border: none; background: transparent; color: #476686; font-family: 'Nunito', sans-serif; font-size: 0.81rem; font-weight: 800; padding: 7px 8px; border-radius: 9px; cursor: pointer; }
      .ps-subtab.active { background: linear-gradient(135deg, #1d84ec, #48a7ff); color: #ffffff; }

      .ps-row-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .ps-row-top select, .ps-row-top input {
        padding: 7px 10px; border-radius: 10px; border: 1.5px solid #cde4fb; background: #fff;
        font-family: 'Nunito', sans-serif; font-size: 0.83rem; font-weight: 800; color: #0f2f54;
      }

      .ps-edit-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
      .ps-field { display: flex; flex-direction: column; gap: 4px; }
      .ps-field.span-2 { grid-column: 1 / -1; }
      .ps-field label { font-size: 0.76rem; font-weight: 800; color: #244b75; }
      .ps-field input, .ps-field select {
        width: 100%; padding: 8px 10px; border-radius: 10px; border: 1.5px solid #d2e6fa;
        background: #ffffff; font-family: 'Nunito', sans-serif; font-size: 0.84rem; color: #0f2f54; box-sizing: border-box;
      }

      .ps-summary-box {
        padding: 12px 14px; border-radius: 13px; background: #ffffff; border: 1.5px solid #cfe5fc;
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      }
      .ps-total-num { font-family: 'Quicksand', sans-serif; font-size: 1.25rem; font-weight: 700; color: #176fd0; }
      .ps-cap-pill { padding: 4px 10px; border-radius: 999px; font-size: 0.77rem; font-weight: 800; }
      .ps-cap-pill.ok { background: #dcfce7; color: #15803d; }
      .ps-cap-pill.over { background: #fee2e2; color: #b91c1c; }

      .ps-check-links { display: flex; gap: 7px; flex-wrap: wrap; }
      .ps-check-a {
        padding: 5px 11px; border-radius: 999px; background: #ffffff; border: 1px solid #badbfc;
        color: #155da8; font-size: 0.76rem; font-weight: 800; text-decoration: none;
      }
      .ps-check-a:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }

      .ps-compare-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; background: #fff; border-radius: 11px; overflow: hidden; border: 1px solid #d7e8fb; }
      .ps-compare-table th, .ps-compare-table td { padding: 8px 10px; border-bottom: 1px solid #e6f0fb; text-align: left; }
      .ps-compare-table th { background: #edf6ff; color: #124a87; font-weight: 800; }
      .ps-compare-table td:nth-child(2), .ps-compare-table td:nth-child(3) { text-align: right; font-weight: 700; }

      .ps-note { font-size: 0.77rem; color: #52708f; line-height: 1.48; }

      @media (max-width: 680px) {
        .ps-subtabs { grid-template-columns: 1fr; }
        .ps-edit-grid { grid-template-columns: 1fr; }
      }

      /* Dark Mode */
      html.dark-mode #ps-card { background: #182b47 !important; border-color: #29466e !important; color: #e2eeff !important; }
      html.dark-mode .ps-title { color: #f0f7ff !important; }
      html.dark-mode .ps-sub, html.dark-mode .ps-note { color: #a6bdd6 !important; }
      html.dark-mode .ps-subtabs { background: #132238 !important; border-color: #264166 !important; }
      html.dark-mode .ps-subtab:not(.active) { color: #a6bdd6 !important; }
      html.dark-mode .ps-summary-box, html.dark-mode .ps-compare-table, html.dark-mode .ps-check-a { background: #132238 !important; border-color: #264166 !important; color: #e2eeff !important; }
      html.dark-mode .ps-compare-table th { background: #1c3354 !important; color: #93c5fd !important; }
      html.dark-mode .ps-compare-table td { border-color: #22395c !important; }
    `;
    document.head.appendChild(style);
  }

  function findBudgetTabPanel() {
    const byId =
      document.getElementById("tab-budget") ||
      document.getElementById("tab-expenses") ||
      document.getElementById("tab-costs") ||
      document.getElementById("tab-finance");
    if (byId) return byId;

    const btn = Array.from(document.querySelectorAll(".tab-btn")).find((b) =>
      (b.textContent || "").toLowerCase().includes("chi phí")
    );
    if (btn && btn.dataset.tab) return document.getElementById(`tab-${btn.dataset.tab}`);
    return null;
  }

  function mountPriceWidget() {
    const panel = findBudgetTabPanel();
    if (!panel) return;
    let card = document.getElementById("ps-card");
    if (!card) {
      card = document.createElement("div");
      card.id = "ps-card";
      card.className = "card";
      panel.insertBefore(card, panel.firstChild);
      bindPriceEvents(card);
    }
    renderPriceWidget();
  }

  function renderPriceWidget() {
    const card = document.getElementById("ps-card");
    if (!card) return;

    const cfg = PriceState.config;
    const cycle = Math.max(1, Number(cfg.cycleDays) || 4);
    const ageDays = daysSince(cfg.lastUpdatedAt);
    const isStale = ageDays >= cycle;

    const badgeHtml = !cfg.lastUpdatedAt
      ? `<span class="ps-badge stale">Chưa rà giá thực tế</span>`
      : isStale
        ? `<span class="ps-badge stale">⚠️ Đã ${ageDays} ngày chưa rà lại (chu kỳ ${cycle} ngày)</span>`
        : `<span class="ps-badge fresh">✓ Giá mới (${ageDays === 0 ? "hôm nay" : `${ageDays} ngày trước`})</span>`;

    let bodyHtml = "";

    if (PriceState.expanded) {
      const item = PriceState.prices[PriceState.selectedDestId] || PriceState.prices.dalat;
      const daysVal = PriceState.daysOverride || item.days || 3;
      const calc = computeTotalForItem(item, daysVal);
      const diffCap = PriceState.targetCap - calc.total;

      let innerTabHtml = "";

      if (PriceState.activeSubTab === "catalog") {
        const destOpts = Object.values(PriceState.prices)
          .map((p) => `<option value="${esc(p.id)}" ${p.id === item.id ? "selected" : ""}>${esc(p.name)} (${p.days}N${Math.max(0, p.days - 1)}Đ)</option>`)
          .join("");

        innerTabHtml = `
          <div class="ps-row-top">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="ps-dest-sel" aria-label="Chọn tỉnh">${destOpts}</select>
              <select id="ps-days-sel" aria-label="Số ngày">
                <option value="2" ${daysVal === 2 ? "selected" : ""}>2N1Đ</option>
                <option value="3" ${daysVal === 3 ? "selected" : ""}>3N2Đ</option>
                <option value="4" ${daysVal === 4 ? "selected" : ""}>4N3Đ</option>
                <option value="5" ${daysVal === 5 ? "selected" : ""}>5N4Đ</option>
              </select>
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-size:0.78rem;font-weight:800;">
              <span>Mốc ngân sách:</span>
              <input type="number" id="ps-cap-input" value="${PriceState.targetCap}" step="500000" style="width:118px;">
            </div>
          </div>

          <div class="ps-summary-box">
            <div>
              <div style="font-size:0.74rem;font-weight:800;color:#5c7591;text-transform:uppercase;">Tổng dự trù 2 người (${calc.days}N${calc.nights}Đ · ${esc(item.name)})</div>
              <div class="ps-total-num">${fmtVnd(calc.total)}</div>
              <div class="ps-note">Xe/Bay: ${fmtVnd(calc.transport)} · Phòng (${calc.nights}đ): ${fmtVnd(calc.room)} · Xe máy: ${fmtVnd(calc.bike)} · Ăn: ${fmtVnd(calc.food)} · Vé: ${fmtVnd(calc.tickets)}</div>
            </div>
            <span class="ps-cap-pill ${diffCap >= 0 ? "ok" : "over"}">
              ${diffCap >= 0 ? `✅ Dưới mốc ${fmtVnd(diffCap)}` : `⚠️ Vượt mốc ${fmtVnd(Math.abs(diffCap))}`}
            </span>
          </div>

          <form id="ps-price-form" class="ps-edit-grid">
            <div class="ps-field">
              <label for="ps-in-transport">🚌 Di chuyển khứ hồi 2 người (đ)</label>
              <input type="number" id="ps-in-transport" value="${item.transport2}" step="50000" min="0">
            </div>
            <div class="ps-field">
              <label for="ps-in-room">🏠 Homestay / Khách sạn mỗi đêm (đ)</label>
              <input type="number" id="ps-in-room" value="${item.roomPerNight}" step="50000" min="0">
            </div>
            <div class="ps-field">
              <label for="ps-in-bike">🛵 Thuê xe máy + Xăng mỗi ngày (đ)</label>
              <input type="number" id="ps-in-bike" value="${item.bikePerDay}" step="10000" min="0">
            </div>
            <div class="ps-field">
              <label for="ps-in-food">🍜 Ăn uống + Cà phê mỗi ngày / 2 người (đ)</label>
              <input type="number" id="ps-in-food" value="${item.foodPerDay}" step="50000" min="0">
            </div>
            <div class="ps-field">
              <label for="ps-in-tickets">🎟️ Vé tham quan / Tour / Dự phòng (đ)</label>
              <input type="number" id="ps-in-tickets" value="${item.tickets2}" step="50000" min="0">
            </div>
            <div class="ps-field">
              <label for="ps-in-note">📝 Ghi chú nguồn giá</label>
              <input type="text" id="ps-in-note" value="${esc(item.note || "")}">
            </div>
            <div class="ps-field span-2" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div class="ps-check-links">
                <a class="ps-check-a" href="https://www.google.com/search?q=${encodeURIComponent("giá vé xe máy bay TP.HCM đi " + item.name + " hôm nay")}" target="_blank" rel="noopener noreferrer">🔍 Tra giá vé hôm nay</a>
                <a class="ps-check-a" href="https://www.google.com/travel/hotels?q=${encodeURIComponent("homestay " + item.name)}" target="_blank" rel="noopener noreferrer">🔍 Tra giá phòng</a>
              </div>
              <button type="submit" class="btn btn-primary btn-sm">💾 Lưu giá mới (đồng bộ 2 máy)</button>
            </div>
          </form>
        `;
      } else if (PriceState.activeSubTab === "actual") {
        const ab = PriceState.actualBreakdown;
        if (!ab || ab.count === 0) {
          innerTabHtml = `
            <div class="ps-note">
              Chuyến <strong>${esc(PriceState.actualTripName || "hiện tại")}</strong> chưa có khoản chi nào trong Tab Chi phí để đối chiếu.
              Khi bạn ghi chi tiêu thực tế ở bên dưới, mục này sẽ tự tổng hợp và cho phép cập nhật thành đơn giá chuẩn cho các chuyến sau.
            </div>
            <div><button type="button" id="ps-reload-actual" class="btn btn-soft btn-sm">🔄 Đọc lại khoản chi thực tế</button></div>
          `;
        } else {
          const refCalc = computeTotalForItem(item, ab.days);
          innerTabHtml = `
            <div class="ps-note">Đang đối chiếu chuyến <strong>${esc(PriceState.actualTripName)}</strong> (${ab.count} khoản chi · ${ab.days} ngày) với bảng giá chuẩn <strong>${esc(item.name)}</strong>:</div>
            <table class="ps-compare-table">
              <thead><tr><th>Hạng mục</th><th>Giá chuẩn (${ab.days}N)</th><th>Thực chi đã ghi</th></tr></thead>
              <tbody>
                <tr><td>🚌 Di chuyển</td><td>${fmtVnd(refCalc.transport)}</td><td>${fmtVnd(ab.transport)}</td></tr>
                <tr><td>🏠 Homestay / Phòng</td><td>${fmtVnd(refCalc.room)}</td><td>${fmtVnd(ab.room)}</td></tr>
                <tr><td>🛵 Xe máy + Xăng</td><td>${fmtVnd(refCalc.bike)}</td><td>${fmtVnd(ab.bike)}</td></tr>
                <tr><td>🍜 Ăn uống + Cà phê</td><td>${fmtVnd(refCalc.food)}</td><td>${fmtVnd(ab.food)}</td></tr>
                <tr><td>🎟️ Vé chơi / Tour / Khác</td><td>${fmtVnd(refCalc.tickets)}</td><td>${fmtVnd(ab.tickets + ab.other)}</td></tr>
                <tr><td><strong>Tổng cộng</strong></td><td><strong>${fmtVnd(refCalc.total)}</strong></td><td><strong>${fmtVnd(ab.total)}</strong></td></tr>
              </tbody>
            </table>
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <button type="button" id="ps-reload-actual" class="btn btn-soft btn-sm">🔄 Quét lại khoản chi</button>
              <button type="button" id="ps-apply-actual-btn" class="btn btn-primary btn-sm">⚡ Áp mức thực chi làm giá chuẩn ${esc(item.name)}</button>
            </div>
          `;
        }
      } else {
        innerTabHtml = `
          <div class="ps-note">
            <strong>Cơ chế tự đồng bộ 3–7 ngày qua Google Sheet:</strong>
            Tạo 1 file Google Sheets dán bảng mẫu bên dưới → vào <strong>Tệp → Chia sẻ → Xuất bản lên web → Chọn CSV</strong> → dán link vào đây.
            Mỗi khi mở web và đủ chu kỳ <strong>${cycle} ngày</strong>, cả Laptop và Poco X8 Pro tự kéo bảng giá mới nhất về!
          </div>
          <form id="ps-sync-cfg-form" class="ps-edit-grid">
            <div class="ps-field span-2">
              <label for="ps-sheet-url">Link Google Sheet CSV (đã Xuất bản lên web)</label>
              <input type="url" id="ps-sheet-url" value="${esc(cfg.sheetCsvUrl || "")}" placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv">
            </div>
            <div class="ps-field">
              <label for="ps-cycle-days">Chu kỳ tự động đồng bộ / nhắc rà giá</label>
              <select id="ps-cycle-days">
                <option value="3" ${cycle === 3 ? "selected" : ""}>Mỗi 3 ngày</option>
                <option value="4" ${cycle === 4 ? "selected" : ""}>Mỗi 4 ngày</option>
                <option value="7" ${cycle === 7 ? "selected" : ""}>Mỗi 7 ngày (1 tuần)</option>
              </select>
            </div>
            <div class="ps-field" style="justify-content:flex-end;">
              <button type="submit" class="btn btn-primary btn-sm">💾 Lưu cài đặt đồng bộ</button>
            </div>
          </form>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="ps-copy-csv-btn" class="btn btn-soft btn-sm">📋 Copy bảng mẫu CSV (dán vào Google Sheets)</button>
            <button type="button" id="ps-sync-now-btn" class="btn btn-soft btn-sm" ${PriceState.isSyncing ? "disabled" : ""}>
              ${PriceState.isSyncing ? "Đang kéo giá..." : "🔄 Đồng bộ từ Google Sheet ngay"}
            </button>
          </div>
        `;
      }

      bodyHtml = `
        <div class="ps-body">
          <div class="ps-subtabs">
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "catalog" ? "active" : ""}" data-ps-tab="catalog">💰 Bảng giá chuẩn 12 tỉnh</button>
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "actual" ? "active" : ""}" data-ps-tab="actual">📈 Đối chiếu thực chi</button>
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "sync" ? "active" : ""}" data-ps-tab="sync">🔗 Tự đồng bộ 3–7 ngày</button>
          </div>
          ${innerTabHtml}
        </div>
      `;
    }

    card.innerHTML = `
      <div class="ps-head">
        <div class="ps-head-left">
          <div class="ps-title">📊 Bảng giá thực tế &amp; Đồng bộ định kỳ ${badgeHtml}</div>
          <div class="ps-sub">Cập nhật gần nhất: ${fmtDateTime(cfg.lastUpdatedAt)} · Nguồn: ${esc(cfg.lastSource || "Mặc định")}</div>
        </div>
        <div class="ps-head-actions">
          ${cfg.sheetCsvUrl ? `<button type="button" id="ps-quick-sync" class="btn btn-soft btn-sm" ${PriceState.isSyncing ? "disabled" : ""}>🔄 Kéo giá mới</button>` : ""}
          <button type="button" id="ps-toggle-btn" class="btn btn-primary btn-sm">
            ${PriceState.expanded ? "Thu gọn ▲" : "Mở bảng giá ▼"}
          </button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function bindPriceEvents(card) {
    if (card.dataset.bound) return;
    card.dataset.bound = "1";

    card.addEventListener("click", async (e) => {
      if (e.target.closest("#ps-toggle-btn")) {
        PriceState.expanded = !PriceState.expanded;
        if (PriceState.expanded && PriceState.activeSubTab === "actual") await loadActualExpensesForActiveTrip();
        renderPriceWidget();
        return;
      }

      if (e.target.closest("#ps-quick-sync") || e.target.closest("#ps-sync-now-btn")) {
        syncPricesFromGoogleSheet(false);
        return;
      }

      const tabBtn = e.target.closest("[data-ps-tab]");
      if (tabBtn) {
        PriceState.activeSubTab = tabBtn.dataset.psTab;
        if (PriceState.activeSubTab === "actual") await loadActualExpensesForActiveTrip();
        renderPriceWidget();
        return;
      }

      if (e.target.closest("#ps-reload-actual")) {
        await loadActualExpensesForActiveTrip();
        renderPriceWidget();
        toast("Đã quét lại các khoản chi thực tế!", "info");
        return;
      }

      if (e.target.closest("#ps-apply-actual-btn")) {
        const ab = PriceState.actualBreakdown;
        const item = PriceState.prices[PriceState.selectedDestId];
        if (!ab || !item) return;
        if (ab.transport > 0) item.transport2 = Math.round(ab.transport);
        if (ab.room > 0) item.roomPerNight = Math.round(ab.room / Math.max(1, ab.nights));
        if (ab.bike > 0) item.bikePerDay = Math.round(ab.bike / Math.max(1, ab.days));
        if (ab.food > 0) item.foodPerDay = Math.round(ab.food / Math.max(1, ab.days));
        if (ab.tickets + ab.other > 0) item.tickets2 = Math.round(ab.tickets + ab.other);
        await saveCatalogEverywhere(`Thực chi chuyến ${PriceState.actualTripName}`);
        PriceState.activeSubTab = "catalog";
        renderPriceWidget();
        toast(`Đã cập nhật đơn giá thực tế vào bảng giá ${item.name}! 💙`, "success");
        return;
      }

      if (e.target.closest("#ps-copy-csv-btn")) {
        const csv = buildSampleCsvTemplate();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(csv).then(() => toast("Đã copy bảng mẫu CSV — dán vào ô A1 trên Google Sheets nhé!", "success"));
        }
      }
    });

    card.addEventListener("change", (e) => {
      if (e.target && e.target.id === "ps-dest-sel") {
        PriceState.selectedDestId = e.target.value;
        PriceState.daysOverride = PriceState.prices[PriceState.selectedDestId]?.days || 3;
        renderPriceWidget();
      } else if (e.target && e.target.id === "ps-days-sel") {
        PriceState.daysOverride = Number(e.target.value) || 3;
        renderPriceWidget();
      } else if (e.target && e.target.id === "ps-cap-input") {
        PriceState.targetCap = Math.max(500000, Number(e.target.value) || 6000000);
        renderPriceWidget();
      }
    });

    card.addEventListener("submit", async (e) => {
      if (e.target && e.target.id === "ps-price-form") {
        e.preventDefault();
        const item = PriceState.prices[PriceState.selectedDestId];
        if (!item) return;
        item.days = PriceState.daysOverride || item.days;
        item.transport2 = Math.max(0, Number(document.getElementById("ps-in-transport").value) || 0);
        item.roomPerNight = Math.max(0, Number(document.getElementById("ps-in-room").value) || 0);
        item.bikePerDay = Math.max(0, Number(document.getElementById("ps-in-bike").value) || 0);
        item.foodPerDay = Math.max(0, Number(document.getElementById("ps-in-food").value) || 0);
        item.tickets2 = Math.max(0, Number(document.getElementById("ps-in-tickets").value) || 0);
        item.note = (document.getElementById("ps-in-note").value || "").trim();
        await saveCatalogEverywhere(`Rà giá ${item.name}`);
        renderPriceWidget();
        toast(`Đã lưu bảng giá ${item.name} mới lên Firebase! 💰`, "success");
      } else if (e.target && e.target.id === "ps-sync-cfg-form") {
        e.preventDefault();
        PriceState.config.sheetCsvUrl = (document.getElementById("ps-sheet-url").value || "").trim();
        PriceState.config.cycleDays = Number(document.getElementById("ps-cycle-days").value) || 4;
        await saveCatalogEverywhere(PriceState.config.lastSource || "Cập nhật cấu hình đồng bộ");
        renderPriceWidget();
        toast(`Đã lưu chu kỳ tự đồng bộ mỗi ${PriceState.config.cycleDays} ngày! 🔗`, "success");
        if (PriceState.config.sheetCsvUrl) syncPricesFromGoogleSheet(false);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectPriceStyles();
    loadLocalData();
    mountPriceWidget();
    setTimeout(mountPriceWidget, 650);

    if (typeof auth !== "undefined" && auth) {
      auth.onAuthStateChanged((user) => {
        if (user) {
          subscribeFirestorePrices();
          setTimeout(mountPriceWidget, 300);
        } else if (PriceState.unsubCatalog) {
          PriceState.unsubCatalog();
          PriceState.unsubCatalog = null;
        }
      });
    }
  });
})();
