// =========================================================
// BẢNG GIÁ THỰC TẾ & TRA GIÁ TRỰC TIẾP THEO NGÀY LỊCH TRÌNH (price-sync.js v3)
// - Tự lấy Ngày đi – Ngày về từ chuyến đang chọn (kèm 2 ô đổi ngày nhanh)
// - Nút 1 chạm tra giá thật điền sẵn ngày & 2 người: Skyscanner, Booking, Vexere, Maps
// - Khóa tọa độ quanh Homestay đã lưu để soi Menu quán ăn & Review Homestay trên Maps
// - Gỡ bỏ tab Google Sheets CSV rườm rà; lưu giá mới tự đồng bộ 2 máy qua Firestore
// - Đối chiếu thực chi đọc trực tiếp từ BudgetState (actual / estimated)
// =========================================================

(() => {
  const LOCAL_CATALOG_KEY = "cx_hd_price_catalog_v2";
  const LOCAL_META_KEY = "cx_hd_price_meta_v3";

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

  const LIVE_LOOKUP_META = {
    dalat: {
      iata: "DLI", flightLabel: "Máy bay SGN → Đà Lạt",
      bookingQuery: "Đà Lạt, Lâm Đồng", lat: 11.9404, lng: 108.4583,
      vexereUrl: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-da-lat-lam-dong-129t23991.html",
      busLabel: "Xe khách Vexere", hasTrain: false
    },
    nhatrang: {
      iata: "CXR", flightLabel: "Máy bay SGN → Cam Ranh",
      bookingQuery: "Nha Trang, Khánh Hòa", lat: 12.2388, lng: 109.1967,
      vexereUrl: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-nha-trang-khanh-hoa-129t23591.html",
      busLabel: "Xe khách Vexere", hasTrain: true
    },
    vungtau: {
      iata: "", bookingQuery: "Vũng Tàu", lat: 10.3459, lng: 107.0843,
      vexereUrl: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-vung-tau-ba-ria-vung-tau-129t2131.html",
      busLabel: "Xe Limousine Vexere", hasTrain: false
    },
    phanthiet: {
      iata: "", bookingQuery: "Mũi Né, Phan Thiết", lat: 10.9515, lng: 108.2345,
      busSearch: "vé xe Phương Trang Limousine TP.HCM đi Phan Thiết Mũi Né",
      busLabel: "Xe TP.HCM → Mũi Né", hasTrain: true
    },
    phuquy: {
      iata: "", bookingQuery: "Đảo Phú Quý, Bình Thuận", lat: 10.5280, lng: 108.9480,
      ferryUrl: "https://vetaucaotoc.net/product/ve-tau-phan-thiet-phu-quy/",
      ferryLabel: "Tàu cao tốc Phú Quý",
      busSearch: "vé xe Phương Trang BX Miền Tây đi Phan Thiết",
      busLabel: "Xe TP.HCM → Phan Thiết", hasTrain: false
    },
    phuquoc: {
      iata: "PQC", flightLabel: "Máy bay SGN → Phú Quốc",
      bookingQuery: "Phú Quốc, Kiên Giang", lat: 10.2170, lng: 103.9575,
      ferryUrl: "https://superdong.com.vn/",
      ferryLabel: "Tàu Superdong Hà Tiên",
      busSearch: "vé xe Phương Trang BX Miền Tây đi Hà Tiên Rạch Giá",
      busLabel: "Xe TP.HCM → Bến tàu", hasTrain: false
    },
    danang: {
      iata: "DAD", flightLabel: "Máy bay SGN → Đà Nẵng",
      bookingQuery: "Đà Nẵng", lat: 16.0544, lng: 108.2022,
      hasTrain: true
    },
    quynhon: {
      iata: "UIH", flightLabel: "Máy bay SGN → Quy Nhơn",
      bookingQuery: "Quy Nhơn, Bình Định", lat: 13.7820, lng: 109.2197,
      vexereUrl: "https://vexere.com/vi-VN/ve-xe-khach-tu-sai-gon-di-quy-nhon-binh-dinh-129t2521.html",
      busLabel: "Xe khách Vexere", hasTrain: true
    },
    hue: {
      iata: "HUI", flightLabel: "Máy bay SGN → Huế",
      bookingQuery: "Huế, Thừa Thiên Huế", lat: 16.4637, lng: 107.5909,
      hasTrain: true
    },
    cantho: {
      iata: "", bookingQuery: "Cần Thơ", lat: 10.0452, lng: 105.7469,
      busSearch: "vé xe Phương Trang BX Miền Tây đi Cần Thơ",
      busLabel: "Xe BX Miền Tây → Cần Thơ", hasTrain: false
    },
    phuyen: {
      iata: "TBB", flightLabel: "Máy bay SGN → Tuy Hòa",
      bookingQuery: "Tuy Hòa, Phú Yên", lat: 13.0955, lng: 109.3209,
      busSearch: "vé xe giường nằm TP.HCM đi Tuy Hòa Phú Yên",
      busLabel: "Xe đi Phú Yên", hasTrain: true
    },
    mangden: {
      iata: "PXU", flightLabel: "Máy bay SGN → Pleiku",
      bookingQuery: "Măng Đen, Kon Tum", lat: 14.5960, lng: 108.2930,
      busSearch: "vé xe giường nằm TP.HCM đi Măng Đen Kon Tum",
      busLabel: "Xe đi Măng Đen", hasTrain: false
    },
    ninhbinh: {
      iata: "HAN", flightLabel: "Máy bay SGN → Hà Nội",
      bookingQuery: "Ninh Bình", lat: 20.2506, lng: 105.9745,
      busSearch: "vé xe limousine Nội Bài Hà Nội đi Ninh Bình",
      busLabel: "Limousine → Ninh Bình", hasTrain: true
    },
    hanoi: {
      iata: "HAN", flightLabel: "Máy bay SGN → Hà Nội",
      bookingQuery: "Hà Nội", lat: 21.0285, lng: 105.8542,
      hasTrain: true
    },
    sapa: {
      iata: "HAN", flightLabel: "Máy bay SGN → Hà Nội",
      bookingQuery: "Sa Pa, Lào Cai", lat: 22.3364, lng: 103.8438,
      busSearch: "vé xe cabin Nội Bài đi Sa Pa",
      busLabel: "Xe cabin → Sa Pa", hasTrain: false
    }
  };

  const PriceState = {
    expanded: false,
    activeSubTab: "catalog", // "catalog" | "actual"
    selectedDestId: "dalat",
    startDate: "",
    endDate: "",
    linkedTripId: "",
    linkedTripName: "",
    targetCap: 6000000,
    prices: JSON.parse(JSON.stringify(DEFAULT_PRICES)),
    meta: {
      lastUpdatedAt: 0,
      lastSource: "Mặc định"
    },
    actualBreakdown: null,
    actualTripName: "",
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
    return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function fmtDateTime(ms) {
    if (!ms) return "Chưa rà giá";
    const d = new Date(ms);
    const pad = (x) => String(x).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} lúc ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function daysSince(ms) {
    if (!ms) return 999;
    return Math.floor((Date.now() - ms) / 86400000);
  }

  function isoToDateObj(iso) {
    const p = String(iso || "").split("-").map(Number);
    if (p.length !== 3 || p.some(isNaN)) return null;
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function dateObjToIso(d) {
    const pad = (x) => String(x).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function addDaysToIso(iso, offset) {
    const d = isoToDateObj(iso) || new Date();
    d.setDate(d.getDate() + offset);
    return dateObjToIso(d);
  }

  function fmtDDMM(iso) {
    const d = isoToDateObj(iso);
    if (!d) return "";
    const pad = (x) => String(x).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
  }

  function fmtDDMMYYYY(iso, sep = "/") {
    const d = isoToDateObj(iso);
    if (!d) return "";
    const pad = (x) => String(x).padStart(2, "0");
    return `${pad(d.getDate())}${sep}${pad(d.getMonth() + 1)}${sep}${d.getFullYear()}`;
  }

  function fmtSkyscannerDate(iso) {
    const d = isoToDateObj(iso);
    if (!d) return "";
    const pad = (x) => String(x).padStart(2, "0");
    return `${String(d.getFullYear()).slice(-2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  }

  function getActiveDaysCount() {
    const s = isoToDateObj(PriceState.startDate);
    const e = isoToDateObj(PriceState.endDate);
    if (s && e && e >= s) {
      return Math.max(1, Math.min(30, Math.round((e - s) / 86400000) + 1));
    }
    const item = PriceState.prices[PriceState.selectedDestId] || PriceState.prices.dalat;
    return Math.max(1, Number(item.days) || 3);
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

  function syncDatesFromActiveTrip(force = false) {
    const trip = getTargetBudgetTrip();
    if (trip && (force || PriceState.linkedTripId !== trip.id)) {
      PriceState.linkedTripId = trip.id;
      PriceState.linkedTripName = trip.name || trip.destination || "";
      PriceState.selectedDestId = detectDestId(`${trip.destination || ""} ${trip.name || ""}`);
      if (trip.startDate) {
        PriceState.startDate = trip.startDate;
        PriceState.endDate = trip.endDate && trip.endDate >= trip.startDate ? trip.endDate : addDaysToIso(trip.startDate, 2);
      }
      return;
    }

    if (!PriceState.startDate || !PriceState.endDate) {
      const d = new Date();
      d.setDate(d.getDate() + 14);
      const startIso = dateObjToIso(d);
      const item = PriceState.prices[PriceState.selectedDestId] || PriceState.prices.dalat;
      PriceState.startDate = startIso;
      PriceState.endDate = addDaysToIso(startIso, Math.max(1, (item.days || 3) - 1));
    }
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
  // 1. TẠO BỘ LINK TRA GIÁ THẬT ĐIỀN SẴN NGÀY & 2 NGƯỜI
  // =========================================================

  function buildLiveLookupLinks(item) {
    const meta = LIVE_LOOKUP_META[item.id] || LIVE_LOOKUP_META.dalat;
    const startIso = PriceState.startDate;
    const endIso = PriceState.endDate >= startIso ? PriceState.endDate : addDaysToIso(startIso, 1);
    const bookingCheckout = endIso === startIso ? addDaysToIso(startIso, 1) : endIso;
    const rangeLabel = `${fmtDDMM(startIso)} → ${fmtDDMM(endIso)}`;

    const links = [];

    if (meta.iata) {
      const skyUrl = `https://www.skyscanner.com.vn/transport/flights/sgn/${meta.iata.toLowerCase()}/${fmtSkyscannerDate(startIso)}/${fmtSkyscannerDate(endIso)}/?adults=2&cabinclass=economy&rtn=1&currency=VND`;
      links.push({
        icon: "✈️",
        label: `${meta.flightLabel || "Máy bay"} (${rangeLabel})`,
        url: skyUrl,
        accent: true
      });
    }

    const bookingUrl = `https://www.booking.com/searchresults.vi.html?ss=${encodeURIComponent(meta.bookingQuery || item.name)}&checkin=${startIso}&checkout=${bookingCheckout}&group_adults=2&no_rooms=1&selected_currency=VND`;
    links.push({
      icon: "🏨",
      label: `Phòng Booking (${rangeLabel} · 2 người)`,
      url: bookingUrl,
      accent: true
    });

    if (meta.vexereUrl) {
      links.push({
        icon: "🚌",
        label: `${meta.busLabel || "Xe khách"} (${fmtDDMM(startIso)})`,
        url: `${meta.vexereUrl}?date=${fmtDDMMYYYY(startIso, "-")}`
      });
    } else if (meta.busSearch) {
      links.push({
        icon: "🚌",
        label: `${meta.busLabel || "Vé xe"} (${fmtDDMM(startIso)})`,
        url: `https://www.google.com/search?q=${encodeURIComponent(`${meta.busSearch} ngày ${fmtDDMMYYYY(startIso)}`)}`
      });
    }

    if (meta.ferryUrl) {
      links.push({
        icon: "⛴️",
        label: meta.ferryLabel || "Tàu cao tốc",
        url: meta.ferryUrl
      });
    }

    if (meta.hasTrain) {
      links.push({
        icon: "🚂",
        label: `Tàu hỏa DSVN (${fmtDDMM(startIso)})`,
        url: "https://dsvn.vn/"
      });
    }

    const trip = getTargetBudgetTrip();
    const tripMatchesDest = trip && detectDestId(`${trip.destination || ""} ${trip.name || ""}`) === item.id;
    const hasHomeCoords = tripMatchesDest && typeof trip.homestayLat === "number" && typeof trip.homestayLng === "number";
    const mapLat = hasHomeCoords ? trip.homestayLat : meta.lat;
    const mapLng = hasHomeCoords ? trip.homestayLng : meta.lng;
    const homeAddr = tripMatchesDest && trip.homestayAddress ? trip.homestayAddress.trim() : "";
    const areaHint = homeAddr ? `gần ${homeAddr}` : item.name;
    const areaTag = homeAddr ? "quanh Homestay" : item.name;

    links.push({
      icon: "🍜",
      label: `Soi Menu & giá quán ăn ${areaTag} (Maps)`,
      url: `https://www.google.com/maps/search/${encodeURIComponent(`quán ăn ngon menu ${areaHint}`)}/@${mapLat.toFixed(5)},${mapLng.toFixed(5)},15z`
    });

    links.push({
      icon: "🏡",
      label: `Review & giá Homestay ${areaTag} (Maps)`,
      url: `https://www.google.com/maps/search/${encodeURIComponent(`homestay ${areaHint}`)}/@${mapLat.toFixed(5)},${mapLng.toFixed(5)},14z`
    });

    return { links, hasHomeLock: Boolean(homeAddr || hasHomeCoords) };
  }

  // =========================================================
  // 2. LƯU TRỮ & ĐỒNG BỘ 2 MÁY QUA FIRESTORE
  // =========================================================

  function loadLocalData() {
    try {
      const p = JSON.parse(localStorage.getItem(LOCAL_CATALOG_KEY) || "null");
      if (p && typeof p === "object") {
        Object.keys(DEFAULT_PRICES).forEach((k) => {
          if (p[k]) PriceState.prices[k] = { ...DEFAULT_PRICES[k], ...p[k] };
        });
      }
      const m = JSON.parse(localStorage.getItem(LOCAL_META_KEY) || "null");
      if (m && typeof m === "object") {
        PriceState.meta = { ...PriceState.meta, ...m };
      }
    } catch (e) {}
  }

  async function saveCatalogEverywhere(sourceLabel = "Rà giá thực tế") {
    PriceState.meta.lastUpdatedAt = Date.now();
    PriceState.meta.lastSource = sourceLabel;

    try {
      localStorage.setItem(LOCAL_CATALOG_KEY, JSON.stringify(PriceState.prices));
      localStorage.setItem(LOCAL_META_KEY, JSON.stringify(PriceState.meta));
    } catch (e) {}

    if (typeof auth !== "undefined" && auth && auth.currentUser && typeof db !== "undefined" && db && navigator.onLine) {
      try {
        await db.collection("settings").doc("priceCatalog").set(
          {
            prices: PriceState.prices,
            config: {
              lastUpdatedAt: PriceState.meta.lastUpdatedAt,
              lastSource: PriceState.meta.lastSource
            },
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
            if (d.config.lastUpdatedAt) PriceState.meta.lastUpdatedAt = d.config.lastUpdatedAt;
            if (d.config.lastSource) PriceState.meta.lastSource = d.config.lastSource;
            try { localStorage.setItem(LOCAL_META_KEY, JSON.stringify(PriceState.meta)); } catch (e) {}
          }
          renderPriceWidget();
        }
      },
      () => {}
    );
  }

  // =========================================================
  // 3. ĐỐI CHIẾU THỰC CHI (ĐỌC ĐÚNG budget.js: actual / estimated)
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

    PriceState.actualBreakdown = { est, act, count: docs.length, days, nights };
  }

  // =========================================================
  // 4. CSS & GIAO DIỆN 2 TAB GỌN SẠCH (TƯƠNG THÍCH DARK MODE)
  // =========================================================

  function injectPriceStyles() {
    if (document.getElementById("price-sync-v3-styles")) return;
    const style = document.createElement("style");
    style.id = "price-sync-v3-styles";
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

      .ps-body { margin-top: 14px; padding-top: 14px; border-top: 1px dashed #c6e0fb; display: flex; flex-direction: column; gap: 12px; }

      .ps-subtabs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; background: #eaf4fe; padding: 4px; border-radius: 12px; border: 1px solid #d1e6fb; }
      .ps-subtab { border: none; background: transparent; color: #476686; font-family: 'Nunito', sans-serif; font-size: 0.82rem; font-weight: 800; padding: 8px 10px; border-radius: 9px; cursor: pointer; }
      .ps-subtab.active { background: linear-gradient(135deg, #1d84ec, #48a7ff); color: #ffffff; }

      .ps-controls-grid {
        display: grid;
        grid-template-columns: 1.2fr 1fr 1fr 0.9fr;
        gap: 9px;
        align-items: end;
      }

      .ps-field { display: flex; flex-direction: column; gap: 4px; }
      .ps-field.span-2 { grid-column: 1 / -1; }
      .ps-field label { font-size: 0.75rem; font-weight: 800; color: #244b75; }
      .ps-field input, .ps-field select {
        width: 100%; padding: 8px 10px; border-radius: 10px; border: 1.5px solid #d2e6fa;
        background: #ffffff; font-family: 'Nunito', sans-serif; font-size: 0.83rem; font-weight: 700; color: #0f2f54; box-sizing: border-box;
      }

      .ps-live-box {
        padding: 12px 14px;
        border-radius: 13px;
        background: #eef6ff;
        border: 1.5px dashed #8bc3fb;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .ps-live-head {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
        font-size: 0.8rem; font-weight: 800; color: #104985;
      }
      .ps-sync-trip-btn {
        border: 1px solid #9dc9fa; background: #ffffff; color: #145da6;
        border-radius: 999px; padding: 3px 10px; font-family: 'Nunito', sans-serif;
        font-size: 0.73rem; font-weight: 800; cursor: pointer;
      }
      .ps-sync-trip-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }

      .ps-live-links { display: flex; flex-wrap: wrap; gap: 7px; }
      .ps-live-btn {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 7px 12px; border-radius: 999px;
        background: #ffffff; border: 1.5px solid #b8dafc;
        color: #124c8a; font-family: 'Nunito', sans-serif;
        font-size: 0.78rem; font-weight: 800; text-decoration: none;
        transition: all 0.15s ease;
      }
      .ps-live-btn:hover { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }
      .ps-live-btn.accent { background: linear-gradient(135deg, #1d84ec, #48a7ff); border-color: #176fd0; color: #ffffff; }
      .ps-live-btn.accent:hover { filter: brightness(1.06); }

      .ps-edit-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }

      .ps-summary-box {
        padding: 12px 14px; border-radius: 13px; background: #ffffff; border: 1.5px solid #cfe5fc;
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      }
      .ps-total-num { font-family: 'Quicksand', sans-serif; font-size: 1.25rem; font-weight: 700; color: #176fd0; }
      .ps-cap-pill { padding: 4px 10px; border-radius: 999px; font-size: 0.77rem; font-weight: 800; }
      .ps-cap-pill.ok { background: #dcfce7; color: #15803d; }
      .ps-cap-pill.over { background: #fee2e2; color: #b91c1c; }

      .ps-table-wrap { overflow-x: auto; }
      .ps-compare-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; background: #fff; border-radius: 11px; overflow: hidden; border: 1px solid #d7e8fb; }
      .ps-compare-table th, .ps-compare-table td { padding: 8px 10px; border-bottom: 1px solid #e6f0fb; text-align: left; }
      .ps-compare-table th { background: #edf6ff; color: #124a87; font-weight: 800; white-space: nowrap; }
      .ps-compare-table td:nth-child(n+2), .ps-compare-table th:nth-child(n+2) { text-align: right; white-space: nowrap; }
      .ps-compare-table td:nth-child(n+2) { font-weight: 700; }

      .ps-note { font-size: 0.77rem; color: #52708f; line-height: 1.48; }

      @media (max-width: 820px) {
        .ps-controls-grid { grid-template-columns: 1fr 1fr; }
      }
      @media (max-width: 640px) {
        .ps-controls-grid, .ps-edit-grid, .ps-subtabs { grid-template-columns: 1fr; }
      }

      /* Dark Mode */
      html.dark-mode #ps-card { background: #182b47 !important; border-color: #29466e !important; color: #e2eeff !important; }
      html.dark-mode .ps-title, html.dark-mode .ps-live-head { color: #f0f7ff !important; }
      html.dark-mode .ps-sub, html.dark-mode .ps-note { color: #a6bdd6 !important; }
      html.dark-mode .ps-subtabs { background: #132238 !important; border-color: #264166 !important; }
      html.dark-mode .ps-subtab:not(.active) { color: #a6bdd6 !important; }
      html.dark-mode .ps-live-box { background: #13243d !important; border-color: #2d4f7c !important; }
      html.dark-mode .ps-live-btn:not(.accent), html.dark-mode .ps-sync-trip-btn {
        background: #1b3152 !important; border-color: #2e4d78 !important; color: #dbeafe !important;
      }
      html.dark-mode .ps-summary-box, html.dark-mode .ps-compare-table { background: #132238 !important; border-color: #264166 !important; color: #e2eeff !important; }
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
    syncDatesFromActiveTrip(false);
    renderPriceWidget();
  }

  function renderPriceWidget() {
    const card = document.getElementById("ps-card");
    if (!card) return;

    syncDatesFromActiveTrip(false);
    const meta = PriceState.meta;
    const ageDays = daysSince(meta.lastUpdatedAt);
    const totalProvinces = Object.keys(PriceState.prices).length;

    const badgeHtml = !meta.lastUpdatedAt
      ? `<span class="ps-badge stale">Chưa rà giá thực tế</span>`
      : ageDays >= 7
        ? `<span class="ps-badge stale">⚠️ Đã ${ageDays} ngày chưa rà lại</span>`
        : `<span class="ps-badge fresh">✓ Đã rà (${ageDays === 0 ? "hôm nay" : `${ageDays} ngày trước`})</span>`;

    let bodyHtml = "";

    if (PriceState.expanded) {
      const item = PriceState.prices[PriceState.selectedDestId] || PriceState.prices.dalat;
      const daysVal = getActiveDaysCount();
      const calc = computeTotalForItem(item, daysVal);
      const diffCap = PriceState.targetCap - calc.total;

      let innerTabHtml = "";

      if (PriceState.activeSubTab === "catalog") {
        const destOpts = Object.values(PriceState.prices)
          .map((p) => `<option value="${esc(p.id)}" ${p.id === item.id ? "selected" : ""}>${esc(p.name)}</option>`)
          .join("");

        const live = buildLiveLookupLinks(item);
        const activeTrip = getTargetBudgetTrip();

        innerTabHtml = `
          <div class="ps-controls-grid">
            <div class="ps-field">
              <label for="ps-dest-sel">Điểm đến</label>
              <select id="ps-dest-sel">${destOpts}</select>
            </div>
            <div class="ps-field">
              <label for="ps-start-date">Ngày đi (tự theo lịch trình)</label>
              <input type="date" id="ps-start-date" value="${esc(PriceState.startDate)}">
            </div>
            <div class="ps-field">
              <label for="ps-end-date">Ngày về (${calc.days}N${calc.nights}Đ)</label>
              <input type="date" id="ps-end-date" value="${esc(PriceState.endDate)}">
            </div>
            <div class="ps-field">
              <label for="ps-cap-input">Mốc ngân sách (đ)</label>
              <input type="number" id="ps-cap-input" value="${PriceState.targetCap}" step="500000" min="500000">
            </div>
          </div>

          <div class="ps-live-box">
            <div class="ps-live-head">
              <span>🔍 Tra giá trực tiếp ngày <strong>${fmtDDMM(PriceState.startDate)} → ${fmtDDMM(PriceState.endDate)}</strong> (2 người · ${esc(item.name)})</span>
              ${activeTrip ? `<button type="button" id="ps-sync-trip-dates" class="ps-sync-trip-btn">📅 Lấy ngày từ "${esc(activeTrip.name)}"</button>` : ""}
            </div>
            <div class="ps-live-links">
              ${live.links
                .map(
                  (lk) => `<a class="ps-live-btn ${lk.accent ? "accent" : ""}" href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer"><span>${lk.icon}</span><span>${esc(lk.label)}</span></a>`
                )
                .join("")}
            </div>
            <div class="ps-note">
              ${live.hasHomeLock ? "🎯 Link Maps đang khóa đúng khu vực Homestay bạn đã lưu — bấm vào để xem ảnh menu quán ăn & giá phòng trong mục Đánh giá." : "💡 Bấm mở trang giá thật cho đúng khung ngày đi ở trên, xem xong điền con số thực tế vào các ô dưới đây rồi bấm Lưu để đồng bộ 2 máy."}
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
            <div class="ps-field span-2" style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary btn-sm">💾 Lưu giá mới (tự đồng bộ 2 máy)</button>
            </div>
          </form>
        `;
      } else {
        const ab = PriceState.actualBreakdown;
        if (!ab || ab.count === 0) {
          innerTabHtml = `
            <div class="ps-note">
              Chuyến <strong>${esc(PriceState.actualTripName || "hiện tại")}</strong> chưa có khoản chi nào trong Tab Chi phí để đối chiếu.
              Khi bạn ghi chi tiêu ở bên dưới (hoặc đổi chuyến ở ô lọc chuyến đi), bảng này sẽ tự tổng hợp ngay.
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
      }

      bodyHtml = `
        <div class="ps-body">
          <div class="ps-subtabs">
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "catalog" ? "active" : ""}" data-ps-tab="catalog">💰 Bảng giá &amp; Tra giá theo ngày (${totalProvinces} tỉnh)</button>
            <button type="button" class="ps-subtab ${PriceState.activeSubTab === "actual" ? "active" : ""}" data-ps-tab="actual">📈 Đối chiếu thực chi</button>
          </div>
          ${innerTabHtml}
        </div>
      `;
    }

    card.innerHTML = `
      <div class="ps-head">
        <div class="ps-head-left">
          <div class="ps-title">📊 Tra giá theo ngày &amp; Bảng giá chuẩn ${badgeHtml}</div>
          <div class="ps-sub">Cập nhật gần nhất: ${fmtDateTime(meta.lastUpdatedAt)} · Nguồn: ${esc(meta.lastSource || "Mặc định")}</div>
        </div>
        <button type="button" id="ps-toggle-btn" class="btn btn-primary btn-sm">
          ${PriceState.expanded ? "Thu gọn ▲" : "Mở bảng tra giá ▼"}
        </button>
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
        if (PriceState.expanded) {
          syncDatesFromActiveTrip(false);
          if (PriceState.activeSubTab === "actual") await loadActualExpensesForActiveTrip();
        }
        renderPriceWidget();
        return;
      }

      if (e.target.closest("#ps-sync-trip-dates")) {
        syncDatesFromActiveTrip(true);
        renderPriceWidget();
        toast(`Đã nạp đúng ngày ${fmtDDMM(PriceState.startDate)} → ${fmtDDMM(PriceState.endDate)} từ chuyến đi! 📅`, "success");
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
      }
    });

    card.addEventListener("change", (e) => {
      if (e.target && e.target.id === "ps-dest-sel") {
        PriceState.selectedDestId = e.target.value;
        renderPriceWidget();
      } else if (e.target && e.target.id === "ps-start-date") {
        const val = e.target.value;
        if (!val) return;
        const prevDays = getActiveDaysCount();
        PriceState.startDate = val;
        if (!PriceState.endDate || PriceState.endDate < val) {
          PriceState.endDate = addDaysToIso(val, Math.max(1, prevDays - 1));
        }
        renderPriceWidget();
      } else if (e.target && e.target.id === "ps-end-date") {
        const val = e.target.value;
        if (!val) return;
        PriceState.endDate = val < PriceState.startDate ? PriceState.startDate : val;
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
        item.days = getActiveDaysCount();
        item.transport2 = Math.max(0, Number(document.getElementById("ps-in-transport").value) || 0);
        item.roomPerNight = Math.max(0, Number(document.getElementById("ps-in-room").value) || 0);
        item.bikePerDay = Math.max(0, Number(document.getElementById("ps-in-bike").value) || 0);
        item.foodPerDay = Math.max(0, Number(document.getElementById("ps-in-food").value) || 0);
        item.tickets2 = Math.max(0, Number(document.getElementById("ps-in-tickets").value) || 0);
        item.note = (document.getElementById("ps-in-note").value || "").trim();
        await saveCatalogEverywhere(`Rà giá ${item.name} (${fmtDDMM(PriceState.startDate)}–${fmtDDMM(PriceState.endDate)})`);
        renderPriceWidget();
        toast(`Đã lưu bảng giá ${item.name} mới lên Firebase (đồng bộ 2 máy)! 💰`, "success");
      }
    });
  }

  function installBudgetSyncHooks() {
    if (typeof window.renderBudgetView === "function" && !window._priceSyncBudgetWrapped) {
      window._priceSyncBudgetWrapped = true;
      const _orig = window.renderBudgetView;
      window.renderBudgetView = function () {
        _orig();
        syncDatesFromActiveTrip(false);
        if (PriceState.expanded && PriceState.activeSubTab === "actual") {
          loadActualExpensesForActiveTrip().then(() => renderPriceWidget());
        } else if (PriceState.expanded) {
          renderPriceWidget();
        }
      };
    }

    document.getElementById("budget-trip-select")?.addEventListener("change", () => {
      syncDatesFromActiveTrip(true);
      if (PriceState.expanded && PriceState.activeSubTab === "actual") {
        loadActualExpensesForActiveTrip().then(() => renderPriceWidget());
      } else {
        renderPriceWidget();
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
