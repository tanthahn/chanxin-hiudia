// =========================================================
// GIAI ĐOẠN 3 - TAB CHI PHÍ & NGÂN SÁCH (budget.js)
// (Cải tiến: Tách riêng khoản chia đôi và khoản trả riêng)
// =========================================================

const EXPENSE_CATEGORIES = [
  { id: "transport", label: "Di chuyển", icon: "fa-plane-departure", color: "#2b8cee" },
  { id: "rental", label: "Thuê xe", icon: "fa-motorcycle", color: "#0ea5e9" },
  { id: "homestay", label: "Homestay", icon: "fa-house-chimney-window", color: "#6366f1" },
  { id: "food", label: "Ăn uống", icon: "fa-utensils", color: "#f59e0b" },
  { id: "ticket", label: "Vé tham quan", icon: "fa-ticket", color: "#10b981" },
  { id: "other", label: "Khác", icon: "fa-bag-shopping", color: "#ec4899" }
];

const PAID_BY_LABELS = {
  split: "Chia đôi / Quỹ chung",
  chanxin: "Chân Xìn trả riêng",
  hiudia: "Hỉu Dìa trả riêng"
};

const BudgetState = {
  expenses: [],
  selectedTripId: "",
  selectedCategory: "ALL",
  unsubExpenses: null,
  chartInstance: null
};

// =========================================================
// 1. TIỆN ÍCH ĐỊNH DẠNG TIỀN VNĐ
// =========================================================

function formatNumberVN(num) {
  const n = Math.round(Number(num) || 0);
  return new Intl.NumberFormat("vi-VN").format(n);
}

function formatVND(num) {
  return `${formatNumberVN(num)} ₫`;
}

function parseVND(str) {
  if (typeof str === "number") return Math.max(0, Math.round(str));
  const digits = String(str || "").replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function getCategoryMeta(catId) {
  return EXPENSE_CATEGORIES.find((c) => c.id === catId) || EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1];
}

// =========================================================
// 2. KẾT NỐI DỮ LIỆU FIRESTORE & ĐỒNG BỘ CHUYẾN ĐI
// =========================================================

function subscribeExpenses() {
  if (BudgetState.unsubExpenses) BudgetState.unsubExpenses();
  if (!db) return;

  BudgetState.unsubExpenses = db
    .collection("expenses")
    .onSnapshot(
      (snapshot) => {
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        list.sort((a, b) => {
          const ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
          const tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
          return tb - ta;
        });
        BudgetState.expenses = list;
        renderBudgetView();
      },
      (err) => {
        showToast(translateFirebaseError(err), "error");
      }
    );
}

function cleanupExpenses() {
  if (BudgetState.unsubExpenses) {
    BudgetState.unsubExpenses();
    BudgetState.unsubExpenses = null;
  }
  BudgetState.expenses = [];
  if (BudgetState.chartInstance) {
    BudgetState.chartInstance.destroy();
    BudgetState.chartInstance = null;
  }
}

