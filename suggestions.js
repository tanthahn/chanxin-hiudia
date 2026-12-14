// =========================================================
// CẢI TIẾN V3: GỢI Ý LỊCH TRÌNH THỰC TẾ & GIAO DIỆN OCEAN MỚI
// - Tự đọc dữ liệu từ travel-data-1.js & travel-data-2.js
// - Ngày 1: Đến nơi sáng sớm (từ TP.HCM), gửi đồ, Nhận phòng 14h, tối dạo phố
// - Ngày giữa: Gói trọn ngày điểm lớn (VinWonders, Bà Nà...) + né đông cuối tuần
// - Ngày cuối: Trả phòng 12h + chuyển đổi Về trưa (12h) / Về chiều (16h–17h)
// =========================================================

const WEEKDAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const WEEKDAY_FULL = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

const ITEM_TYPE_META = {
  checkin: { label: "Di chuyển · Nhận phòng", icon: "fa-suitcase-rolling", cls: "st-logistics" },
  checkout: { label: "Trả phòng · Về nhà", icon: "fa-plane-departure", cls: "st-logistics" },
  food: { label: "Ăn uống · Cà phê", icon: "fa-utensils", cls: "st-food" },
  play: { label: "Tham quan · Khám phá", icon: "fa-compass", cls: "st-play" },
  fullday: { label: "Trọn ngày điểm lớn", icon: "fa-ticket", cls: "st-fullday" },
  night: { label: "Dạo phố · Ăn tối", icon: "fa-moon", cls: "st-night" }
};

const SuggestState = {
  mode: "itinerary", // "itinerary" | "places"
  selectedDestId: "nhatrang",
  tripDays: [],
  selectedDayIndex: 0,
  departureTiming: "afternoon", // "noon" | "afternoon"
  dayPlans: [] // [{ dayIndex, dateStr, dow, isWeekend, role, themeIdx, fullDayOptions }]
};

// =========================================================
// 1. GIAO DIỆN OCEAN MỚI (TÍCH HỢP SẴN, KHÔNG LO CACHE CSS)
// =========================================================

