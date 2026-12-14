// =========================================================
// GIAI ĐOẠN 4 - TAB GỬI THƯ + KHÓA HOST + ĐỔI MẬT KHẨU CHÍNH (emails.js v4)
// - Ẩn tuyệt đối tab Gửi thư khi chưa mở khóa Host
// - Mở tab Gửi thư: bấm 5 lần vào biểu tượng la bàn trên header (hoặc Ctrl+Shift+E)
// - Đổi mật khẩu chính tại màn hình khóa: bấm 5 lần vào vòng tròn xanh / tiêu đề (hoặc Ctrl+Shift+P)
// =========================================================

const EMAIL_TEMPLATES = [
  // === NHÓM 1: THƯ MỜI ĐI CHƠI (3 MẪU) ===
  {
    id: "invite-boarding",
    group: "invite",
    name: "Vé lên chuyến bay tình yêu",
    desc: "Thiết kế kiểu thẻ lên máy bay xanh biển siêu dễ thương",
    icon: "fa-plane-up",
    defaultSubject: "✈️ Vé lên chuyến bay đi chơi riêng của Chân Xìn & Hỉu Dìa",
    defaultHeadline: "THẺ LÊN CHUYẾN ĐI ĐẶC BIỆT",
    defaultMessage:
      "Hỉu Dìa ơi, chiếc vé đi trốn khỏi deadline đã sẵn sàng rồi nè!\nEm chỉ cần chuẩn bị tâm hồn đẹp, vài bộ đồ xinh màu xanh biển, còn lịch trình và ăn ngon cứ để anh lo hết nhé 💙",
    defaultExtraLabel: "Ghi chú hành lý / Dresscode",
    defaultExtra: "Đồ đôi tông xanh biển · Kem chống nắng · Tâm trạng thật vui"
  },
  {
    id: "invite-sweet",
    group: "invite",
    name: "Lời mời ngọt ngào",
    desc: "Lãng mạn, dịu dàng cho chuyến du lịch hoặc dịp kỷ niệm",
    icon: "fa-heart",
    defaultSubject: "🌊 Thư mời đi trốn cùng nhau — Chân Xìn & Hỉu Dìa",
    defaultHeadline: "CÙNG NHAU ĐI MỘT CHUYẾN THẬT CHILL NHÉ",
    defaultMessage:
      "Dạo này hai đứa mình đều bận rộn nhiều rồi. Mình gác lại mọi bộn bề một chút để cùng nhau đi chơi, chụp thật nhiều ảnh đẹp và ăn thật nhiều món ngon nha!\nLịch trình đã lên sẵn trên sổ hành trình của tụi mình rồi đó 💙",
    defaultExtraLabel: "Điểm nhấn của chuyến đi",
    defaultExtra: "Đi thong thả · Ngắm bình minh & hoàng hôn · Ăn sập đặc sản địa phương"
  },
  {
    id: "invite-chill",
    group: "invite",
    name: "Rủ rê đổi gió nhanh",
    desc: "Trẻ trung, vui vẻ cho kèo cuối tuần hoặc hẹn hò bất ngờ",
    icon: "fa-umbrella-beach",
    defaultSubject: "🎒 Chốt kèo đổi gió thôi nào Hỉu Dìa ơi!",
    defaultHeadline: "THÔNG BÁO TRIỆU TẬP KÈO ĐI CHƠI",
    defaultMessage:
      "Khẩn cấp khẩn cấp! Tình hình là sắp có một kèo đi chơi siêu xịn không thể vắng mặt em được.\nNhấn xác nhận bằng một cái ôm hoặc nhắn lại cho anh biết em muốn mang thêm gì nhé!",
    defaultExtraLabel: "Quyền lợi đi kèm",
    defaultExtra: "Tài xế riêng · Phó nháy có tâm · Bao luôn nước uống dọc đường"
  },

  // === NHÓM 2: THƯ XIN LỖI & LÀM HÒA (3 MẪU) ===
  {
    id: "apology-sincere",
    group: "apology",
    name: "Xin lỗi chân thành",
    desc: "Ấm áp, nghiêm túc, nhận lỗi rõ ràng và hứa sửa sai",
    icon: "fa-hand-holding-heart",
    defaultSubject: "💙 Gửi Hỉu Dìa — Anh thật lòng xin lỗi em",
    defaultHeadline: "ANH THẬT LÒNG XIN LỖI EM",
    defaultMessage:
      "Hỉu Dìa ơi, sau khi bình tĩnh suy nghĩ lại, anh biết mình đã sai và làm em buồn.\nCảm xúc của em luôn là điều quan trọng nhất với anh. Anh không tìm lý do biện minh đâu — anh chỉ muốn xin lỗi em thật lòng và sẽ rút kinh nghiệm để không lặp lại nữa. Cho anh cơ hội bù đắp cho em nhé 💙",
    defaultExtraLabel: "Lời hứa nhỏ của mình",
    defaultExtra: "Lắng nghe nhiều hơn · Nói chuyện nhẹ nhàng hơn · Không để em buồn một mình"
  },
  {
    id: "apology-voucher",
    group: "apology",
    name: "Xuống nước + Voucher chuộc lỗi",
    desc: "Dễ thương xoa dịu, tặng kèm phiếu ăn ngon / trà sữa miễn phí",
    icon: "fa-ticket",
    defaultSubject: "🎟️ Phiếu chuộc lỗi vô thời hạn gửi riêng Hỉu Dìa",
    defaultHeadline: "PHIẾU CHUỘC LỖI ĐẶC QUYỀN",
    defaultMessage:
      "Đừng giận anh nữa nha Hỉu Dìa ơi, trời xanh biển đẹp mà em giận là mây xám kéo tới liền đó 🥺\nAnh biết anh sai rồi, gửi em chiếc voucher siêu cấp này — em muốn đổi lúc nào cũng được, anh chấp hành 100%!",
    defaultExtraLabel: "Nội dung Voucher chuộc lỗi",
    defaultExtra: "01 bữa ăn món em thích nhất + 01 ly nước tự chọn + ôm làm hòa không giới hạn"
  },
  {
    id: "apology-peace",
    group: "apology",
    name: "Góc nhỏ lắng nghe & làm hòa",
    desc: "Dịu dàng, tôn trọng cảm xúc, hẹn đi cà phê nói chuyện lại",
    icon: "fa-mug-hot",
    defaultSubject: "☕ Mình ngồi lại nói chuyện nhẹ nhàng với nhau nhé?",
    defaultHeadline: "CHỈ CẦN HAI ĐỨA HIỂU NHAU HƠN",
    defaultMessage:
      "Em có đang mệt hay vẫn còn giận anh không? Nếu em cần thêm chút thời gian thì cứ thoải mái nhé, anh vẫn luôn ở đây chờ em.\nKhi nào em thấy sẵn sàng, mình đi uống chút gì đó mát mát, ngồi cạnh nhau và nói hết những điều trong lòng để hai đứa hiểu nhau hơn nha 💙",
    defaultExtraLabel: "Lời hẹn nhỏ",
    defaultExtra: "Một buổi tối đi dạo mát, nghe em kể hết mọi ấm ức mà không ngắt lời"
  }
];

const HOST_SALT = "chanxin-hiudia-host-passcode-v1:";
const AUTH_EMAIL_STORAGE_KEY = "cx_hd_auth_email";

const EmailState = {
  hostUnlocked: false,
  hostPasscodeHash: "",
  gateMode: "unlock", // "setup" | "unlock" | "change"
  failedAttempts: 0,
  lockoutUntil: 0,

  headerTapCount: 0,
  headerLastTap: 0,
  lockTapCount: 0,
  lockLastTap: 0,

  activeGroup: "invite",
  selectedTemplateId: "invite-boarding",
  config: {
    scriptUrl: "",
    secretToken: "chanxin-hiudia-2026",
    senderName: "Chân Xìn 💙",
    hiudiaEmail: "",
    chanxinEmail: ""
  },
  history: [],
  unsubConfig: null,
  unsubHistory: null,
  settingsOpen: false,
  isSending: false
};

// =========================================================
// 1. TIỆN ÍCH AN TOÀN & ÉP ẨN TUYỆT ĐỐI TAB GỬI THƯ
// =========================================================

function emailEscape(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function emNotify(msg, type = "info") {
  if (typeof showToast === "function") {
    showToast(msg, type);
  } else {
    alert(msg);
  }
}

function emOpenModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("hidden");
  el.style.removeProperty("display");
}

function emCloseModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("hidden");
}

function getEmailTabButtons() {
  const found = new Set();
  document
    .querySelectorAll('[data-tab="emails"], [data-tab="email"], [data-tab="letters"], [data-target="tab-emails"]')
    .forEach((el) => found.add(el));

  document.querySelectorAll("button, a, .tab-btn").forEach((el) => {
    if (el.closest("#tab-emails, #em-host-gate-modal, #em-mainpass-modal")) return;
    const text = (el.textContent || "").trim().toLowerCase();
    if (text === "gửi thư" || text === "gui thu") {
      found.add(el);
    }
  });
  return Array.from(found);
}

function getEmailTabPanel() {
  return document.getElementById("tab-emails") || document.getElementById("tab-email");
}