function syncBudgetTripSelects() {
  const filterSelect = document.getElementById("budget-trip-select");
  const modalSelect = document.getElementById("expense-trip");
  if (!filterSelect || !modalSelect) return;

  const trips = AppState.trips || [];

  const validTripIds = new Set(trips.map((t) => t.id));
  if (BudgetState.selectedTripId !== "ALL" && !validTripIds.has(BudgetState.selectedTripId)) {
    if (AppState.selectedTripId && validTripIds.has(AppState.selectedTripId)) {
      BudgetState.selectedTripId = AppState.selectedTripId;
    } else if (trips.length > 0) {
      BudgetState.selectedTripId = trips[0].id;
    } else {
      BudgetState.selectedTripId = "ALL";
    }
  }

  const tripOptions = trips
    .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${formatDateShortVN(t.startDate)})</option>`)
    .join("");

  filterSelect.innerHTML = `<option value="ALL">Tất cả chuyến đi</option>${tripOptions}`;
  filterSelect.value = BudgetState.selectedTripId;

  const prevModalVal = modalSelect.value;
  modalSelect.innerHTML =
    trips.length === 0
      ? `<option value="">(Hãy tạo chuyến đi ở tab Lịch trình trước)</option>`
      : tripOptions;
  if (prevModalVal && validTripIds.has(prevModalVal)) {
    modalSelect.value = prevModalVal;
  }

  renderBudgetView();
}

function getFilteredExpenses() {
  return BudgetState.expenses.filter((item) => {
    const matchTrip =
      BudgetState.selectedTripId === "ALL" ||
      !BudgetState.selectedTripId ||
      item.tripId === BudgetState.selectedTripId;
    const matchCat =
      BudgetState.selectedCategory === "ALL" ||
      item.category === BudgetState.selectedCategory;
    return matchTrip && matchCat;
  });
}

// =========================================================
// 3. HIỂN THỊ TỔNG QUAN, PHÂN BỔ THANH TOÁN, BIỂU ĐỒ & DANH SÁCH
// =========================================================

function renderBudgetView() {
  const summaryEl = document.getElementById("budget-summary");
  const listEl = document.getElementById("expenses-list");
  if (!summaryEl || !listEl) return;

  const tripExpenses = BudgetState.expenses.filter(
    (item) =>
      BudgetState.selectedTripId === "ALL" ||
      !BudgetState.selectedTripId ||
      item.tripId === BudgetState.selectedTripId
  );

  let totalEst = 0;
  let totalAct = 0;
  let splitTotal = 0;
  let chanXinTotal = 0;
  let hiuDiaTotal = 0;
  let hasEstimatedFallback = false;

  tripExpenses.forEach((item) => {
    const est = parseVND(item.estimated);
    const act = parseVND(item.actual);
    totalEst += est;
    totalAct += act;

    // Ưu tiên lấy giá thực tế; nếu chưa ghi thực tế thì tạm tính theo giá dự kiến
    const effectiveAmount = act > 0 ? act : est;
    if (act === 0 && est > 0) {
      hasEstimatedFallback = true;
    }

    if (item.paidBy === "chanxin") {
      chanXinTotal += effectiveAmount;
    } else if (item.paidBy === "hiudia") {
      hiuDiaTotal += effectiveAmount;
    } else {
      splitTotal += effectiveAmount;
    }
  });

  const diff = totalAct - totalEst;
  let diffText = "Vừa khít dự kiến";
  let diffClass = "stat-neutral";
  if (totalAct === 0 && totalEst > 0) {
    diffText = "Chưa ghi chi phí thực tế";
  } else if (diff > 0) {
    diffText = `Vượt dự kiến +${formatVND(diff)}`;
    diffClass = "stat-over";
  } else if (diff < 0) {
    diffText = `Tiết kiệm ${formatVND(Math.abs(diff))}`;
    diffClass = "stat-save";
  }

  // Chỉ hiển thị dòng nào có số tiền > 0 (không tự chia đôi khoản trả riêng)
  const breakdownRows = [];
  if (splitTotal > 0) {
    const halfSplit = Math.round(splitTotal / 2);
    breakdownRows.push(`
      <div class="split-row">
        <span>Chia đôi mỗi người <small>(quỹ chung ${formatVND(splitTotal)})</small></span>
        <strong>${formatVND(halfSplit)}</strong>
      </div>
    `);
  }
  if (chanXinTotal > 0) {
    breakdownRows.push(`
      <div class="split-row">
        <span>Chân Xìn trả riêng</span>
        <strong>${formatVND(chanXinTotal)}</strong>
      </div>
    `);
  }
  if (hiuDiaTotal > 0) {
    breakdownRows.push(`
      <div class="split-row">
        <span>Hỉu Dìa trả riêng</span>
        <strong>${formatVND(hiuDiaTotal)}</strong>
      </div>
    `);
  }

  const breakdownContent =
    breakdownRows.length === 0
      ? `<div class="stat-value">0 ₫</div><div class="stat-sub">Chưa có khoản thanh toán</div>`
      : `<div class="split-breakdown">${breakdownRows.join("")}</div>
         ${hasEstimatedFallback ? `<div class="stat-sub split-footnote">* Khoản chưa có thực tế đang tạm tính theo dự kiến</div>` : ""}`;

  summaryEl.innerHTML = `
    <div class="stat-card card">
      <div class="stat-label"><i class="fa-regular fa-clipboard"></i> Tổng dự kiến</div>
      <div class="stat-value">${formatVND(totalEst)}</div>
      <div class="stat-sub">${tripExpenses.length} khoản chi</div>
    </div>
    <div class="stat-card card">
      <div class="stat-label"><i class="fa-solid fa-coins"></i> Tổng thực tế</div>
      <div class="stat-value text-ocean">${formatVND(totalAct)}</div>
      <div class="stat-sub ${diffClass}">${diffText}</div>
    </div>
    <div class="stat-card card stat-highlight">
      <div class="stat-label"><i class="fa-solid fa-wallet"></i> Phân bổ thanh toán</div>
      ${breakdownContent}
    </div>
  `;

  renderBudgetChart(tripExpenses);
  renderExpensesList();
}

function renderBudgetChart(tripExpenses) {
  const canvas = document.getElementById("budget-chart");
  const emptyEl = document.getElementById("budget-chart-empty");
  if (!canvas || !emptyEl) return;

  const hasData = tripExpenses.some((e) => parseVND(e.estimated) > 0 || parseVND(e.actual) > 0);
  if (!hasData || typeof Chart === "undefined") {
    canvas.classList.add("hidden");
    emptyEl.classList.remove("hidden");
    emptyEl.textContent =
      typeof Chart === "undefined"
        ? "Không tải được thư viện biểu đồ (kiểm tra kết nối mạng)."
        : "Thêm ít nhất 1 khoản chi để xem biểu đồ so sánh dự kiến và thực tế nhé!";
    if (BudgetState.chartInstance) {
      BudgetState.chartInstance.destroy();
      BudgetState.chartInstance = null;
    }
    return;
  }

  canvas.classList.remove("hidden");
  emptyEl.classList.add("hidden");

  const labels = EXPENSE_CATEGORIES.map((c) => c.label);
  const estData = EXPENSE_CATEGORIES.map((c) =>
    tripExpenses.filter((e) => e.category === c.id).reduce((sum, e) => sum + parseVND(e.estimated), 0)
  );
  const actData = EXPENSE_CATEGORIES.map((c) =>
    tripExpenses.filter((e) => e.category === c.id).reduce((sum, e) => sum + parseVND(e.actual), 0)
  );

  if (BudgetState.chartInstance) {
    BudgetState.chartInstance.destroy();
  }

  BudgetState.chartInstance = new Chart(canvas.getContext("2d"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Dự kiến (VNĐ)",
          data: estData,
          backgroundColor: "rgba(142, 202, 255, 0.85)",
          borderColor: "#55abff",
          borderWidth: 1,
          borderRadius: 6
        },
        {
          label: "Thực tế (VNĐ)",
          data: actData,
          backgroundColor: "rgba(43, 140, 238, 0.92)",
          borderColor: "#176fd0",
          borderWidth: 1,
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: { font: { family: "Nunito", weight: "700" } }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${formatVND(ctx.raw)}`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (val) => (val >= 1000000 ? `${(val / 1000000).toFixed(1)}tr` : val >= 1000 ? `${Math.round(val / 1000)}k` : val)
          }
        }
      }
    }
  });
}