function injectSuggestStyles() {
  if (document.getElementById("suggest-v3-styles")) return;
  const style = document.createElement("style");
  style.id = "suggest-v3-styles";
  style.textContent = `
    #suggest-modal .modal-box.modal-lg {
      max-width: 720px;
      padding: 22px 24px;
    }

    #suggest-modal .suggest-controls.single-col {
      display: grid;
      grid-template-columns: 1fr;
      margin-bottom: 14px;
    }

    /* Thanh chọn từng ngày (bo tròn, có màu Ngày thường / Cuối tuần) */
    #suggest-modal .sv3-day-tabs {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding: 2px 2px 10px;
      margin-bottom: 12px;
      scrollbar-width: thin;
    }

    #suggest-modal .sv3-day-tab {
      flex: 0 0 auto;
      min-width: 148px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 10px 14px;
      border-radius: 14px;
      border: 1.5px solid #d4e8fb;
      background: #f8fcff;
      color: #123458;
      font-family: 'Nunito', sans-serif;
      text-align: left;
      cursor: pointer;
      transition: transform 0.16s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
    }

    #suggest-modal .sv3-day-tab:hover {
      transform: translateY(-2px);
      border-color: #6ab4f7;
      box-shadow: 0 6px 14px rgba(43, 140, 238, 0.12);
    }

    #suggest-modal .sv3-day-tab.is-weekend {
      background: #fffcf2;
      border-color: #f6d58e;
    }

    #suggest-modal .sv3-day-tab.active {
      background: linear-gradient(135deg, #1d84ec 0%, #48a7ff 100%);
      border-color: #176fd0;
      color: #ffffff;
      box-shadow: 0 8px 18px rgba(29, 132, 236, 0.28);
      transform: translateY(-1px);
    }

    #suggest-modal .sv3-tab-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }

    #suggest-modal .sv3-tab-day {
      font-family: 'Quicksand', sans-serif;
      font-size: 0.94rem;
      font-weight: 700;
      white-space: nowrap;
    }

    #suggest-modal .sv3-wk-chip {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      white-space: nowrap;
      background: #e3f2ff;
      color: #1462b8;
    }

    #suggest-modal .sv3-day-tab.is-weekend .sv3-wk-chip {
      background: #fef0c7;
      color: #b54708;
    }

    #suggest-modal .sv3-day-tab.active .sv3-wk-chip {
      background: rgba(255, 255, 255, 0.22);
      color: #ffffff;
    }

    #suggest-modal .sv3-tab-role {
      font-size: 0.78rem;
      font-weight: 700;
      color: #547292;
      display: flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }

    #suggest-modal .sv3-day-tab.active .sv3-tab-role {
      color: rgba(255, 255, 255, 0.92);
    }

    /* Thẻ tóm tắt ngày đang chọn */
    #suggest-modal .sv3-day-hero {
      border-radius: 16px;
      padding: 14px 16px;
      margin-bottom: 12px;
      background: linear-gradient(135deg, #eef7ff 0%, #f7fbff 100%);
      border: 1.5px solid #cde5fd;
    }

    #suggest-modal .sv3-day-hero.weekend-hero {
      background: linear-gradient(135deg, #fffaf0 0%, #fffdf7 100%);
      border-color: #f7dc9b;
    }

    #suggest-modal .sv3-hero-badges {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }

    #suggest-modal .sv3-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 800;
    }

    #suggest-modal .sv3-badge.weekday {
      background: #dbeeff;
      color: #0e5cad;
    }

    #suggest-modal .sv3-badge.weekend {
      background: #fef0c7;
      color: #b54708;
    }

    #suggest-modal .sv3-badge.role {
      background: #ffffff;
      color: #1d4ed8;
      border: 1px solid #c7dfff;
    }

    #suggest-modal .sv3-badge.ticket {
      background: #ffe4e6;
      color: #be123c;
    }

    #suggest-modal .sv3-badge.chill {
      background: #dcfce7;
      color: #15803d;
    }

    #suggest-modal .sv3-hero-title {
      font-family: 'Quicksand', sans-serif;
      font-size: 1.04rem;
      font-weight: 700;
      color: #0f2f54;
      margin: 0 0 4px;
      line-height: 1.35;
    }

    #suggest-modal .sv3-hero-desc {
      font-size: 0.85rem;
      color: #476482;
      margin: 0 0 12px;
      line-height: 1.48;
    }

    #suggest-modal .sv3-hero-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* Cụm chọn chủ đề ngày giữa & chọn giờ về ngày cuối */
    #suggest-modal .sv3-switcher {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      background: rgba(255, 255, 255, 0.85);
      padding: 4px;
      border-radius: 999px;
      border: 1px solid #d5e7fa;
    }

    #suggest-modal .sv3-switch-btn {
      border: none;
      background: transparent;
      color: #35587a;
      font-family: 'Nunito', sans-serif;
      font-size: 0.8rem;
      font-weight: 800;
      padding: 6px 12px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: all 0.18s ease;
    }

    #suggest-modal .sv3-switch-btn:hover {
      background: #eaf4ff;
      color: #176fd0;
    }

    #suggest-modal .sv3-switch-btn.active {
      background: #2185ea;
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(33, 133, 234, 0.25);
    }

    /* Danh sách dòng thời gian (Timeline) */
    #suggest-modal .suggest-items-list {
      max-height: 44vh;
      overflow-y: auto;
      padding: 4px 6px 4px 2px;
      margin-bottom: 14px;
    }

    #suggest-modal .sv3-timeline {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-left: 18px;
    }

    #suggest-modal .sv3-timeline::before {
      content: "";
      position: absolute;
      left: 6px;
      top: 14px;
      bottom: 14px;
      width: 2px;
      background: linear-gradient(180deg, #62b1fb 0%, #cfe6fd 100%);
      border-radius: 999px;
    }

    #suggest-modal .sv3-item {
      position: relative;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid #dcebfa;
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(18, 52, 88, 0.04);
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    #suggest-modal .sv3-item:hover {
      border-color: #8cc5fa;
      box-shadow: 0 4px 12px rgba(43, 140, 238, 0.1);
    }

    #suggest-modal .sv3-item::before {
      content: "";
      position: absolute;
      left: -17px;
      top: 17px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #2b8cee;
      border: 2px solid #ffffff;
      box-shadow: 0 0 0 2px #9fd0ff;
    }

    #suggest-modal .sv3-item.is-added {
      background: #f5f9fd;
      opacity: 0.78;
    }

    #suggest-modal .sv3-item-body {
      flex: 1;
      min-width: 0;
    }

    #suggest-modal .sv3-item-meta {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
      margin-bottom: 5px;
    }

    #suggest-modal .sv3-time-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: 999px;
      background: #e6f2ff;
      color: #1361b5;
      font-size: 0.78rem;
      font-weight: 800;
    }

    #suggest-modal .sv3-type-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.73rem;
      font-weight: 800;
    }

    #suggest-modal .sv3-type-tag.st-logistics { background: #e0f2fe; color: #0369a1; }
    #suggest-modal .sv3-type-tag.st-food { background: #fef3c7; color: #b45309; }
    #suggest-modal .sv3-type-tag.st-play { background: #d1fae5; color: #047857; }
    #suggest-modal .sv3-type-tag.st-fullday { background: #ffe4e6; color: #be123c; }
    #suggest-modal .sv3-type-tag.st-night { background: #ede9fe; color: #6d28d9; }

    #suggest-modal .sv3-item-title {
      font-family: 'Quicksand', sans-serif;
      font-size: 0.98rem;
      font-weight: 700;
      color: #0f2f54;
      margin-bottom: 3px;
      line-height: 1.35;
    }

    #suggest-modal .sv3-item-loc {
      font-size: 0.82rem;
      font-weight: 700;
      color: #2176cc;
      margin-bottom: 3px;
    }

    #suggest-modal .sv3-item-note {
      font-size: 0.83rem;
      color: #5b738c;
      line-height: 1.45;
    }

    #suggest-modal .sv3-add-btn {
      flex-shrink: 0;
      align-self: center;
    }

    @media (max-width: 768px) {
      #suggest-modal .modal-box.modal-lg {
        padding: 16px;
      }

      #suggest-modal .sv3-item {
        flex-direction: column;
        align-items: stretch;
      }

      #suggest-modal .sv3-add-btn {
        width: 100%;
        align-self: stretch;
      }

      #suggest-modal .sv3-hero-footer {
        flex-direction: column;
        align-items: stretch;
      }

      #suggest-modal .sv3-switcher {
        justify-content: center;
        border-radius: 12px;
      }
    }
  `;
  document.head.appendChild(style);
}

// =========================================================
// 2. TIỆN ÍCH NHẬN DIỆN TỈNH THÀNH & NGÀY
// =========================================================

function getTravelGuides() {
  return Array.isArray(window.VN_TRAVEL_GUIDES) ? window.VN_TRAVEL_GUIDES : [];
}