function enforceEmailTabVisibility() {
  const buttons = getEmailTabButtons();
  const panel = getEmailTabPanel();

  if (EmailState.hostUnlocked) {
    document.body && document.body.classList.add("host-emails-unlocked");
    buttons.forEach((btn) => {
      btn.classList.add("host-unlocked");
      btn.removeAttribute("hidden");
      btn.style.removeProperty("display");
    });
    if (panel) {
      panel.classList.add("host-unlocked");
      panel.removeAttribute("hidden");
      panel.style.removeProperty("display");
    }
  } else {
    document.body && document.body.classList.remove("host-emails-unlocked");
    buttons.forEach((btn) => {
      btn.classList.remove("host-unlocked");
      btn.setAttribute("hidden", "hidden");
      btn.style.setProperty("display", "none", "important");
    });
    if (panel) {
      panel.classList.remove("host-unlocked");
      panel.setAttribute("hidden", "hidden");
      panel.style.setProperty("display", "none", "important");
    }
  }
}

function injectEmailStyles() {
  if (document.getElementById("emails-v4-styles")) return;
  const style = document.createElement("style");
  style.id = "emails-v4-styles";
  style.textContent = `
    /* Ẩn tuyệt đối tab Gửi thư khi chưa mở khóa Host */
    body:not(.host-emails-unlocked) [data-tab="emails"],
    body:not(.host-emails-unlocked) [data-tab="email"],
    body:not(.host-emails-unlocked) #tab-emails,
    .tab-btn[data-tab="emails"]:not(.host-unlocked),
    #tab-emails:not(.host-unlocked) {
      display: none !important;
    }

    /* Đảm bảo modal Passcode & Đổi mật khẩu luôn nổi lên trên cả màn hình khóa */
    #em-host-gate-modal:not(.hidden),
    #em-mainpass-modal:not(.hidden) {
      position: fixed !important;
      inset: 0 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      z-index: 999999 !important;
    }

    #em-host-gate-modal.hidden,
    #em-mainpass-modal.hidden {
      display: none !important;
    }

    .em-host-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 12px 18px;
      border-radius: 14px;
      background: linear-gradient(135deg, #0f3d73 0%, #1d64b8 100%);
      color: #ffffff;
      box-shadow: 0 6px 16px rgba(15, 61, 115, 0.18);
    }

    .em-host-bar-info {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.88rem;
      font-weight: 700;
    }

    .em-host-bar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .em-host-btn {
      border: 1px solid rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
      border-radius: 999px;
      padding: 6px 13px;
      font-family: 'Nunito', sans-serif;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.18s ease;
    }

    .em-host-btn:hover {
      background: rgba(255, 255, 255, 0.26);
    }

    .em-host-btn.lock-now {
      background: #ffffff;
      color: #134b8a;
      border-color: #ffffff;
    }

    .em-host-btn.lock-now:hover {
      background: #e6f2ff;
    }

    .em-gate-note {
      font-size: 0.86rem;
      color: var(--text-muted, #5c738a);
      line-height: 1.5;
      margin-bottom: 14px;
    }

    .em-gate-error {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #b91c1c;
      border-radius: 10px;
      padding: 9px 12px;
      font-size: 0.84rem;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .em-wrap {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .em-config-card { padding: 16px 20px; }

    .em-config-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .em-status-line {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .em-status-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      background: #f59e0b;
      box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.18);
    }

    .em-status-dot.connected {
      background: #10b981;
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.18);
    }

    .em-status-title {
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 1rem;
      color: var(--ocean-900);
    }

    .em-status-sub {
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .em-config-body {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px dashed var(--border-soft);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .em-config-body .em-span-2 { grid-column: 1 / -1; }

    .em-config-actions {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 4px;
    }

    .em-secret-note {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .em-workspace {
      display: grid;
      grid-template-columns: minmax(320px, 1.05fr) minmax(320px, 0.95fr);
      gap: 18px;
      align-items: start;
    }

    .em-panel { padding: 20px; }

    .em-panel-title {
      font-family: 'Quicksand', sans-serif;
      font-size: 1.08rem;
      color: var(--ocean-900);
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    .em-group-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      background: var(--ocean-50);
      padding: 5px;
      border-radius: 14px;
      border: 1px solid var(--border-soft);
      margin-bottom: 14px;
    }

    .em-group-btn {
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-family: 'Nunito', sans-serif;
      font-size: 0.9rem;
      font-weight: 800;
      padding: 9px 12px;
      border-radius: 10px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      transition: all 0.2s ease;
    }

    .em-group-btn.active {
      background: linear-gradient(135deg, var(--ocean-500), var(--ocean-600));
      color: #fff;
      box-shadow: 0 4px 12px rgba(43, 140, 238, 0.24);
    }

    .em-templates-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 9px;
      margin-bottom: 16px;
    }

    .em-tpl-card {
      border: 1.5px solid var(--border-soft);
      background: #fafdff;
      border-radius: 12px;
      padding: 10px;
      text-align: left;
      cursor: pointer;
      font-family: 'Nunito', sans-serif;
      transition: all 0.18s ease;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .em-tpl-card:hover {
      border-color: var(--ocean-400);
      background: var(--ocean-50);
    }

    .em-tpl-card.active {
      border-color: var(--ocean-600);
      background: linear-gradient(135deg, #ebf5ff 0%, #f6fbff 100%);
      box-shadow: 0 4px 12px rgba(43, 140, 238, 0.16);
    }

    .em-tpl-icon {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: var(--ocean-100);
      color: var(--ocean-600);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.92rem;
      margin-bottom: 2px;
    }

    .em-tpl-card.active .em-tpl-icon {
      background: var(--ocean-500);
      color: #fff;
    }

    .em-tpl-name {
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 0.86rem;
      color: var(--ocean-900);
      line-height: 1.25;
    }

    .em-tpl-desc {
      font-size: 0.74rem;
      color: var(--text-muted);
      line-height: 1.3;
    }

    .em-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .em-quick-recipients {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 5px;
    }

    .em-chip-btn {
      border: 1px solid var(--ocean-200);
      background: var(--ocean-50);
      color: var(--ocean-700);
      border-radius: 999px;
      padding: 4px 10px;
      font-family: 'Nunito', sans-serif;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .em-chip-btn:hover {
      background: var(--ocean-500);
      border-color: var(--ocean-500);
      color: #fff;
    }

    .em-send-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 6px;
      padding-top: 12px;
      border-top: 1px solid var(--border-soft);
    }

    .em-preview-sticky { position: sticky; top: 74px; }

    .em-preview-meta {
      background: var(--ocean-50);
      border: 1px solid var(--border-soft);
      border-radius: 12px;
      padding: 10px 13px;
      margin-bottom: 12px;
      font-size: 0.84rem;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .em-preview-meta div strong { color: var(--ocean-800); }

    .em-preview-frame-wrap {
      border: 1.5px solid var(--border-soft);
      border-radius: 14px;
      overflow: hidden;
      background: #f1f7fd;
    }

    .em-preview-iframe {
      width: 100%;
      height: 540px;
      border: none;
      display: block;
      background: #f1f7fd;
    }

    .em-history-card { padding: 20px; }

    .em-history-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .em-history-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-soft);
      background: #fafdff;
    }

    .em-history-info { flex: 1; min-width: 0; }

    .em-history-top {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 4px;
    }

    .em-history-subject {
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 0.96rem;
      color: var(--ocean-900);
    }

    .em-history-sub {
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .em-history-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    @media (max-width: 960px) {
      .em-workspace { grid-template-columns: 1fr; }
      .em-preview-sticky { position: static; }
    }

    @media (max-width: 640px) {
      .em-config-body { grid-template-columns: 1fr; }
      .em-templates-grid { grid-template-columns: 1fr; }
      .em-history-item { flex-direction: column; align-items: stretch; }
      .em-history-actions { justify-content: flex-end; }
      .em-preview-iframe { height: 460px; }
    }
  `;
  document.head.appendChild(style);
}

// Chạy ẩn ngay lập tức khi nạp file
injectEmailStyles();
enforceEmailTabVisibility();

// =========================================================
// 2. PASSCODE HOST (SHA-256) & ĐỔI MẬT KHẨU CHÍNH (FIREBASE AUTH)
// =========================================================

async function hashHostPasscode(raw) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Trình duyệt không hỗ trợ mã hóa bảo mật (hãy mở bằng link https://).");
  }
  const bytes = new TextEncoder().encode(HOST_SALT + String(raw || ""));
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getRememberedAuthEmail() {
  if (typeof auth !== "undefined" && auth && auth.currentUser && auth.currentUser.email) {
    try {
      localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, auth.currentUser.email);
    } catch (e) {}
    return auth.currentUser.email;
  }
  const globals = [
    window.AUTH_EMAIL,
    window.APP_AUTH_EMAIL,
    window.SHARED_EMAIL,
    window.LOGIN_EMAIL,
    window.FIREBASE_AUTH_EMAIL
  ];
  for (const g of globals) {
    if (typeof g === "string" && g.includes("@")) return g.trim();
  }
  try {
    return localStorage.getItem(AUTH_EMAIL_STORAGE_KEY) || "";
  } catch (e) {
    return "";
  }
}