function renderExpensesList() {
  const listEl = document.getElementById("expenses-list");
  if (!listEl) return;

  const filtered = getFilteredExpenses();
  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state card">
        <i class="fa-solid fa-receipt empty-icon"></i>
        <h3>Chưa có khoản chi nào</h3>
        <p>Bấm <strong>+ Thêm khoản chi</strong> để bắt đầu dự trù ngân sách cho chuyến đi nhé!</p>
      </div>
    `;
    return;
  }

  const tripMap = {};
  (AppState.trips || []).forEach((t) => {
    tripMap[t.id] = t.name;
  });

  listEl.innerHTML = filtered
    .map((item) => {
      const cat = getCategoryMeta(item.category);
      const est = parseVND(item.estimated);
      const act = parseVND(item.actual);
      const paidLabel = PAID_BY_LABELS[item.paidBy] || PAID_BY_LABELS.split;
      const tripBadge =
        BudgetState.selectedTripId === "ALL" && item.tripId
          ? `<span class="badge badge-upcoming">${escapeHtml(tripMap[item.tripId] || "Chuyến đã xóa")}</span>`
          : "";
      const noteHtml = item.note ? `<div class="expense-note">${escapeHtml(item.note)}</div>` : "";

      return `
        <div class="expense-row card" data-expense-id="${escapeHtml(item.id)}">
          <div class="expense-info">
            <div class="expense-title-line">
              <span class="cat-badge" style="--cat-color: ${cat.color}">
                <i class="fa-solid ${cat.icon}"></i> ${cat.label}
              </span>
              <span class="expense-name">${escapeHtml(item.name)}</span>
            </div>
            <div class="expense-meta-line">
              <span class="paid-tag"><i class="fa-regular fa-user"></i> ${paidLabel}</span>
              ${tripBadge}
            </div>
            ${noteHtml}
          </div>

          <div class="expense-prices">
            <label class="inline-price-field">
              <span>Dự kiến (₫)</span>
              <input
                type="text"
                inputmode="numeric"
                class="inline-price-input"
                data-inline-field="estimated"
                data-expense-id="${escapeHtml(item.id)}"
                value="${formatNumberVN(est)}"
              >
            </label>
            <label class="inline-price-field">
              <span>Thực tế (₫)</span>
              <input
                type="text"
                inputmode="numeric"
                class="inline-price-input actual"
                data-inline-field="actual"
                data-expense-id="${escapeHtml(item.id)}"
                value="${formatNumberVN(act)}"
              >
            </label>
          </div>

          <div class="expense-actions">
            <button class="icon-btn" data-edit-expense="${escapeHtml(item.id)}" title="Sửa chi tiết">
              <i class="fa-regular fa-pen-to-square"></i>
            </button>
            <button class="icon-btn" data-del-expense="${escapeHtml(item.id)}" title="Xóa khoản chi">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

// =========================================================
// 4. THÊM / SỬA TRỰC TIẾP / XÓA KHOẢN CHI
// =========================================================

function openExpenseModal(expense = null) {
  if (!AppState.trips || AppState.trips.length === 0) {
    showToast("Hãy tạo ít nhất 1 chuyến đi ở tab Lịch trình trước nhé!", "error");
    return;
  }

  document.getElementById("expense-modal-title").textContent = expense
    ? "Sửa khoản chi"
    : "Thêm khoản chi mới";
  document.getElementById("expense-id").value = expense ? expense.id : "";

  const defaultTrip =
    (expense && expense.tripId) ||
    (BudgetState.selectedTripId !== "ALL" ? BudgetState.selectedTripId : AppState.trips[0].id);
  document.getElementById("expense-trip").value = defaultTrip;
  document.getElementById("expense-category").value = expense ? expense.category || "food" : "food";
  document.getElementById("expense-name").value = expense ? expense.name || "" : "";
  document.getElementById("expense-estimated").value = expense ? formatNumberVN(expense.estimated) : "";
  document.getElementById("expense-actual").value = expense ? formatNumberVN(expense.actual) : "";
  document.getElementById("expense-paidby").value = expense ? expense.paidBy || "split" : "split";
  document.getElementById("expense-note").value = expense ? expense.note || "" : "";

  openModal("expense-modal");
}

async function handleExpenseSubmit(e) {
  e.preventDefault();
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu khoản chi lúc này.", "error");
    return;
  }

  const id = document.getElementById("expense-id").value;
  const tripId = document.getElementById("expense-trip").value;
  const name = document.getElementById("expense-name").value.trim();

  if (!tripId) {
    showToast("Vui lòng chọn chuyến đi.", "error");
    return;
  }

  const payload = {
    tripId,
    category: document.getElementById("expense-category").value,
    name,
    estimated: parseVND(document.getElementById("expense-estimated").value),
    actual: parseVND(document.getElementById("expense-actual").value),
    paidBy: document.getElementById("expense-paidby").value,
    note: document.getElementById("expense-note").value.trim(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  const btn = document.getElementById("expense-submit-btn");
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    if (id) {
      await db.collection("expenses").doc(id).update(payload);
      showToast("Đã cập nhật khoản chi!", "success");
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await db.collection("expenses").add(payload);
      showToast("Đã thêm khoản chi mới!", "success");
    }
    closeModal("expense-modal");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Lưu khoản chi";
  }
}

async function handleInlinePriceSave(inputEl) {
  const id = inputEl.dataset.expenseId;
  const field = inputEl.dataset.inlineField;
  const newVal = parseVND(inputEl.value);
  inputEl.value = formatNumberVN(newVal);

  const existing = BudgetState.expenses.find((e) => e.id === id);
  if (!existing) return;
  if (parseVND(existing[field]) === newVal) return;

  if (!navigator.onLine) {
    showToast("Đang mất mạng, giá mới chưa được lưu.", "error");
    inputEl.value = formatNumberVN(existing[field]);
    return;
  }

  try {
    await db.collection("expenses").doc(id).update({
      [field]: newVal,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast("Đã cập nhật số tiền!", "success");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
    inputEl.value = formatNumberVN(existing[field]);
  }
}

async function deleteExpense(id) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, chưa thể xóa khoản chi.", "error");
    return;
  }
  try {
    await db.collection("expenses").doc(id).delete();
    showToast("Đã xóa khoản chi.", "info");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 5. GẮN SỰ KIỆN & TỰ ĐỘNG ĐỒNG BỘ
// =========================================================

function bindBudgetEvents() {
  const tripSelect = document.getElementById("budget-trip-select");
  const catFilter = document.getElementById("budget-cat-filter");
  const addBtn = document.getElementById("add-expense-btn");
  const form = document.getElementById("expense-form");
  const listEl = document.getElementById("expenses-list");
  const paidBySelect = document.getElementById("expense-paidby");

  if (!tripSelect || !form) return;

  // Cập nhật nhãn rõ nghĩa hơn trong hộp thoại thêm khoản chi
  if (paidBySelect) {
    paidBySelect.innerHTML = `
      <option value="split">Chia đôi / Quỹ chung</option>
      <option value="chanxin">Chân Xìn trả riêng (không chia)</option>
      <option value="hiudia">Hỉu Dìa trả riêng (không chia)</option>
    `;
  }

  tripSelect.addEventListener("change", () => {
    BudgetState.selectedTripId = tripSelect.value;
    renderBudgetView();
  });

  catFilter.addEventListener("change", () => {
    BudgetState.selectedCategory = catFilter.value;
    renderBudgetView();
  });

  addBtn.addEventListener("click", () => openExpenseModal());
  form.addEventListener("submit", handleExpenseSubmit);

  ["expense-estimated", "expense-actual"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("blur", () => {
      if (el.value.trim() !== "") el.value = formatNumberVN(parseVND(el.value));
    });
  });

  listEl.addEventListener("focusin", (e) => {
    if (e.target.classList.contains("inline-price-input")) {
      const val = parseVND(e.target.value);
      e.target.value = val === 0 ? "" : String(val);
      e.target.select();
    }
  });

  listEl.addEventListener("focusout", (e) => {
    if (e.target.classList.contains("inline-price-input")) {
      handleInlinePriceSave(e.target);
    }
  });

  listEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("inline-price-input")) {
      e.preventDefault();
      e.target.blur();
    }
  });

  listEl.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-expense]");
    if (editBtn) {
      const item = BudgetState.expenses.find((x) => x.id === editBtn.dataset.editExpense);
      if (item) openExpenseModal(item);
      return;
    }

    const delBtn = e.target.closest("[data-del-expense]");
    if (delBtn) {
      const item = BudgetState.expenses.find((x) => x.id === delBtn.dataset.delExpense);
      if (item) {
        openConfirmModal(
          "Xóa khoản chi này?",
          `Bạn chắc chắn muốn xóa "${item.name}" khỏi ngân sách chứ?`,
          () => deleteExpense(item.id)
        );
      }
    }
  });

  const budgetTabBtn = document.querySelector('.tab-btn[data-tab="budget"]');
  if (budgetTabBtn) {
    budgetTabBtn.addEventListener("click", () => {
      setTimeout(() => renderBudgetView(), 60);
    });
  }
}

window.Stage3Hooks = window.Stage3Hooks || [];
window.Stage3Hooks.push(syncBudgetTripSelects);

if (!window._stage3HookInstalled && typeof window.renderTripsList === "function") {
  window._stage3HookInstalled = true;
  const _origRenderTripsList = window.renderTripsList;
  window.renderTripsList = function () {
    _origRenderTripsList();
    window.Stage3Hooks.forEach((fn) => {
      try {
        fn();
      } catch (err) {}
    });
  };
}

document.addEventListener("DOMContentLoaded", () => {
  bindBudgetEvents();
  if (typeof auth !== "undefined" && auth) {
    auth.onAuthStateChanged((user) => {
      if (user) {
        subscribeExpenses();
        syncBudgetTripSelects();
      } else {
        cleanupExpenses();
      }
    });
  }
});
