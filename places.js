// =========================================================
// GIAI ĐOẠN 3 - TAB ĐỊA ĐIỂM, HOMESTAY, THUÊ XE, QUÁN ĂN (places.js)
// =========================================================

const PLACE_CATEGORIES = [
  { id: "rental", label: "Thuê xe", icon: "fa-motorcycle", bg: "linear-gradient(135deg, #bae6fd, #e0f2fe)", color: "#0369a1" },
  { id: "homestay", label: "Homestay", icon: "fa-house-chimney-window", bg: "linear-gradient(135deg, #c7d2fe, #e0e7ff)", color: "#4338ca" },
  { id: "food", label: "Quán ăn", icon: "fa-utensils", bg: "linear-gradient(135deg, #fde68a, #fef3c7)", color: "#b45309" },
  { id: "spot", label: "Địa điểm", icon: "fa-camera-retro", bg: "linear-gradient(135deg, #a7f3d0, #d1fae5)", color: "#047857" }
];

const PLACE_STATUSES = {
  watching: { label: "Đang xem", className: "status-watching", order: 2 },
  booked: { label: "Đã đặt", className: "status-booked", order: 1 },
  visited: { label: "Đã đi", className: "status-visited", order: 3 }
};

const PlacesState = {
  places: [],
  tripFilter: "ALL", // "ALL" | "WISHLIST" | tripId
  categoryFilter: "ALL",
  statusFilter: "ALL",
  sortBy: "newest",
  unsubPlaces: null
};

// =========================================================
// 1. TIỆN ÍCH CHO TAB ĐỊA ĐIỂM
// =========================================================

function placeFormatNum(num) {
  const n = Math.round(Number(num) || 0);
  return new Intl.NumberFormat("vi-VN").format(n);
}

function placeFormatVND(num) {
  return `${placeFormatNum(num)} ₫`;
}

function placeParseVND(str) {
  if (typeof str === "number") return Math.max(0, Math.round(str));
  const digits = String(str || "").replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function getPlaceCatMeta(catId) {
  return PLACE_CATEGORIES.find((c) => c.id === catId) || PLACE_CATEGORIES[3];
}

function normalizeSafeUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^(javascript|data|vbscript):/i.test(s)) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(s)) return `https://${s}`;
  return "";
}

function renderRatingHearts(rating) {
  const score = Math.max(0, Math.min(5, Number(rating) || 0));
  if (score === 0) {
    return `<span class="rating-empty">Chưa chấm điểm</span>`;
  }
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += i <= score
      ? `<i class="fa-solid fa-heart"></i>`
      : `<i class="fa-regular fa-heart"></i>`;
  }
  return `<span class="rating-hearts" title="${score}/5 tim">${html} <span class="rating-num">${score}/5</span></span>`;
}

// =========================================================
// 2. KẾT NỐI FIRESTORE & ĐỒNG BỘ CHUYẾN ĐI
// =========================================================

function subscribePlaces() {
  if (PlacesState.unsubPlaces) PlacesState.unsubPlaces();
  if (!db) return;

  PlacesState.unsubPlaces = db
    .collection("places")
    .onSnapshot(
      (snapshot) => {
        PlacesState.places = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        renderPlacesGrid();
      },
      (err) => {
        showToast(translateFirebaseError(err), "error");
      }
    );
}

function cleanupPlaces() {
  if (PlacesState.unsubPlaces) {
    PlacesState.unsubPlaces();
    PlacesState.unsubPlaces = null;
  }
  PlacesState.places = [];
}