function injectHostGateModal() {
  if (document.getElementById("em-host-gate-modal")) return;

  const modal = document.createElement("div");
  modal.id = "em-host-gate-modal";
  modal.className = "modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  modal.innerHTML = `
    <div class="modal-backdrop" data-close-gate="true"></div>
    <div class="modal-box modal-sm">
      <div class="modal-header">
        <h3 id="em-gate-title"><i class="fa-solid fa-shield-halved"></i> Khu vực riêng của Host</h3>
        <button type="button" class="icon-btn" data-close-gate="true">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <p id="em-gate-note" class="em-gate-note"></p>
      <div id="em-gate-error" class="em-gate-error hidden"></div>

      <form id="em-gate-form" class="modal-form">
        <div class="form-group hidden" id="em-gate-old-group">
          <label for="em-gate-old">Passcode Host hiện tại <span class="req">*</span></label>
          <input type="password" id="em-gate-old" autocomplete="off" placeholder="Nhập Passcode Host đang dùng...">
        </div>

        <div class="form-group">
          <label for="em-gate-input" id="em-gate-input-label">Passcode Host <span class="req">*</span></label>
          <input type="password" id="em-gate-input" autocomplete="off" placeholder="Nhập Passcode riêng..." required>
        </div>

        <div class="form-group hidden" id="em-gate-confirm-group">
          <label for="em-gate-confirm">Nhập lại Passcode mới <span class="req">*</span></label>
          <input type="password" id="em-gate-confirm" autocomplete="off" placeholder="Nhập lại để xác nhận...">
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-soft" data-close-gate="true">Đóng</button>
          <button type="submit" id="em-gate-submit" class="btn btn-primary">Xác nhận</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-close-gate]").forEach((el) => {
    el.addEventListener("click", () => emCloseModal("em-host-gate-modal"));
  });

  document.getElementById("em-gate-form").addEventListener("submit", handleHostGateSubmit);
}

function showGateError(msg) {
  const errEl = document.getElementById("em-gate-error");
  if (!errEl) return;
  if (!msg) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  } else {
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  }
}

async function openHostGateModal(requestedMode = "auto") {
  if (typeof auth === "undefined" || !auth || !auth.currentUser || !db) return;

  if (!navigator.onLine) {
    emNotify("Cần kết nối mạng để xác thực Passcode Host.", "error");
    return;
  }

  injectHostGateModal();
  showGateError("");

  try {
    const doc = await db.collection("settings").doc("emailConfig").get();
    const data = doc.exists ? doc.data() || {} : {};
    EmailState.hostPasscodeHash = data.hostPasscodeHash || "";
  } catch (err) {
    emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi đọc dữ liệu xác thực.", "error");
    return;
  }

  let mode = requestedMode;
  if (mode === "auto") {
    if (EmailState.hostUnlocked) {
      const btns = getEmailTabButtons();
      if (btns[0]) btns[0].click();
      return;
    }
    mode = EmailState.hostPasscodeHash ? "unlock" : "setup";
  }

  EmailState.gateMode = mode;

  const titleEl = document.getElementById("em-gate-title");
  const noteEl = document.getElementById("em-gate-note");
  const oldGroup = document.getElementById("em-gate-old-group");
  const oldInput = document.getElementById("em-gate-old");
  const mainLabel = document.getElementById("em-gate-input-label");
  const mainInput = document.getElementById("em-gate-input");
  const confirmGroup = document.getElementById("em-gate-confirm-group");
  const confirmInput = document.getElementById("em-gate-confirm");
  const submitBtn = document.getElementById("em-gate-submit");

  oldInput.value = "";
  mainInput.value = "";
  confirmInput.value = "";

  if (mode === "setup") {
    titleEl.innerHTML = `<i class="fa-solid fa-key"></i> Tạo Passcode riêng cho Host`;
    noteEl.textContent =
      "Đây là lần đầu mở khu vực Gửi thư ẩn. Hãy đặt Passcode riêng (từ 4 ký tự/số trở lên) — chỉ bạn mới mở được tab Gửi thư và đổi mật khẩu chính.";
    oldGroup.classList.add("hidden");
    oldInput.required = false;
    mainLabel.innerHTML = `Passcode Host mới <span class="req">*</span>`;
    mainInput.placeholder = "Ít nhất 4 ký tự hoặc số...";
    confirmGroup.classList.remove("hidden");
    confirmInput.required = true;
    submitBtn.textContent = "Lưu Passcode & Mở";
  } else if (mode === "change") {
    titleEl.innerHTML = `<i class="fa-solid fa-key"></i> Đổi Passcode Host`;
    noteEl.textContent = "Nhập Passcode Host đang dùng và đặt lại Passcode mới của riêng bạn.";
    oldGroup.classList.remove("hidden");
    oldInput.required = true;
    mainLabel.innerHTML = `Passcode Host mới <span class="req">*</span>`;
    mainInput.placeholder = "Ít nhất 4 ký tự hoặc số...";
    confirmGroup.classList.remove("hidden");
    confirmInput.required = true;
    submitBtn.textContent = "Cập nhật Passcode";
  } else {
    titleEl.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Mở khóa tab Gửi thư`;
    noteEl.textContent = "Khu vực này được ẩn riêng cho Host. Nhập Passcode Host để mở.";
    oldGroup.classList.add("hidden");
    oldInput.required = false;
    mainLabel.innerHTML = `Passcode Host <span class="req">*</span>`;
    mainInput.placeholder = "Nhập Passcode riêng...";
    confirmGroup.classList.add("hidden");
    confirmInput.required = false;
    submitBtn.textContent = "Mở khóa";
  }

  emOpenModal("em-host-gate-modal");
  setTimeout(() => {
    (mode === "change" ? oldInput : mainInput).focus();
  }, 80);
}

async function handleHostGateSubmit(e) {
  e.preventDefault();
  showGateError("");

  const now = Date.now();
  if (EmailState.gateMode === "unlock" && now < EmailState.lockoutUntil) {
    const secs = Math.ceil((EmailState.lockoutUntil - now) / 1000);
    showGateError(`Nhập sai quá nhiều lần. Vui lòng chờ ${secs} giây rồi thử lại.`);
    return;
  }

  const oldVal = (document.getElementById("em-gate-old").value || "").trim();
  const mainVal = (document.getElementById("em-gate-input").value || "").trim();
  const confirmVal = (document.getElementById("em-gate-confirm").value || "").trim();
  const submitBtn = document.getElementById("em-gate-submit");

  submitBtn.disabled = true;
  const origLabel = submitBtn.textContent;
  submitBtn.textContent = "Đang kiểm tra...";

  try {
    if (EmailState.gateMode === "setup") {
      if (mainVal.length < 4) {
        showGateError("Passcode cần ít nhất 4 ký tự hoặc chữ số.");
        return;
      }
      if (mainVal !== confirmVal) {
        showGateError("Hai ô Passcode chưa khớp nhau.");
        return;
      }

      const newHash = await hashHostPasscode(mainVal);
      await db
        .collection("settings")
        .doc("emailConfig")
        .set(
          {
            hostPasscodeHash: newHash,
            passcodeUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        );

      EmailState.hostPasscodeHash = newHash;
      emCloseModal("em-host-gate-modal");
      unlockHostEmails();
      emNotify("Đã đặt Passcode riêng và mở khóa tab Gửi thư! 🔐", "success");
      return;
    }

    if (EmailState.gateMode === "change") {
      const oldHash = await hashHostPasscode(oldVal);
      if (oldHash !== EmailState.hostPasscodeHash) {
        showGateError("Passcode Host hiện tại chưa đúng.");
        return;
      }
      if (mainVal.length < 4) {
        showGateError("Passcode mới cần ít nhất 4 ký tự hoặc chữ số.");
        return;
      }
      if (mainVal !== confirmVal) {
        showGateError("Xác nhận Passcode mới chưa khớp.");
        return;
      }

      const newHash = await hashHostPasscode(mainVal);
      await db
        .collection("settings")
        .doc("emailConfig")
        .set(
          {
            hostPasscodeHash: newHash,
            passcodeUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        );

      EmailState.hostPasscodeHash = newHash;
      emCloseModal("em-host-gate-modal");
      emNotify("Đã đổi Passcode Host thành công! 🔐", "success");
      return;
    }

    const enteredHash = await hashHostPasscode(mainVal);
    if (enteredHash !== EmailState.hostPasscodeHash) {
      EmailState.failedAttempts += 1;
      if (EmailState.failedAttempts >= 5) {
        EmailState.lockoutUntil = Date.now() + 30000;
        EmailState.failedAttempts = 0;
        showGateError("Nhập sai 5 lần liên tiếp. Tạm khóa trong 30 giây.");
      } else {
        showGateError("Passcode Host chưa đúng, vui lòng thử lại.");
      }
      return;
    }

    EmailState.failedAttempts = 0;
    emCloseModal("em-host-gate-modal");
    unlockHostEmails();
    emNotify("Đã mở khóa khu vực Gửi thư của Host! 💙", "success");
  } catch (err) {
    showGateError(err && err.message ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = origLabel;
  }
}

// =========================================================
// 3. MODAL ĐỔI MẬT KHẨU CHÍNH (TỪ MÀN HÌNH KHÓA HOẶC THANH HOST)
// =========================================================

function injectMainPassModal() {
  if (document.getElementById("em-mainpass-modal")) return;

  const modal = document.createElement("div");
  modal.id = "em-mainpass-modal";
  modal.className = "modal hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  modal.innerHTML = `
    <div class="modal-backdrop" data-close-mp="true"></div>
    <div class="modal-box modal-sm">
      <div class="modal-header">
        <h3><i class="fa-solid fa-lock"></i> Đổi mật khẩu chính của sổ</h3>
        <button type="button" class="icon-btn" data-close-mp="true">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <p id="em-mp-note" class="em-gate-note">
        Mật khẩu chính dùng để mở khóa vào sổ hành trình (tối thiểu 6 ký tự theo quy định Firebase). Sau khi đổi, nhớ báo mật khẩu mới cho Hỉu Dìa nhé!
      </p>
      <div id="em-mp-error" class="em-gate-error hidden"></div>

      <form id="em-mp-form" class="modal-form">
        <div class="form-group hidden" id="em-mp-email-group">
          <label for="em-mp-email">Email tài khoản Firebase <span class="req">*</span></label>
          <input type="email" id="em-mp-email" placeholder="Nhập email đăng nhập Firebase (chỉ cần nhập 1 lần trên máy mới)...">
        </div>

        <div class="form-group">
          <label for="em-mp-old">Mật khẩu chính hiện tại <span class="req">*</span></label>
          <input type="password" id="em-mp-old" autocomplete="current-password" placeholder="Nhập mật khẩu đang dùng để mở sổ..." required>
        </div>

        <div class="form-group hidden" id="em-mp-host-group">
          <label for="em-mp-host">Passcode Host (nếu đã tạo)</label>
          <input type="password" id="em-mp-host" autocomplete="off" placeholder="Nhập Passcode Host để xác nhận quyền...">
        </div>

        <div class="form-group">
          <label for="em-mp-new">Mật khẩu chính mới (ít nhất 6 ký tự) <span class="req">*</span></label>
          <input type="password" id="em-mp-new" autocomplete="new-password" placeholder="Nhập mật khẩu mới..." required>
        </div>

        <div class="form-group">
          <label for="em-mp-confirm">Nhập lại mật khẩu mới <span class="req">*</span></label>
          <input type="password" id="em-mp-confirm" autocomplete="new-password" placeholder="Nhập lại mật khẩu mới..." required>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-soft" data-close-mp="true">Hủy</button>
          <button type="submit" id="em-mp-submit" class="btn btn-primary">Lưu mật khẩu mới</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-close-mp]").forEach((el) => {
    el.addEventListener("click", () => emCloseModal("em-mainpass-modal"));
  });

  document.getElementById("em-mp-form").addEventListener("submit", handleMainPassSubmit);
}

