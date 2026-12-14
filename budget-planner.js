// =========================================================
// BỘ LẬP KẾ HOẠCH NGÂN SÁCH & SO SÁNH PHƯƠNG TIỆN (budget-planner.js)
// - Xuất phát mặc định: Q. Bình Tân (gần Bến xe Miền Tây), TP.HCM
// - Tự động tối ưu phương tiện, phòng, ăn uống, vé theo ngân sách (mặc định 6tr/2 người)
// - Cảnh báo lố tiền + đề xuất cắt giảm 1 bấm
// - Đẩy bảng dự trù thẳng sang Tab Chi phí & mở lịch trình tương ứng
// =========================================================

const PlannerState = {
  destId: "nhatrang",
  days: 3,
  targetBudget: 6000000,
  transportId: "",
  lodgingId: "",
  foodId: "",
  activityId: "",
  rentMotorbike: true,
  targetTripId: "",
  isPushing: false
};

const SELF_VEHICLE_IDS = new Set(["motorbike-self", "motorbike-ct", "hcm-local"]);

// =========================================================
// 1. GIAO DIỆN TÍCH HỢP SẴN (TÔNG XANH BIỂN ĐỒNG BỘ)
// =========================================================

function injectPlannerStyles() {
  if (document.getElementById("budget-planner-styles")) return;
  const style = document.createElement("style");
  style.id = "budget-planner-styles";
  style.textContent = `
    #planner-modal .modal-box.modal-xl {
      max-width: 860px;
      width: 96vw;
      padding: 20px 24px;
      max-height: 92vh;
      display: flex;
      flex-direction: column;
    }

    #planner-modal .bp-scroll-area {
      overflow-y: auto;
      padding-right: 4px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .bp-origin-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, #ebf6ff 0%, #f5faff 100%);
      border: 1px solid #cde5fd;
      font-size: 0.83rem;
      color: #164473;
    }

    .bp-origin-banner strong {
      color: #0e5cad;
    }

    .bp-updated-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid #c7e0fc;
      font-size: 0.76rem;
      font-weight: 800;
      color: #1462b8;
    }

    /* Thanh điều khiển trên cùng */
    .bp-top-controls {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr 1.2fr;
      gap: 12px;
      align-items: end;
      background: #fafdff;
      border: 1px solid #dcebfa;
      border-radius: 14px;
      padding: 14px;
    }

    .bp-budget-presets {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding-top: 8px;
      border-top: 1px dashed #d8e9fa;
    }

    .bp-preset-chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .bp-chip {
      border: 1px solid #c4dffb;
      background: #ffffff;
      color: #1a5da6;
      border-radius: 999px;
      padding: 4px 11px;
      font-family: 'Nunito', sans-serif;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.16s ease;
    }

    .bp-chip:hover,
    .bp-chip.active {
      background: #2185ea;
      border-color: #2185ea;
      color: #ffffff;
    }

    /* Thẻ tổng quan ngân sách */
    .bp-summary-box {
      border-radius: 16px;
      padding: 16px 18px;
      background: linear-gradient(135deg, #1b7ee3 0%, #44a4ff 100%);
      color: #ffffff;
      box-shadow: 0 8px 20px rgba(27, 126, 227, 0.22);
    }

    .bp-summary-box.is-over {
      background: linear-gradient(135deg, #d9464f 0%, #f06d5b 100%);
      box-shadow: 0 8px 20px rgba(217, 70, 79, 0.24);
    }

    .bp-summary-box.is-tight {
      background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%);
      box-shadow: 0 8px 20px rgba(217, 119, 6, 0.22);
    }

    .bp-sum-top {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }

    .bp-sum-label {
      font-size: 0.82rem;
      font-weight: 700;
      opacity: 0.92;
      margin-bottom: 2px;
    }

    .bp-sum-total {
      font-family: 'Quicksand', sans-serif;
      font-size: 1.65rem;
      font-weight: 700;
      line-height: 1.15;
    }

    .bp-sum-right {
      text-align: right;
    }

    .bp-sum-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.22);
      font-size: 0.82rem;
      font-weight: 800;
    }

    .bp-sum-per {
      font-size: 0.82rem;
      opacity: 0.92;
      margin-top: 4px;
      font-weight: 700;
    }

    .bp-progress-track {
      width: 100%;
      height: 9px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.28);
      overflow: hidden;
      margin-bottom: 12px;
    }

    .bp-progress-fill {
      height: 100%;
      border-radius: 999px;
      background: #ffffff;
      transition: width 0.25s ease;
    }

    .bp-breakdown-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
    }

    .bp-bk-cell {
      background: rgba(255, 255, 255, 0.16);
      border-radius: 10px;
      padding: 8px 10px;
    }

    .bp-bk-cell span {
      display: block;
      font-size: 0.72rem;
      opacity: 0.9;
      margin-bottom: 2px;
    }

    .bp-bk-cell strong {
      font-family: 'Quicksand', sans-serif;
      font-size: 0.92rem;
      white-space: nowrap;
    }

    /* Hộp cảnh báo & mẹo cắt giảm 1 bấm */
    .bp-advice-box {
      border-radius: 14px;
      padding: 12px 15px;
      background: #fffbeb;
      border: 1.5px solid #fcd34d;
      color: #92400e;
      font-size: 0.85rem;
    }

    .bp-advice-box.is-danger {
      background: #fef2f2;
      border-color: #fca5a5;
      color: #991b1b;
    }

    .bp-advice-title {
      font-weight: 800;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .bp-quick-fixes {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .bp-fix-btn {
      border: 1px solid currentColor;
      background: #ffffff;
      color: inherit;
      border-radius: 999px;
      padding: 5px 12px;
      font-family: 'Nunito', sans-serif;
      font-size: 0.79rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: all 0.15s ease;
    }

    .bp-fix-btn:hover {
      filter: brightness(0.96);
      transform: translateY(-1px);
    }

    /* Từng khối lựa chọn */
    .bp-section {
      border: 1px solid #dcebfa;
      border-radius: 14px;
      padding: 14px 16px;
      background: #ffffff;
    }

    .bp-sec-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }

    .bp-sec-head h4 {
      font-family: 'Quicksand', sans-serif;
      font-size: 1rem;
      color: #0f2f54;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .bp-sec-sub {
      font-size: 0.8rem;
      color: #5b738c;
      font-weight: 700;
    }

    .bp-cards-col {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .bp-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
    }

    .bp-opt-card {
      border: 1.5px solid #dcebfa;
      border-radius: 12px;
      padding: 11px 13px;
      background: #fafdff;
      text-align: left;
      cursor: pointer;
      font-family: 'Nunito', sans-serif;
      transition: all 0.16s ease;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .bp-opt-card:hover {
      border-color: #6ab4f7;
      background: #f1f8ff;
    }

    .bp-opt-card.selected {
      border-color: #1c7ee3;
      background: linear-gradient(135deg, #ebf5ff 0%, #f7fbff 100%);
      box-shadow: 0 4px 14px rgba(28, 126, 227, 0.14);
    }

    .bp-opt-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .bp-opt-title {
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 0.94rem;
      color: #0f2f54;
      line-height: 1.3;
    }

    .bp-opt-price {
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      color: #1462b8;
      white-space: nowrap;
    }

    .bp-opt-badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .bp-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 800;
    }

    .bp-tag.cheapest { background: #dcfce7; color: #15803d; }
    .bp-tag.convenient { background: #e0f2fe; color: #0369a1; }
    .bp-tag.active { background: #1d84ec; color: #ffffff; }

    .bp-opt-meta {
      font-size: 0.8rem;
      color: #365778;
      line-height: 1.45;
    }

    .bp-opt-pickup {
      font-size: 0.8rem;
      color: #0e5cad;
      background: #eaf4ff;
      padding: 6px 9px;
      border-radius: 8px;
      line-height: 1.4;
    }

    .bp-pros-cons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      font-size: 0.78rem;
      margin-top: 2px;
    }

    .bp-pro { color: #15803d; }
    .bp-con { color: #b45309; }

    /* Thuê xe máy & Quán ăn tham khảo */
    .bp-rental-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 10px;
      background: #f5faff;
      border: 1px solid #d8e9fa;
    }

    .bp-rental-toggle {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 0.9rem;
      color: #0f2f54;
      cursor: pointer;
    }

    .bp-rental-toggle input {
      width: 17px;
      height: 17px;
      accent-color: #2185ea;
      cursor: pointer;
    }

    .bp-food-ref-list {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px dashed #dcebfa;
    }

    .bp-food-ref-title {
      font-size: 0.8rem;
      font-weight: 800;
      color: #164473;
      margin-bottom: 6px;
    }

    .bp-food-ref-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 7px;
    }

    .bp-food-ref-item {
      background: #f8fcff;
      border: 1px solid #e2effb;
      border-radius: 9px;
      padding: 7px 10px;
      font-size: 0.78rem;
    }

    .bp-food-ref-item strong {
      display: block;
      color: #0f2f54;
    }

    .bp-food-ref-price {
      color: #1462b8;
      font-weight: 800;
    }

    .bp-check-links {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 4px;
    }

    /* Footer đẩy sang Tab Chi phí */
    .bp-footer-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid #dcebfa;
    }

    .bp-push-group {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .bp-push-select {
      padding: 8px 12px;
      border-radius: 999px;
      border: 1.5px solid #cde5fd;
      background: #fafdff;
      font-family: 'Nunito', sans-serif;
      font-size: 0.84rem;
      font-weight: 700;
      color: #123458;
      max-width: 240px;
    }

    .bp-budget-toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      #planner-modal .modal-box.modal-xl {
        padding: 14px;
      }

      .bp-top-controls {
        grid-template-columns: 1fr;
      }

      .bp-breakdown-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .bp-pros-cons {
        grid-template-columns: 1fr;
      }

      .bp-footer-bar {
        flex-direction: column;
        align-items: stretch;
      }

      .bp-push-group {
        width: 100%;
      }

      .bp-push-select,
      .bp-push-group .btn {
        flex: 1;
        max-width: none;
      }
    }
  `;
  document.head.appendChild(style);
}

