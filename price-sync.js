// =========================================================
// QUẢN LÝ BẢNG GIÁ CHUẨN & ĐỒNG BỘ CHI PHÍ ĐỊNH KỲ (price-sync.js v2)
// - Đọc trực tiếp từ BudgetState.expenses (actual / estimated) đúng chuẩn budget.js
// - Phân loại chuẩn đủ 6 mã hạng mục (transport, rental, homestay, food, ticket, other)
// - Tự bắt đúng chuyến đang chọn ở bộ lọc #budget-trip-select bên Tab Chi phí
// - Mở rộng đủ 15 tỉnh thành (thêm Măng Đen, Sa Pa, Hà Nội) + xuất window.PriceCatalogAPI
// =========================================================

(() => {
  const LOCAL_CATALOG_KEY = "cx_hd_price_catalog_v2";
  const LOCAL_CFG_KEY = "cx_hd_price_sync_cfg_v1";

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
    mangden: {
      id: "mangden", name: "Măng Đen", days: 3,
      transport2: 1500000, roomPerNight: 550000, bikePerDay: 140000, foodPerDay: 420000, tickets2: 300000,
      note: "Xe giường nằm TP.HCM – Kon Tum + Gà nướng cơm lam"
    },
    ninhbinh: {
      id: "ninhbinh", name: "Ninh Bình", days: 3,
      transport2: 3400000, roomPerNight: 550000, bikePerDay: 140000, foodPerDay: 450000, tickets2: 900000,
      note: "Bay Hà Nội + Limousine Ninh Bình + Thuyền Tràng An"
    },
    hanoi: {
      id: "hanoi", name: "Hà Nội", days: 3,
      transport2: 5400000, roomPerNight: 650000, bikePerDay: 150000, foodPerDay: 550000, tickets2: 400000,
      note: "Bay khứ hồi TP.HCM – Nội Bài + Foodtour Phố Cổ"
    },
    sapa: {
      id: "sapa", name: "Sa Pa", days: 3,
      transport2: 6800000, roomPerNight: 700000, bikePerDay: 160000, foodPerDay: 600000, tickets2: 1800000,
      note: "Bay Nội Bài + Xe cabin Sa Pa + Fansipan / Tả Van"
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
      cycleDays: 4,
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
    if (t.includes("măng đen") || t.includes("mang den") || t.includes("kon tum")) return "mangden";
    if (t.includes("ninh bình") || t.includes("ninh binh")) return "ninhbinh";
    if (t.includes("hà nội") || t.includes("ha noi")) return "hanoi";
    if (t.includes("sa pa") || t.includes("sapa")) return "sapa";
    return "dalat";
  }

  // Ưu tiên lấy đúng chuyến đang lọc bên Tab Chi phí (#budget-trip-select / BudgetState)
  function getTargetBudgetTrip() {
    if (typeof AppState === "undefined" || !Array.isArray(AppState.trips) || AppState.trips.length === 0) return null;
    if (typeof BudgetState !== "undefined" && BudgetState.selectedTripId && BudgetState.selectedTripId !== "ALL") {
      const hitBudget = AppState.trips.find((t) => t.id === BudgetState.selectedTripId);
      if (hitBudget) return hitBudget;
    }
    if (AppState.selectedTripId) {
      const hitApp = AppState.trips.find((t) => t.id === AppState.selectedTripId);
      if (hitApp) return hitApp;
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
      if (!res.ok) throw new Error(`Không tải được bảng giá (HTTP ${res.status}). Hãy đảm bảo đã bật "Xuất bản lên web".`);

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
  // 2. ĐỌC CHI TIÊU THỰC TẾ ĐÚNG CHUẨN budget.js (actual / estimated / rental)
  // =========================================================

  function mapExpenseBucket(ex) {
    switch (ex.category) {
      case "transport": return "transport";
      case "rental": return "bike";
      case "homestay": return "room";
      case "food": return "food";
      case "ticket": return "tickets";
      case "other": return "other";
      default: {
        const text = `${ex.category || ""} ${ex.name || ""} ${ex.title || ""}`.toLowerCase();
        if (text.match(/homestay|hotel|khách sạn|phòng/)) return "room";
        if (text.match(/thuê xe|xăng|xe máy|rental|bike/)) return "bike";
        if (text.match(/vé xe|tàu|máy bay|limousine|transport|di chuyển/)) return "transport";
        if (text.match(/ăn|uống|lẩu|nướng|cafe|cà phê|hải sản|food/)) return "food";
        if (text.match(/vé|tour|cáp treo|cano|tắm bùn|ticket/)) return "tickets";
        return "other";
      }
    }
  }

  async function loadActualExpensesForActiveTrip() {
    const trip = getTargetBudgetTrip();
    if (!trip) {
      PriceState.actualBreakdown = null;
      PriceState.actualTripName = "";
      return;
    }

    PriceState.actualTripName = trip.name || trip.destination || "Chuyến hiện tại";
    PriceState.selectedDestId = detectDestId(`${trip.destination || ""} ${trip.name || ""}`);

    let docs = [];
    if (typeof BudgetState !== "undefined" && Array.isArray(BudgetState.expenses)) {
      docs = BudgetState.expenses.filter((e) => e.tripId === trip.id);
    } else if (typeof db !== "undefined" && db) {
      try {
        const topSnap = await db.collection("expenses").where("tripId", "==", trip.id).get();
        docs = topSnap.docs.map((d) => d.data() || {});
      } catch (e) {}
    }

    const est = { transport: 0, room: 0, bike: 0, food: 0, tickets: 0, other: 0, total: 0 };
    const act = { transport: 0, room: 0, bike: 0, food: 0, tickets: 0, other: 0, total: 0 };

    docs.forEach((ex) => {
      const bucket = mapExpenseBucket(ex);
      const estVal = Math.max(0, Math.round(Number(ex.estimated) || 0));
      const actVal = Math.max(0, Math.round(Number(ex.actual) || 0));
      if (estVal > 0) {
        est[bucket] += estVal;
        est.total += estVal;
      }
      if (actVal > 0) {
        act[bucket] += actVal;
        act.total += actVal;
      }
    });

    const dates =
      typeof getDateRange === "function" && trip.startDate && trip.endDate
        ? getDateRange(trip.startDate, trip.endDate)
        : [trip.startDate];
    const days = Math.max(1, dates.length);
    const nights = Math.max(1, days - 1);

    PriceState.actualBreakdown = {
      est,
      act,
      count: docs.length,
      days,
      nights
    };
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
    if (document.getElementById("price-sync-v2-styles")) return;
    const style = document.createElement("style");
    style.id = "price-sync-v2-styles";
    style.textContent = `
      #ps-card {
        margin-bottom: 16px;
        padding: 15px 18px;
        border-radius: 16px;
        border: 1.5px solid #c9e2fc;
        background: linear-gradient(135deg, #f3f9ff 0%, #ffffff 100%);
      }

      .ps-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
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

      .ps-table-wrap { overflow-x: auto; }
      .ps-compare-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; background: #fff; border-radius: 11px; overflow: hidden; border: 1px solid #d7e8fb; }
      .ps-compare-table th, .ps-compare-table td { padding: 8px 10px; border-bottom: 1px solid #e6f0fb; text-align: left; }
      .ps-compare-table th { background: #edf6ff; color: #124a87; font-weight: 800; white-space: nowrap; }
      .ps-compare-table td:nth-child(n+2), .ps-compare-table th:nth-child(n+2) { text-align: right; white-space: nowrap; }
      .ps-compare-table td:nth-child(n+2) { font-weight: 700; }

      .ps-note { font-size: 0.77rem; color: #52708f; line-height: 1.48; }

      @media (max-width: 680px) {
        .ps-subtabs { grid-template-columns: 1fr; }
        .ps-edit-grid { grid-template-columns: 1fr; }
      }

      html.dark-mode #ps-card { background: #182b47 !important; border-color: #29466e !important; color: #e2eeff !important; }
      html.dark-mode .ps-title { color: #f0f7ff !important; }
      html.dark-mode .ps-sub, html.dark-mode .ps-note { color: #a6bdd6 !important; }
      html.dark-mode .ps-subtabs { background: #132238 !important; border-color: #264166 !important; }
      html.dark-mode .ps-subtab:not(.active) { color: #a6bdd6 !important; }
      html.dark-mode .ps-summary-box, html.dark-mode .ps-compare-table, html.dark-mode .ps-check-a { background: #132238 !important; border-color: #264166 !important; color: #e2eeff !important; }
      html.dark-mode .ps-compare-table th { background: #1c3354 !important; color: #93c5fd !important; }
      html.dark-mode .ps-compare-table td { border-color: #22395c !important; }
      html.dark-mode .ps-total-num { color: #7dd3fc !important; }
    `;
    document.head.appendChild(style);
  }

  function mountPriceWidget() {
    const panel = document.getElementById("tab-budget");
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
    const totalProvinces = Object.keys(PriceState.prices).length;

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
              Khi bạn ghi chi tiêu ở bên dưới (hoặc chọn chuyến khác ở ô lọc chuyến đi), bảng này sẽ tự tổng hợp ngay.
            </div>
            <div><button type="button" id="ps-reload-actual" class="btn btn-soft btn-sm">🔄 Quét lại khoản chi</button></div>
          `;
        } else {
          const refCalc = computeTotalForItem(item, ab.days);
          const hasActual = ab.act.total > 0;
          innerTabHtml = `
            <div class="ps-note">
              Đang đối chiếu chuyến <strong>${esc(PriceState.actualTripName)}</strong> (${ab.count} khoản chi · ${ab.days} ngày) với bảng giá chuẩn <strong>${esc(item.name)}</strong>:
            </div>
            <div class="ps-table-wrap">
              <table class="ps-compare-table">
                <thead>
                  <tr>
                    <th>Hạng mục</th>
                    <th>Giá chuẩn (${ab.days}N)</th>
                    <th>Dự kiến bạn ghi</th>
                    <th>Thực chi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>🚌 Di chuyển</td><td>${fmtVnd(refCalc.transport)}</td><td>${fmtVnd(ab.est.transport)}</td><td>${fmtVnd(ab.act.transport)}</td></tr>
                  <tr><td>🏠 Homestay / Phòng</td><td>${fmtVnd(refCalc.room)}</td><td>${fmtVnd(ab.est.room)}</td><td>${fmtVnd(ab.act.room)}</td></tr>
                  <tr><td>🛵 Thuê xe + Xăng</td><td>${fmtVnd(refCalc.bike)}</td><td>${fmtVnd(ab.est.bike)}</td><td>${fmtVnd(ab.act.bike)}</td></tr>
                  <tr><td>🍜 Ăn uống + Cà phê</td><td>${fmtVnd(refCalc.food)}</td><td>${fmtVnd(ab.est.food)}</td><td>${fmtVnd(ab.act.food)}</td></tr>
                  <tr><td>🎟️ Vé chơi / Tour / Khác</td><td>${fmtVnd(refCalc.tickets)}</td><td>${fmtVnd(ab.est.tickets + ab.est.other)}</td><td>${fmtVnd(ab.act.tickets + ab.act.other)}</td></tr>
                  <tr><td><strong>Tổng cộng</strong></td><td><strong>${fmtVnd(refCalc.total)}</strong></td><td><strong>${fmtVnd(ab.est.total)}</strong></td><td><strong>${fmtVnd(ab.act.total)}</strong></td></tr>
                </tbody>
              </table>
            </div>
            ${!hasActual ? `<div class="ps-note">💡 Bạn mới nhập cột <strong>Dự kiến</strong> (chưa ghi số tiền ở cột <strong>Thực tế</strong> bên dưới) — bấm nút áp sẽ lấy theo cột Dự kiến nếu cột Thực chi đang bằng 0.</div>` : ""}
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <button type="button" id="ps-reload-actual" class="btn btn-soft btn-sm">🔄 Quét lại khoản chi</button>
              <button type="button" id="ps-apply-actual-btn" class="btn btn-primary btn-sm">
                ⚡ Áp ${hasActual ? "mức thực chi" : "mức dự kiến đã ghi"} làm giá chuẩn ${esc(item.name)}
              </button>
            </div>
          `;
        }
      } else {
        innerTabHtml = `
          <div class="ps-note">
            <strong>Cơ chế tự đồng bộ 3–7 ngày qua Google Sheet:</strong>
            Tạo 1 file Google Sheets dán bảng mẫu bên dưới → vào <strong>Tệp → Chia sẻ → Xuất bản lên web → Chọn CSV</strong> → dán link vào đây.
            Mỗi khi mở web và đủ chu kỳ <strong>${cycle} ngày</strong>, cả Laptop và điện thoại tự kéo bảng giá mới nhất về!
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
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "catalog" ? "active" : ""}" data-ps-tab="catalog">💰 Bảng giá chuẩn (${totalProvinces} tỉnh)</button>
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

        // Ưu tiên số liệu Thực chi; hạng mục nào chưa ghi thực chi thì lấy từ Dự kiến đã ghi
        const src = ab.act.total > 0 ? ab.act : ab.est;
        if (src.transport > 0) item.transport2 = Math.round(src.transport);
        if (src.room > 0) item.roomPerNight = Math.round(src.room / Math.max(1, ab.nights));
        if (src.bike > 0) item.bikePerDay = Math.round(src.bike / Math.max(1, ab.days));
        if (src.food > 0) item.foodPerDay = Math.round(src.food / Math.max(1, ab.days));
        if (src.tickets + src.other > 0) item.tickets2 = Math.round(src.tickets + src.other);

        await saveCatalogEverywhere(`${ab.act.total > 0 ? "Thực chi" : "Dự kiến"} chuyến ${PriceState.actualTripName}`);
        PriceState.activeSubTab = "catalog";
        renderPriceWidget();
        toast(`Đã cập nhật đơn giá vào bảng giá chuẩn ${item.name}! 💙`, "success");
        return;
      }

      if (e.target.closest("#ps-copy-csv-btn")) {
        const csv = buildSampleCsvTemplate();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(csv).then(() => toast("Đã copy bảng mẫu CSV (15 tỉnh) — dán vào ô A1 trên Google Sheets nhé!", "success"));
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

  // Tự động cập nhật bảng Đối chiếu thực chi mỗi khi đổi chuyến hoặc sửa số tiền ở Tab Chi phí
  function installBudgetSyncHooks() {
    if (typeof window.renderBudgetView === "function" && !window._priceSyncBudgetWrapped) {
      window._priceSyncBudgetWrapped = true;
      const _orig = window.renderBudgetView;
      window.renderBudgetView = function () {
        _orig();
        if (PriceState.expanded && PriceState.activeSubTab === "actual") {
          loadActualExpensesForActiveTrip().then(() => renderPriceWidget());
        }
      };
    }

    document.getElementById("budget-trip-select")?.addEventListener("change", () => {
      if (PriceState.expanded && PriceState.activeSubTab === "actual") {
        loadActualExpensesForActiveTrip().then(() => renderPriceWidget());
      }
    });
  }

  window.PriceCatalogAPI = {
    getAll: () => PriceState.prices,
    getById: (id) => PriceState.prices[id] || null
  };

  document.addEventListener("DOMContentLoaded", () => {
    injectPriceStyles();
    loadLocalData();
    mountPriceWidget();
    installBudgetSyncHooks();
    setTimeout(mountPriceWidget, 500);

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