function showMainPassError(msg) {
  const errEl = document.getElementById("em-mp-error");
  if (!errEl) return;
  if (!msg) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  } else {
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  }
}

function openMainPassModal() {
  if (!navigator.onLine) {
    emNotify("Cần có kết nối mạng để đổi mật khẩu chính.", "error");
    return;
  }

  injectMainPassModal();
  showMainPassError("");

  const isLoggedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);
  const rememberedEmail = getRememberedAuthEmail();

  const emailGroup = document.getElementById("em-mp-email-group");
  const emailInput = document.getElementById("em-mp-email");
  const hostGroup = document.getElementById("em-mp-host-group");
  const oldInput = document.getElementById("em-mp-old");
  const hostInput = document.getElementById("em-mp-host");
  const newInput = document.getElementById("em-mp-new");
  const confirmInput = document.getElementById("em-mp-confirm");

  oldInput.value = "";
  hostInput.value = "";
  newInput.value = "";
  confirmInput.value = "";

  if (!isLoggedIn && !rememberedEmail) {
    emailGroup.classList.remove("hidden");
    emailInput.required = true;
    emailInput.value = "";
  } else {
    emailGroup.classList.add("hidden");
    emailInput.required = false;
    emailInput.value = rememberedEmail;
  }

  if (!isLoggedIn || !EmailState.hostUnlocked) {
    hostGroup.classList.remove("hidden");
  } else {
    hostGroup.classList.add("hidden");
  }

  emOpenModal("em-mainpass-modal");
  setTimeout(() => {
    (!isLoggedIn && !rememberedEmail ? emailInput : oldInput).focus();
  }, 80);
}

async function handleMainPassSubmit(e) {
  e.preventDefault();
  showMainPassError("");

  if (typeof auth === "undefined" || !auth) {
    showMainPassError("Chưa kết nối được dịch vụ xác thực Firebase.");
    return;
  }

  const emailVal = (document.getElementById("em-mp-email").value || "").trim() || getRememberedAuthEmail();
  const oldPass = document.getElementById("em-mp-old").value || "";
  const hostPass = (document.getElementById("em-mp-host").value || "").trim();
  const newPass = document.getElementById("em-mp-new").value || "";
  const confirmPass = document.getElementById("em-mp-confirm").value || "";

  if (!emailVal || !emailVal.includes("@")) {
    showMainPassError("Thiếu email tài khoản Firebase. Hãy mở khóa vào sổ 1 lần để web tự nhớ, hoặc nhập đúng email đăng nhập Firebase.");
    return;
  }
  if (newPass.length < 6) {
    showMainPassError("Mật khẩu chính mới phải có ít nhất 6 ký tự (quy định của Firebase).");
    return;
  }
  if (newPass !== confirmPass) {
    showMainPassError("Hai ô mật khẩu mới chưa khớp nhau.");
    return;
  }
  if (newPass === oldPass) {
    showMainPassError("Mật khẩu mới đang trùng với mật khẩu cũ.");
    return;
  }

  const submitBtn = document.getElementById("em-mp-submit");
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang cập nhật...";

  const startedSignedOut = !auth.currentUser;

  try {
    let user = auth.currentUser;

    if (startedSignedOut) {
      const credRes = await auth.signInWithEmailAndPassword(emailVal, oldPass);
      user = credRes.user;
    } else {
      const cred = firebase.auth.EmailAuthProvider.credential(user.email || emailVal, oldPass);
      await user.reauthenticateWithCredential(cred);
    }

    if (user && user.email) {
      try {
        localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, user.email);
      } catch (err) {}
    }

    if ((startedSignedOut || !EmailState.hostUnlocked) && db) {
      const doc = await db.collection("settings").doc("emailConfig").get();
      const storedHash = doc.exists && doc.data() ? doc.data().hostPasscodeHash || "" : "";
      if (storedHash) {
        if (!hostPass) {
          if (startedSignedOut) await auth.signOut();
          showMainPassError("Vui lòng nhập Passcode Host để xác nhận quyền đổi mật khẩu chính.");
          return;
        }
        const enteredHash = await hashHostPasscode(hostPass);
        if (enteredHash !== storedHash) {
          if (startedSignedOut) await auth.signOut();
          showMainPassError("Passcode Host chưa đúng — chỉ Host mới được phép đổi mật khẩu chính.");
          return;
        }
      }
    }

    await user.updatePassword(newPass);

    if (startedSignedOut) {
      await auth.signOut();
    }

    emCloseModal("em-mainpass-modal");
    emNotify(
      startedSignedOut
        ? "Đã đổi mật khẩu chính thành công! Bạn hãy nhập mật khẩu mới để mở khóa nhé 🔐"
        : "Đã đổi mật khẩu chính thành công! Lần đăng nhập sau hãy dùng mật khẩu mới 🔐",
      "success"
    );
  } catch (err) {
    if (startedSignedOut && auth.currentUser) {
      try {
        await auth.signOut();
      } catch (ignore) {}
    }
    const code = err && err.code ? err.code : "";
    if (code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") {
      showMainPassError("Mật khẩu chính hiện tại chưa đúng.");
    } else if (code === "auth/weak-password") {
      showMainPassError("Mật khẩu mới quá yếu (cần ít nhất 6 ký tự).");
    } else if (code === "auth/too-many-requests") {
      showMainPassError("Thử sai quá nhiều lần. Vui lòng đợi vài phút rồi thử lại.");
    } else {
      showMainPassError(err && err.message ? err.message : "Không thể đổi mật khẩu lúc này.");
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Lưu mật khẩu mới";
  }
}

// =========================================================
// 4. MỞ KHÓA / KHÓA TAB GỬI THƯ & CỬA BÍ MẬT 5 LẦN BẤM (BẢN SỬA v4)
// =========================================================

function unlockHostEmails() {
  EmailState.hostUnlocked = true;
  enforceEmailTabVisibility();

  mountEmailTabUI();
  bindEmailEvents();
  applyTemplateToForm(EmailState.selectedTemplateId || "invite-boarding");
  subscribeEmailData();
  syncEmailTripSelect();

  const btns = getEmailTabButtons();
  if (btns[0]) btns[0].click();
}

function lockHostEmails(silent = false) {
  const wasUnlocked = EmailState.hostUnlocked;
  EmailState.hostUnlocked = false;
  cleanupEmailData();

  const panel = getEmailTabPanel();
  const isViewing = panel && panel.classList.contains("active");

  if (panel) panel.innerHTML = "";
  enforceEmailTabVisibility();

  if (isViewing) {
    const itinBtn = document.querySelector('.tab-btn[data-tab="itinerary"]');
    if (itinBtn) itinBtn.click();
  }

  if (wasUnlocked && !silent) {
    emNotify("Đã ẩn và khóa lại tab Gửi thư! 🔒", "info");
  }
}