// =========================================================
// 2. TIỆN ÍCH TÍNH TOÁN & TỰ ĐỘNG TỐI ƯU NGÂN SÁCH
// =========================================================

function bpEsc(str) {
  if (typeof escapeHtml === "function") return escapeHtml(str);
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bpFmtNum(num) {
  return new Intl.NumberFormat("vi-VN").format(Math.round(Number(num) || 0));
}

function bpFmtVND(num) {
  return `${bpFmtNum(num)} ₫`;
}

function bpParseNum(str) {
  if (typeof str === "number") return Math.max(0, Math.round(str));
  const digits = String(str || "").replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function getPlannerMap() {
  return window.TRAVEL_PLANNER_DATA || {};
}

function getPlannerData(destId) {
  const map = getPlannerMap();
  return map[destId] || map.nhatrang || Object.values(map)[0] || null;
}

function getTransportTotalFor2(tr) {
  if (!tr) return 0;
  return Math.round((Number(tr.typicalOneWay) || 0) * 4 + (Number(tr.transferRoundTripFor2) || 0));
}

function isSelfVehicle(tr) {
  return Boolean(tr && SELF_VEHICLE_IDS.has(tr.id));
}

function computeCurrentBreakdown() {
  const data = getPlannerData(PlannerState.destId);
  if (!data) {
    return { transport: 0, rental: 0, lodging: 0, food: 0, activity: 0, total: 0, nights: 0 };
  }

  const days = Math.max(1, Number(PlannerState.days) || 3);
  const nights = Math.max(0, days - 1);

  const tr = (data.transports || []).find((x) => x.id === PlannerState.transportId) || data.transports[0];
  const lodge = (data.lodgingTiers || []).find((x) => x.id === PlannerState.lodgingId) || data.lodgingTiers[0];
  const food = (data.foodTiers || []).find((x) => x.id === PlannerState.foodId) || data.foodTiers[0];
  const act = (data.activityPackages || []).find((x) => x.id === PlannerState.activityId) || data.activityPackages[0];

  const transport = getTransportTotalFor2(tr);
  const local = data.localRental || { motorbikePerDay: 0, gasPerDay: 0 };
  const rentalFee = PlannerState.rentMotorbike ? (Number(local.motorbikePerDay) || 0) * days : 0;
  const gasFee = (Number(local.gasPerDay) || 0) * days;
  const rental = rentalFee + gasFee;

  const lodging = nights > 0 && lodge ? (Number(lodge.perNight) || 0) * nights : 0;
  const foodCost = food ? (Number(food.perDayFor2) || 0) * days : 0;
  const activity = act ? Number(act.costFor2) || 0 : 0;

  const total = transport + rental + lodging + foodCost + activity;

  return {
    data,
    tr,
    lodge,
    food,
    act,
    days,
    nights,
    transport,
    rental,
    rentalFee,
    gasFee,
    lodging,
    foodCost,
    activity,
    total
  };
}

function autoOptimizeForBudget(showNotify = false) {
  const data = getPlannerData(PlannerState.destId);
  if (!data) return;

  const days = Math.max(1, Number(PlannerState.days) || 3);
  const nights = Math.max(0, days - 1);
  const budget = Math.max(500000, Number(PlannerState.targetBudget) || 6000000);
  const local = data.localRental || { motorbikePerDay: 0, gasPerDay: 0 };

  const transports = data.transports || [];
  const lodgings = data.lodgingTiers || [];
  const foods = data.foodTiers || [];
  const acts = data.activityPackages || [];

  let bestUnder = null;
  let cheapestEver = null;

  transports.forEach((tr) => {
    const trCost = getTransportTotalFor2(tr);
    const shouldRent = !isSelfVehicle(tr) && (Number(local.motorbikePerDay) || 0) > 0;
    const rentCost = (shouldRent ? Number(local.motorbikePerDay) || 0 : 0) * days + (Number(local.gasPerDay) || 0) * days;

    lodgings.forEach((lg, lgIdx) => {
      const lgCost = nights > 0 ? (Number(lg.perNight) || 0) * nights : 0;

      foods.forEach((fd, fdIdx) => {
        const fdCost = (Number(fd.perDayFor2) || 0) * days;

        acts.forEach((ac, acIdx) => {
          const acCost = Number(ac.costFor2) || 0;
          const total = trCost + rentCost + lgCost + fdCost + acCost;

          // Điểm trải nghiệm: ưu tiên tiện từ Bình Tân, ăn uống ổn, vé chơi hay & phòng tốt nhưng vẫn nằm gọn trong ngân sách
          const expScore =
            (Number(tr.convenienceScore) || 1) * 18 +
            acIdx * 24 +
            fdIdx * 16 +
            lgIdx * 14 -
            Math.max(0, total - budget * 0.96) * 0.00002;

          const candidate = {
            transportId: tr.id,
            lodgingId: lg.id,
            foodId: fd.id,
            activityId: ac.id,
            rentMotorbike: shouldRent,
            total,
            expScore
          };

          if (!cheapestEver || total < cheapestEver.total) {
            cheapestEver = candidate;
          }

          if (total <= budget) {
            if (!bestUnder || candidate.expScore > bestUnder.expScore) {
              bestUnder = candidate;
            }
          }
        });
      });
    });
  });

  const chosen = bestUnder || cheapestEver;
  if (chosen) {
    PlannerState.transportId = chosen.transportId;
    PlannerState.lodgingId = chosen.lodgingId;
    PlannerState.foodId = chosen.foodId;
    PlannerState.activityId = chosen.activityId;
    PlannerState.rentMotorbike = chosen.rentMotorbike;
  }

  if (showNotify && typeof showToast === "function") {
    if (bestUnder) {
      showToast(`Đã tự tối ưu phương án vừa khít ngân sách ${bpFmtVND(budget)}! 💙`, "success");
    } else if (cheapestEver) {
      showToast(`Đã chọn phương án tiết kiệm nhất (${bpFmtVND(cheapestEver.total)}), vẫn cao hơn ngân sách mục tiêu.`, "info");
    }
  }
}

function buildSmartCutSuggestions(bk) {
  const fixes = [];
  const data = bk.data;
  if (!data) return fixes;

  // 1. Có phương tiện rẻ hơn không?
  const sortedTr = [...(data.transports || [])].sort((a, b) => getTransportTotalFor2(a) - getTransportTotalFor2(b));
  if (sortedTr.length > 0 && sortedTr[0].id !== bk.tr.id) {
    const save = bk.transport - getTransportTotalFor2(sortedTr[0]);
    if (save > 100000) {
      fixes.push({
        label: `Đổi sang ${sortedTr[0].type} (tiết kiệm ${bpFmtVND(save)})`,
        action: "set-transport",
        value: sortedTr[0].id
      });
    }
  }

  // 2. Có gói vé tham quan nhẹ hơn không?
  const sortedAct = [...(data.activityPackages || [])].sort((a, b) => (a.costFor2 || 0) - (b.costFor2 || 0));
  const cheaperAct = sortedAct.find((a) => (a.costFor2 || 0) < bk.activity && a.id !== bk.act.id);
  if (cheaperAct) {
    // Nếu có gói trung gian (như VinWonders sau 16h) thì ưu tiên gợi ý bước giảm vừa phải trước
    const nextCheaper =
      [...sortedAct]
        .reverse()
        .find((a) => (a.costFor2 || 0) < bk.activity && a.id !== bk.act.id) || cheaperAct;
    const save = bk.activity - (nextCheaper.costFor2 || 0);
    if (save > 100000) {
      fixes.push({
        label: `Đổi gói chơi "${nextCheaper.label}" (giảm ${bpFmtVND(save)})`,
        action: "set-activity",
        value: nextCheaper.id
      });
    }
  }

  // 3. Có phân khúc phòng rẻ hơn không?
  if (bk.nights > 0) {
    const sortedLodge = [...(data.lodgingTiers || [])].sort((a, b) => a.perNight - b.perNight);
    if (sortedLodge.length > 0 && sortedLodge[0].id !== bk.lodge.id) {
      const save = bk.lodging - sortedLodge[0].perNight * bk.nights;
      if (save > 100000) {
        fixes.push({
          label: `Chọn phòng "${sortedLodge[0].label}" (giảm ${bpFmtVND(save)})`,
          action: "set-lodging",
          value: sortedLodge[0].id
        });
      }
    }
  }

  // 4. Có mức ăn uống tiết kiệm hơn không?
  const sortedFood = [...(data.foodTiers || [])].sort((a, b) => a.perDayFor2 - b.perDayFor2);
  if (sortedFood.length > 0 && sortedFood[0].id !== bk.food.id) {
    const save = bk.foodCost - sortedFood[0].perDayFor2 * bk.days;
    if (save > 100000) {
      fixes.push({
        label: `Chọn mức ăn tiết kiệm (giảm ${bpFmtVND(save)})`,
        action: "set-food",
        value: sortedFood[0].id
      });
    }
  }

  return fixes;
}

// =========================================================
// 3. DỰNG MODAL & GẮN NÚT VÀO TAB CHI PHÍ + TAB LỊCH TRÌNH
// =========================================================

function injectPlannerModal() {
  if (document.getElementById("planner-modal")) return;

  const map = getPlannerMap();
  const destOptions = Object.values(map)
    .map((d) => `<option value="${bpEsc(d.id)}">${bpEsc(d.name)}</option>`)
    .join("");

  const modal = document.createElement("div");
  modal.id = "planner-modal";
  modal.className = "modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  modal.innerHTML = `
    <div class="modal-backdrop" data-close-planner="true"></div>
    <div class="modal-box modal-xl">
      <div class="modal-header">
        <h3><i class="fa-solid fa-scale-balanced"></i> So sánh Phương tiện &amp; Tối ưu Ngân sách</h3>
        <button type="button" class="icon-btn" data-close-planner="true">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="bp-scroll-area">
        <div class="bp-origin-banner">
          <span>
            <i class="fa-solid fa-location-crosshairs"></i>
            Xuất phát: <strong>${bpEsc(window.USER_HOME_ORIGIN || "Q. Bình Tân (gần BX Miền Tây), TP.HCM")}</strong>
          </span>
          <span class="bp-updated-pill">
            <i class="fa-regular fa-calendar-check"></i> Giá thực tế đối chiếu ${bpEsc(window.TRAVEL_COST_UPDATED || "12/2026")}
          </span>
        </div>

        <div class="bp-top-controls">
          <div class="form-group">
            <label for="bp-dest-select">Điểm đến muốn tính</label>
            <select id="bp-dest-select">${destOptions}</select>
          </div>

          <div class="form-group">
            <label for="bp-days-select">Thời lượng chuyến đi</label>
            <select id="bp-days-select">
              <option value="1">Đi về trong ngày (1N)</option>
              <option value="2">2 ngày 1 đêm</option>
              <option value="3" selected>3 ngày 2 đêm</option>
              <option value="4">4 ngày 3 đêm</option>
              <option value="5">5 ngày 4 đêm</option>
            </select>
          </div>

          <div class="form-group">
            <label for="bp-budget-input">Ngân sách cho 2 người (VNĐ)</label>
            <input type="text" inputmode="numeric" id="bp-budget-input" value="6.000.000" placeholder="Ví dụ: 6.000.000">
          </div>

          <div class="bp-budget-presets">
            <div class="bp-preset-chips">
              <span style="font-size:0.78rem;font-weight:700;color:#5b738c;">Chọn nhanh:</span>
              <button type="button" class="bp-chip" data-bp-preset="4000000">4 triệu</button>
              <button type="button" class="bp-chip active" data-bp-preset="6000000">6 triệu</button>
              <button type="button" class="bp-chip" data-bp-preset="8000000">8 triệu</button>
              <button type="button" class="bp-chip" data-bp-preset="10000000">10 triệu</button>
              <button type="button" class="bp-chip" data-bp-preset="12000000">12 triệu</button>
            </div>
            <button type="button" id="bp-auto-opt-btn" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-wand-magic-sparkles"></i> Tự tối ưu theo ngân sách
            </button>
          </div>
        </div>

        <div id="bp-dynamic-content"></div>
      </div>

      <div class="bp-footer-bar">
        <div class="bp-push-group">
          <select id="bp-push-trip-select" class="bp-push-select" aria-label="Chọn chuyến đi để đẩy dự trù"></select>
          <button type="button" id="bp-push-budget-btn" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-file-import"></i> Đẩy dự trù sang Tab Chi phí
          </button>
        </div>
        <div class="bp-push-group">
          <button type="button" id="bp-open-itinerary-btn" class="btn btn-soft btn-sm">
            <i class="fa-solid fa-calendar-check"></i> Mở lịch trình khớp gói này
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-close-planner="true">Đóng</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-close-planner]").forEach((el) => {
    el.addEventListener("click", () => closeModal("planner-modal"));
  });

  document.getElementById("bp-dest-select").addEventListener("change", (e) => {
    PlannerState.destId = e.target.value;
    autoOptimizeForBudget(false);
    renderPlannerContent();
  });

  document.getElementById("bp-days-select").addEventListener("change", (e) => {
    PlannerState.days = Number(e.target.value) || 3;
    autoOptimizeForBudget(false);
    renderPlannerContent();
  });

  const budgetInput = document.getElementById("bp-budget-input");
  budgetInput.addEventListener("focus", () => {
    budgetInput.value = String(PlannerState.targetBudget);
    budgetInput.select();
  });
  budgetInput.addEventListener("blur", () => {
    const val = bpParseNum(budgetInput.value);
    PlannerState.targetBudget = val >= 500000 ? val : 6000000;
    budgetInput.value = bpFmtNum(PlannerState.targetBudget);
    syncBudgetPresetChips();
    renderPlannerContent();
  });
  budgetInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      budgetInput.blur();
      autoOptimizeForBudget(true);
      renderPlannerContent();
    }
  });

  modal.querySelectorAll("[data-bp-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      PlannerState.targetBudget = Number(btn.dataset.bpPreset);
      budgetInput.value = bpFmtNum(PlannerState.targetBudget);
      syncBudgetPresetChips();
      autoOptimizeForBudget(false);
      renderPlannerContent();
    });
  });

  document.getElementById("bp-auto-opt-btn").addEventListener("click", () => {
    const val = bpParseNum(budgetInput.value);
    if (val >= 500000) PlannerState.targetBudget = val;
    budgetInput.value = bpFmtNum(PlannerState.targetBudget);
    syncBudgetPresetChips();
    autoOptimizeForBudget(true);
    renderPlannerContent();
  });

  document.getElementById("bp-dynamic-content").addEventListener("click", (e) => {
    const trCard = e.target.closest("[data-pick-transport]");
    if (trCard) {
      PlannerState.transportId = trCard.dataset.pickTransport;
      const data = getPlannerData(PlannerState.destId);
      const picked = (data.transports || []).find((x) => x.id === PlannerState.transportId);
      if (picked) {
        PlannerState.rentMotorbike = !isSelfVehicle(picked) && (data.localRental?.motorbikePerDay || 0) > 0;
      }
      renderPlannerContent();
      return;
    }

    const lgCard = e.target.closest("[data-pick-lodging]");
    if (lgCard) {
      PlannerState.lodgingId = lgCard.dataset.pickLodging;
      renderPlannerContent();
      return;
    }

    const fdCard = e.target.closest("[data-pick-food]");
    if (fdCard) {
      PlannerState.foodId = fdCard.dataset.pickFood;
      renderPlannerContent();
      return;
    }

    const acCard = e.target.closest("[data-pick-activity]");
    if (acCard) {
      PlannerState.activityId = acCard.dataset.pickActivity;
      renderPlannerContent();
      return;
    }

    const fixBtn = e.target.closest("[data-bp-fix-action]");
    if (fixBtn) {
      const act = fixBtn.dataset.bpFixAction;
      const val = fixBtn.dataset.bpFixValue;
      if (act === "set-transport") {
        PlannerState.transportId = val;
        const data = getPlannerData(PlannerState.destId);
        const picked = (data.transports || []).find((x) => x.id === val);
        if (picked) {
          PlannerState.rentMotorbike = !isSelfVehicle(picked) && (data.localRental?.motorbikePerDay || 0) > 0;
        }
      } else if (act === "set-activity") {
        PlannerState.activityId = val;
      } else if (act === "set-lodging") {
        PlannerState.lodgingId = val;
      } else if (act === "set-food") {
        PlannerState.foodId = val;
      } else if (act === "raise-budget") {
        PlannerState.targetBudget = Number(val) || PlannerState.targetBudget;
        document.getElementById("bp-budget-input").value = bpFmtNum(PlannerState.targetBudget);
        syncBudgetPresetChips();
      }
      renderPlannerContent();
    }
  });

  document.getElementById("bp-dynamic-content").addEventListener("change", (e) => {
    if (e.target && e.target.id === "bp-rent-bike-checkbox") {
      PlannerState.rentMotorbike = e.target.checked;
      renderPlannerContent();
    }
  });

  document.getElementById("bp-push-budget-btn").addEventListener("click", handlePushEstimateToBudget);
  document.getElementById("bp-open-itinerary-btn").addEventListener("click", handleOpenMatchingItinerary);
}