function normalizeVNText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function safeParseDate(dateStr) {
  if (typeof parseDateStr === "function") {
    const parsed = parseDateStr(dateStr);
    if (parsed) return parsed;
  }
  const parts = String(dateStr || "").split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return new Date();
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function findGuideByDestination(destText) {
  const guides = getTravelGuides();
  const norm = normalizeVNText(destText);
  if (!norm || guides.length === 0) return null;
  return (
    guides.find((g) => {
      if (normalizeVNText(g.name) === norm) return true;
      return (g.keywords || []).some((kw) => norm.includes(kw));
    }) || null
  );
}

function getGuideById(id) {
  const guides = getTravelGuides();
  return guides.find((g) => g.id === id) || guides[0] || null;
}

function isActivityAlreadyInTrip(title) {
  const normTarget = normalizeVNText(title);
  return (AppState.activities || []).some(
    (a) => normalizeVNText(a.title) === normTarget
  );
}

function isPlaceAlreadySaved(placeName, shortDest) {
  const normBase = normalizeVNText(placeName);
  const normFull = normalizeVNText(`${placeName} (${shortDest})`);
  if (typeof PlacesState === "undefined" || !PlacesState.places) return false;
  return PlacesState.places.some((p) => {
    const n = normalizeVNText(p.name);
    return n === normBase || n === normFull;
  });
}

// =========================================================
// 3. BỘ MÁY XẾP LỊCH THỰC TẾ THEO VAI TRÒ NGÀY
// =========================================================

function buildRealisticTripPlan(guide, tripDays) {
  if (!guide || !Array.isArray(tripDays) || tripDays.length === 0) return [];

  const totalDays = tripDays.length;
  const fullDaysPool = guide.fullDays || [];

  const plans = tripDays.map((dateStr, idx) => {
    const d = safeParseDate(dateStr);
    const dow = d.getDay(); // 0=CN, 6=T7
    const isWeekend = dow === 0 || dow === 6;

    let role = "middle";
    if (totalDays === 1) {
      role = "single";
    } else if (idx === 0) {
      role = "arrival";
    } else if (idx === totalDays - 1) {
      role = "departure";
    }

    return {
      dayIndex: idx,
      dateStr,
      dow,
      isWeekend,
      role,
      themeIdx: 0
    };
  });

  // Phân bổ chủ đề cho các ngày giữa (hoặc chuyến đi 1 ngày) sao cho:
  // 1) Không trùng chủ đề giữa các ngày
  // 2) Ngày thường (T2–T6) ưu tiên gói vé lớn / điểm hot (như VinWonders, Bà Nà)
  // 3) Cuối tuần (T7, CN) ưu tiên gói thoáng / chill né đông
  const middlePlans = plans.filter((p) => p.role === "middle" || p.role === "single");
  const usedThemeIndices = new Set();

  function scoreThemeForDay(theme, isWeekend) {
    let score = 0;
    if (isWeekend) {
      if (theme.crowd === "low") score += 50;
      else if (theme.crowd === "medium") score += 25;
      else if (theme.crowd === "high") score -= 15;
      if (theme.hasCityEvening) score += 10;
    } else {
      if (theme.isFullDayTicket) score += 45;
      if (theme.crowd === "high") score += 30;
      else if (theme.crowd === "medium") score += 15;
      else if (theme.crowd === "low") score += 5;
    }
    return score;
  }

  // Xếp ưu tiên cho các ngày cuối tuần trước để chắc chắn lấy được gói né đông,
  // sau đó xếp các ngày thường để lấy gói điểm lớn/vé cả ngày
  const orderedMiddle = [...middlePlans].sort((a, b) => {
    if (a.isWeekend !== b.isWeekend) return a.isWeekend ? -1 : 1;
    return a.dayIndex - b.dayIndex;
  });

  orderedMiddle.forEach((dayPlan) => {
    if (fullDaysPool.length === 0) {
      dayPlan.themeIdx = -1;
      return;
    }

    const candidates = fullDaysPool
      .map((theme, idx) => ({ theme, idx }))
      .filter((c) => !usedThemeIndices.has(c.idx));

    if (candidates.length > 0) {
      candidates.sort(
        (a, b) =>
          scoreThemeForDay(b.theme, dayPlan.isWeekend) -
          scoreThemeForDay(a.theme, dayPlan.isWeekend)
      );
      dayPlan.themeIdx = candidates[0].idx;
      usedThemeIndices.add(candidates[0].idx);
    } else {
      // Nếu chuyến đi dài hơn số gói chủ đề có sẵn, cho phép chọn xoay vòng tự do
      dayPlan.themeIdx = dayPlan.dayIndex % fullDaysPool.length;
    }
  });

  return plans;
}

function getResolvedDayContent(guide, dayPlan) {
  if (!guide || !dayPlan) {
    return { roleTag: "", title: "", summary: "", items: [], badgeType: null };
  }

  if (dayPlan.role === "arrival") {
    return {
      roleTag: "Ngày đến · Nhận phòng 14h",
      roleIcon: "fa-suitcase-rolling",
      title: guide.arrival.title,
      summary: guide.arrival.summary,
      items: guide.arrival.items || [],
      badgeType: null
    };
  }

  if (dayPlan.role === "departure") {
    const dep = guide.departure || { morning: [], leaveNoon: [], leaveAfternoon: [] };
    const isAfternoon = SuggestState.departureTiming === "afternoon";
    const tailItems = isAfternoon ? dep.leaveAfternoon || [] : dep.leaveNoon || [];
    return {
      roleTag: "Ngày về · Trả phòng 12h",
      roleIcon: "fa-plane-departure",
      title: isAfternoon
        ? "Ngày về · Trả phòng 12h, gửi đồ dạo nhẹ & về chiều (16h–17h)"
        : "Ngày về · Mua đặc sản, Trả phòng 12h & xuất phát về ngay",
      summary: isAfternoon
        ? "Buổi sáng mua quà gọn gàng, 12h trả phòng gửi vali tại lễ tân rồi ăn trưa, ngồi quán máy lạnh thư giãn chờ chuyến 16h–17h."
        : "Buổi sáng nhẹ nhàng gần trung tâm, mua đặc sản rồi trả phòng trước 12h00 để ăn trưa gọn và khởi hành về TP.HCM.",
      items: [...(dep.morning || []), ...tailItems],
      badgeType: null
    };
  }

  // Ngày giữa (hoặc chuyến đi 1 ngày)
  const fullDaysPool = guide.fullDays || [];
  const chosen = fullDaysPool[dayPlan.themeIdx] || fullDaysPool[0];
  if (!chosen) {
    return { roleTag: "Khám phá tự do", roleIcon: "fa-compass", title: guide.name, summary: "", items: [] };
  }

  let crowdNote = "";
  if (dayPlan.isWeekend) {
    crowdNote =
      chosen.crowd === "low"
        ? "Cuối tuần dễ đông — đang chọn gói thoáng/chill để hai đứa tránh chen chúc."
        : chosen.crowd === "high"
          ? "Lưu ý: Hôm nay là cuối tuần, điểm lớn sẽ đông hơn ngày thường — nên đi đúng giờ sáng sớm và đặt vé online trước."
          : "Lịch trình cân bằng cho ngày cuối tuần, kết hợp buổi tối dạo phố ăn uống.";
  } else {
    crowdNote =
      chosen.isFullDayTicket || chosen.crowd === "high"
        ? "Hôm nay là ngày thường (vắng khách hơn T7/CN) — rất lý tưởng để đi trọn gói điểm lớn không phải xếp hàng lâu."
        : "Ngày thường thong thả — bạn có thể giữ gói này hoặc bấm đổi sang gói điểm lớn ngay bên dưới.";
  }

  return {
    roleTag: chosen.isFullDayTicket ? "Trọn ngày điểm lớn" : "Khám phá & Dạo phố tối",
    roleIcon: chosen.isFullDayTicket ? "fa-ticket" : "fa-compass",
    title: chosen.title,
    summary: `${chosen.summary} ${crowdNote}`,
    items: chosen.items || [],
    isFullDayTicket: Boolean(chosen.isFullDayTicket),
    crowd: chosen.crowd,
    hasCityEvening: Boolean(chosen.hasCityEvening)
  };
}

// =========================================================
// 4. CHỌN TRỰC TIẾP TỈNH THÀNH TRONG FORM CHUYẾN ĐI
// =========================================================

function setupTripDestinationPicker() {
  const destInput = document.getElementById("trip-destination");
  if (!destInput || document.getElementById("trip-destination-preset")) return;

  const guides = getTravelGuides();
  const select = document.createElement("select");
  select.id = "trip-destination-preset";
  select.className = "dest-preset-select";
  select.setAttribute("aria-label", "Chọn nhanh tỉnh thành");

  select.innerHTML = [
    `<option value="">-- Chọn nhanh tỉnh thành / điểm du lịch --</option>`,
    ...guides.map(
      (g) => `<option value="${escapeHtml(g.name)}">${escapeHtml(g.name)}</option>`
    ),
    `<option value="__OTHER__">Khác (tự nhập ở ô bên dưới)...</option>`
  ].join("");

  destInput.parentNode.insertBefore(select, destInput);

  select.addEventListener("change", () => {
    if (select.value === "__OTHER__") {
      destInput.value = "";
      destInput.focus();
    } else if (select.value) {
      destInput.value = select.value;
    }
  });

  destInput.addEventListener("input", () => {
    const matched = guides.find((g) => g.name === destInput.value.trim());
    if (matched) {
      select.value = matched.name;
    } else if (destInput.value.trim() !== "") {
      select.value = "__OTHER__";
    } else {
      select.value = "";
    }
  });
}

function syncTripDestinationPickerValue() {
  const destInput = document.getElementById("trip-destination");
  const select = document.getElementById("trip-destination-preset");
  if (!destInput || !select) return;

  const guides = getTravelGuides();
  const val = destInput.value.trim();
  if (!val) {
    select.value = "";
    return;
  }
  const exact = guides.find((g) => g.name === val);
  if (exact) {
    select.value = exact.name;
  } else {
    const fuzzy = findGuideByDestination(val);
    select.value =
      fuzzy && normalizeVNText(fuzzy.name) === normalizeVNText(val)
        ? fuzzy.name
        : "__OTHER__";
  }
}

// =========================================================
// 5. TẠO MODAL & GẮN NÚT BẤM TRÊN GIAO DIỆN
// =========================================================

function injectSuggestModal() {
  if (document.getElementById("suggest-modal")) return;

  const guides = getTravelGuides();
  const modal = document.createElement("div");
  modal.id = "suggest-modal";
  modal.className = "modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  const destOptions = guides
    .map((g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`)
    .join("");

  modal.innerHTML = `
    <div class="modal-backdrop" data-close-suggest="true"></div>
    <div class="modal-box modal-lg">
      <div class="modal-header">
        <h3 id="suggest-modal-title"><i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý du lịch</h3>
        <button type="button" class="icon-btn" data-close-suggest="true">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="suggest-controls" id="suggest-controls-bar">
        <div class="form-group">
          <label for="suggest-dest-select">Chọn tỉnh thành / điểm đến</label>
          <select id="suggest-dest-select">${destOptions}</select>
        </div>

        <div class="form-group" id="suggest-target-group">
          <label for="suggest-target-select" id="suggest-target-label">Lưu thẻ vào</label>
          <select id="suggest-target-select"></select>
        </div>
      </div>

      <!-- Khu vực chọn ngày & tóm tắt (chỉ hiện ở chế độ Lịch trình) -->
      <div id="suggest-day-section" class="hidden">
        <div id="suggest-day-tabs" class="sv3-day-tabs"></div>
        <div id="suggest-day-hero"></div>
      </div>

      <div class="suggest-quick-explore">
        <span class="explore-label"><i class="fa-solid fa-magnifying-glass"></i> Tìm quán mới trend (mở nhanh):</span>
        <div id="suggest-external-links" class="explore-links"></div>
      </div>

      <div id="suggest-items-list" class="suggest-items-list"></div>

      <div class="modal-actions">
        <button type="button" class="btn btn-soft" data-close-suggest="true">Đóng</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-close-suggest]").forEach((el) => {
    el.addEventListener("click", () => closeModal("suggest-modal"));
  });

  document.getElementById("suggest-dest-select").addEventListener("change", (e) => {
    SuggestState.selectedDestId = e.target.value;
    if (SuggestState.mode === "itinerary") {
      rebuildPlanAndRender();
    } else {
      renderSuggestModalContent();
    }
  });

  // Chuyển tab Ngày 1 / Ngày 2 / Ngày 3...
  document.getElementById("suggest-day-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-suggest-day-idx]");
    if (!tab) return;
    SuggestState.selectedDayIndex = Number(tab.dataset.suggestDayIdx);
    renderSuggestModalContent();
  });

  // Sự kiện trong khung Hero (Đổi chủ đề ngày / Đổi giờ về 12h vs 16h–17h / Thêm cả ngày)
  document.getElementById("suggest-day-hero").addEventListener("click", (e) => {
    const depBtn = e.target.closest("[data-dep-timing]");
    if (depBtn) {
      SuggestState.departureTiming = depBtn.dataset.depTiming;
      renderSuggestModalContent();
      return;
    }

    const themeBtn = e.target.closest("[data-pick-theme-idx]");
    if (themeBtn) {
      const plan = SuggestState.dayPlans[SuggestState.selectedDayIndex];
      if (plan) {
        plan.themeIdx = Number(themeBtn.dataset.pickThemeIdx);
        renderSuggestModalContent();
      }
      return;
    }

    const addAllBtn = e.target.closest("#suggest-add-all-day-btn");
    if (addAllBtn) {
      handleAddWholeDaySuggested(addAllBtn);
    }
  });

  // Sự kiện thêm từng hoạt động / lưu từng thẻ địa điểm
  document.getElementById("suggest-items-list").addEventListener("click", (e) => {
    const addActBtn = e.target.closest("[data-add-item-idx]");
    if (addActBtn) {
      const idx = Number(addActBtn.dataset.addItemIdx);
      handleAddSuggestedActivity(idx, addActBtn);
      return;
    }

    const addPlaceBtn = e.target.closest("[data-add-suggest-place]");
    if (addPlaceBtn) {
      const idx = Number(addPlaceBtn.dataset.addSuggestPlace);
      handleAddSuggestedPlace(idx, addPlaceBtn);
    }
  });
}