function bindSecretHostTriggers() {
  if (window._hostSecretListenersBound) return;
  window._hostSecretListenersBound = true;

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || !target.closest) return;

    const isSignedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);

    // 1. Khi ĐÃ đăng nhập: bấm 5 lần vào biểu tượng la bàn / logo trên thanh tiêu đề để mở Tab Gửi thư
    if (isSignedIn) {
      const hitHeaderLogo = target.closest(
        ".brand-icon, .logo-icon, .app-logo, .header-logo, header .fa-compass, .app-header .fa-compass, .topbar .fa-compass"
      );
      if (hitHeaderLogo) {
        const now = Date.now();
        if (now - EmailState.headerLastTap > 2500) EmailState.headerTapCount = 0;
        EmailState.headerLastTap = now;
        EmailState.headerTapCount += 1;

        if (EmailState.headerTapCount >= 5) {
          EmailState.headerTapCount = 0;
          openHostGateModal("auto");
        }
      }
      return;
    }

    // 2. Khi ĐANG Ở MÀN HÌNH KHÓA: bấm 5 lần vào vòng tròn xanh hoặc tiêu đề trên thẻ khóa
    if (target.closest("input, textarea, select, button, a, label, #em-mainpass-modal, #em-host-gate-modal")) {
      return;
    }

    const rect = target.getBoundingClientRect ? target.getBoundingClientRect() : null;
    const isPageBackdrop =
      target === document.body ||
      target === document.documentElement ||
      (rect && rect.height > window.innerHeight * 0.72);

    if (!isPageBackdrop) {
      const now = Date.now();
      if (now - EmailState.lockLastTap > 2500) EmailState.lockTapCount = 0;
      EmailState.lockLastTap = now;
      EmailState.lockTapCount += 1;

      if (EmailState.lockTapCount >= 5) {
        EmailState.lockTapCount = 0;
        openMainPassModal();
      }
    }
  });

  // Phím tắt trên máy tính:
  // - Ctrl + Shift + E: Mở tab Gửi thư (khi đã đăng nhập)
  // - Ctrl + Shift + P: Mở khung Đổi mật khẩu chính (cả ngoài màn hình khóa lẫn bên trong)
  document.addEventListener("keydown", (e) => {
    if (!e.ctrlKey || !e.shiftKey || !e.key) return;
    const key = e.key.toLowerCase();
    const isSignedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);

    if (key === "e" && isSignedIn) {
      e.preventDefault();
      openHostGateModal("auto");
    } else if (key === "p") {
      e.preventDefault();
      openMainPassModal();
    }
  });
}

// =========================================================
// 5. XÂY DỰNG NỘI DUNG EMAIL HTML (TƯƠNG THÍCH TỐT VỚI GMAIL)
// =========================================================

function formatTextToHtml(str) {
  return emailEscape(str).replace(/\n/g, "<br>");
}

function getTemplateById(id) {
  return EMAIL_TEMPLATES.find((t) => t.id === id) || EMAIL_TEMPLATES[0];
}

function formatTripRangeForEmail(trip) {
  if (!trip) return "";
  const s = typeof formatDateShortVN === "function" ? formatDateShortVN(trip.startDate) : trip.startDate;
  const e = typeof formatDateShortVN === "function" ? formatDateShortVN(trip.endDate) : trip.endDate;
  return s === e ? s : `${s} – ${e}`;
}