function syncPlacesTripSelects() {
  const filterSelect = document.getElementById("places-trip-filter");
  const modalSelect = document.getElementById("place-trip");
  if (!filterSelect || !modalSelect) return;

  const trips = AppState.trips || [];
  const validIds = new Set(trips.map((t) => t.id));

  if (
    PlacesState.tripFilter !== "ALL" &&
    PlacesState.tripFilter !== "WISHLIST" &&
    !validIds.has(PlacesState.tripFilter)
  ) {
    PlacesState.tripFilter = "ALL";
  }

  const tripOptions = trips
    .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${formatDateShortVN(t.startDate)})</option>`)
    .join("");

  filterSelect.innerHTML = `
    <option value="ALL">Tất cả địa điểm</option>
    <option value="WISHLIST">Danh sách muốn đi (chưa gắn chuyến)</option>
    ${tripOptions}
  `;
  filterSelect.value = PlacesState.tripFilter;

  const prevModalVal = modalSelect.value;
  modalSelect.innerHTML = `
    <option value="">Danh sách muốn đi (chưa gắn chuyến)</option>
    ${tripOptions}
  `;
  if (prevModalVal && validIds.has(prevModalVal)) {
    modalSelect.value = prevModalVal;
  }

  renderPlacesGrid();
}

// =========================================================
// 3. LỌC, SẮP XẾP & HIỂN THỊ THẺ ĐỊA ĐIỂM
// =========================================================

function getFilteredAndSortedPlaces() {
  const filtered = PlacesState.places.filter((p) => {
    const tripId = p.tripId || "";
    if (PlacesState.tripFilter === "WISHLIST" && tripId !== "") return false;
    if (
      PlacesState.tripFilter !== "ALL" &&
      PlacesState.tripFilter !== "WISHLIST" &&
      tripId !== PlacesState.tripFilter
    ) {
      return false;
    }

    if (PlacesState.categoryFilter !== "ALL" && p.category !== PlacesState.categoryFilter) {
      return false;
    }

    if (PlacesState.statusFilter !== "ALL" && (p.status || "watching") !== PlacesState.statusFilter) {
      return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    if (PlacesState.sortBy === "price-asc") {
      const pa = placeParseVND(a.price);
      const pb = placeParseVND(b.price);
      if (pa === 0 && pb > 0) return 1;
      if (pb === 0 && pa > 0) return -1;
      return pa - pb;
    }
    if (PlacesState.sortBy === "price-desc") {
      return placeParseVND(b.price) - placeParseVND(a.price);
    }
    if (PlacesState.sortBy === "rating-desc") {
      return (Number(b.rating) || 0) - (Number(a.rating) || 0);
    }
    if (PlacesState.sortBy === "status") {
      const oa = (PLACE_STATUSES[a.status] || PLACE_STATUSES.watching).order;
      const ob = (PLACE_STATUSES[b.status] || PLACE_STATUSES.watching).order;
      return oa - ob;
    }
    // Mặc định: mới nhất lên đầu
    const ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
    const tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
    return tb - ta;
  });

  return filtered;
}

function renderPlacesGrid() {
  const grid = document.getElementById("places-grid");
  const countEl = document.getElementById("places-count-text");
  if (!grid) return;

  const list = getFilteredAndSortedPlaces();
  if (countEl) {
    countEl.textContent = `${list.length} mục`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state card places-empty-full">
        <i class="fa-solid fa-map-location-dot empty-icon"></i>
        <h3>Chưa có địa điểm nào khớp bộ lọc</h3>
        <p>Bấm <strong>+ Thêm địa điểm</strong> để lưu thuê xe, homestay, quán ngon hoặc nơi hai đứa muốn đi nhé!</p>
      </div>
    `;
    return;
  }

  const tripMap = {};
  (AppState.trips || []).forEach((t) => {
    tripMap[t.id] = t;
  });

  grid.innerHTML = list
    .map((p) => {
      const cat = getPlaceCatMeta(p.category);
      const statusKey = PLACE_STATUSES[p.status] ? p.status : "watching";
      const statusInfo = PLACE_STATUSES[statusKey];
      const trip = p.tripId ? tripMap[p.tripId] : null;
      const priceVal = placeParseVND(p.price);

      const safeImg = normalizeSafeUrl(p.imageUrl);
      const safeMaps =
        normalizeSafeUrl(p.mapsUrl) ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          p.name + (trip && trip.destination ? " " + trip.destination : "")
        )}`;
      const safeReview = normalizeSafeUrl(p.reviewUrl);
      const cleanPhone = String(p.phone || "").replace(/[^\d+]/g, "");

      const tripBadge = trip
        ? `<span class="badge badge-upcoming"><i class="fa-solid fa-suitcase"></i> ${escapeHtml(trip.name)}</span>`
        : `<span class="badge badge-wishlist"><i class="fa-solid fa-heart"></i> Danh sách muốn đi</span>`;

      const phoneHtml = p.phone
        ? `<a href="tel:${escapeHtml(cleanPhone)}" class="place-contact-link">
             <i class="fa-solid fa-phone"></i> ${escapeHtml(p.phone)}
           </a>`
        : "";

      const noteHtml = p.note
        ? `<div class="place-note"><i class="fa-regular fa-note-sticky"></i> ${escapeHtml(p.note)}</div>`
        : "";

      const reviewNoteHtml = p.reviewNote
        ? `<div class="place-review-box">
             <strong><i class="fa-solid fa-comment-dots"></i> Nhận xét của hai đứa:</strong>
             <div>${escapeHtml(p.reviewNote)}</div>
           </div>`
        : "";

      const reviewLinkBtn = safeReview
        ? `<a href="${escapeHtml(safeReview)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">
             <i class="fa-solid fa-up-right-from-square"></i> Link review
           </a>`
        : "";

      return `
        <article class="place-card card">
          <div class="place-cover" style="background: ${cat.bg}; color: ${cat.color};">
            <div class="place-cover-fallback">
              <i class="fa-solid ${cat.icon}"></i>
              <span>${cat.label}</span>
            </div>
            ${
              safeImg
                ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.remove()">`
                : ""
            }
            <span class="place-cat-pill">
              <i class="fa-solid ${cat.icon}"></i> ${cat.label}
            </span>
            <div class="place-card-tools">
              <button class="place-tool-btn" data-edit-place="${escapeHtml(p.id)}" title="Sửa thẻ">
                <i class="fa-regular fa-pen-to-square"></i>
              </button>
              <button class="place-tool-btn danger" data-del-place="${escapeHtml(p.id)}" title="Xóa thẻ">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          <div class="place-body">
            <div class="place-title-row">
              <h3 class="place-name">${escapeHtml(p.name)}</h3>
              <select class="place-status-select ${statusInfo.className}" data-status-place="${escapeHtml(p.id)}" aria-label="Đổi trạng thái">
                <option value="watching" ${statusKey === "watching" ? "selected" : ""}>Đang xem</option>
                <option value="booked" ${statusKey === "booked" ? "selected" : ""}>Đã đặt</option>
                <option value="visited" ${statusKey === "visited" ? "selected" : ""}>Đã đi</option>
              </select>
            </div>

            <div class="place-badges">
              ${tripBadge}
            </div>

            <div class="place-price-rating">
              <div class="place-price">
                ${priceVal > 0 ? placeFormatVND(priceVal) : `<span class="price-tbd">Chưa ghi giá</span>`}
              </div>
              <div class="place-rating">${renderRatingHearts(p.rating)}</div>
            </div>

            ${phoneHtml}
            ${noteHtml}
            ${reviewNoteHtml}

            <div class="place-links">
              <a href="${escapeHtml(safeMaps)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-map-location-dot"></i> Mở Google Maps
              </a>
              ${reviewLinkBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// =========================================================
// 4. THÊM / SỬA / ĐỔI TRẠNG THÁI / XÓA ĐỊA ĐIỂM
// =========================================================

function openPlaceModal(place = null) {
  document.getElementById("place-modal-title").textContent = place
    ? "Sửa thông tin địa điểm"
    : "Thêm địa điểm mới";
  document.getElementById("place-id").value = place ? place.id : "";

  const defaultTrip =
    place
      ? place.tripId || ""
      : PlacesState.tripFilter !== "ALL" && PlacesState.tripFilter !== "WISHLIST"
        ? PlacesState.tripFilter
        : "";

  document.getElementById("place-trip").value = defaultTrip;
  document.getElementById("place-category").value = place ? place.category || "spot" : "spot";
  document.getElementById("place-status").value = place ? place.status || "watching" : "watching";
  document.getElementById("place-name").value = place ? place.name || "" : "";
  document.getElementById("place-price").value = place && placeParseVND(place.price) > 0 ? placeFormatNum(place.price) : "";
  document.getElementById("place-phone").value = place ? place.phone || "" : "";
  document.getElementById("place-rating").value = place ? String(place.rating || 0) : "0";
  document.getElementById("place-image").value = place ? place.imageUrl || "" : "";
  document.getElementById("place-maps").value = place ? place.mapsUrl || "" : "";
  document.getElementById("place-review-url").value = place ? place.reviewUrl || "" : "";
  document.getElementById("place-note").value = place ? place.note || "" : "";
  document.getElementById("place-review-note").value = place ? place.reviewNote || "" : "";

  openModal("place-modal");
}

async function handlePlaceSubmit(e) {
  e.preventDefault();
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu địa điểm lúc này.", "error");
    return;
  }

  const id = document.getElementById("place-id").value;
  const name = document.getElementById("place-name").value.trim();

  const payload = {
    tripId: document.getElementById("place-trip").value || "",
    category: document.getElementById("place-category").value,
    status: document.getElementById("place-status").value,
    name,
    price: placeParseVND(document.getElementById("place-price").value),
    phone: document.getElementById("place-phone").value.trim(),
    rating: Number(document.getElementById("place-rating").value) || 0,
    imageUrl: normalizeSafeUrl(document.getElementById("place-image").value),
    mapsUrl: normalizeSafeUrl(document.getElementById("place-maps").value),
    reviewUrl: normalizeSafeUrl(document.getElementById("place-review-url").value),
    note: document.getElementById("place-note").value.trim(),
    reviewNote: document.getElementById("place-review-note").value.trim(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  const btn = document.getElementById("place-submit-btn");
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    if (id) {
      await db.collection("places").doc(id).update(payload);
      showToast("Đã cập nhật địa điểm!", "success");
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await db.collection("places").add(payload);
      showToast("Đã lưu địa điểm mới! 💙", "success");
    }
    closeModal("place-modal");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Lưu địa điểm";
  }
}

async function handleQuickPlaceStatus(selectEl) {
  const id = selectEl.dataset.statusPlace;
  const newStatus = selectEl.value;
  const existing = PlacesState.places.find((p) => p.id === id);
  if (!existing) return;

  if (!navigator.onLine) {
    showToast("Đang mất mạng, chưa đổi được trạng thái.", "error");
    selectEl.value = existing.status || "watching";
    return;
  }

  try {
    await db.collection("places").doc(id).update({
      status: newStatus,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast(`Đã chuyển sang "${PLACE_STATUSES[newStatus].label}"!`, "success");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
    selectEl.value = existing.status || "watching";
  }
}

async function deletePlace(id) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, chưa thể xóa địa điểm.", "error");
    return;
  }
  try {
    await db.collection("places").doc(id).delete();
    showToast("Đã xóa địa điểm.", "info");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 5. GẮN SỰ KIỆN & ĐỒNG BỘ
// =========================================================

function bindPlacesEvents() {
  const tripFilter = document.getElementById("places-trip-filter");
  const catFilter = document.getElementById("places-cat-filter");
  const statusFilter = document.getElementById("places-status-filter");
  const sortSelect = document.getElementById("places-sort");
  const addBtn = document.getElementById("add-place-btn");
  const form = document.getElementById("place-form");
  const grid = document.getElementById("places-grid");
  const priceInput = document.getElementById("place-price");

  if (!tripFilter || !form || !grid) return;

  tripFilter.addEventListener("change", () => {
    PlacesState.tripFilter = tripFilter.value;
    renderPlacesGrid();
  });

  catFilter.addEventListener("change", () => {
    PlacesState.categoryFilter = catFilter.value;
    renderPlacesGrid();
  });

  statusFilter.addEventListener("change", () => {
    PlacesState.statusFilter = statusFilter.value;
    renderPlacesGrid();
  });

  sortSelect.addEventListener("change", () => {
    PlacesState.sortBy = sortSelect.value;
    renderPlacesGrid();
  });

  addBtn.addEventListener("click", () => openPlaceModal());
  form.addEventListener("submit", handlePlaceSubmit);

  if (priceInput) {
    priceInput.addEventListener("blur", () => {
      if (priceInput.value.trim() !== "") {
        priceInput.value = placeFormatNum(placeParseVND(priceInput.value));
      }
    });
  }

  grid.addEventListener("change", (e) => {
    const statusSel = e.target.closest("[data-status-place]");
    if (statusSel) {
      handleQuickPlaceStatus(statusSel);
    }
  });

  grid.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-place]");
    if (editBtn) {
      const place = PlacesState.places.find((x) => x.id === editBtn.dataset.editPlace);
      if (place) openPlaceModal(place);
      return;
    }

    const delBtn = e.target.closest("[data-del-place]");
    if (delBtn) {
      const place = PlacesState.places.find((x) => x.id === delBtn.dataset.delPlace);
      if (place) {
        openConfirmModal(
          "Xóa địa điểm này?",
          `Bạn chắc chắn muốn xóa "${place.name}" khỏi danh sách chứ?`,
          () => deletePlace(place.id)
        );
      }
    }
  });
}

window.Stage3Hooks = window.Stage3Hooks || [];
window.Stage3Hooks.push(syncPlacesTripSelects);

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
  bindPlacesEvents();
  if (typeof auth !== "undefined" && auth) {
    auth.onAuthStateChanged((user) => {
      if (user) {
        subscribePlaces();
        syncPlacesTripSelects();
      } else {
        cleanupPlaces();
      }
    });
  }
});