function injectItinerarySuggestButton() {
  const addActBtn = document.getElementById("add-activity-btn");
  if (!addActBtn || document.getElementById("open-suggest-itinerary-btn")) return;

  const wrapper = document.createElement("div");
  wrapper.className = "timeline-action-group";
  addActBtn.parentNode.insertBefore(wrapper, addActBtn);

  const suggestBtn = document.createElement("button");
  suggestBtn.type = "button";
  suggestBtn.id = "open-suggest-itinerary-btn";
  suggestBtn.className = "btn btn-soft btn-sm";
  suggestBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý theo ngày`;
  suggestBtn.addEventListener("click", () => openSuggestModal("itinerary"));

  wrapper.appendChild(suggestBtn);
  wrapper.appendChild(addActBtn);
}

function injectPlacesSuggestButton() {
  const addPlaceBtn = document.getElementById("add-place-btn");
  if (!addPlaceBtn || document.getElementById("open-suggest-places-btn")) return;

  const suggestBtn = document.createElement("button");
  suggestBtn.type = "button";
  suggestBtn.id = "open-suggest-places-btn";
  suggestBtn.className = "btn btn-soft";
  suggestBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý ăn chơi`;
  suggestBtn.addEventListener("click", () => openSuggestModal("places"));

  addPlaceBtn.parentNode.insertBefore(suggestBtn, addPlaceBtn);
}