function injectPlannerButtons() {
  // 1. Nút ở Tab Chi phí (cạnh nút + Thêm khoản chi)
  const addExpBtn = document.getElementById("add-expense-btn");
  if (addExpBtn && !document.getElementById("open-budget-planner-btn")) {
    const wrap = document.createElement("div");
    wrap.className = "bp-budget-toolbar-actions";
    addExpBtn.parentNode.insertBefore(wrap, addExpBtn);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "open-budget-planner-btn";
    btn.className = "btn btn-soft";
    btn.innerHTML = `<i class="fa-solid fa-scale-balanced"></i> So sánh xe &amp; Tối ưu 6tr`;
    btn.addEventListener("click", () => openPlannerModal("budget"));

    wrap.appendChild(btn);
    wrap.appendChild(addExpBtn);
  }

  // 2. Nút ở Tab Lịch trình (cạnh nút Gợi ý theo ngày)
  injectItineraryPlannerButton();
}

function injectItineraryPlannerButton() {
  const suggestBtn = document.getElementById("open-suggest-itinerary-btn");
  const addActBtn = document.getElementById("add-activity-btn");
  const anchor = suggestBtn || addActBtn;
  if (!anchor || document.getElementById("open-itinerary-planner-btn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "open-itinerary-planner-btn";
  btn.className = "btn btn-soft btn-sm";
  btn.innerHTML = `<i class="fa-solid fa-scale-balanced"></i> Tính ngân sách`;
  btn.addEventListener("click", () => openPlannerModal("itinerary"));

  anchor.parentNode.insertBefore(btn, anchor);
}

// =========================================================
// 4. MỞ MODAL & HIỂN THỊ NỘI DUNG SO SÁNH
// =========================================================

function syncBudgetPresetChips() {
  const modal = document.getElementById("planner-modal");
  if (!modal) return;
  modal.querySelectorAll("[data-bp-preset]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.bpPreset) === Number(PlannerState.targetBudget));
  });
}

function syncPlannerTripSelect() {
  const select = document.getElementById("bp-push-trip-select");
  if (!select) return;

  const trips = (typeof AppState !== "undefined" && AppState.trips) ? AppState.trips : [];
  if (trips.length === 0) {
    select.innerHTML = `<option value="">(Hãy tạo chuyến đi ở Tab Lịch trình trước)</option>`;
    return;
  }

  select.innerHTML = trips
    .map((t) => `<option value="${bpEsc(t.id)}">${bpEsc(t.name)} (${formatDateShortVN(t.startDate)})</option>`)
    .join("");

  if (PlannerState.targetTripId && trips.some((t) => t.id === PlannerState.targetTripId)) {
    select.value = PlannerState.targetTripId;
  } else {
    select.value = trips[0].id;
    PlannerState.targetTripId = trips[0].id;
  }
}

function openPlannerModal(sourceTab = "budget") {
  const map = getPlannerMap();
  if (Object.keys(map).length === 0) {
    if (typeof showToast === "function") {
      showToast("Chưa tải được dữ liệu planner-data.js (kiểm tra lại file index.html).", "error");
    }
    return;
  }

  const trips = (typeof AppState !== "undefined" && AppState.trips) ? AppState.trips : [];
  let activeTrip = null;

  if (sourceTab === "budget" && typeof BudgetState !== "undefined" && BudgetState.selectedTripId && BudgetState.selectedTripId !== "ALL") {
    activeTrip = trips.find((t) => t.id === BudgetState.selectedTripId) || null;
  }
  if (!activeTrip && typeof AppState !== "undefined" && AppState.selectedTripId) {
    activeTrip = trips.find((t) => t.id === AppState.selectedTripId) || null;
  }

  if (activeTrip) {
    PlannerState.targetTripId = activeTrip.id;
    if (typeof findGuideByDestination === "function") {
      const g = findGuideByDestination(activeTrip.destination) || findGuideByDestination(activeTrip.name);
      if (g && map[g.id]) {
        PlannerState.destId = g.id;
      }
    }
    if (typeof getDateRange === "function") {
      const len = getDateRange(activeTrip.startDate, activeTrip.endDate).length;
      if (len >= 1) PlannerState.days = Math.min(5, Math.max(1, len));
    }
  }

  document.getElementById("bp-dest-select").value = PlannerState.destId;
  document.getElementById("bp-days-select").value = String(PlannerState.days);
  document.getElementById("bp-budget-input").value = bpFmtNum(PlannerState.targetBudget);
  syncBudgetPresetChips();
  syncPlannerTripSelect();

  autoOptimizeForBudget(false);
  renderPlannerContent();
  openModal("planner-modal");
}

function renderPlannerContent() {
  const container = document.getElementById("bp-dynamic-content");
  if (!container) return;

  const bk = computeCurrentBreakdown();
  const data = bk.data;
  if (!data) return;

  const budget = Math.max(500000, Number(PlannerState.targetBudget) || 6000000);
  const diff = budget - bk.total;
  const pct = Math.min(100, Math.round((bk.total / budget) * 100));
  const isOver = diff < 0;
  const isTight = !isOver && pct >= 92;

  const sumClass = isOver ? "is-over" : isTight ? "is-tight" : "";
  const statusText = isOver
    ? `<i class="fa-solid fa-triangle-exclamation"></i> Vượt ngân sách +${bpFmtVND(Math.abs(diff))}`
    : `<i class="fa-solid fa-circle-check"></i> Còn dư dự phòng ${bpFmtVND(diff)}`;

  // Hộp cảnh báo & đề xuất điều chỉnh 1 bấm khi lố tiền
  let adviceHtml = "";
  if (isOver) {
    const fixes = buildSmartCutSuggestions(bk);
    const recommendedBudget = Math.ceil((bk.total + 300000) / 500000) * 500000;
    const fixBtns = [
      ...fixes.map(
        (f) => `
          <button type="button" class="bp-fix-btn" data-bp-fix-action="${bpEsc(f.action)}" data-bp-fix-value="${bpEsc(f.value)}">
            <i class="fa-solid fa-bolt"></i> ${bpEsc(f.label)}
          </button>
        `
      ),
      `<button type="button" class="bp-fix-btn" data-bp-fix-action="raise-budget" data-bp-fix-value="${recommendedBudget}">
         <i class="fa-solid fa-arrow-up-right-dots"></i> Tăng ngân sách lên ${bpFmtVND(recommendedBudget)}
       </button>`
    ].join("");

    const farWarning =
      fixes.length === 0
        ? `Tuyến <strong>${bpEsc(data.name)}</strong> có chi phí di chuyển tối thiểu cao hơn mức ${bpFmtVND(budget)} cho 2 người. Bạn nên nâng ngân sách lên khoảng <strong>${bpFmtVND(recommendedBudget)}</strong> hoặc đổi sang tuyến gần TP.HCM (Đà Lạt, Nha Trang, Phú Quý, Phan Thiết, Vũng Tàu).`
        : `Phương án bạn đang chọn vượt ngân sách <strong>${bpFmtVND(Math.abs(diff))}</strong>. Bấm nhanh một gợi ý bên dưới để cân đối lại ngay:`;

    adviceHtml = `
      <div class="bp-advice-box is-danger">
        <div class="bp-advice-title">
          <i class="fa-solid fa-circle-exclamation"></i> Cảnh báo vượt ngân sách mục tiêu (${bpFmtVND(budget)})
        </div>
        <div>${farWarning}</div>
        <div class="bp-quick-fixes">${fixBtns}</div>
      </div>
    `;
  } else if (diff >= 1200000) {
    adviceHtml = `
      <div class="bp-advice-box">
        <div class="bp-advice-title">
          <i class="fa-solid fa-sparkles"></i> Ngân sách đang rất dư dả (dư ${bpFmtVND(diff)})
        </div>
        <div>Hai bạn hoàn toàn có thể nâng cấp lên khách sạn đẹp hơn, thêm bữa hải sản ngon hoặc chọn gói vui chơi trọn ngày phía dưới.</div>
      </div>
    `;
  }

  // Tìm phương tiện rẻ nhất & tiện nhất từ Bình Tân
  const transports = data.transports || [];
  let minTrCost = Infinity;
  let maxConv = -1;
  transports.forEach((tr) => {
    const c = getTransportTotalFor2(tr);
    if (c < minTrCost) minTrCost = c;
    if ((tr.convenienceScore || 0) > maxConv) maxConv = tr.convenienceScore || 0;
  });

  const transportCardsHtml = transports
    .map((tr) => {
      const selected = tr.id === bk.tr.id;
      const total2 = getTransportTotalFor2(tr);
      const isCheapest = transports.length > 1 && total2 === minTrCost;
      const isConv = transports.length > 1 && (tr.convenienceScore || 0) === maxConv;
      const selfVeh = isSelfVehicle(tr);

      const priceSub = selfVeh
        ? `Xăng/di chuyển 2 chiều cho 2 người: ~${bpFmtVND(total2)}`
        : `1 chiều/người: ${bpFmtVND(tr.oneWayMin)} – ${bpFmtVND(tr.oneWayMax)} · Khứ hồi 2 người (+ trung chuyển ${bpFmtVND(tr.transferRoundTripFor2)}): <strong>${bpFmtVND(total2)}</strong>`;

      return `
        <button type="button" class="bp-opt-card ${selected ? "selected" : ""}" data-pick-transport="${bpEsc(tr.id)}">
          <div class="bp-opt-top">
            <div>
              <div class="bp-opt-title">${bpEsc(tr.type)}</div>
              <div class="bp-opt-badges" style="margin-top:4px;">
                ${selected ? `<span class="bp-tag active"><i class="fa-solid fa-check"></i> Đang chọn</span>` : ""}
                ${isCheapest ? `<span class="bp-tag cheapest"><i class="fa-solid fa-piggy-bank"></i> Tối ưu chi phí nhất</span>` : ""}
                ${isConv ? `<span class="bp-tag convenient"><i class="fa-solid fa-star"></i> Tiện nhất từ Bình Tân</span>` : ""}
              </div>
            </div>
            <div class="bp-opt-price">${bpFmtVND(total2)}</div>
          </div>

          <div class="bp-opt-meta">
            <strong>Nhà xe / Hãng:</strong> ${bpEsc(tr.providers)} · <strong>Thời gian:</strong> ${bpEsc(tr.duration)}<br>
            ${priceSub}
          </div>

          <div class="bp-opt-pickup">
            <i class="fa-solid fa-map-pin"></i> <strong>Từ Q. Bình Tân:</strong> ${bpEsc(tr.pickupNote)}
          </div>

          <div class="bp-pros-cons">
            <div class="bp-pro"><i class="fa-solid fa-thumbs-up"></i> <strong>Ưu:</strong> ${bpEsc(tr.pros)}</div>
            <div class="bp-con"><i class="fa-solid fa-circle-info"></i> <strong>Lưu ý:</strong> ${bpEsc(tr.cons)}</div>
          </div>
        </button>
      `;
    })
    .join("");

  // Phần lưu trú
  const lodgingHtml =
    bk.nights === 0
      ? `<div class="bp-sec-sub">Chuyến đi về trong ngày (0 đêm) nên chi phí lưu trú là <strong>0 ₫</strong>.</div>`
      : `<div class="bp-cards-grid">
          ${(data.lodgingTiers || [])
            .map((lg) => {
              const sel = lg.id === bk.lodge.id;
              const tot = lg.perNight * bk.nights;
              return `
                <button type="button" class="bp-opt-card ${sel ? "selected" : ""}" data-pick-lodging="${bpEsc(lg.id)}">
                  <div class="bp-opt-top">
                    <div class="bp-opt-title">${bpEsc(lg.label)}</div>
                    <div class="bp-opt-price">${bpFmtVND(tot)}</div>
                  </div>
                  <div class="bp-opt-meta"><strong>${bpFmtVND(lg.perNight)}</strong> / đêm × ${bk.nights} đêm</div>
                  <div class="bp-opt-meta">${bpEsc(lg.note)}</div>
                </button>
              `;
            })
            .join("")}
         </div>`;

  // Phần thuê xe máy nội địa
  const local = data.localRental || { motorbikePerDay: 0, gasPerDay: 0, note: "" };
  const bikeRentCost = (Number(local.motorbikePerDay) || 0) * bk.days;
  const gasCost = (Number(local.gasPerDay) || 0) * bk.days;

  // Phần ăn uống + Bảng giá quán tham khảo
  const foodCardsHtml = (data.foodTiers || [])
    .map((fd) => {
      const sel = fd.id === bk.food.id;
      const tot = fd.perDayFor2 * bk.days;
      return `
        <button type="button" class="bp-opt-card ${sel ? "selected" : ""}" data-pick-food="${bpEsc(fd.id)}">
          <div class="bp-opt-top">
            <div class="bp-opt-title">${bpEsc(fd.label)}</div>
            <div class="bp-opt-price">${bpFmtVND(tot)}</div>
          </div>
          <div class="bp-opt-meta"><strong>${bpFmtVND(fd.perDayFor2)}</strong> / ngày (2 người) × ${bk.days} ngày</div>
          <div class="bp-opt-meta">${bpEsc(fd.note)}</div>
        </button>
      `;
    })
    .join("");

  const foodSpotsHtml = (data.foodSpotsRef || []).length
    ? `
      <div class="bp-food-ref-list">
        <div class="bp-food-ref-title"><i class="fa-solid fa-bowl-food"></i> Giá món ăn thực tế tham khảo tại ${bpEsc(data.name)}:</div>
        <div class="bp-food-ref-grid">
          ${data.foodSpotsRef
            .map(
              (sp) => `
                <div class="bp-food-ref-item">
                  <strong>${bpEsc(sp.name)}</strong>
                  <span class="bp-food-ref-price">${bpEsc(sp.priceRange)}</span> · ${bpEsc(sp.note)}
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  // Phần vé tham quan & hoạt động
  const actCardsHtml = (data.activityPackages || [])
    .map((ac) => {
      const sel = ac.id === bk.act.id;
      return `
        <button type="button" class="bp-opt-card ${sel ? "selected" : ""}" data-pick-activity="${bpEsc(ac.id)}">
          <div class="bp-opt-top">
            <div class="bp-opt-title">${bpEsc(ac.label)}</div>
            <div class="bp-opt-price">${bpFmtVND(ac.costFor2)}</div>
          </div>
          <div class="bp-opt-meta">${bpEsc(ac.summary)}</div>
        </button>
      `;
    })
    .join("");

  // Link kiểm tra giá thực tế theo ngày đi / dịp lễ
  const checkLinksHtml = (data.checkLinks || []).length
    ? `
      <div class="bp-check-links">
        <span class="bp-sec-sub"><i class="fa-solid fa-up-right-from-square"></i> Kiểm tra giá trực tiếp dịp lễ/cuối tuần:</span>
        ${data.checkLinks
          .map(
            (lk) =>
              `<a href="${bpEsc(lk.url)}" target="_blank" rel="noopener noreferrer" class="explore-chip">${bpEsc(lk.label)}</a>`
          )
          .join("")}
      </div>
    `
    : "";

  container.innerHTML = `
    <div class="bp-summary-box ${sumClass}">
      <div class="bp-sum-top">
        <div>
          <div class="bp-sum-label">Tổng dự kiến cho 2 người (${bpEsc(data.name)} · ${bk.days}N${bk.nights}Đ)</div>
          <div class="bp-sum-total">${bpFmtVND(bk.total)}</div>
        </div>
        <div class="bp-sum-right">
          <div class="bp-sum-status">${statusText}</div>
          <div class="bp-sum-per">Trung bình: ${bpFmtVND(Math.round(bk.total / 2))} / người</div>
        </div>
      </div>

      <div class="bp-progress-track">
        <div class="bp-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="bp-breakdown-grid">
        <div class="bp-bk-cell"><span>Di chuyển (2 người)</span><strong>${bpFmtVND(bk.transport)}</strong></div>
        <div class="bp-bk-cell"><span>Thuê xe &amp; xăng</span><strong>${bpFmtVND(bk.rental)}</strong></div>
        <div class="bp-bk-cell"><span>Phòng (${bk.nights} đêm)</span><strong>${bpFmtVND(bk.lodging)}</strong></div>
        <div class="bp-bk-cell"><span>Ăn uống (${bk.days} ngày)</span><strong>${bpFmtVND(bk.foodCost)}</strong></div>
        <div class="bp-bk-cell"><span>Vé &amp; Vui chơi</span><strong>${bpFmtVND(bk.activity)}</strong></div>
      </div>
    </div>

    ${adviceHtml}

    <div class="bp-section">
      <div class="bp-sec-head">
        <h4><i class="fa-solid fa-bus"></i> 1. So sánh Phương tiện từ Quận Bình Tân</h4>
        <span class="bp-sec-sub">${bpEsc(data.distanceNote || "")}</span>
      </div>
      <div class="bp-cards-col">${transportCardsHtml}</div>
      ${checkLinksHtml}
    </div>

    <div class="bp-section">
      <div class="bp-sec-head">
        <h4><i class="fa-solid fa-motorcycle"></i> 2. Di chuyển nội địa (Thuê xe máy &amp; xăng)</h4>
        <span class="bp-sec-sub">Tổng mục này: ${bpFmtVND(bk.rental)}</span>
      </div>
      <div class="bp-rental-bar">
        <label class="bp-rental-toggle">
          <input type="checkbox" id="bp-rent-bike-checkbox" ${PlannerState.rentMotorbike ? "checked" : ""} ${(Number(local.motorbikePerDay) || 0) === 0 ? "disabled" : ""}>
          <span>Thuê xe máy tại điểm đến (${bpFmtVND(local.motorbikePerDay)}/ngày × ${bk.days} ngày = ${bpFmtVND(bikeRentCost)})</span>
        </label>
        <span class="bp-sec-sub">Xăng ước tính: ${bpFmtVND(gasCost)}</span>
      </div>
      <div class="bp-opt-meta" style="margin-top:6px;"><i class="fa-regular fa-lightbulb"></i> ${bpEsc(local.note)}</div>
    </div>

    <div class="bp-section">
      <div class="bp-sec-head">
        <h4><i class="fa-solid fa-house-chimney-window"></i> 3. Lưu trú (${bk.nights} đêm)</h4>
        <span class="bp-sec-sub">Chọn mức phòng phù hợp túi tiền</span>
      </div>
      ${lodgingHtml}
    </div>

    <div class="bp-section">
      <div class="bp-sec-head">
        <h4><i class="fa-solid fa-utensils"></i> 4. Ăn uống (${bk.days} ngày cho 2 người)</h4>
        <span class="bp-sec-sub">Bám sát giá quán thực tế địa phương</span>
      </div>
      <div class="bp-cards-grid">${foodCardsHtml}</div>
      ${foodSpotsHtml}
    </div>

    <div class="bp-section">
      <div class="bp-sec-head">
        <h4><i class="fa-solid fa-ticket"></i> 5. Gói Vé tham quan &amp; Vui chơi (2 người)</h4>
        <span class="bp-sec-sub">Linh động theo ngân sách — khớp với lịch trình gợi ý</span>
      </div>
      <div class="bp-cards-col">${actCardsHtml}</div>
    </div>
  `;
}

// =========================================================
// 5. ĐẨY DỰ TRÙ SANG TAB CHI PHÍ & MỞ LỊCH TRÌNH KHỚP GÓI
// =========================================================

async function handlePushEstimateToBudget() {
  if (PlannerState.isPushing) return;
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể đẩy dự trù sang Tab Chi phí.", "error");
    return;
  }

  const tripSelect = document.getElementById("bp-push-trip-select");
  const tripId = tripSelect ? tripSelect.value : "";
  if (!tripId) {
    showToast("Hãy tạo ít nhất 1 chuyến đi ở Tab Lịch trình trước nhé!", "error");
    return;
  }

  const bk = computeCurrentBreakdown();
  if (!bk.data) return;

  const itemsToPush = [];
  if (bk.transport > 0) {
    itemsToPush.push({
      category: "transport",
      name: `Di chuyển 2 người: ${bk.tr.type}`,
      estimated: bk.transport,
      note: `${bk.tr.providers} · ${bk.tr.pickupNote}`
    });
  }
  if (bk.rental > 0) {
    itemsToPush.push({
      category: "rental",
      name: PlannerState.rentMotorbike
        ? `Thuê xe máy & xăng (${bk.days} ngày)`
        : `Xăng xe di chuyển tại điểm đến (${bk.days} ngày)`,
      estimated: bk.rental,
      note: bk.data.localRental ? bk.data.localRental.note : ""
    });
  }
  if (bk.lodging > 0) {
    itemsToPush.push({
      category: "homestay",
      name: `${bk.lodge.label} (${bk.nights} đêm)`,
      estimated: bk.lodging,
      note: `${bpFmtVND(bk.lodge.perNight)}/đêm · ${bk.lodge.note}`
    });
  }
  if (bk.foodCost > 0) {
    itemsToPush.push({
      category: "food",
      name: `Ăn uống 2 người (${bk.days} ngày — ${bk.food.label})`,
      estimated: bk.foodCost,
      note: bk.food.note
    });
  }
  if (bk.activity > 0) {
    itemsToPush.push({
      category: "ticket",
      name: `Vé & Vui chơi: ${bk.act.label}`,
      estimated: bk.activity,
      note: bk.act.summary
    });
  }

  const btn = document.getElementById("bp-push-budget-btn");
  PlannerState.isPushing = true;
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang đẩy...`;

  try {
    const batch = db.batch();
    itemsToPush.forEach((it) => {
      const ref = db.collection("expenses").doc();
      batch.set(ref, {
        tripId,
        category: it.category,
        name: it.name,
        estimated: it.estimated,
        actual: 0,
        paidBy: "split",
        note: it.note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    });
    await batch.commit();

    if (typeof BudgetState !== "undefined") {
      BudgetState.selectedTripId = tripId;
      const filterSel = document.getElementById("budget-trip-select");
      if (filterSel) filterSel.value = tripId;
      if (typeof renderBudgetView === "function") renderBudgetView();
    }

    closeModal("planner-modal");
    // Chuyển sang Tab Chi phí để xem ngay kết quả
    const budgetTabBtn = document.querySelector('.tab-btn[data-tab="budget"]');
    if (budgetTabBtn) budgetTabBtn.click();

    showToast(`Đã đẩy trọn ${itemsToPush.length} hạng mục dự trù (${bpFmtVND(bk.total)}) sang Tab Chi phí! 💙`, "success");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  } finally {
    PlannerState.isPushing = false;
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-file-import"></i> Đẩy dự trù sang Tab Chi phí`;
  }
}