function buildEmailHtml(formData) {
  const tpl = getTemplateById(formData.templateId);
  const isApology = tpl.group === "apology";
  const fromName = emailEscape(formData.fromName || "Chân Xìn");
  const toName = emailEscape(formData.toName || "Hỉu Dìa");
  const headline = emailEscape(formData.headline || tpl.defaultHeadline);
  const messageHtml = formatTextToHtml(formData.message || "");
  const extraLabel = emailEscape(tpl.defaultExtraLabel || "Ghi chú");
  const extraText = formatTextToHtml(formData.extra || "");
  const trip = formData.trip || null;

  const headerGradient =
    tpl.id === "apology-voucher"
      ? "linear-gradient(135deg, #2185ea 0%, #56b4ff 100%)"
      : isApology
        ? "linear-gradient(135deg, #1b6dc1 0%, #4b9ef5 100%)"
        : "linear-gradient(135deg, #0e74d9 0%, #38bdf8 100%)";

  const topEmoji =
    tpl.id === "invite-boarding"
      ? "✈️"
      : tpl.id === "invite-sweet"
        ? "🌊"
        : tpl.id === "invite-chill"
          ? "🎒"
          : tpl.id === "apology-voucher"
            ? "🎟️"
            : tpl.id === "apology-peace"
              ? "☕"
              : "💙";

  let tripBoxHtml = "";
  if (trip) {
    const tripName = emailEscape(trip.name || "");
    const tripDest = emailEscape(trip.destination || "");
    const tripRange = emailEscape(formatTripRangeForEmail(trip));
    const tripHoliday = trip.holiday ? ` · ${emailEscape(trip.holiday)}` : "";

    if (tpl.id === "invite-boarding") {
      tripBoxHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px dashed #5baeff;border-radius:16px;background-color:#f0f8ff;">
          <tr>
            <td style="padding:14px 18px;border-bottom:1px dashed #9ccdff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:11px;font-weight:700;letter-spacing:1.2px;color:#1b6dc1;text-transform:uppercase;">BOARDING PASS · CHUYẾN ĐI RIÊNG</td>
                  <td align="right" style="font-size:12px;font-weight:700;color:#0e5cad;">CX ❤️ HD</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 18px;">
              <div style="font-size:18px;font-weight:800;color:#0f2f54;margin-bottom:8px;">${tripName}</div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="50%" style="padding:4px 0;vertical-align:top;">
                    <div style="font-size:11px;color:#5c7a99;text-transform:uppercase;font-weight:700;">Điểm đến</div>
                    <div style="font-size:14px;color:#123458;font-weight:700;margin-top:2px;">📍 ${tripDest}</div>
                  </td>
                  <td width="50%" style="padding:4px 0;vertical-align:top;">
                    <div style="font-size:11px;color:#5c7a99;text-transform:uppercase;font-weight:700;">Thời gian</div>
                    <div style="font-size:14px;color:#123458;font-weight:700;margin-top:2px;">📅 ${tripRange}${tripHoliday}</div>
                  </td>
                </tr>
                <tr>
                  <td width="50%" style="padding:10px 0 0;vertical-align:top;">
                    <div style="font-size:11px;color:#5c7a99;text-transform:uppercase;font-weight:700;">Hành khách VIP</div>
                    <div style="font-size:14px;color:#176fd0;font-weight:800;margin-top:2px;">${toName}</div>
                  </td>
                  <td width="50%" style="padding:10px 0 0;vertical-align:top;">
                    <div style="font-size:11px;color:#5c7a99;text-transform:uppercase;font-weight:700;">Hạng vé</div>
                    <div style="font-size:14px;color:#176fd0;font-weight:800;margin-top:2px;">Thương gia tình yêu 💙</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    } else {
      tripBoxHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;background-color:#eff7ff;border-left:4px solid #2b8cee;border-radius:10px;">
          <tr>
            <td style="padding:14px 16px;">
              <div style="font-size:12px;font-weight:800;color:#176fd0;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:5px;">Thông tin chuyến đi</div>
              <div style="font-size:16px;font-weight:800;color:#0f2f54;margin-bottom:6px;">${tripName}</div>
              <div style="font-size:14px;color:#2c4a6b;line-height:1.6;">
                📍 <strong>Điểm đến:</strong> ${tripDest}<br>
                📅 <strong>Thời gian:</strong> ${tripRange}${tripHoliday}
              </div>
            </td>
          </tr>
        </table>
      `;
    }
  }

  let extraBoxHtml = "";
  if (extraText) {
    if (tpl.id === "apology-voucher") {
      extraBoxHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px dashed #2b8cee;border-radius:14px;background-color:#f2f9ff;">
          <tr>
            <td style="padding:16px 18px;text-align:center;">
              <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;color:#176fd0;text-transform:uppercase;margin-bottom:6px;">🎟️ ${extraLabel}</div>
              <div style="font-size:15px;font-weight:800;color:#0f2f54;line-height:1.55;">${extraText}</div>
              <div style="font-size:12px;color:#5c7a99;margin-top:8px;">Hạn sử dụng: Vô thời hạn · Áp dụng ngay khi ${toName} hết giận 💙</div>
            </td>
          </tr>
        </table>
      `;
    } else {
      extraBoxHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;background-color:#f8fbff;border:1px solid #d6e9fc;border-radius:12px;">
          <tr>
            <td style="padding:13px 16px;">
              <div style="font-size:12px;font-weight:800;color:#1b6dc1;margin-bottom:4px;">✨ ${extraLabel}</div>
              <div style="font-size:14px;color:#2c4a6b;line-height:1.6;">${extraText}</div>
            </td>
          </tr>
        </table>
      `;
    }
  }

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#eef6fd;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c3552;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#eef6fd;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 10px 28px rgba(23,111,208,0.12);border:1px solid #d6e9fc;">
          <tr>
            <td style="background:${headerGradient};padding:28px 24px;text-align:center;color:#ffffff;">
              <div style="font-size:34px;line-height:1;margin-bottom:10px;">${topEmoji}</div>
              <div style="font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;opacity:0.9;margin-bottom:6px;">Chuyện của Chân Xìn và Hỉu Dìa</div>
              <h1 style="margin:0;font-size:21px;line-height:1.35;font-weight:800;color:#ffffff;">${headline}</h1>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 26px 20px;">
              <p style="margin:0 0 14px;font-size:15px;color:#123458;">
                Gửi <strong>${toName}</strong> thương mến,
              </p>

              <div style="font-size:15px;line-height:1.75;color:#244161;">
                ${messageHtml}
              </div>

              ${tripBoxHtml}
              ${extraBoxHtml}

              <div style="margin-top:22px;padding-top:16px;border-top:1px solid #e6f1fc;font-size:14px;color:#476482;">
                Thương nhiều,<br>
                <strong style="font-size:16px;color:#176fd0;">${fromName}</strong> 💙
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color:#f5faff;padding:14px 20px;text-align:center;font-size:12px;color:#6b87a6;border-top:1px solid #e6f1fc;">
              Gửi từ sổ hành trình <strong>Chuyện của Chân Xìn và Hỉu Dìa</strong> 🌊
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// =========================================================
// 6. DỰNG GIAO DIỆN TAB GỬI THƯ (CHỈ KHI HOST ĐÃ MỞ KHÓA)
// =========================================================

function mountEmailTabUI() {
  const panel = getEmailTabPanel();
  if (!panel || document.getElementById("em-root")) return;

  panel.innerHTML = `
    <div id="em-root" class="em-wrap">
      <!-- Thanh chế độ Host -->
      <div class="em-host-bar">
        <div class="em-host-bar-info">
          <i class="fa-solid fa-user-shield"></i>
          <span>Chế độ Host · Tab Gửi thư sẽ tự ẩn lại khi tải lại trang</span>
        </div>
        <div class="em-host-bar-actions">
          <button type="button" id="em-change-mainpass-btn" class="em-host-btn">
            <i class="fa-solid fa-lock"></i> Đổi mật khẩu chính
          </button>
          <button type="button" id="em-change-passcode-btn" class="em-host-btn">
            <i class="fa-solid fa-key"></i> Đổi Passcode Host
          </button>
          <button type="button" id="em-lock-host-btn" class="em-host-btn lock-now">
            <i class="fa-solid fa-eye-slash"></i> Ẩn &amp; Khóa ngay
          </button>
        </div>
      </div>

      <!-- Thẻ cấu hình Google Apps Script -->
      <div class="card em-config-card">
        <div class="em-config-head">
          <div class="em-status-line">
            <span id="em-status-dot" class="em-status-dot"></span>
            <div>
              <div id="em-status-title" class="em-status-title">Trạm gửi thư chưa kết nối</div>
              <div id="em-status-sub" class="em-status-sub">Bấm "Cài đặt trạm gửi" để dán link Google Apps Script (lưu riêng tư trên Firestore).</div>
            </div>
          </div>
          <button type="button" id="em-toggle-config-btn" class="btn btn-soft btn-sm">
            <i class="fa-solid fa-gear"></i> Cài đặt trạm gửi
          </button>
        </div>

        <form id="em-config-form" class="em-config-body hidden">
          <div class="form-group em-span-2">
            <label for="em-cfg-url">URL Ứng dụng web (Google Apps Script) <span class="req">*</span></label>
            <input type="url" id="em-cfg-url" placeholder="https://script.google.com/macros/s/.../exec" required>
          </div>

          <div class="form-group">
            <label for="em-cfg-secret">Mã bí mật (SECRET_TOKEN) <span class="req">*</span></label>
            <input type="password" id="em-cfg-secret" placeholder="Ví dụ: chanxin-hiudia-2026" required>
          </div>

          <div class="form-group">
            <label for="em-cfg-sender-name">Tên hiển thị khi gửi Gmail</label>
            <input type="text" id="em-cfg-sender-name" placeholder="Ví dụ: Chân Xìn 💙">
          </div>

          <div class="form-group">
            <label for="em-cfg-hiudia">Email mặc định của Hỉu Dìa (để chọn nhanh)</label>
            <input type="email" id="em-cfg-hiudia" placeholder="hiudia@gmail.com">
          </div>

          <div class="form-group">
            <label for="em-cfg-chanxin">Email mặc định của Chân Xìn (để chọn nhanh)</label>
            <input type="email" id="em-cfg-chanxin" placeholder="chanxin@gmail.com">
          </div>

          <div class="em-config-actions">
            <span class="em-secret-note">
              <i class="fa-solid fa-shield-halved"></i> Cấu hình lưu trong Firestore (không công khai trên GitHub).
            </span>
            <button type="submit" id="em-cfg-save-btn" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-floppy-disk"></i> Lưu cấu hình
            </button>
          </div>
        </form>
      </div>

      <!-- Khu vực soạn thư + xem trước trực tiếp -->
      <div class="em-workspace">
        <div class="card em-panel">
          <div class="em-panel-title">
            <span><i class="fa-solid fa-feather-pointed"></i> Soạn thư dễ thương</span>
            <button type="button" id="em-reset-tpl-btn" class="btn btn-soft btn-sm" title="Khôi phục lời mẫu ban đầu">
              <i class="fa-solid fa-rotate-left"></i> Mẫu gốc
            </button>
          </div>

          <div class="em-group-tabs" role="tablist">
            <button type="button" class="em-group-btn active" data-em-group="invite">
              <i class="fa-solid fa-plane-departure"></i> Thư mời đi chơi (3)
            </button>
            <button type="button" class="em-group-btn" data-em-group="apology">
              <i class="fa-solid fa-heart-crack"></i> Thư xin lỗi (3)
            </button>
          </div>

          <div id="em-templates-grid" class="em-templates-grid"></div>

          <form id="em-compose-form" class="em-form">
            <div class="form-group">
              <label for="em-to-email">Email người nhận <span class="req">*</span></label>
              <div id="em-quick-recipients" class="em-quick-recipients"></div>
              <input type="email" id="em-to-email" placeholder="nhap-email-nguoi-nhan@gmail.com" required>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="em-from-name">Người gửi (ký tên)</label>
                <input type="text" id="em-from-name" value="Chân Xìn">
              </div>
              <div class="form-group">
                <label for="em-to-name">Gọi người nhận là</label>
                <input type="text" id="em-to-name" value="Hỉu Dìa">
              </div>
            </div>

            <div class="form-group">
              <label for="em-trip-select">Đính kèm thông tin chuyến đi (tự điền vào thư)</label>
              <select id="em-trip-select">
                <option value="">Không đính kèm chuyến đi</option>
              </select>
            </div>

            <div class="form-group">
              <label for="em-subject">Tiêu đề email (Subject) <span class="req">*</span></label>
              <input type="text" id="em-subject" required>
            </div>

            <div class="form-group">
              <label for="em-headline">Dòng tiêu đề lớn trong khung thư</label>
              <input type="text" id="em-headline">
            </div>

            <div class="form-group">
              <label for="em-message">Lời nhắn gửi <span class="req">*</span></label>
              <textarea id="em-message" rows="5" required></textarea>
            </div>

            <div class="form-group">
              <label for="em-extra" id="em-extra-label">Ghi chú đặc biệt</label>
              <textarea id="em-extra" rows="2"></textarea>
            </div>

            <div class="em-send-bar">
              <span class="em-secret-note">
                <i class="fa-regular fa-eye"></i> Xem trước bên cạnh sẽ giống hệt thư nhận trong Gmail.
              </span>
              <button type="submit" id="em-send-btn" class="btn btn-primary">
                <i class="fa-solid fa-paper-plane"></i> Gửi thư ngay
              </button>
            </div>
          </form>
        </div>

        <div class="card em-panel em-preview-sticky">
          <div class="em-panel-title">
            <span><i class="fa-regular fa-envelope-open"></i> Xem trước thư sẽ gửi</span>
            <span id="em-preview-badge" class="badge badge-upcoming">Mẫu HTML</span>
          </div>

          <div class="em-preview-meta">
            <div><strong>Đến:</strong> <span id="em-preview-to">(chưa nhập email)</span></div>
            <div><strong>Tiêu đề:</strong> <span id="em-preview-subject">...</span></div>
          </div>

          <div class="em-preview-frame-wrap">
            <iframe id="em-preview-iframe" class="em-preview-iframe" title="Xem trước email" sandbox=""></iframe>
          </div>
        </div>
      </div>

      <!-- Lịch sử thư đã gửi -->
      <div class="card em-history-card">
        <div class="em-panel-title">
          <span><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử thư đã gửi</span>
          <span id="em-history-count" class="count-pill">0</span>
        </div>
        <div id="em-history-list" class="em-history-list">
          <div class="empty-state small">Chưa gửi bức thư nào. Hãy chọn mẫu và gửi thử bức đầu tiên nhé! 💙</div>
        </div>
      </div>
    </div>
  `;

  if (!document.getElementById("em-history-modal")) {
    const modal = document.createElement("div");
    modal.id = "em-history-modal";
    modal.className = "modal hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-backdrop" data-close-em-modal="true"></div>
      <div class="modal-box modal-lg">
        <div class="modal-header">
          <h3 id="em-hist-modal-title">Xem lại bức thư</h3>
          <button type="button" class="icon-btn" data-close-em-modal="true">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div id="em-hist-modal-meta" class="em-preview-meta"></div>
        <div class="em-preview-frame-wrap">
          <iframe id="em-hist-modal-iframe" class="em-preview-iframe" title="Nội dung thư đã gửi" sandbox=""></iframe>
        </div>
        <div class="modal-actions" style="margin-top:12px;">
          <button type="button" class="btn btn-soft" data-close-em-modal="true">Đóng</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelectorAll("[data-close-em-modal]").forEach((el) => {
      el.addEventListener("click", () => emCloseModal("em-history-modal"));
    });
  }
}

// =========================================================
// 7. ĐỒNG BỘ DỮ LIỆU FIRESTORE & HIỂN THỊ
// =========================================================

function subscribeEmailData() {
  if (!db || !EmailState.hostUnlocked) return;

  if (EmailState.unsubConfig) EmailState.unsubConfig();
  EmailState.unsubConfig = db
    .collection("settings")
    .doc("emailConfig")
    .onSnapshot(
      (doc) => {
        if (doc.exists) {
          const data = doc.data() || {};
          EmailState.config = {
            scriptUrl: data.scriptUrl || "",
            secretToken: data.secretToken || "chanxin-hiudia-2026",
            senderName: data.senderName || "Chân Xìn 💙",
            hiudiaEmail: data.hiudiaEmail || "",
            chanxinEmail: data.chanxinEmail || ""
          };
          if (data.hostPasscodeHash) {
            EmailState.hostPasscodeHash = data.hostPasscodeHash;
          }
        }
        renderEmailConfigStatus();
        renderQuickRecipients();
      },
      (err) => {
        emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi tải cấu hình thư.", "error");
      }
    );

  if (EmailState.unsubHistory) EmailState.unsubHistory();
  EmailState.unsubHistory = db
    .collection("sentEmails")
    .onSnapshot(
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => {
          const ta = a.sentAt && a.sentAt.seconds ? a.sentAt.seconds : 0;
          const tb = b.sentAt && b.sentAt.seconds ? b.sentAt.seconds : 0;
          return tb - ta;
        });
        EmailState.history = list;
        renderEmailHistory();
      },
      (err) => {
        emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi tải lịch sử thư.", "error");
      }
    );
}

function cleanupEmailData() {
  if (EmailState.unsubConfig) {
    EmailState.unsubConfig();
    EmailState.unsubConfig = null;
  }
  if (EmailState.unsubHistory) {
    EmailState.unsubHistory();
    EmailState.unsubHistory = null;
  }
  EmailState.history = [];
}

function syncEmailTripSelect() {
  if (!EmailState.hostUnlocked) return;
  const select = document.getElementById("em-trip-select");
  if (!select) return;

  const trips = (typeof AppState !== "undefined" && AppState.trips) ? AppState.trips : [];
  const prevVal = select.value;

  select.innerHTML = [
    `<option value="">Không đính kèm chuyến đi</option>`,
    ...trips.map(
      (t) =>
        `<option value="${emailEscape(t.id)}">${emailEscape(t.name)} — ${emailEscape(t.destination)} (${formatDateShortVN(t.startDate)})</option>`
    )
  ].join("");

  if (prevVal && trips.some((t) => t.id === prevVal)) {
    select.value = prevVal;
  } else if (EmailState.activeGroup === "invite" && trips.length > 0) {
    select.value = AppState.selectedTripId || trips[0].id;
  }

  updateEmailPreview();
}

function renderEmailConfigStatus() {
  const dot = document.getElementById("em-status-dot");
  const title = document.getElementById("em-status-title");
  const sub = document.getElementById("em-status-sub");
  const cfg = EmailState.config;
  if (!dot) return;

  const isReady = Boolean(cfg.scriptUrl && cfg.secretToken);
  dot.classList.toggle("connected", isReady);
  title.textContent = isReady ? "Trạm gửi Gmail đã sẵn sàng" : "Trạm gửi thư chưa kết nối";
  sub.textContent = isReady
    ? `Đã kết nối Google Apps Script · Người gửi: ${cfg.senderName || "Chân Xìn 💙"}`
    : 'Bấm "Cài đặt trạm gửi" để dán URL Google Apps Script và mã bí mật.';

  const urlInput = document.getElementById("em-cfg-url");
  const secInput = document.getElementById("em-cfg-secret");
  const sndInput = document.getElementById("em-cfg-sender-name");
  const hdInput = document.getElementById("em-cfg-hiudia");
  const cxInput = document.getElementById("em-cfg-chanxin");

  if (urlInput && document.activeElement !== urlInput) urlInput.value = cfg.scriptUrl || "";
  if (secInput && document.activeElement !== secInput) secInput.value = cfg.secretToken || "chanxin-hiudia-2026";
  if (sndInput && document.activeElement !== sndInput) sndInput.value = cfg.senderName || "Chân Xìn 💙";
  if (hdInput && document.activeElement !== hdInput) hdInput.value = cfg.hiudiaEmail || "";
  if (cxInput && document.activeElement !== cxInput) cxInput.value = cfg.chanxinEmail || "";

  const cfgForm = document.getElementById("em-config-form");
  if (cfgForm && !isReady && !EmailState.settingsOpen) {
    cfgForm.classList.remove("hidden");
  }
}

function renderQuickRecipients() {
  const wrap = document.getElementById("em-quick-recipients");
  const toInput = document.getElementById("em-to-email");
  if (!wrap) return;

  const chips = [];
  if (EmailState.config.hiudiaEmail) {
    chips.push(
      `<button type="button" class="em-chip-btn" data-quick-to="hiudia">💙 Gửi Hỉu Dìa (${emailEscape(EmailState.config.hiudiaEmail)})</button>`
    );
  }
  if (EmailState.config.chanxinEmail) {
    chips.push(
      `<button type="button" class="em-chip-btn" data-quick-to="chanxin">🌊 Gửi Chân Xìn (${emailEscape(EmailState.config.chanxinEmail)})</button>`
    );
  }

  wrap.innerHTML = chips.join("");

  if (toInput && !toInput.value && EmailState.config.hiudiaEmail) {
    toInput.value = EmailState.config.hiudiaEmail;
    updateEmailPreview();
  }
}

function renderTemplateCards() {
  const grid = document.getElementById("em-templates-grid");
  if (!grid) return;

  const list = EMAIL_TEMPLATES.filter((t) => t.group === EmailState.activeGroup);
  grid.innerHTML = list
    .map((t) => {
      const active = t.id === EmailState.selectedTemplateId ? "active" : "";
      return `
        <button type="button" class="em-tpl-card ${active}" data-em-tpl="${t.id}">
          <span class="em-tpl-icon"><i class="fa-solid ${t.icon}"></i></span>
          <span class="em-tpl-name">${emailEscape(t.name)}</span>
          <span class="em-tpl-desc">${emailEscape(t.desc)}</span>
        </button>
      `;
    })
    .join("");
}

function applyTemplateToForm(templateId) {
  const tpl = getTemplateById(templateId);
  EmailState.selectedTemplateId = tpl.id;
  EmailState.activeGroup = tpl.group;

  document.querySelectorAll("[data-em-group]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.emGroup === tpl.group);
  });

  const tripSelect = document.getElementById("em-trip-select");
  if (tripSelect) {
    const trips = (typeof AppState !== "undefined" && AppState.trips) ? AppState.trips : [];
    if (tpl.group === "apology") {
      tripSelect.value = "";
    } else if (!tripSelect.value && trips.length > 0) {
      tripSelect.value = AppState.selectedTripId || trips[0].id;
    }
  }

  const subjectEl = document.getElementById("em-subject");
  const headlineEl = document.getElementById("em-headline");
  const msgEl = document.getElementById("em-message");
  const extraLabelEl = document.getElementById("em-extra-label");
  const extraEl = document.getElementById("em-extra");

  if (subjectEl) subjectEl.value = tpl.defaultSubject;
  if (headlineEl) headlineEl.value = tpl.defaultHeadline;
  if (msgEl) msgEl.value = tpl.defaultMessage;
  if (extraLabelEl) extraLabelEl.textContent = tpl.defaultExtraLabel;
  if (extraEl) extraEl.value = tpl.defaultExtra;

  renderTemplateCards();
  updateEmailPreview();
}

function collectCurrentEmailData() {
  const tripId = document.getElementById("em-trip-select")?.value || "";
  const trips = (typeof AppState !== "undefined" && AppState.trips) ? AppState.trips : [];
  const trip = tripId ? trips.find((t) => t.id === tripId) || null : null;

  return {
    templateId: EmailState.selectedTemplateId,
    toEmail: (document.getElementById("em-to-email")?.value || "").trim(),
    fromName: (document.getElementById("em-from-name")?.value || "Chân Xìn").trim(),
    toName: (document.getElementById("em-to-name")?.value || "Hỉu Dìa").trim(),
    subject: (document.getElementById("em-subject")?.value || "").trim(),
    headline: (document.getElementById("em-headline")?.value || "").trim(),
    message: document.getElementById("em-message")?.value || "",
    extra: document.getElementById("em-extra")?.value || "",
    trip
  };
}

function updateEmailPreview() {
  const iframe = document.getElementById("em-preview-iframe");
  const toEl = document.getElementById("em-preview-to");
  const subEl = document.getElementById("em-preview-subject");
  const badgeEl = document.getElementById("em-preview-badge");
  if (!iframe) return;

  const data = collectCurrentEmailData();
  const tpl = getTemplateById(data.templateId);

  if (toEl) toEl.textContent = data.toEmail || "(chưa nhập email người nhận)";
  if (subEl) subEl.textContent = data.subject || "(chưa có tiêu đề)";
  if (badgeEl) badgeEl.textContent = tpl.name;

  iframe.srcdoc = buildEmailHtml(data);
}

function formatSentTimeVN(ts) {
  if (!ts || !ts.seconds) return "Vừa gửi xong";
  const d = new Date(ts.seconds * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function renderEmailHistory() {
  const listEl = document.getElementById("em-history-list");
  const countEl = document.getElementById("em-history-count");
  if (!listEl) return;

  if (countEl) countEl.textContent = String(EmailState.history.length);

  if (EmailState.history.length === 0) {
    listEl.innerHTML = `<div class="empty-state small">Chưa gửi bức thư nào. Hãy chọn mẫu và gửi thử bức đầu tiên nhé! 💙</div>`;
    return;
  }

  listEl.innerHTML = EmailState.history
    .map((item) => {
      const tpl = getTemplateById(item.templateId);
      const badgeCls = tpl.group === "apology" ? "badge-wishlist" : "badge-upcoming";
      return `
        <div class="em-history-item">
          <div class="em-history-info">
            <div class="em-history-top">
              <span class="badge ${badgeCls}">${emailEscape(tpl.name)}</span>
              <span class="em-history-subject">${emailEscape(item.subject || "(Không tiêu đề)")}</span>
            </div>
            <div class="em-history-sub">
              <i class="fa-regular fa-paper-plane"></i> Tới: <strong>${emailEscape(item.toEmail)}</strong> ·
              <i class="fa-regular fa-clock"></i> ${formatSentTimeVN(item.sentAt)}
            </div>
          </div>
          <div class="em-history-actions">
            <button type="button" class="btn btn-soft btn-sm" data-view-history="${emailEscape(item.id)}">
              <i class="fa-regular fa-eye"></i> Xem lại
            </button>
            <button type="button" class="icon-btn" data-del-history="${emailEscape(item.id)}" title="Xóa khỏi lịch sử">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

// =========================================================
// 8. LƯU CẤU HÌNH, GỬI THƯ & GẮN SỰ KIỆN
// =========================================================

async function handleSaveEmailConfig(e) {
  e.preventDefault();
  if (!navigator.onLine) {
    emNotify("Đang mất mạng, không thể lưu cấu hình.", "error");
    return;
  }

  const scriptUrl = document.getElementById("em-cfg-url").value.trim();
  const secretToken = document.getElementById("em-cfg-secret").value.trim();
  const senderName = document.getElementById("em-cfg-sender-name").value.trim() || "Chân Xìn 💙";
  const hiudiaEmail = document.getElementById("em-cfg-hiudia").value.trim();
  const chanxinEmail = document.getElementById("em-cfg-chanxin").value.trim();

  if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(scriptUrl)) {
    emNotify("Link chưa đúng định dạng Apps Script (bắt đầu bằng https://script.google.com/macros/s/... và kết thúc bằng /exec).", "error");
    return;
  }

  const btn = document.getElementById("em-cfg-save-btn");
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...`;

  try {
    await db
      .collection("settings")
      .doc("emailConfig")
      .set(
        {
          scriptUrl,
          secretToken,
          senderName,
          hiudiaEmail,
          chanxinEmail,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    EmailState.settingsOpen = false;
    document.getElementById("em-config-form").classList.add("hidden");
    emNotify("Đã lưu cấu hình trạm gửi thư an toàn trên Firestore! 💙", "success");
  } catch (err) {
    emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu cấu hình.", "error");
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Lưu cấu hình`;
  }
}

async function handleSendEmail(e) {
  e.preventDefault();
  if (EmailState.isSending) return;

  if (!navigator.onLine) {
    emNotify("Đang mất mạng, không thể gửi thư lúc này.", "error");
    return;
  }

  const cfg = EmailState.config;
  if (!cfg.scriptUrl || !cfg.secretToken) {
    document.getElementById("em-config-form").classList.remove("hidden");
    emNotify('Bạn cần dán link Google Apps Script vào mục "Cài đặt trạm gửi" trước nhé!', "error");
    return;
  }

  const data = collectCurrentEmailData();
  if (!data.toEmail || !data.toEmail.includes("@")) {
    emNotify("Vui lòng nhập đúng địa chỉ email người nhận.", "error");
    return;
  }
  if (!data.subject || !data.message.trim()) {
    emNotify("Vui lòng nhập đầy đủ tiêu đề và nội dung lời nhắn.", "error");
    return;
  }

  const htmlBody = buildEmailHtml(data);
  const sendBtn = document.getElementById("em-send-btn");
  EmailState.isSending = true;
  sendBtn.disabled = true;
  sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi thư...`;

  try {
    const res = await fetch(cfg.scriptUrl, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        secret: cfg.secretToken,
        to: data.toEmail,
        subject: data.subject,
        htmlBody: htmlBody,
        senderName: cfg.senderName || data.fromName || "Chuyện của Chân Xìn và Hỉu Dìa"
      })
    });

    const result = await res.json();
    if (!result || !result.ok) {
      throw new Error((result && result.error) || "Trạm gửi thư trả về lỗi không xác định.");
    }

    await db.collection("sentEmails").add({
      templateId: data.templateId,
      toEmail: data.toEmail,
      fromName: data.fromName,
      toName: data.toName,
      subject: data.subject,
      tripName: data.trip ? data.trip.name : "",
      htmlBody: htmlBody,
      sentAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    const quotaNote =
      typeof result.remainingQuota === "number"
        ? ` (Còn ${result.remainingQuota} thư hôm nay)`
        : "";
    emNotify(`Đã gửi thư thành công tới ${data.toEmail}! 💌${quotaNote}`, "success");
  } catch (err) {
    emNotify(err && err.message ? err.message : "Gửi thư thất bại, kiểm tra lại link Apps Script hoặc mã bí mật.", "error");
  } finally {
    EmailState.isSending = false;
    sendBtn.disabled = false;
    sendBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Gửi thư ngay`;
  }
}