// =========================================================
// 6. MỞ MODAL & HIỂN THỊ GỢI Ý
// =========================================================

function openSuggestModal(mode) {
  const guides = getTravelGuides();
  if (guides.length === 0) {
    showToast("Chưa tải được dữ liệu gợi ý (kiểm tra 2 dòng travel-data trong index.html).", "error");
    return;
  }

  SuggestState.mode = mode;

  const titleEl = document.getElementById("suggest-modal-title");
  const targetGroup = document.getElementById("suggest-target-group");
  const controlsBar = document.getElementById("suggest-controls-bar");
  const targetSelect = document.getElementById("suggest-target-select");
  const destSelect = document.getElementById("suggest-dest-select");
  const daySection = document.getElementById("suggest-day-section");

  let detectedGuide = null;

  if (mode === "itinerary") {
    const trip = (AppState.trips || []).find((t) => t.id === AppState.selectedTripId);
    if (!trip) {
      showToast("Hãy chọn một chuyến đi trước nhé!", "error");
      return;
    }

    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý từng ngày — ${escapeHtml(trip.name)}`;
    targetGroup.classList.add("hidden");
    controlsBar.classList.add("single-col");
    daySection.classList.remove("hidden");

    const days = getDateRange(trip.startDate, trip.endDate);
    SuggestState.tripDays = days.length > 0 ? days : [trip.startDate];

    const matchIdx = SuggestState.tripDays.indexOf(AppState.selectedDayFilter);
    SuggestState.selectedDayIndex = matchIdx >= 0 ? matchIdx : 0;

    detectedGuide = findGuideByDestination(trip.destination) || findGuideByDestination(trip.name);
  } else {
    titleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Gợi ý quán ngon &amp; nơi đi chơi`;
    targetGroup.classList.remove("hidden");
    controlsBar.classList.remove("single-col");
    daySection.classList.add("hidden");

    const trips = AppState.trips || [];
    targetSelect.innerHTML = [
      `<option value="">Danh sách muốn đi (chưa gắn chuyến)</option>`,
      ...trips.map(
        (t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${formatDateShortVN(t.startDate)})</option>`
      )
    ].join("");

    if (
      typeof PlacesState !== "undefined" &&
      PlacesState.tripFilter &&
      PlacesState.tripFilter !== "ALL" &&
      PlacesState.tripFilter !== "WISHLIST"
    ) {
      targetSelect.value = PlacesState.tripFilter;
      const activeTrip = trips.find((t) => t.id === PlacesState.tripFilter);
      if (activeTrip) {
        detectedGuide = findGuideByDestination(activeTrip.destination) || findGuideByDestination(activeTrip.name);
      }
    } else if (AppState.selectedTripId) {
      const currentTrip = trips.find((t) => t.id === AppState.selectedTripId);
      if (currentTrip) {
        detectedGuide = findGuideByDestination(currentTrip.destination);
      }
    }
  }

  if (detectedGuide) {
    SuggestState.selectedDestId = detectedGuide.id;
  } else if (!getGuideById(SuggestState.selectedDestId)) {
    SuggestState.selectedDestId = guides[0].id;
  }
  destSelect.value = SuggestState.selectedDestId;

  if (mode === "itinerary") {
    rebuildPlanAndRender();
  } else {
    renderSuggestModalContent();
  }
  openModal("suggest-modal");
}

function rebuildPlanAndRender() {
  const guide = getGuideById(SuggestState.selectedDestId);
  SuggestState.dayPlans = buildRealisticTripPlan(guide, SuggestState.tripDays);
  if (SuggestState.selectedDayIndex >= SuggestState.dayPlans.length) {
    SuggestState.selectedDayIndex = 0;
  }
  renderSuggestModalContent();
}

function renderSuggestModalContent() {
  const guide = getGuideById(SuggestState.selectedDestId);
  if (!guide) return;

  const linksEl = document.getElementById("suggest-external-links");
  const shortName = guide.name.split(",")[0].trim();

  const mapsFoodUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("quán ăn ngon " + shortName)}`;
  const tiktokUrl = `https://www.tiktok.com/search?q=${encodeURIComponent("review ăn chơi " + shortName)}`;
  const mapsStayUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("homestay đẹp " + shortName)}`;

  linksEl.innerHTML = `
    <a href="${mapsFoodUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip">
      <i class="fa-solid fa-utensils"></i> Quán ngon trên Maps
    </a>
    <a href="${tiktokUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip tiktok">
      <i class="fa-brands fa-tiktok"></i> Review trên TikTok
    </a>
    <a href="${mapsStayUrl}" target="_blank" rel="noopener noreferrer" class="explore-chip">
      <i class="fa-solid fa-house-chimney"></i> Homestay trên Maps
    </a>
  `;

  if (SuggestState.mode === "itinerary") {
    renderItineraryDaySuggest(guide);
  } else {
    renderPlacesSuggest(guide, shortName);
  }
}

function getShortRoleLabel(dayPlan, guide) {
  if (dayPlan.role === "arrival") return { icon: "fa-suitcase-rolling", text: "Ngày đến · 14h" };
  if (dayPlan.role === "departure") return { icon: "fa-plane-departure", text: "Ngày về · 12h" };
  const theme = (guide.fullDays || [])[dayPlan.themeIdx];
  if (theme && theme.isFullDayTicket) return { icon: "fa-ticket", text: "Trọn ngày lớn" };
  return { icon: "fa-compass", text: "Khám phá & Phố tối" };
}

function renderItineraryDaySuggest(guide) {
  const tabsEl = document.getElementById("suggest-day-tabs");
  const heroEl = document.getElementById("suggest-day-hero");
  const listEl = document.getElementById("suggest-items-list");

  tabsEl.innerHTML = SuggestState.dayPlans
    .map((day, idx) => {
      const isActive = idx === SuggestState.selectedDayIndex ? "active" : "";
      const wkClass = day.isWeekend ? "is-weekend" : "is-weekday";
      const wkLabel = day.isWeekend ? "Cuối tuần" : "Ngày thường";
      const roleInfo = getShortRoleLabel(day, guide);
      return `
        <button type="button" class="sv3-day-tab ${isActive} ${wkClass}" data-suggest-day-idx="${idx}">
          <div class="sv3-tab-head">
            <span class="sv3-tab-day">Ngày ${idx + 1} · ${WEEKDAY_SHORT[day.dow]} (${formatDateShortVN(day.dateStr)})</span>
            <span class="sv3-wk-chip">${wkLabel}</span>
          </div>
          <span class="sv3-tab-role">
            <i class="fa-solid ${roleInfo.icon}"></i> ${roleInfo.text}
          </span>
        </button>
      `;
    })
    .join("");

  const currentDay = SuggestState.dayPlans[SuggestState.selectedDayIndex];
  if (!currentDay) {
    heroEl.innerHTML = "";
    listEl.innerHTML = "";
    return;
  }

  const content = getResolvedDayContent(guide, currentDay);
  const unaddedCount = content.items.filter((it) => !isActivityAlreadyInTrip(it.title)).length;

  // Xây dựng cụm nút chuyển đổi theo vai trò ngày
  let switcherHtml = "";
  if (currentDay.role === "departure") {
    const isNoon = SuggestState.departureTiming === "noon";
    switcherHtml = `
      <div class="sv3-switcher" role="group" aria-label="Chọn giờ về">
        <button type="button" class="sv3-switch-btn ${isNoon ? "active" : ""}" data-dep-timing="noon">
          <i class="fa-regular fa-clock"></i> Về luôn sau 12h
        </button>
        <button type="button" class="sv3-switch-btn ${!isNoon ? "active" : ""}" data-dep-timing="afternoon">
          <i class="fa-solid fa-sun"></i> Về chiều (16h–17h)
        </button>
      </div>
    `;
  } else if ((currentDay.role === "middle" || currentDay.role === "single") && (guide.fullDays || []).length > 1) {
    const themeBtns = guide.fullDays
      .map((theme, idx) => {
        const active = idx === currentDay.themeIdx ? "active" : "";
        const icon = theme.isFullDayTicket
          ? "fa-ticket"
          : theme.crowd === "low"
            ? "fa-leaf"
            : "fa-compass";
        const shortBtnLabel = theme.isFullDayTicket
          ? `Gói ${idx + 1}: Điểm lớn cả ngày`
          : theme.crowd === "low"
            ? `Gói ${idx + 1}: Chill né đông`
            : `Gói ${idx + 1}: Khám phá & Phố tối`;
        return `
          <button type="button" class="sv3-switch-btn ${active}" data-pick-theme-idx="${idx}" title="${escapeHtml(theme.title)}">
            <i class="fa-solid ${icon}"></i> ${shortBtnLabel}
          </button>
        `;
      })
      .join("");
    switcherHtml = `<div class="sv3-switcher">${themeBtns}</div>`;
  }

  const extraBadge = content.isFullDayTicket
    ? `<span class="sv3-badge ticket"><i class="fa-solid fa-ticket"></i> Tối ưu trọn vé cả ngày</span>`
    : content.crowd === "low"
      ? `<span class="sv3-badge chill"><i class="fa-solid fa-leaf"></i> Thoáng · Né đông cuối tuần</span>`
      : "";

  heroEl.innerHTML = `
    <div class="sv3-day-hero ${currentDay.isWeekend ? "weekend-hero" : ""}">
      <div class="sv3-hero-badges">
        <span class="sv3-badge ${currentDay.isWeekend ? "weekend" : "weekday"}">
          <i class="fa-solid ${currentDay.isWeekend ? "fa-sun" : "fa-bolt"}"></i>
          ${WEEKDAY_FULL[currentDay.dow]} · ${currentDay.isWeekend ? "Cuối tuần (dễ đông)" : "Ngày thường (vắng hơn)"}
        </span>
        <span class="sv3-badge role">
          <i class="fa-solid ${content.roleIcon}"></i> ${escapeHtml(content.roleTag)}
        </span>
        ${extraBadge}
      </div>
      <h4 class="sv3-hero-title">${escapeHtml(content.title)}</h4>
      <p class="sv3-hero-desc">${escapeHtml(content.summary)}</p>
      <div class="sv3-hero-footer">
        ${switcherHtml || "<span></span>"}
        <button
          type="button"
          id="suggest-add-all-day-btn"
          class="btn btn-primary btn-sm"
          ${unaddedCount === 0 ? "disabled" : ""}
        >
          <i class="fa-solid fa-layer-group"></i>
          ${unaddedCount === 0 ? "Đã thêm đủ ngày này" : `Thêm cả ngày (${unaddedCount} mục)`}
        </button>
      </div>
    </div>
  `;

  listEl.innerHTML = `
    <div class="sv3-timeline">
      ${content.items
        .map((act, idx) => {
          const added = isActivityAlreadyInTrip(act.title);
          const meta = ITEM_TYPE_META[act.type] || ITEM_TYPE_META.play;
          return `
            <div class="sv3-item ${added ? "is-added" : ""}">
              <div class="sv3-item-body">
                <div class="sv3-item-meta">
                  <span class="sv3-time-badge"><i class="fa-regular fa-clock"></i> ${escapeHtml(act.time)}</span>
                  <span class="sv3-type-tag ${meta.cls}"><i class="fa-solid ${meta.icon}"></i> ${meta.label}</span>
                </div>
                <div class="sv3-item-title">${escapeHtml(act.title)}</div>
                <div class="sv3-item-loc"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(act.location)}</div>
                <div class="sv3-item-note">${escapeHtml(act.note)}</div>
              </div>
              <button
                type="button"
                class="btn ${added ? "btn-soft" : "btn-primary"} btn-sm sv3-add-btn"
                data-add-item-idx="${idx}"
                ${added ? "disabled" : ""}
              >
                <i class="fa-solid ${added ? "fa-check" : "fa-plus"}"></i> ${added ? "Đã có" : "Thêm"}
              </button>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderPlacesSuggest(guide, shortName) {
  const listEl = document.getElementById("suggest-items-list");
  const catLabels = {
    rental: "Thuê xe",
    homestay: "Homestay",
    food: "Quán ăn",
    spot: "Địa điểm"
  };

  listEl.innerHTML = (guide.places || [])
    .map((p, idx) => {
      const saved = isPlaceAlreadySaved(p.name, shortName);
      const priceText =
        p.price > 0
          ? `${new Intl.NumberFormat("vi-VN").format(p.price)} ₫`
          : "Miễn phí / Tùy chọn";
      return `
        <div class="suggest-item ${saved ? "is-added" : ""}">
          <div class="suggest-item-info">
            <div class="suggest-item-top">
              <span class="badge badge-upcoming">${catLabels[p.category] || "Địa điểm"}</span>
              <span class="suggest-item-title">${escapeHtml(p.name)}</span>
            </div>
            <div class="suggest-item-sub">
              <i class="fa-solid fa-tag"></i> Tham khảo: ${priceText}
            </div>
            <div class="suggest-item-note">${escapeHtml(p.note)}</div>
          </div>
          <button
            type="button"
            class="btn ${saved ? "btn-soft" : "btn-primary"} btn-sm suggest-add-btn"
            data-add-suggest-place="${idx}"
            ${saved ? "disabled" : ""}
          >
            <i class="fa-solid ${saved ? "fa-check" : "fa-bookmark"}"></i> ${saved ? "Đã lưu" : "Lưu thẻ"}
          </button>
        </div>
      `;
    })
    .join("");
}

// =========================================================
// 7. LƯU VÀO FIRESTORE (1 MỤC / CẢ NGÀY / THẺ ĐỊA ĐIỂM)
// =========================================================

async function handleAddSuggestedActivity(itemIdx, btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể thêm hoạt động lúc này.", "error");
    return;
  }
  if (!AppState.selectedTripId || !db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const currentDay = SuggestState.dayPlans[SuggestState.selectedDayIndex];
  const content = getResolvedDayContent(guide, currentDay);
  const act = content.items[itemIdx];
  if (!act || !currentDay) return;

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    await db
      .collection("trips")
      .doc(AppState.selectedTripId)
      .collection("activities")
      .add({
        date: currentDay.dateStr,
        startTime: act.time,
        title: act.title,
        location: act.location,
        note: act.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

    showToast(`Đã thêm "${act.title}" vào Ngày ${SuggestState.selectedDayIndex + 1}!`, "success");
    setTimeout(() => renderSuggestModalContent(), 220);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-plus"></i> Thêm`;
    showToast(translateFirebaseError(err), "error");
  }
}

async function handleAddWholeDaySuggested(btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể thêm lịch trình lúc này.", "error");
    return;
  }
  if (!AppState.selectedTripId || !db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const currentDay = SuggestState.dayPlans[SuggestState.selectedDayIndex];
  const content = getResolvedDayContent(guide, currentDay);
  if (!currentDay) return;

  const toAdd = content.items.filter((act) => !isActivityAlreadyInTrip(act.title));
  if (toAdd.length === 0) {
    showToast("Các hoạt động gợi ý ngày này đã có đủ trong lịch rồi!", "info");
    return;
  }

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang thêm...`;

  try {
    const colRef = db.collection("trips").doc(AppState.selectedTripId).collection("activities");
    const batch = db.batch();
    toAdd.forEach((act) => {
      const docRef = colRef.doc();
      batch.set(docRef, {
        date: currentDay.dateStr,
        startTime: act.time,
        title: act.title,
        location: act.location,
        note: act.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    });
    await batch.commit();

    showToast(`Đã thêm trọn ${toAdd.length} hoạt động cho Ngày ${SuggestState.selectedDayIndex + 1}! 🌊`, "success");
    setTimeout(() => renderSuggestModalContent(), 250);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-layer-group"></i> Thêm cả ngày`;
    showToast(translateFirebaseError(err), "error");
  }
}

async function handleAddSuggestedPlace(idx, btn) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu địa điểm lúc này.", "error");
    return;
  }
  if (!db) return;

  const guide = getGuideById(SuggestState.selectedDestId);
  const p = (guide.places || [])[idx];
  const targetTripId = document.getElementById("suggest-target-select").value || "";
  if (!p) return;

  const shortName = guide.name.split(",")[0].trim();
  const autoMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + " " + shortName)}`;

  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

  try {
    await db.collection("places").add({
      tripId: targetTripId,
      category: p.category,
      status: "watching",
      name: `${p.name} (${shortName})`,
      price: Number(p.price) || 0,
      phone: "",
      rating: 0,
      imageUrl: "",
      mapsUrl: autoMapsUrl,
      reviewUrl: "",
      note: p.note,
      reviewNote: "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    btn.classList.remove("btn-primary");
    btn.classList.add("btn-soft");
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Đã lưu`;
    showToast(`Đã lưu "${p.name}" vào tab Địa điểm!`, "success");
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-bookmark"></i> Lưu thẻ`;
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 8. TỰ ĐỘNG GẮN VÀO GIAO DIỆN HIỆN CÓ (KHÔNG SỬA app.js)
// =========================================================

if (typeof window.renderTripDetail === "function" && !window._suggestDetailWrapped) {
  window._suggestDetailWrapped = true;
  const _origRenderTripDetail = window.renderTripDetail;
  window.renderTripDetail = function () {
    _origRenderTripDetail();
    injectItinerarySuggestButton();
  };
}

if (typeof window.openTripModal === "function" && !window._suggestTripModalWrapped) {
  window._suggestTripModalWrapped = true;
  const _origOpenTripModal = window.openTripModal;
  window.openTripModal = function (trip = null, prefillDate = "") {
    _origOpenTripModal(trip, prefillDate);
    syncTripDestinationPickerValue();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  injectSuggestStyles();
  setupTripDestinationPicker();
  injectSuggestModal();
  injectPlacesSuggestButton();
  injectItinerarySuggestButton();
});