function handleOpenMatchingItinerary() {
  const bk = computeCurrentBreakdown();
  if (!bk.data) return;

  if (typeof openSuggestModal !== "function") {
    showToast("Chưa tải được tính năng Gợi ý lịch trình.", "error");
    return;
  }

  const tripSelect = document.getElementById("bp-push-trip-select");
  const chosenTripId = tripSelect ? tripSelect.value : "";

  if (!chosenTripId && (!AppState.selectedTripId || !(AppState.trips || []).length)) {
    showToast("Hãy tạo một chuyến đi ở Tab Lịch trình trước để xem lịch trình từng ngày nhé!", "info");
    return;
  }

  closeModal("planner-modal");

  // Chuyển sang Tab Lịch trình & chọn đúng chuyến đi
  const itinTabBtn = document.querySelector('.tab-btn[data-tab="itinerary"]');
  if (itinTabBtn) itinTabBtn.click();

  if (chosenTripId && AppState.selectedTripId !== chosenTripId && typeof selectTrip === "function") {
    selectTrip(chosenTripId);
  }

  setTimeout(() => {
    openSuggestModal("itinerary");
    if (typeof SuggestState !== "undefined" && typeof rebuildPlanAndRender === "function") {
      SuggestState.selectedDestId = bk.data.id;
      rebuildPlanAndRender();

      // Tự khớp chủ đề ngày giữa với gói vé bạn vừa chọn ở bộ tối ưu ngân sách
      const linkedThemeId = bk.act && bk.act.linkedThemeId;
      const guide = typeof getGuideById === "function" ? getGuideById(bk.data.id) : null;
      if (linkedThemeId && guide && Array.isArray(guide.fullDays)) {
        const themeIdx = guide.fullDays.findIndex((t) => t.id === linkedThemeId);
        if (themeIdx >= 0 && Array.isArray(SuggestState.dayPlans)) {
          const midDay = SuggestState.dayPlans.find((d) => d.role === "middle" || d.role === "single");
          if (midDay) {
            midDay.themeIdx = themeIdx;
            SuggestState.selectedDayIndex = midDay.dayIndex;
            if (typeof renderSuggestModalContent === "function") {
              renderSuggestModalContent();
            }
          }
        }
      }
    }
  }, 150);
}

// =========================================================
// 6. TỰ ĐỘNG GẮN VÀO HỆ THỐNG (KHÔNG SỬA app.js / budget.js)
// =========================================================

window.Stage3Hooks = window.Stage3Hooks || [];
window.Stage3Hooks.push(syncPlannerTripSelect);

if (typeof window.renderTripDetail === "function" && !window._plannerDetailWrapped) {
  window._plannerDetailWrapped = true;
  const _origRenderDetail = window.renderTripDetail;
  window.renderTripDetail = function () {
    _origRenderDetail();
    injectItineraryPlannerButton();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  injectPlannerStyles();
  injectPlannerModal();
  injectPlannerButtons();
});