async function deleteSentEmail(id) {
  if (!navigator.onLine) {
    emNotify("Đang mất mạng, chưa thể xóa lịch sử.", "error");
    return;
  }
  try {
    await db.collection("sentEmails").doc(id).delete();
    emNotify("Đã xóa thư khỏi lịch sử.", "info");
  } catch (err) {
    emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi xóa lịch sử.", "error");
  }
}

function bindEmailEvents() {
  const lockBtn = document.getElementById("em-lock-host-btn");
  const changePassBtn = document.getElementById("em-change-passcode-btn");
  const changeMainPassBtn = document.getElementById("em-change-mainpass-btn");
  const toggleBtn = document.getElementById("em-toggle-config-btn");
  const cfgForm = document.getElementById("em-config-form");
  const composeForm = document.getElementById("em-compose-form");
  const tplGrid = document.getElementById("em-templates-grid");
  const quickWrap = document.getElementById("em-quick-recipients");
  const resetBtn = document.getElementById("em-reset-tpl-btn");
  const historyList = document.getElementById("em-history-list");

  if (!composeForm) return;

  if (lockBtn) lockBtn.addEventListener("click", () => lockHostEmails(false));
  if (changePassBtn) changePassBtn.addEventListener("click", () => openHostGateModal("change"));
  if (changeMainPassBtn) changeMainPassBtn.addEventListener("click", () => openMainPassModal());

  toggleBtn.addEventListener("click", () => {
    EmailState.settingsOpen = cfgForm.classList.contains("hidden");
    cfgForm.classList.toggle("hidden");
  });

  cfgForm.addEventListener("submit", handleSaveEmailConfig);
  composeForm.addEventListener("submit", handleSendEmail);

  document.querySelectorAll("[data-em-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grp = btn.dataset.emGroup;
      const firstInGroup = EMAIL_TEMPLATES.find((t) => t.group === grp);
      if (firstInGroup) applyTemplateToForm(firstInGroup.id);
    });
  });

  tplGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-em-tpl]");
    if (card) applyTemplateToForm(card.dataset.emTpl);
  });

  quickWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-to]");
    if (!btn) return;
    const target = btn.dataset.quickTo;
    if (target === "hiudia") {
      document.getElementById("em-to-email").value = EmailState.config.hiudiaEmail;
      document.getElementById("em-from-name").value = "Chân Xìn";
      document.getElementById("em-to-name").value = "Hỉu Dìa";
    } else if (target === "chanxin") {
      document.getElementById("em-to-email").value = EmailState.config.chanxinEmail;
      document.getElementById("em-from-name").value = "Hỉu Dìa";
      document.getElementById("em-to-name").value = "Chân Xìn";
    }
    updateEmailPreview();
  });

  resetBtn.addEventListener("click", () => {
    applyTemplateToForm(EmailState.selectedTemplateId);
    emNotify("Đã khôi phục nội dung mẫu gốc!", "info");
  });

  ["em-to-email", "em-from-name", "em-to-name", "em-subject", "em-headline", "em-message", "em-extra"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateEmailPreview);
  });

  const tripSelect = document.getElementById("em-trip-select");
  if (tripSelect) {
    tripSelect.addEventListener("change", updateEmailPreview);
  }

  historyList.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view-history]");
    if (viewBtn) {
      const item = EmailState.history.find((x) => x.id === viewBtn.dataset.viewHistory);
      if (item) {
        document.getElementById("em-hist-modal-title").textContent = item.subject || "Xem lại bức thư";
        document.getElementById("em-hist-modal-meta").innerHTML = `
          <div><strong>Tới:</strong> ${emailEscape(item.toEmail)}</div>
          <div><strong>Thời gian gửi:</strong> ${formatSentTimeVN(item.sentAt)}</div>
        `;
        document.getElementById("em-hist-modal-iframe").srcdoc = item.htmlBody || "";
        emOpenModal("em-history-modal");
      }
      return;
    }

    const delBtn = e.target.closest("[data-del-history]");
    if (delBtn) {
      const item = EmailState.history.find((x) => x.id === delBtn.dataset.delHistory);
      if (item && typeof openConfirmModal === "function") {
        openConfirmModal(
          "Xóa khỏi lịch sử?",
          `Xóa bản lưu của thư "${item.subject}" khỏi lịch sử? (Thư đã gửi trong Gmail người nhận vẫn giữ nguyên.)`,
          () => deleteSentEmail(item.id)
        );
      }
    }
  });
}

window.Stage3Hooks = window.Stage3Hooks || [];
window.Stage3Hooks.push(syncEmailTripSelect);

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
  injectEmailStyles();
  lockHostEmails(true);
  bindSecretHostTriggers();

  if (typeof auth !== "undefined" && auth) {
    auth.onAuthStateChanged((user) => {
      if (user && user.email) {
        try {
          localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, user.email);
        } catch (e) {}
      }
      if (!user) {
        lockHostEmails(true);
      } else {
        enforceEmailTabVisibility();
      }
    });
  }
});
