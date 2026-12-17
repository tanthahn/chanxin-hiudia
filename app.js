// =========================================================
// CHUYỆN CỦA CHÂN XÌN VÀ HỈU DÌA - CORE APP (app.js v2)
// - Hỗ trợ ô Link ghim Google Maps (mapsUrl + trích tọa độ lat/lng & xóa tọa độ cũ khi sửa)
// - Sắp xếp hoạt động chuẩn theo số phút thực (khớp trip-pro.js)
// - Xóa chuyến đi tự dọn sạch expenses liên quan & đưa places về Danh sách muốn đi
// =========================================================

let auth = null;
let db = null;

// Trạng thái dùng chung cho toàn bộ các module
const AppState = {
  user: null,
  trips: [],
  selectedTripId: null,
  selectedDayFilter: "ALL",
  activities: [],
  currentView: "timeline", // "timeline" | "calendar"
  calendarYear: new Date().getFullYear(),
  calendarMonth: new Date().getMonth(), // 0 - 11
  unsubTrips: null,
  unsubActivities: null,
  pendingConfirmAction: null
};

// =========================================================
// 1. TIỆN ÍCH CHUNG (NGÀY THÁNG, MAPS, AN TOÀN HTML, THÔNG BÁO)
// =========================================================

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function parseDateStr(str) {
  if (!str) return null;
  const parts = str.split("-").map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayStr() {
  return toDateStr(new Date());
}

function formatDateVN(str) {
  const d = parseDateStr(str);
  if (!d) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function formatDateShortVN(str) {
  const d = parseDateStr(str);
  if (!d) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}`;
}

function formatDateFullVN(str) {
  const d = parseDateStr(str);
  if (!d) return "";
  const weekdays = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  return `${weekdays[d.getDay()]}, ${formatDateVN(str)}`;
}

function parseTimeToMins(raw) {
  const m = String(raw || "").trim().match(/^(\d{1,2})\s*[:hH]\s*(\d{2})/);
  if (!m) return 9999;
  const hh = parseInt(m[1], 10);
  const mm = parseInt(m[2], 10);
  return isNaN(hh) || isNaN(mm) ? 9999 : hh * 60 + mm;
}

function extractMapsUrlSafe(raw) {
  const s = String(raw || "").trim();
  if (!s || /^(javascript|data|vbscript):/i.test(s)) return "";
  const m = s.match(/https?:\/\/[^\s"'<>]+/i);
  return m ? m[0].replace(/[),.;]+$/, "") : "";
}

function extractCoordsFromMaps(text) {
  const s = String(text || "").trim();
  if (!s) return null;
  for (const re of [
    /!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/,
    /@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/,
    /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/
  ]) {
    const m = s.match(re);
    if (m) {
      const lat = parseFloat(m[1]);
      const lng = parseFloat(m[2]);
      if (lat >= 8 && lat <= 24 && lng >= 102 && lng <= 110.5) {
        return { lat, lng };
      }
    }
  }
  return null;
}

function getDateRange(startStr, endStr) {
  const start = parseDateStr(startStr);
  const end = parseDateStr(endStr);
  if (!start || !end || end < start) return [];
  const dates = [];
  const cursor = new Date(start);
  let guard = 0;
  while (cursor <= end && guard < 60) {
    dates.push(toDateStr(cursor));
    cursor.setDate(cursor.getDate() + 1);
    guard++;
  }
  return dates;
}

function getTripStatusBadge(startStr, endStr) {
  const today = parseDateStr(getTodayStr());
  const start = parseDateStr(startStr);
  const end = parseDateStr(endStr);
  if (!start || !end) return "";

  if (today > end) {
    return `<span class="badge badge-past"><i class="fa-solid fa-check"></i> Đã đi</span>`;
  }
  if (today >= start && today <= end) {
    return `<span class="badge badge-ongoing"><i class="fa-solid fa-sparkles"></i> Đang đi chơi</span>`;
  }
  const diffDays = Math.round((start - today) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return `<span class="badge badge-upcoming"><i class="fa-regular fa-clock"></i> Ngày mai đi!</span>`;
  }
  return `<span class="badge badge-upcoming"><i class="fa-regular fa-clock"></i> Còn ${diffDays} ngày</span>`;
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  const icon = type === "success"
    ? "fa-circle-check"
    : type === "error"
      ? "fa-circle-exclamation"
      : "fa-circle-info";
  el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3600);
}

function translateFirebaseError(err) {
  const code = err && err.code ? err.code : "";
  if (code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/user-not-found") {
    return "Sai mật khẩu rồi, bạn kiểm tra lại nhé!";
  }
  if (code === "auth/too-many-requests") {
    return "Bạn nhập sai quá nhiều lần. Đợi vài phút rồi thử lại nhé.";
  }
  if (code === "auth/network-request-failed") {
    return "Không có kết nối mạng. Hãy kiểm tra Wi-Fi/4G.";
  }
  if (code === "auth/unauthorized-domain") {
    return "Tên miền web này chưa được thêm vào Authorized domains trong Firebase Auth.";
  }
  if (code === "permission-denied") {
    return "Không có quyền đọc/ghi dữ liệu. Hãy kiểm tra lại User UID trong Firestore Rules.";
  }
  return "Có lỗi xảy ra: " + (err && err.message ? err.message : "Không rõ nguyên nhân");
}

function updateOnlineStatus() {
  const banner = document.getElementById("offline-banner");
  if (navigator.onLine) {
    banner.classList.add("hidden");
  } else {
    banner.classList.remove("hidden");
  }
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-message").textContent = message;
  AppState.pendingConfirmAction = onConfirm;
  openModal("confirm-modal");
}

// =========================================================
// 2. KHỞI TẠO FIREBASE & ĐĂNG NHẬP
// =========================================================

function isConfigPlaceholder() {
  return (
    typeof APP_CONFIG === "undefined" ||
    !APP_CONFIG.firebase ||
    !APP_CONFIG.firebase.apiKey ||
    APP_CONFIG.firebase.apiKey.includes("DAN_API_KEY")
  );
}

function initFirebase() {
  if (isConfigPlaceholder()) {
    document.getElementById("loading-screen").classList.add("hidden");
    document.getElementById("auth-screen").classList.remove("hidden");
    document.getElementById("config-warning").classList.remove("hidden");
    return;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(APP_CONFIG.firebase);
    }
    auth = firebase.auth();
    db = firebase.firestore();

    auth.onAuthStateChanged((user) => {
      document.getElementById("loading-screen").classList.add("hidden");
      if (user) {
        AppState.user = user;
        document.getElementById("auth-screen").classList.add("hidden");
        document.getElementById("app-screen").classList.remove("hidden");
        subscribeTrips();
      } else {
        cleanupListeners();
        AppState.user = null;
        document.getElementById("app-screen").classList.add("hidden");
        document.getElementById("auth-screen").classList.remove("hidden");
      }
    });
  } catch (err) {
    document.getElementById("loading-screen").classList.add("hidden");
    document.getElementById("auth-screen").classList.remove("hidden");
    showToast(translateFirebaseError(err), "error");
  }
}

function cleanupListeners() {
  if (AppState.unsubTrips) {
    AppState.unsubTrips();
    AppState.unsubTrips = null;
  }
  if (AppState.unsubActivities) {
    AppState.unsubActivities();
    AppState.unsubActivities = null;
  }
  AppState.trips = [];
  AppState.activities = [];
  AppState.selectedTripId = null;
}

async function handleLogin(e) {
  e.preventDefault();
  if (!auth) {
    showToast("Vui lòng điền cấu hình Firebase vào config.js trước.", "error");
    return;
  }
  const pwInput = document.getElementById("login-password");
  const errorBox = document.getElementById("login-error");
  const btn = document.getElementById("login-btn");

  errorBox.classList.add("hidden");
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang mở khóa...`;

  try {
    await auth.signInWithEmailAndPassword(APP_CONFIG.loginEmail, pwInput.value);
    pwInput.value = "";
    showToast("Chào mừng Chân Xìn và Hỉu Dìa quay lại! 🌊", "success");
  } catch (err) {
    errorBox.textContent = translateFirebaseError(err);
    errorBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-lock-open"></i> Mở khóa`;
  }
}

async function handleLogout() {
  if (!auth) return;
  cleanupListeners();
  try {
    await auth.signOut();
    showToast("Đã khóa sổ hành trình.", "info");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 3. DỮ LIỆU CHUYẾN ĐI & HOẠT ĐỘNG (FIRESTORE)
// =========================================================

function subscribeTrips() {
  if (AppState.unsubTrips) AppState.unsubTrips();

  AppState.unsubTrips = db
    .collection("trips")
    .orderBy("startDate", "asc")
    .onSnapshot(
      (snapshot) => {
        AppState.trips = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        const stillExists = AppState.trips.some((t) => t.id === AppState.selectedTripId);
        if (!stillExists) {
          AppState.selectedTripId = AppState.trips.length > 0 ? AppState.trips[0].id : null;
          AppState.selectedDayFilter = "ALL";
          subscribeActivities(AppState.selectedTripId);
        } else {
          renderTripDetail();
        }

        renderTripsList();
        if (AppState.currentView === "calendar") {
          renderCalendar();
        }
      },
      (err) => {
        showToast(translateFirebaseError(err), "error");
      }
    );
}

function subscribeActivities(tripId) {
  if (AppState.unsubActivities) {
    AppState.unsubActivities();
    AppState.unsubActivities = null;
  }

  if (!tripId) {
    AppState.activities = [];
    renderTripDetail();
    return;
  }

  AppState.unsubActivities = db
    .collection("trips")
    .doc(tripId)
    .collection("activities")
    .orderBy("date", "asc")
    .onSnapshot(
      (snapshot) => {
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        list.sort((a, b) => {
          const cmpDate = (a.date || "").localeCompare(b.date || "");
          if (cmpDate !== 0) return cmpDate;
          const diffTime = parseTimeToMins(a.startTime) - parseTimeToMins(b.startTime);
          if (diffTime !== 0) return diffTime;
          const ca = (a.createdAt && a.createdAt.seconds) || 0;
          const cb = (b.createdAt && b.createdAt.seconds) || 0;
          return ca - cb;
        });
        AppState.activities = list;
        renderTripDetail();
      },
      (err) => {
        showToast(translateFirebaseError(err), "error");
      }
    );
}

function selectTrip(tripId, dayFilter = "ALL") {
  AppState.selectedTripId = tripId;
  AppState.selectedDayFilter = dayFilter;
  renderTripsList();
  subscribeActivities(tripId);
}

// =========================================================
// 4. HIỂN THỊ DANH SÁCH CHUYẾN ĐI & TIMELINE
// =========================================================

function renderTripsList() {
  const listEl = document.getElementById("trips-list");
  const countEl = document.getElementById("trips-count");
  countEl.textContent = AppState.trips.length;

  if (AppState.trips.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state small">
        <p>Chưa có chuyến đi nào.<br>Bấm <strong>+ Thêm chuyến đi</strong> nhé!</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = AppState.trips
    .map((trip) => {
      const isActive = trip.id === AppState.selectedTripId ? "active" : "";
      const holidayBadge = trip.holiday
        ? `<span class="badge badge-holiday"><i class="fa-solid fa-star"></i> ${escapeHtml(trip.holiday)}</span>`
        : "";
      return `
        <div class="trip-item ${isActive}" data-trip-id="${escapeHtml(trip.id)}">
          <div class="trip-item-top">
            <div class="trip-item-title">${escapeHtml(trip.name)}</div>
          </div>
          <div class="trip-meta">
            <i class="fa-solid fa-location-dot"></i>
            <span>${escapeHtml(trip.destination)}</span>
          </div>
          <div class="trip-meta">
            <i class="fa-regular fa-calendar"></i>
            <span>${formatDateVN(trip.startDate)} - ${formatDateVN(trip.endDate)}</span>
          </div>
          <div class="badges-row">
            ${getTripStatusBadge(trip.startDate, trip.endDate)}
            ${holidayBadge}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderTripDetail() {
  const area = document.getElementById("trip-detail-area");
  const trip = AppState.trips.find((t) => t.id === AppState.selectedTripId);

  if (!trip) {
    area.innerHTML = `
      <div class="empty-state card">
        <i class="fa-solid fa-umbrella-beach empty-icon"></i>
        <h3>Chưa có chuyến đi nào được chọn</h3>
        <p>Hãy tạo chuyến đi đầu tiên của Chân Xìn và Hỉu Dìa nhé!</p>
      </div>
    `;
    return;
  }

  const tripDays = getDateRange(trip.startDate, trip.endDate);
  const allDatesSet = new Set(tripDays);
  AppState.activities.forEach((act) => {
    if (act.date) allDatesSet.add(act.date);
  });
  const sortedDates = Array.from(allDatesSet).sort();

  const holidayBadge = trip.holiday
    ? `<span class="badge badge-holiday"><i class="fa-solid fa-star"></i> ${escapeHtml(trip.holiday)}</span>`
    : "";

  const noteHtml = trip.note
    ? `<div class="trip-note-box"><i class="fa-regular fa-note-sticky"></i> ${escapeHtml(trip.note)}</div>`
    : "";

  const dayPillsHtml = [
    `<button class="day-pill ${AppState.selectedDayFilter === "ALL" ? "active" : ""}" data-day="ALL">Tất cả (${sortedDates.length} ngày)</button>`,
    ...sortedDates.map((dateStr, idx) => {
      const isActive = AppState.selectedDayFilter === dateStr ? "active" : "";
      return `<button class="day-pill ${isActive}" data-day="${dateStr}">Ngày ${idx + 1} (${formatDateShortVN(dateStr)})</button>`;
    })
  ].join("");

  const datesToRender =
    AppState.selectedDayFilter === "ALL"
      ? sortedDates
      : sortedDates.filter((d) => d === AppState.selectedDayFilter);

  const timelineHtml = datesToRender
    .map((dateStr) => {
      const dayNumber = sortedDates.indexOf(dateStr) + 1;
      const dayActs = AppState.activities.filter((a) => a.date === dateStr);

      const actsContent =
        dayActs.length === 0
          ? `<div class="empty-state small card">Chưa có hoạt động nào trong ngày này.</div>`
          : `<div class="timeline-list">
              ${dayActs
                .map((act) => {
                  const exactMaps = extractMapsUrlSafe(act.mapsUrl);
                  const hasCoords = typeof act.lat === "number" && typeof act.lng === "number";
                  const mapUrl = exactMaps
                    ? exactMaps
                    : hasCoords
                      ? `https://www.google.com/maps/search/?api=1&query=${act.lat.toFixed(6)},${act.lng.toFixed(6)}`
                      : act.location
                        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.location)}`
                        : "";
                  const locText = act.location || (mapUrl ? "Mở vị trí đã ghim trên Google Maps" : "");
                  const locHtml = mapUrl
                    ? `<a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" class="activity-location">
                        <i class="fa-solid fa-location-dot"></i> ${escapeHtml(locText)}
                       </a>`
                    : "";
                  const actNoteHtml = act.note
                    ? `<div class="activity-note">${escapeHtml(act.note)}</div>`
                    : "";
                  return `
                    <div class="activity-card">
                      <div class="activity-top">
                        <div class="activity-main">
                          <span class="time-pill">${escapeHtml(act.startTime || "--:--")}</span>
                          <span class="activity-title">${escapeHtml(act.title)}</span>
                        </div>
                        <div class="activity-actions">
                          <button class="icon-btn" data-edit-act="${escapeHtml(act.id)}" title="Sửa hoạt động">
                            <i class="fa-regular fa-pen-to-square"></i>
                          </button>
                          <button class="icon-btn" data-del-act="${escapeHtml(act.id)}" title="Xóa hoạt động">
                            <i class="fa-regular fa-trash-can"></i>
                          </button>
                        </div>
                      </div>
                      ${locHtml}
                      ${actNoteHtml}
                    </div>
                  `;
                })
                .join("")}
            </div>`;

      return `
        <div class="day-group">
          <div class="day-group-header">
            <div class="day-group-title">
              <i class="fa-solid fa-sun"></i>
              <span>Ngày ${dayNumber} — ${formatDateFullVN(dateStr)}</span>
            </div>
            <button class="btn btn-soft btn-sm" data-quick-add-act="${dateStr}">
              <i class="fa-solid fa-plus"></i> Thêm giờ
            </button>
          </div>
          ${actsContent}
        </div>
      `;
    })
    .join("");

  area.innerHTML = `
    <div class="trip-banner card">
      <div class="trip-banner-top">
        <div>
          <h2>${escapeHtml(trip.name)}</h2>
          <div class="badges-row">
            ${getTripStatusBadge(trip.startDate, trip.endDate)}
            ${holidayBadge}
          </div>
        </div>
        <div class="trip-banner-actions">
          <button class="btn btn-soft btn-sm" id="edit-current-trip-btn">
            <i class="fa-regular fa-pen-to-square"></i> Sửa
          </button>
          <button class="btn btn-danger-soft btn-sm" id="delete-current-trip-btn">
            <i class="fa-regular fa-trash-can"></i> Xóa
          </button>
        </div>
      </div>
      <div class="trip-banner-info">
        <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(trip.destination)}</span>
        <span><i class="fa-regular fa-calendar"></i> ${formatDateVN(trip.startDate)} đến ${formatDateVN(trip.endDate)}</span>
        <span><i class="fa-solid fa-list-check"></i> ${AppState.activities.length} hoạt động</span>
      </div>
      ${noteHtml}
    </div>

    <div class="timeline-controls">
      <div class="day-pills">${dayPillsHtml}</div>
      <button class="btn btn-primary btn-sm" id="add-activity-btn">
        <i class="fa-solid fa-plus"></i> Thêm hoạt động
      </button>
    </div>

    <div class="timeline-groups">
      ${timelineHtml}
    </div>
  `;
}

// =========================================================
// 5. HIỂN THỊ DẠNG LỊCH (CALENDAR VIEW)
// =========================================================

function renderCalendar() {
  const year = AppState.calendarYear;
  const month = AppState.calendarMonth;

  document.getElementById("cal-title").textContent = `Tháng ${month + 1} / ${year}`;

  const firstDayOfMonth = new Date(year, month, 1);
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
  const startDate = new Date(year, month, 1 - startOffset);
  const todayStr = getTodayStr();

  const cells = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(startDate);
    cellDate.setDate(startDate.getDate() + i);
    const dateStr = toDateStr(cellDate);
    const isOtherMonth = cellDate.getMonth() !== month;
    const isToday = dateStr === todayStr;

    const matchingTrips = AppState.trips.filter(
      (t) => t.startDate <= dateStr && dateStr <= t.endDate
    );

    const chipsHtml = matchingTrips
      .map((t) => {
        const cls = t.holiday ? "cal-trip-chip holiday" : "cal-trip-chip";
        return `<div class="${cls}" data-cal-trip="${escapeHtml(t.id)}" data-cal-date="${dateStr}" title="${escapeHtml(t.name)}">${escapeHtml(t.name)}</div>`;
      })
      .join("");

    cells.push(`
      <div class="cal-cell ${isOtherMonth ? "other-month" : ""} ${isToday ? "today" : ""}" data-empty-date="${dateStr}">
        <div class="cal-day-num">${cellDate.getDate()}</div>
        ${chipsHtml}
      </div>
    `);
  }

  document.getElementById("calendar-grid").innerHTML = cells.join("");
}

// =========================================================
// 6. THÊM / SỬA / XÓA CHUYẾN ĐI & HOẠT ĐỘNG
// =========================================================

function openTripModal(trip = null, prefillDate = "") {
  document.getElementById("trip-modal-title").textContent = trip
    ? "Sửa thông tin chuyến đi"
    : "Thêm chuyến đi mới";
  document.getElementById("trip-id").value = trip ? trip.id : "";
  document.getElementById("trip-name").value = trip ? trip.name || "" : "";
  document.getElementById("trip-destination").value = trip ? trip.destination || "" : "";
  document.getElementById("trip-start").value = trip ? trip.startDate || "" : prefillDate || getTodayStr();
  document.getElementById("trip-end").value = trip ? trip.endDate || "" : prefillDate || getTodayStr();
  document.getElementById("trip-holiday").value = trip ? trip.holiday || "" : "";
  document.getElementById("trip-note").value = trip ? trip.note || "" : "";
  openModal("trip-modal");
}

async function handleTripSubmit(e) {
  e.preventDefault();
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu chuyến đi lúc này.", "error");
    return;
  }

  const id = document.getElementById("trip-id").value;
  const name = document.getElementById("trip-name").value.trim();
  const destination = document.getElementById("trip-destination").value.trim();
  const startDate = document.getElementById("trip-start").value;
  const endDate = document.getElementById("trip-end").value;
  const holiday = document.getElementById("trip-holiday").value.trim();
  const note = document.getElementById("trip-note").value.trim();

  if (endDate < startDate) {
    showToast("Ngày về phải bằng hoặc sau ngày đi nhé!", "error");
    return;
  }

  const btn = document.getElementById("trip-submit-btn");
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    const payload = {
      name,
      destination,
      startDate,
      endDate,
      holiday,
      note,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (id) {
      await db.collection("trips").doc(id).update(payload);
      showToast("Đã cập nhật chuyến đi!", "success");
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      const docRef = await db.collection("trips").add(payload);
      AppState.selectedTripId = docRef.id;
      AppState.selectedDayFilter = "ALL";
      subscribeActivities(docRef.id);
      showToast("Đã tạo chuyến đi mới! 🌊", "success");
    }
    closeModal("trip-modal");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Lưu chuyến đi";
  }
}

async function deleteTripWithActivities(tripId) {
  if (!navigator.onLine) {
    showToast("Đang mất mạng, chưa thể xóa chuyến đi.", "error");
    return;
  }
  try {
    const [actsSnap, expSnap, placesSnap] = await Promise.all([
      db.collection("trips").doc(tripId).collection("activities").get(),
      db.collection("expenses").where("tripId", "==", tripId).get(),
      db.collection("places").where("tripId", "==", tripId).get()
    ]);

    const ops = [];
    actsSnap.forEach((doc) => ops.push({ type: "delete", ref: doc.ref }));
    expSnap.forEach((doc) => ops.push({ type: "delete", ref: doc.ref }));
    placesSnap.forEach((doc) =>
      ops.push({
        type: "update",
        ref: doc.ref,
        data: { tripId: "", updatedAt: firebase.firestore.FieldValue.serverTimestamp() }
      })
    );
    ops.push({ type: "delete", ref: db.collection("trips").doc(tripId) });

    // Chia lô tối đa 400 thao tác để không chạm giới hạn 500 của Firestore batch
    for (let i = 0; i < ops.length; i += 400) {
      const batch = db.batch();
      ops.slice(i, i + 400).forEach((op) => {
        if (op.type === "delete") batch.delete(op.ref);
        else batch.update(op.ref, op.data);
      });
      await batch.commit();
    }

    const movedPlaces = placesSnap.size;
    const msg = movedPlaces > 0
      ? `Đã xóa chuyến đi cùng khoản chi liên quan (${movedPlaces} địa điểm đã chuyển về Danh sách muốn đi).`
      : "Đã xóa chuyến đi và toàn bộ lịch trình/chi phí liên quan.";
    showToast(msg, "info");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  }
}

function openActivityModal(activity = null, defaultDate = "") {
  const trip = AppState.trips.find((t) => t.id === AppState.selectedTripId);
  if (!trip) return;

  const fallbackDate =
    defaultDate ||
    (AppState.selectedDayFilter !== "ALL" ? AppState.selectedDayFilter : trip.startDate);

  document.getElementById("activity-modal-title").textContent = activity
    ? "Sửa hoạt động"
    : "Thêm hoạt động mới";
  document.getElementById("activity-id").value = activity ? activity.id : "";
  document.getElementById("activity-date").value = activity ? activity.date || "" : fallbackDate;
  document.getElementById("activity-time").value = activity ? activity.startTime || "08:00" : "08:00";
  document.getElementById("activity-title").value = activity ? activity.title || "" : "";
  document.getElementById("activity-location").value = activity ? activity.location || "" : "";
  const mapsInput = document.getElementById("activity-maps-url");
  if (mapsInput) mapsInput.value = activity ? activity.mapsUrl || "" : "";
  document.getElementById("activity-note").value = activity ? activity.note || "" : "";
  openModal("activity-modal");
}

async function handleActivitySubmit(e) {
  e.preventDefault();
  if (!AppState.selectedTripId) return;
  if (!navigator.onLine) {
    showToast("Đang mất mạng, không thể lưu hoạt động lúc này.", "error");
    return;
  }

  const id = document.getElementById("activity-id").value;
  const location = document.getElementById("activity-location").value.trim();
  const rawMaps = (document.getElementById("activity-maps-url")?.value || "").trim();
  const mapsUrl = extractMapsUrlSafe(rawMaps);
  const coords = extractCoordsFromMaps(rawMaps) || extractCoordsFromMaps(location);

  const payload = {
    date: document.getElementById("activity-date").value,
    startTime: document.getElementById("activity-time").value,
    title: document.getElementById("activity-title").value.trim(),
    location,
    mapsUrl,
    note: document.getElementById("activity-note").value.trim(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  if (coords) {
    payload.lat = coords.lat;
    payload.lng = coords.lng;
  } else if (id) {
    payload.lat = firebase.firestore.FieldValue.delete();
    payload.lng = firebase.firestore.FieldValue.delete();
  }

  const btn = document.getElementById("activity-submit-btn");
  btn.disabled = true;
  btn.textContent = "Đang lưu...";

  try {
    const colRef = db.collection("trips").doc(AppState.selectedTripId).collection("activities");
    if (id) {
      await colRef.doc(id).update(payload);
      showToast("Đã cập nhật hoạt động!", "success");
    } else {
      payload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await colRef.add(payload);
      showToast("Đã thêm hoạt động mới!", "success");
    }
    closeModal("activity-modal");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Lưu hoạt động";
  }
}

async function deleteActivity(activityId) {
  if (!AppState.selectedTripId) return;
  if (!navigator.onLine) {
    showToast("Đang mất mạng, chưa thể xóa hoạt động.", "error");
    return;
  }
  try {
    await db
      .collection("trips")
      .doc(AppState.selectedTripId)
      .collection("activities")
      .doc(activityId)
      .delete();
    showToast("Đã xóa hoạt động.", "info");
  } catch (err) {
    showToast(translateFirebaseError(err), "error");
  }
}

// =========================================================
// 7. GẮN SỰ KIỆN GIAO DIỆN
// =========================================================

function switchItineraryView(viewName) {
  AppState.currentView = viewName;
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document
    .getElementById("itinerary-timeline-view")
    .classList.toggle("hidden", viewName !== "timeline");
  document
    .getElementById("itinerary-calendar-view")
    .classList.toggle("hidden", viewName !== "calendar");

  if (viewName === "calendar") {
    renderCalendar();
  }
}

function bindEvents() {
  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();

  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("logout-btn").addEventListener("click", handleLogout);
  document.getElementById("toggle-password").addEventListener("click", () => {
    const input = document.getElementById("login-password");
    const icon = document.querySelector("#toggle-password i");
    if (input.type === "password") {
      input.type = "text";
      icon.className = "fa-regular fa-eye-slash";
    } else {
      input.type = "password";
      icon.className = "fa-regular fa-eye";
    }
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const targetPanel = document.getElementById(`tab-${target}`);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchItineraryView(btn.dataset.view));
  });

  document.getElementById("add-trip-btn").addEventListener("click", () => openTripModal());
  document.getElementById("trip-form").addEventListener("submit", handleTripSubmit);
  document.getElementById("activity-form").addEventListener("submit", handleActivitySubmit);

  document.getElementById("trips-list").addEventListener("click", (e) => {
    const item = e.target.closest(".trip-item");
    if (!item) return;
    selectTrip(item.dataset.tripId, "ALL");
  });

  document.getElementById("trip-detail-area").addEventListener("click", (e) => {
    const trip = AppState.trips.find((t) => t.id === AppState.selectedTripId);
    if (!trip) return;

    if (e.target.closest("#edit-current-trip-btn")) {
      openTripModal(trip);
      return;
    }

    if (e.target.closest("#delete-current-trip-btn")) {
      openConfirmModal(
        "Xóa chuyến đi này?",
        `Toàn bộ lịch trình và khoản chi của "${trip.name}" sẽ bị xóa vĩnh viễn (các địa điểm đã lưu sẽ chuyển về Danh sách muốn đi).`,
        () => deleteTripWithActivities(trip.id)
      );
      return;
    }

    if (e.target.closest("#add-activity-btn")) {
      openActivityModal();
      return;
    }

    const dayPill = e.target.closest(".day-pill");
    if (dayPill) {
      AppState.selectedDayFilter = dayPill.dataset.day;
      renderTripDetail();
      return;
    }

    const quickAdd = e.target.closest("[data-quick-add-act]");
    if (quickAdd) {
      openActivityModal(null, quickAdd.dataset.quickAddAct);
      return;
    }

    const editActBtn = e.target.closest("[data-edit-act]");
    if (editActBtn) {
      const act = AppState.activities.find((a) => a.id === editActBtn.dataset.editAct);
      if (act) openActivityModal(act);
      return;
    }

    const delActBtn = e.target.closest("[data-del-act]");
    if (delActBtn) {
      const act = AppState.activities.find((a) => a.id === delActBtn.dataset.delAct);
      if (act) {
        openConfirmModal(
          "Xóa hoạt động này?",
          `Bạn chắc chắn muốn xóa "${act.title}" khỏi lịch trình chứ?`,
          () => deleteActivity(act.id)
        );
      }
    }
  });

  document.getElementById("cal-prev").addEventListener("click", () => {
    AppState.calendarMonth--;
    if (AppState.calendarMonth < 0) {
      AppState.calendarMonth = 11;
      AppState.calendarYear--;
    }
    renderCalendar();
  });

  document.getElementById("cal-next").addEventListener("click", () => {
    AppState.calendarMonth++;
    if (AppState.calendarMonth > 11) {
      AppState.calendarMonth = 0;
      AppState.calendarYear++;
    }
    renderCalendar();
  });

  document.getElementById("cal-today").addEventListener("click", () => {
    const now = new Date();
    AppState.calendarYear = now.getFullYear();
    AppState.calendarMonth = now.getMonth();
    renderCalendar();
  });

  document.getElementById("calendar-grid").addEventListener("click", (e) => {
    const chip = e.target.closest(".cal-trip-chip");
    if (chip) {
      selectTrip(chip.dataset.calTrip, chip.dataset.calDate);
      switchItineraryView("timeline");
      return;
    }
    const cell = e.target.closest(".cal-cell");
    if (cell && cell.dataset.emptyDate) {
      openTripModal(null, cell.dataset.emptyDate);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });

  document.getElementById("confirm-ok-btn").addEventListener("click", async () => {
    const action = AppState.pendingConfirmAction;
    AppState.pendingConfirmAction = null;
    closeModal("confirm-modal");
    if (typeof action === "function") {
      await action();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  initFirebase();
});
