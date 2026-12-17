// =========================================================
// GIAI ĐOẠN 4 - TAB GỬI THƯ V8 (CÔ LẬP PHẠM VI & SẠCH BẢO MẬT)
// - Bọc toàn bộ trong IIFE, không còn ghi đè formatDateFullVN của app.js
// - Gỡ bỏ mã bí mật (SECRET_TOKEN) viết cứng trong code công khai
// - Sắp xếp giờ lịch trình theo phút thực & hoàn thiện Dark Mode
// - Giữ nguyên: Khóa Host Passcode, Đổi mật khẩu chính, Chặn Enter gửi nhầm,
//   Xác nhận 2 bước, Ảnh bìa Drive, Ghim Google Maps chính xác
// =========================================================

(() => {
  const EMAIL_THEMES = {
    pastel: {
      id: "pastel", name: "Xanh Pastel & Kem", dot: "#38a3f1",
      outerBg: "#f3f8fd", cardBg: "#fffdf9", cardBorder: "#d7e8fb",
      headerBg: "linear-gradient(135deg, #2b8cee 0%, #6cc2ff 100%)", headerText: "#ffffff",
      pillBg: "rgba(255,255,255,0.22)", accent: "#1b76d1", accentSoft: "#edf6ff",
      accentBorder: "#b8dafc", ticketBg: "#fffaf2", ticketBorder: "#7dbcf8",
      dayHeadBg: "#e6f2ff", dayHeadText: "#12549c", btnBg: "#2185ea", footerBg: "#f4f9ff"
    },
    ocean: {
      id: "ocean", name: "Đại dương & San hô", dot: "#fb7185",
      outerBg: "#eef7fb", cardBg: "#ffffff", cardBorder: "#cfe8f5",
      headerBg: "linear-gradient(135deg, #0b6bcb 0%, #22b8cf 100%)", headerText: "#ffffff",
      pillBg: "rgba(255,255,255,0.22)", accent: "#0b6bcb", accentSoft: "#eef9fc",
      accentBorder: "#a8dfec", ticketBg: "#fff7f5", ticketBorder: "#fb923c",
      dayHeadBg: "#e3f6fa", dayHeadText: "#0c5a75", btnBg: "#f97316", footerBg: "#f2fafd"
    },
    festive: {
      id: "festive", name: "Lễ hội / Noel ấm áp", dot: "#dc2626",
      outerBg: "#f2f5fa", cardBg: "#fffefb", cardBorder: "#e2d9c8",
      headerBg: "linear-gradient(135deg, #102a54 0%, #1d4e89 65%, #2b6cb0 100%)", headerText: "#ffffff",
      pillBg: "rgba(254, 240, 138, 0.22)", accent: "#b91c1c", accentSoft: "#fef6f6",
      accentBorder: "#f5c2c2", ticketBg: "#fffbeb", ticketBorder: "#d97706",
      dayHeadBg: "#fef2f2", dayHeadText: "#991b1b", btnBg: "#dc2626", footerBg: "#f8fafc"
    }
  };

  const EMAIL_TEMPLATES = [
    {
      id: "date-ticket", group: "date", name: "Vé Hẹn Hò (Date Ticket)",
      desc: "Nổi bật giờ hẹn từ–đến, tên quán + phường bấm thẳng sang Maps",
      icon: "fa-ticket", defaultTheme: "pastel",
      pillText: "DATE TICKET · CHỈ DÀNH CHO HỈU DÌA", topEmoji: "🎟️",
      defaultSubject: "🎟️ Vé hẹn hò TP.HCM gửi riêng Hỉu Dìa nè!",
      defaultHeadline: "LỜI MỜI HẸN HÒ ĐẶC BIỆT",
      defaultStartTime: "17:30", defaultEndTime: "22:00",
      defaultLocation: "Quán Pizza A, 123 Đường số 1, P. Bình Đông, TP.HCM",
      defaultMiniSchedule:
        "17:30 | Đón em đi chơi & chụp vài tấm hình xinh\n18:30 | Ăn tối món ngon hai đứa thích\n20:15 | Đi dạo hóng gió, uống nước & ngắm phố lên đèn",
      defaultMessage:
        "Hỉu Dìa ơi, chiếc vé hẹn hò chính thức có hiệu lực rồi đây!\nEm chỉ cần lên đồ thật xinh, đúng giờ có tài xế riêng qua đón tận cửa, còn ăn gì chơi gì cứ để anh lo trọn gói nhé 💙",
      defaultExtraLabel: "Dresscode & Quyền lợi đi kèm",
      defaultExtra: "Trang phục thoải mái tông xanh/trắng · Tài xế riêng · Phó nháy có tâm 100%"
    },
    {
      id: "date-festive", group: "date", name: "Thiệp Hẹn Lễ Hội / Noel",
      desc: "Lung linh, ấm áp cho dịp Giáng sinh, sinh nhật hoặc kỷ niệm",
      icon: "fa-snowflake", defaultTheme: "festive",
      pillText: "SPECIAL DATE · KÈO LỄ HỘI ẤM ÁP", topEmoji: "🎄",
      defaultSubject: "🎄 Hẹn Hỉu Dìa đi chơi Giáng sinh thật lung linh nhé!",
      defaultHeadline: "HẸN EM MỘT BUỔI TỐI THẬT ẤM ÁP",
      defaultStartTime: "18:00", defaultEndTime: "22:30",
      defaultLocation: "Nhà Thờ Đức Bà, P. Sài Gòn, TP.HCM",
      defaultMiniSchedule:
        "18:00 | Qua đón em đi chơi tối\n18:45 | Ăn tối ấm cúng trong không khí lễ hội\n20:30 | Dạo phố ngắm đèn trang trí & uống nước ấm",
      defaultMessage:
        "Không khí lễ hội ngoài phố lên đèn đẹp lắm rồi nè Hỉu Dìa ơi ✨\nMình dành trọn buổi tối hôm đó cho nhau nha — đi dạo thật chậm, chụp thật nhiều ảnh kỷ niệm và ăn thật ngon nhé 💙",
      defaultExtraLabel: "Ghi chú nho nhỏ",
      defaultExtra: "Nhớ mang thêm áo khoác mỏng nếu tối gió lạnh · Có sẵn quà nhỏ bất ngờ"
    },
    {
      id: "trip-boarding", group: "trip", name: "Thẻ Lên Chuyến Đi (Boarding Pass)",
      desc: "Kiểu vé du lịch sang xịn kèm lịch trình chi tiết từng ngày cực gọn",
      icon: "fa-plane-up", defaultTheme: "ocean",
      pillText: "BOARDING PASS · CHUYẾN ĐI RIÊNG CX ❤️ HD", topEmoji: "✈️",
      defaultSubject: "✈️ Thẻ lên chuyến đi du lịch riêng của Chân Xìn & Hỉu Dìa",
      defaultHeadline: "SẴN SÀNG XÁCH BALO ĐI TRỐN NÀO!",
      defaultDepartInfo: "22:00 · Đón tại Bến xe Miền Tây (hoặc đón tận nhà)",
      defaultMessage:
        "Hỉu Dìa ơi, chiếc vé đi trốn khỏi deadline đã sẵn sàng rồi nè!\nAnh đã gom gọn lịch trình chi tiết từng ngày ở ngay bên dưới để em xem trước. Em chỉ cần chuẩn bị vài bộ đồ thật xinh, còn lại cứ để anh lo nhé 💙",
      defaultExtraLabel: "Checklist hành lý nho nhỏ",
      defaultExtra: "CCCD · Đồ đôi tông xanh biển · Kem chống nắng · Sạc dự phòng · Tâm trạng thật vui"
    },
    {
      id: "trip-journal", group: "trip", name: "Thiệp Hành Trình Ngọt Ngào",
      desc: "Dịu dàng kiểu sổ tay du lịch, tóm gọn từng ngày đi chơi rõ ràng",
      icon: "fa-compass", defaultTheme: "pastel",
      pillText: "TRAVEL INVITATION · CHUYỆN CỦA HAI ĐỨA", topEmoji: "🌊",
      defaultSubject: "🌊 Lịch trình chuyến đi sắp tới gửi Hỉu Dìa thương mến",
      defaultHeadline: "CÙNG NHAU ĐI MỘT CHUYẾN THẬT CHILL",
      defaultDepartInfo: "06:30 · Xuất phát từ TP.HCM",
      defaultMessage:
        "Dạo này hai đứa mình đều bận rộn nhiều rồi. Mình tạm gác mọi bộn bề để cùng nhau đi chơi một chuyến thật thoải mái, ngắm bình minh, ăn đặc sản và chụp thật nhiều ảnh đẹp nha 💙\nEm xem thử lịch trình dự kiến bên dưới, muốn thêm hay đổi chỗ nào cứ nhắn anh chỉnh liền nhé!",
      defaultExtraLabel: "Lưu ý nhỏ cho chuyến đi",
      defaultExtra: "Giày êm chân dễ đi bộ · Áo khoác nhẹ · Đồ bơi (nếu đi biển)"
    },
    {
      id: "apology-sincere", group: "apology", name: "Xin lỗi chân thành",
      desc: "Ấm áp, nghiêm túc, nhận lỗi rõ ràng và hứa sửa sai",
      icon: "fa-hand-holding-heart", defaultTheme: "pastel",
      pillText: "LỜI NHẮN CHÂN THÀNH TỪ CHÂN XÌN", topEmoji: "💙",
      defaultSubject: "💙 Gửi Hỉu Dìa — Anh thật lòng xin lỗi em",
      defaultHeadline: "ANH THẬT LÒNG XIN LỖI EM",
      defaultMessage:
        "Hỉu Dìa ơi, sau khi bình tĩnh suy nghĩ lại, anh biết mình đã sai và làm em buồn.\nCảm xúc của em luôn là điều quan trọng nhất với anh. Anh không tìm lý do biện minh đâu — anh chỉ muốn xin lỗi em thật lòng và sẽ rút kinh nghiệm để không lặp lại nữa. Cho anh cơ hội bù đắp cho em nhé 💙",
      defaultExtraLabel: "Lời hứa nhỏ của mình",
      defaultExtra: "Lắng nghe nhiều hơn · Nói chuyện nhẹ nhàng hơn · Không để em buồn một mình"
    },
    {
      id: "apology-voucher", group: "apology", name: "Xuống nước + Voucher chuộc lỗi",
      desc: "Dễ thương xoa dịu, tặng kèm phiếu ăn ngon / trà sữa miễn phí",
      icon: "fa-gift", defaultTheme: "ocean",
      pillText: "VOUCHER ĐẶC QUYỀN · VÔ THỜI HẠN", topEmoji: "🎟️",
      defaultSubject: "🎟️ Phiếu chuộc lỗi vô thời hạn gửi riêng Hỉu Dìa",
      defaultHeadline: "PHIẾU CHUỘC LỖI ĐẶC QUYỀN",
      defaultMessage:
        "Đừng giận anh nữa nha Hỉu Dìa ơi, trời xanh biển đẹp mà em giận là mây xám kéo tới liền đó 🥺\nAnh biết anh sai rồi, gửi em chiếc voucher siêu cấp này — em muốn đổi lúc nào cũng được, anh chấp hành 100%!",
      defaultExtraLabel: "Nội dung Voucher chuộc lỗi",
      defaultExtra: "01 bữa ăn món em thích nhất + 01 ly nước tự chọn + ôm làm hòa không giới hạn"
    },
    {
      id: "apology-peace", group: "apology", name: "Góc nhỏ lắng nghe & làm hòa",
      desc: "Dịu dàng, tôn trọng cảm xúc, hẹn đi cà phê nói chuyện lại",
      icon: "fa-mug-hot", defaultTheme: "pastel",
      pillText: "CHỈ CẦN HAI ĐỨA HIỂU NHAU HƠN", topEmoji: "☕",
      defaultSubject: "☕ Mình ngồi lại nói chuyện nhẹ nhàng với nhau nhé?",
      defaultHeadline: "GÓC NHỎ LẮNG NGHE EM",
      defaultMessage:
        "Em có đang mệt hay vẫn còn giận anh không? Nếu em cần thêm chút thời gian thì cứ thoải mái nhé, anh vẫn luôn ở đây chờ em.\nKhi nào em thấy sẵn sàng, mình đi uống chút gì đó mát mát, ngồi cạnh nhau và nói hết những điều trong lòng để hai đứa hiểu nhau hơn nha 💙",
      defaultExtraLabel: "Lời hẹn nhỏ",
      defaultExtra: "Một buổi tối đi dạo mát, nghe em kể hết mọi ấm ức mà không ngắt lời"
    }
  ];

  const HOST_SALT = "chanxin-hiudia-host-passcode-v1:";
  const AUTH_EMAIL_STORAGE_KEY = "cx_hd_auth_email";
  const EM_WEEKDAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

  const EmailState = {
    hostUnlocked: false,
    hostPasscodeHash: "",
    gateMode: "unlock",
    failedAttempts: 0,
    lockoutUntil: 0,
    headerTapCount: 0,
    headerLastTap: 0,
    lockTapCount: 0,
    lockLastTap: 0,

    activeGroup: "date",
    selectedTemplateId: "date-ticket",
    selectedThemeId: "pastel",
    coverCheckSeq: 0,
    coverStatus: "empty",
    coverValidUrl: "",
    pendingSendData: null,
    lastSentSignature: "",
    lastSentAtMs: 0,
    config: {
      scriptUrl: "",
      secretToken: "",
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
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function emNotify(msg, type = "info") {
    if (typeof showToast === "function") showToast(msg, type);
    else alert(msg);
  }

  function emOpenModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove("hidden"); el.style.removeProperty("display"); }
  }

  function emCloseModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  }

  function parseTimeToMinsEmail(raw) {
    const m = String(raw || "").trim().match(/^(\d{1,2})\s*[:hH]\s*(\d{2})/);
    if (!m) return 9999;
    const hh = parseInt(m[1], 10);
    const mm = parseInt(m[2], 10);
    return isNaN(hh) || isNaN(mm) ? 9999 : hh * 60 + mm;
  }

  function getEmailTabButtons() {
    const found = new Set();
    document
      .querySelectorAll('[data-tab="emails"], [data-tab="email"], [data-tab="letters"], [data-target="tab-emails"]')
      .forEach((el) => found.add(el));
    document.querySelectorAll("button, a, .tab-btn").forEach((el) => {
      if (el.closest("#tab-emails, #em-host-gate-modal, #em-mainpass-modal, #em-confirm-send-modal")) return;
      const t = (el.textContent || "").trim().toLowerCase();
      if (t === "gửi thư" || t === "gui thu") found.add(el);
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
      buttons.forEach((b) => { b.classList.add("host-unlocked"); b.removeAttribute("hidden"); b.style.removeProperty("display"); });
      if (panel) { panel.classList.add("host-unlocked"); panel.removeAttribute("hidden"); panel.style.removeProperty("display"); }
    } else {
      document.body && document.body.classList.remove("host-emails-unlocked");
      buttons.forEach((b) => { b.classList.remove("host-unlocked"); b.setAttribute("hidden", "hidden"); b.style.setProperty("display", "none", "important"); });
      if (panel) { panel.classList.remove("host-unlocked"); panel.setAttribute("hidden", "hidden"); panel.style.setProperty("display", "none", "important"); }
    }
  }

  function injectEmailStyles() {
    if (document.getElementById("emails-v8-styles")) return;
    const style = document.createElement("style");
    style.id = "emails-v8-styles";
    style.textContent = `
      body:not(.host-emails-unlocked) [data-tab="emails"],
      body:not(.host-emails-unlocked) [data-tab="email"],
      body:not(.host-emails-unlocked) #tab-emails,
      .tab-btn[data-tab="emails"]:not(.host-unlocked),
      #tab-emails:not(.host-unlocked) { display: none !important; }

      #em-host-gate-modal:not(.hidden),
      #em-mainpass-modal:not(.hidden),
      #em-confirm-send-modal:not(.hidden) {
        position: fixed !important; inset: 0 !important;
        display: flex !important; align-items: center !important; justify-content: center !important;
        z-index: 999999 !important;
      }
      #em-host-gate-modal.hidden, #em-mainpass-modal.hidden, #em-confirm-send-modal.hidden { display: none !important; }

      .em-confirm-summary {
        background: #f5faff; border: 1.5px solid #cde5fd; border-radius: 12px;
        padding: 12px 14px; margin-bottom: 14px; font-size: 0.88rem; color: #123458;
        display: flex; flex-direction: column; gap: 6px; line-height: 1.45;
      }
      .em-confirm-to {
        font-size: 0.96rem; font-weight: 800; color: #b91c1c;
        background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 6px 10px;
      }

      .em-host-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
        padding: 12px 18px; border-radius: 14px;
        background: linear-gradient(135deg, #0f3d73 0%, #1d64b8 100%);
        color: #fff; box-shadow: 0 6px 16px rgba(15, 61, 115, 0.18);
      }
      .em-host-bar-info { display: flex; align-items: center; gap: 10px; font-size: 0.88rem; font-weight: 700; }
      .em-host-bar-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .em-host-btn {
        border: 1px solid rgba(255,255,255,0.35); background: rgba(255,255,255,0.14); color: #fff;
        border-radius: 999px; padding: 6px 13px; font-family: 'Nunito', sans-serif;
        font-size: 0.82rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
      }
      .em-host-btn:hover { background: rgba(255,255,255,0.26); }
      .em-host-btn.lock-now { background: #fff; color: #134b8a; border-color: #fff; }
      .em-host-btn.lock-now:hover { background: #e6f2ff; }

      .em-gate-note { font-size: 0.86rem; color: var(--text-muted, #5c738a); line-height: 1.5; margin-bottom: 14px; }
      .em-gate-error {
        background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c;
        border-radius: 10px; padding: 9px 12px; font-size: 0.84rem; font-weight: 700; margin-bottom: 12px;
      }

      .em-wrap { display: flex; flex-direction: column; gap: 18px; }
      .em-config-card { padding: 16px 20px; }
      .em-config-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .em-status-line { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .em-status-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; background: #f59e0b; box-shadow: 0 0 0 4px rgba(245,158,11,0.18); }
      .em-status-dot.connected { background: #10b981; box-shadow: 0 0 0 4px rgba(16,185,129,0.18); }
      .em-status-title { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 1rem; color: var(--ocean-900); }
      .em-status-sub { font-size: 0.84rem; color: var(--text-muted); }
      .em-config-body { margin-top: 16px; padding-top: 16px; border-top: 1px dashed var(--border-soft); display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .em-config-body .em-span-2 { grid-column: 1 / -1; }
      .em-config-actions { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 4px; }
      .em-secret-note { font-size: 0.8rem; color: var(--text-muted); }

      .em-workspace { display: grid; grid-template-columns: minmax(320px, 1.05fr) minmax(320px, 0.95fr); gap: 18px; align-items: start; }
      .em-panel { padding: 20px; }
      .em-panel-title { font-family: 'Quicksand', sans-serif; font-size: 1.08rem; color: var(--ocean-900); margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }

      .em-group-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--ocean-50); padding: 5px; border-radius: 14px; border: 1px solid var(--border-soft); margin-bottom: 12px; }
      .em-group-btn {
        border: none; background: transparent; color: var(--text-muted); font-family: 'Nunito', sans-serif;
        font-size: 0.84rem; font-weight: 800; padding: 9px 8px; border-radius: 10px; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.2s ease;
      }
      .em-group-btn.active { background: linear-gradient(135deg, var(--ocean-500), var(--ocean-600)); color: #fff; box-shadow: 0 4px 12px rgba(43,140,238,0.24); }

      .em-theme-bar { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-bottom: 12px; padding: 8px 10px; border-radius: 12px; background: #f7fbff; border: 1px solid #dcebfa; }
      .em-theme-label { font-size: 0.78rem; font-weight: 800; color: #466585; margin-right: 2px; }
      .em-theme-pill {
        border: 1.5px solid #d5e7fa; background: #fff; color: #1c3d5e; border-radius: 999px;
        padding: 4px 11px; font-family: 'Nunito', sans-serif; font-size: 0.78rem; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.16s ease;
      }
      .em-theme-pill:hover { border-color: #6ab4f7; }
      .em-theme-pill.active { background: #1d84ec; border-color: #1d84ec; color: #fff; }
      .em-theme-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; border: 1.5px solid rgba(255,255,255,0.9); }

      .em-templates-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 9px; margin-bottom: 15px; }
      .em-tpl-card {
        border: 1.5px solid var(--border-soft); background: #fafdff; border-radius: 12px; padding: 10px;
        text-align: left; cursor: pointer; font-family: 'Nunito', sans-serif; transition: all 0.18s ease;
        display: flex; flex-direction: column; gap: 4px;
      }
      .em-tpl-card:hover { border-color: var(--ocean-400); background: var(--ocean-50); }
      .em-tpl-card.active { border-color: var(--ocean-600); background: linear-gradient(135deg, #ebf5ff 0%, #f6fbff 100%); box-shadow: 0 4px 12px rgba(43,140,238,0.16); }
      .em-tpl-icon { width: 30px; height: 30px; border-radius: 9px; background: var(--ocean-100); color: var(--ocean-600); display: inline-flex; align-items: center; justify-content: center; font-size: 0.92rem; margin-bottom: 2px; }
      .em-tpl-card.active .em-tpl-icon { background: var(--ocean-500); color: #fff; }
      .em-tpl-name { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.86rem; color: var(--ocean-900); line-height: 1.25; }
      .em-tpl-desc { font-size: 0.74rem; color: var(--text-muted); line-height: 1.3; }

      .em-form { display: flex; flex-direction: column; gap: 12px; }
      .em-sub-box { padding: 13px 14px; border-radius: 13px; background: #f5faff; border: 1.5px dashed #bfdcf9; display: flex; flex-direction: column; gap: 10px; }
      .em-sub-box-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.9rem; color: #135499; }

      .em-label-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
      .em-label-row label { margin-bottom: 0; }
      .em-mini-action {
        border: 1px solid #b8dafc; background: #fff; color: #1462b8; border-radius: 999px;
        padding: 3px 10px; font-family: 'Nunito', sans-serif; font-size: 0.75rem; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; gap: 5px; text-decoration: none; transition: all 0.15s ease;
      }
      .em-mini-action:hover { background: #1d84ec; border-color: #1d84ec; color: #fff; }

      .em-hint { font-size: 0.76rem; color: #5b7591; line-height: 1.45; }
      .em-pin-badge {
        display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;
        font-size: 0.74rem; font-weight: 800; margin-top: 4px;
      }
      .em-pin-badge.exact { background: #dcfce7; color: #15803d; }
      .em-pin-badge.search { background: #fef3c7; color: #b45309; }

      .em-cover-status { margin-top: 6px; padding: 8px 11px; border-radius: 10px; font-size: 0.79rem; line-height: 1.45; display: flex; align-items: center; gap: 10px; font-weight: 700; }
      .em-cover-status.is-ok { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; }
      .em-cover-status.is-warn { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
      .em-cover-status.is-checking { background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; }
      .em-cover-mini-thumb { width: 52px; height: 36px; border-radius: 6px; object-fit: cover; border: 1px solid rgba(0,0,0,0.1); flex-shrink: 0; }

      .em-album-picks { margin-top: 6px; display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; }
      .em-album-pick-btn {
        flex: 0 0 auto; border: 1.5px solid #cde5fd; background: #fff; border-radius: 9px; padding: 3px 8px 3px 3px;
        cursor: pointer; display: flex; align-items: center; gap: 6px; font-family: 'Nunito', sans-serif;
        font-size: 0.75rem; font-weight: 700; color: #123458;
      }
      .em-album-pick-btn:hover { border-color: #1d84ec; background: #eff7ff; }
      .em-album-pick-btn img { width: 32px; height: 24px; border-radius: 5px; object-fit: cover; }

      .em-quick-recipients { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 5px; }
      .em-chip-btn {
        border: 1px solid var(--ocean-200); background: var(--ocean-50); color: var(--ocean-700);
        border-radius: 999px; padding: 4px 10px; font-family: 'Nunito', sans-serif;
        font-size: 0.78rem; font-weight: 800; cursor: pointer;
      }
      .em-chip-btn:hover { background: var(--ocean-500); border-color: var(--ocean-500); color: #fff; }

      .em-send-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 6px; padding-top: 12px; border-top: 1px solid var(--border-soft); }
      .em-preview-sticky { position: sticky; top: 74px; }
      .em-preview-meta { background: var(--ocean-50); border: 1px solid var(--border-soft); border-radius: 12px; padding: 10px 13px; margin-bottom: 12px; font-size: 0.84rem; display: flex; flex-direction: column; gap: 4px; }
      .em-preview-meta div strong { color: var(--ocean-800); }
      .em-preview-frame-wrap { border: 1.5px solid var(--border-soft); border-radius: 14px; overflow: hidden; background: #f1f7fd; }
      .em-preview-iframe { width: 100%; height: 610px; border: none; display: block; background: #f1f7fd; }

      .em-history-card { padding: 20px; }
      .em-history-list { display: flex; flex-direction: column; gap: 10px; }
      .em-history-item { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--border-soft); background: #fafdff; }
      .em-history-info { flex: 1; min-width: 0; }
      .em-history-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
      .em-history-subject { font-family: 'Quicksand', sans-serif; font-weight: 700; font-size: 0.96rem; color: var(--ocean-900); }
      .em-history-sub { font-size: 0.82rem; color: var(--text-muted); }
      .em-history-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

      /* Dark Mode bổ sung cho tab Gửi thư */
      html.dark-mode .em-sub-box-head { color: #93c5fd !important; }
      html.dark-mode .em-theme-label, html.dark-mode .em-hint, html.dark-mode .em-secret-note, html.dark-mode .em-gate-note { color: #a6bdd6 !important; }
      html.dark-mode .em-preview-meta div strong { color: #93c5fd !important; }
      html.dark-mode .em-confirm-to { background: #36171d !important; border-color: #7f2936 !important; color: #fecaca !important; }
      html.dark-mode .em-gate-error { background: #36171d !important; border-color: #7f2936 !important; color: #fecaca !important; }

      @media (max-width: 960px) { .em-workspace { grid-template-columns: 1fr; } .em-preview-sticky { position: static; } }
      @media (max-width: 640px) {
        .em-config-body, .em-group-tabs { grid-template-columns: 1fr; }
        .em-history-item { flex-direction: column; align-items: stretch; }
        .em-history-actions { justify-content: flex-end; }
        .em-preview-iframe { height: 500px; }
      }
    `;
    document.head.appendChild(style);
  }

  injectEmailStyles();
  enforceEmailTabVisibility();

  // =========================================================
  // 2. PASSCODE HOST (SHA-256) & ĐỔI MẬT KHẨU CHÍNH
  // =========================================================

  async function hashHostPasscode(raw) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Trình duyệt không hỗ trợ mã hóa bảo mật (hãy mở bằng link https://).");
    }
    const bytes = new TextEncoder().encode(HOST_SALT + String(raw || ""));
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function getRememberedAuthEmail() {
    if (typeof auth !== "undefined" && auth && auth.currentUser && auth.currentUser.email) {
      try { localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, auth.currentUser.email); } catch (e) {}
      return auth.currentUser.email;
    }
    for (const g of [window.AUTH_EMAIL, window.APP_AUTH_EMAIL, window.SHARED_EMAIL, window.LOGIN_EMAIL, window.FIREBASE_AUTH_EMAIL]) {
      if (typeof g === "string" && g.includes("@")) return g.trim();
    }
    try { return localStorage.getItem(AUTH_EMAIL_STORAGE_KEY) || ""; } catch (e) { return ""; }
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
          <button type="button" class="icon-btn" data-close-gate="true"><i class="fa-solid fa-xmark"></i></button>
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
    modal.querySelectorAll("[data-close-gate]").forEach((el) => el.addEventListener("click", () => emCloseModal("em-host-gate-modal")));
    document.getElementById("em-gate-form").addEventListener("submit", handleHostGateSubmit);
  }

  function showGateError(msg) {
    const errEl = document.getElementById("em-gate-error");
    if (!errEl) return;
    errEl.textContent = msg || "";
    errEl.classList.toggle("hidden", !msg);
  }

  async function openHostGateModal(requestedMode = "auto") {
    if (typeof auth === "undefined" || !auth || !auth.currentUser || !db) return;
    if (!navigator.onLine) { emNotify("Cần kết nối mạng để xác thực Passcode Host.", "error"); return; }

    injectHostGateModal();
    showGateError("");

    try {
      const doc = await db.collection("settings").doc("emailConfig").get();
      EmailState.hostPasscodeHash = doc.exists && doc.data() ? doc.data().hostPasscodeHash || "" : "";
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

    oldInput.value = ""; mainInput.value = ""; confirmInput.value = "";

    if (mode === "setup") {
      titleEl.innerHTML = `<i class="fa-solid fa-key"></i> Tạo Passcode riêng cho Host`;
      noteEl.textContent = "Đặt Passcode riêng (từ 4 ký tự/số trở lên) — chỉ bạn mới mở được tab Gửi thư và đổi mật khẩu chính.";
      oldGroup.classList.add("hidden"); oldInput.required = false;
      mainLabel.innerHTML = `Passcode Host mới <span class="req">*</span>`;
      confirmGroup.classList.remove("hidden"); confirmInput.required = true;
      submitBtn.textContent = "Lưu Passcode & Mở";
    } else if (mode === "change") {
      titleEl.innerHTML = `<i class="fa-solid fa-key"></i> Đổi Passcode Host`;
      noteEl.textContent = "Nhập Passcode Host đang dùng và đặt lại Passcode mới của riêng bạn.";
      oldGroup.classList.remove("hidden"); oldInput.required = true;
      mainLabel.innerHTML = `Passcode Host mới <span class="req">*</span>`;
      confirmGroup.classList.remove("hidden"); confirmInput.required = true;
      submitBtn.textContent = "Cập nhật Passcode";
    } else {
      titleEl.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Mở khóa tab Gửi thư`;
      noteEl.textContent = "Khu vực này được ẩn riêng cho Host. Nhập Passcode Host để mở.";
      oldGroup.classList.add("hidden"); oldInput.required = false;
      mainLabel.innerHTML = `Passcode Host <span class="req">*</span>`;
      confirmGroup.classList.add("hidden"); confirmInput.required = false;
      submitBtn.textContent = "Mở khóa";
    }

    emOpenModal("em-host-gate-modal");
    setTimeout(() => (mode === "change" ? oldInput : mainInput).focus(), 80);
  }

  async function handleHostGateSubmit(e) {
    e.preventDefault();
    showGateError("");
    const now = Date.now();
    if (EmailState.gateMode === "unlock" && now < EmailState.lockoutUntil) {
      showGateError(`Nhập sai quá nhiều lần. Vui lòng chờ ${Math.ceil((EmailState.lockoutUntil - now) / 1000)} giây rồi thử lại.`);
      return;
    }

    const oldVal = (document.getElementById("em-gate-old").value || "").trim();
    const mainVal = (document.getElementById("em-gate-input").value || "").trim();
    const confirmVal = (document.getElementById("em-gate-confirm").value || "").trim();
    const submitBtn = document.getElementById("em-gate-submit");
    const origLabel = submitBtn.textContent;
    submitBtn.disabled = true; submitBtn.textContent = "Đang kiểm tra...";

    try {
      if (EmailState.gateMode === "setup") {
        if (mainVal.length < 4) { showGateError("Passcode cần ít nhất 4 ký tự hoặc chữ số."); return; }
        if (mainVal !== confirmVal) { showGateError("Hai ô Passcode chưa khớp nhau."); return; }
        const newHash = await hashHostPasscode(mainVal);
        await db.collection("settings").doc("emailConfig").set(
          { hostPasscodeHash: newHash, passcodeUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }
        );
        EmailState.hostPasscodeHash = newHash;
        emCloseModal("em-host-gate-modal");
        unlockHostEmails();
        emNotify("Đã đặt Passcode riêng và mở khóa tab Gửi thư! 🔐", "success");
        return;
      }

      if (EmailState.gateMode === "change") {
        if ((await hashHostPasscode(oldVal)) !== EmailState.hostPasscodeHash) { showGateError("Passcode Host hiện tại chưa đúng."); return; }
        if (mainVal.length < 4) { showGateError("Passcode mới cần ít nhất 4 ký tự hoặc chữ số."); return; }
        if (mainVal !== confirmVal) { showGateError("Xác nhận Passcode mới chưa khớp."); return; }
        const newHash = await hashHostPasscode(mainVal);
        await db.collection("settings").doc("emailConfig").set(
          { hostPasscodeHash: newHash, passcodeUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }
        );
        EmailState.hostPasscodeHash = newHash;
        emCloseModal("em-host-gate-modal");
        emNotify("Đã đổi Passcode Host thành công! 🔐", "success");
        return;
      }

      if ((await hashHostPasscode(mainVal)) !== EmailState.hostPasscodeHash) {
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
      submitBtn.disabled = false; submitBtn.textContent = origLabel;
    }
  }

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
          <button type="button" class="icon-btn" data-close-mp="true"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <p class="em-gate-note">Mật khẩu chính dùng để mở khóa vào sổ hành trình (tối thiểu 6 ký tự). Sau khi đổi, nhớ báo mật khẩu mới cho Hỉu Dìa nhé!</p>
        <div id="em-mp-error" class="em-gate-error hidden"></div>
        <form id="em-mp-form" class="modal-form">
          <div class="form-group hidden" id="em-mp-email-group">
            <label for="em-mp-email">Email tài khoản Firebase <span class="req">*</span></label>
            <input type="email" id="em-mp-email" placeholder="Nhập email đăng nhập Firebase...">
          </div>
          <div class="form-group">
            <label for="em-mp-old">Mật khẩu chính hiện tại <span class="req">*</span></label>
            <input type="password" id="em-mp-old" autocomplete="current-password" placeholder="Nhập mật khẩu đang dùng..." required>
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
    modal.querySelectorAll("[data-close-mp]").forEach((el) => el.addEventListener("click", () => emCloseModal("em-mainpass-modal")));
    document.getElementById("em-mp-form").addEventListener("submit", handleMainPassSubmit);
  }

  function showMainPassError(msg) {
    const errEl = document.getElementById("em-mp-error");
    if (!errEl) return;
    errEl.textContent = msg || "";
    errEl.classList.toggle("hidden", !msg);
  }

  function openMainPassModal() {
    if (!navigator.onLine) { emNotify("Cần có kết nối mạng để đổi mật khẩu chính.", "error"); return; }
    injectMainPassModal();
    showMainPassError("");

    const isLoggedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);
    const rememberedEmail = getRememberedAuthEmail();
    const emailGroup = document.getElementById("em-mp-email-group");
    const emailInput = document.getElementById("em-mp-email");
    const oldInput = document.getElementById("em-mp-old");

    oldInput.value = "";
    document.getElementById("em-mp-host").value = "";
    document.getElementById("em-mp-new").value = "";
    document.getElementById("em-mp-confirm").value = "";

    if (!isLoggedIn && !rememberedEmail) {
      emailGroup.classList.remove("hidden"); emailInput.required = true; emailInput.value = "";
    } else {
      emailGroup.classList.add("hidden"); emailInput.required = false; emailInput.value = rememberedEmail;
    }
    document.getElementById("em-mp-host-group").classList.toggle("hidden", isLoggedIn && EmailState.hostUnlocked);

    emOpenModal("em-mainpass-modal");
    setTimeout(() => (!isLoggedIn && !rememberedEmail ? emailInput : oldInput).focus(), 80);
  }

  async function handleMainPassSubmit(e) {
    e.preventDefault();
    showMainPassError("");
    if (typeof auth === "undefined" || !auth) { showMainPassError("Chưa kết nối được Firebase."); return; }

    const emailVal = (document.getElementById("em-mp-email").value || "").trim() || getRememberedAuthEmail();
    const oldPass = document.getElementById("em-mp-old").value || "";
    const hostPass = (document.getElementById("em-mp-host").value || "").trim();
    const newPass = document.getElementById("em-mp-new").value || "";
    const confirmPass = document.getElementById("em-mp-confirm").value || "";

    if (!emailVal || !emailVal.includes("@")) { showMainPassError("Thiếu email tài khoản Firebase. Hãy mở khóa vào sổ 1 lần để web tự nhớ."); return; }
    if (newPass.length < 6) { showMainPassError("Mật khẩu chính mới phải có ít nhất 6 ký tự."); return; }
    if (newPass !== confirmPass) { showMainPassError("Hai ô mật khẩu mới chưa khớp nhau."); return; }
    if (newPass === oldPass) { showMainPassError("Mật khẩu mới đang trùng với mật khẩu cũ."); return; }

    const submitBtn = document.getElementById("em-mp-submit");
    submitBtn.disabled = true; submitBtn.textContent = "Đang cập nhật...";
    const startedSignedOut = !auth.currentUser;

    try {
      let user = auth.currentUser;
      if (startedSignedOut) {
        user = (await auth.signInWithEmailAndPassword(emailVal, oldPass)).user;
      } else {
        await user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(user.email || emailVal, oldPass));
      }
      if (user && user.email) { try { localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, user.email); } catch (err) {} }

      if ((startedSignedOut || !EmailState.hostUnlocked) && db) {
        const doc = await db.collection("settings").doc("emailConfig").get();
        const storedHash = doc.exists && doc.data() ? doc.data().hostPasscodeHash || "" : "";
        if (storedHash) {
          if (!hostPass) {
            if (startedSignedOut) await auth.signOut();
            showMainPassError("Vui lòng nhập Passcode Host để xác nhận quyền đổi mật khẩu chính.");
            return;
          }
          if ((await hashHostPasscode(hostPass)) !== storedHash) {
            if (startedSignedOut) await auth.signOut();
            showMainPassError("Passcode Host chưa đúng — chỉ Host mới được phép đổi mật khẩu chính.");
            return;
          }
        }
      }

      await user.updatePassword(newPass);
      if (startedSignedOut) await auth.signOut();
      emCloseModal("em-mainpass-modal");
      emNotify(
        startedSignedOut
          ? "Đã đổi mật khẩu chính thành công! Bạn hãy nhập mật khẩu mới để mở khóa nhé 🔐"
          : "Đã đổi mật khẩu chính thành công! Lần đăng nhập sau hãy dùng mật khẩu mới 🔐",
        "success"
      );
    } catch (err) {
      if (startedSignedOut && auth.currentUser) { try { await auth.signOut(); } catch (ig) {} }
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
      submitBtn.disabled = false; submitBtn.textContent = "Lưu mật khẩu mới";
    }
  }

  function unlockHostEmails() {
    EmailState.hostUnlocked = true;
    enforceEmailTabVisibility();
    mountEmailTabUI();
    bindEmailEvents();
    applyTemplateToForm(EmailState.selectedTemplateId || "date-ticket");
    subscribeEmailData();
    syncEmailTripSelect();
    renderAlbumCoverPicks();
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
    if (isViewing) document.querySelector('.tab-btn[data-tab="itinerary"]')?.click();
    if (wasUnlocked && !silent) emNotify("Đã ẩn và khóa lại tab Gửi thư! 🔒", "info");
  }

  function bindSecretHostTriggers() {
    if (window._hostSecretListenersBound) return;
    window._hostSecretListenersBound = true;

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      const isSignedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);

      if (isSignedIn) {
        if (target.closest(".brand-icon, .logo-icon, .app-logo, .header-logo, header .fa-compass, .app-header .fa-compass, .topbar .fa-compass")) {
          const now = Date.now();
          if (now - EmailState.headerLastTap > 2500) EmailState.headerTapCount = 0;
          EmailState.headerLastTap = now;
          EmailState.headerTapCount += 1;
          if (EmailState.headerTapCount >= 5) { EmailState.headerTapCount = 0; openHostGateModal("auto"); }
        }
        return;
      }

      if (target.closest("input, textarea, select, button, a, label, #em-mainpass-modal, #em-host-gate-modal, #em-confirm-send-modal, #decor-dock, #decor-tree-wrap")) return;
      const rect = target.getBoundingClientRect ? target.getBoundingClientRect() : null;
      const isBackdrop = target === document.body || target === document.documentElement || (rect && rect.height > window.innerHeight * 0.72);
      if (!isBackdrop) {
        const now = Date.now();
        if (now - EmailState.lockLastTap > 2500) EmailState.lockTapCount = 0;
        EmailState.lockLastTap = now;
        EmailState.lockTapCount += 1;
        if (EmailState.lockTapCount >= 5) { EmailState.lockTapCount = 0; openMainPassModal(); }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!e.ctrlKey || !e.shiftKey || !e.key) return;
      const k = e.key.toLowerCase();
      const isSignedIn = typeof auth !== "undefined" && auth && Boolean(auth.currentUser);
      if (k === "e" && isSignedIn) { e.preventDefault(); openHostGateModal("auto"); }
      else if (k === "p") { e.preventDefault(); openMainPassModal(); }
    });
  }

  // =========================================================
  // 3. XỬ LÝ ẢNH BÌA & ĐỊA ĐIỂM + GHIM GOOGLE MAPS CHÍNH XÁC
  // =========================================================

  function formatTextToHtml(str) {
    return emailEscape(str).replace(/\n/g, "<br>");
  }

  function getTemplateById(id) {
    return EMAIL_TEMPLATES.find((t) => t.id === id) || EMAIL_TEMPLATES[0];
  }

  function getThemeById(id) {
    return EMAIL_THEMES[id] || EMAIL_THEMES.pastel;
  }

  function formatEmailDateFullVN(dateStr) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return `${EM_WEEKDAYS[d.getDay()] || ""}, ${String(parts[2]).padStart(2, "0")}/${String(parts[1]).padStart(2, "0")}/${parts[0]}`;
  }

  function formatDateShortEmail(dateStr) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
    return `${String(parts[2]).padStart(2, "0")}/${String(parts[1]).padStart(2, "0")}`;
  }

  function formatTripRangeForEmail(trip) {
    if (!trip) return "";
    const s = formatDateShortEmail(trip.startDate);
    const e = formatDateShortEmail(trip.endDate);
    return s === e ? s : `${s} ➔ ${e}`;
  }

  function normalizeCoverImageUrl(rawUrl) {
    const s = String(rawUrl || "").trim();
    if (!s || !/^https?:\/\//i.test(s)) return { url: "", reason: "empty" };

    if (
      /pngtree\.com\/(free-|so\/|freepng\/)/i.test(s) ||
      /pinterest\.com\/pin\//i.test(s) ||
      /google\.com\/(search|imgres)/i.test(s) ||
      /drive\.google\.com\/drive\/folders\//i.test(s)
    ) {
      return {
        url: "",
        reason: "Link bạn dán là đường dẫn trang web/thư mục, không phải file ảnh trực tiếp. Hãy chuột phải vào ảnh → chọn \"Sao chép địa chỉ hình ảnh\", hoặc dán link 1 ảnh trên Google Drive đã bật quyền Người xem."
      };
    }

    const m1 = s.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
    const m2 = s.match(/drive\.google\.com\/.*[?&]id=([a-zA-Z0-9_-]{10,})/);
    const fileId = (m1 && m1[1]) || (m2 && m2[1]) || "";
    if (fileId) return { url: `https://lh3.googleusercontent.com/d/${fileId}=w1000`, isDrive: true };
    return { url: s, isDrive: false };
  }

  function validateCoverImageLive(rawUrl) {
    const statusEl = document.getElementById("em-cover-status");
    const trimmed = String(rawUrl || "").trim();
    EmailState.coverCheckSeq += 1;
    const seq = EmailState.coverCheckSeq;

    if (!trimmed) {
      EmailState.coverStatus = "empty";
      EmailState.coverValidUrl = "";
      if (statusEl) { statusEl.className = "em-cover-status hidden"; statusEl.innerHTML = ""; }
      updateEmailPreview();
      return;
    }

    const norm = normalizeCoverImageUrl(trimmed);
    if (!norm.url) {
      EmailState.coverStatus = "invalid";
      EmailState.coverValidUrl = "";
      if (statusEl) {
        statusEl.className = "em-cover-status is-warn";
        statusEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>${emailEscape(norm.reason)}</span>`;
      }
      updateEmailPreview();
      return;
    }

    EmailState.coverStatus = "checking";
    EmailState.coverValidUrl = "";
    if (statusEl) {
      statusEl.className = "em-cover-status is-checking";
      statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Đang kiểm tra link ảnh bìa...</span>`;
    }

    const probe = new Image();
    probe.referrerPolicy = "no-referrer";
    probe.onload = () => {
      if (seq !== EmailState.coverCheckSeq) return;
      EmailState.coverStatus = "ok";
      EmailState.coverValidUrl = norm.url;
      if (statusEl) {
        statusEl.className = "em-cover-status is-ok";
        statusEl.innerHTML = `
          <img class="em-cover-mini-thumb" src="${emailEscape(norm.url)}" alt="Ảnh bìa">
          <span>Ảnh bìa hợp lệ! Sẽ hiển thị sắc nét trong Gmail${norm.isDrive ? " (đã tối ưu link Google Drive)" : ""}.</span>
        `;
      }
      updateEmailPreview();
    };
    probe.onerror = () => {
      if (seq !== EmailState.coverCheckSeq) return;
      EmailState.coverStatus = "invalid";
      EmailState.coverValidUrl = "";
      if (statusEl) {
        const tip = norm.isDrive
          ? "Không tải được ảnh Google Drive — hãy mở ảnh trên Drive, bật chia sẻ \"Bất kỳ ai có đường liên kết → Người xem\" rồi dán lại."
          : "Link này không phải ảnh trực tiếp hoặc trang nguồn đang chặn hiển thị. Thiệp sẽ tự bỏ ảnh này để không bị lỗi khi gửi.";
        statusEl.className = "em-cover-status is-warn";
        statusEl.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <span>${tip}</span>`;
      }
      updateEmailPreview();
    };
    probe.src = norm.url;
  }

  function renderAlbumCoverPicks() {
    const wrap = document.getElementById("em-album-picks");
    if (!wrap) return;
    const albState = typeof AlbumState !== "undefined" ? AlbumState : null;
    if (!albState) { wrap.classList.add("hidden"); return; }

    const picks = [];
    (albState.items || []).forEach((it) => {
      if (it.type === "photo" && it.driveUrl) {
        const norm = normalizeCoverImageUrl(it.driveUrl);
        if (norm.url) picks.push({ url: it.driveUrl, thumb: norm.url, label: it.caption || "Ảnh kỷ niệm" });
      }
    });
    (albState.albums || []).forEach((a) => {
      if (a.coverUrl) {
        const norm = normalizeCoverImageUrl(a.coverUrl);
        if (norm.url && !picks.some((p) => p.thumb === norm.url)) {
          picks.push({ url: a.coverUrl, thumb: norm.url, label: a.title || "Bìa Album" });
        }
      }
    });

    if (picks.length === 0) { wrap.classList.add("hidden"); wrap.innerHTML = ""; return; }
    wrap.classList.remove("hidden");
    wrap.innerHTML = picks.slice(0, 8).map((p) =>
      `<button type="button" class="em-album-pick-btn" data-pick-cover="${emailEscape(p.url)}" title="Chọn ảnh này làm ảnh bìa"><img src="${emailEscape(p.thumb)}" alt="" loading="lazy"><span>${emailEscape(p.label.slice(0, 18))}</span></button>`
    ).join("");
  }

  function extractMapsUrl(rawText) {
    const s = String(rawText || "").trim();
    if (!s) return "";
    const m = s.match(/https?:\/\/[^\s"'<>]+/i);
    return m ? m[0].replace(/[),.;]+$/, "") : "";
  }

  function parseLocationDisplay(rawLoc) {
    const clean = String(rawLoc || "").trim();
    if (!clean) return { headline: "TP. Hồ Chí Minh", fullAddress: "" };
    const parts = clean.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length === 1) return { headline: parts[0], fullAddress: "" };

    const placeName = parts[0];
    const rest = parts.slice(1);
    const wardPart =
      rest.find((p) => /^(p\.?\s+|phường\s+|x\.?\s+|xã\s+|tt\.?\s+|thị trấn\s+|đặc khu\s+)/i.test(p)) ||
      rest.find((p) => /^(q\.?\s+|quận\s+)/i.test(p)) || "";

    const headline = wardPart && wardPart.toLowerCase() !== placeName.toLowerCase()
      ? `${placeName} · ${wardPart}` : placeName;

    return { headline, fullAddress: rest.join(", ") };
  }

  function tryExtractPlaceNameFromDesktopMapsUrl(url) {
    const m = String(url || "").match(/\/maps\/place\/([^\/@?]+)/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1].replace(/\+/g, " ")).trim(); } catch (e) { return ""; }
  }

  function parseScheduleTextToBlocks(rawText) {
    const lines = String(rawText || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const blocks = [];
    let currentBlock = { heading: "", items: [] };

    lines.forEach((line) => {
      const headerMatch = line.match(/^={2,}\s*(.+?)\s*={2,}$/) || line.match(/^\[(.+)\]$/);
      if (headerMatch) {
        if (currentBlock.heading || currentBlock.items.length > 0) blocks.push(currentBlock);
        currentBlock = { heading: headerMatch[1].trim(), items: [] };
        return;
      }
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length >= 2) {
        let loc = "", mapLink = "";
        if (parts.length >= 4 && /^https?:\/\//i.test(parts[3])) { loc = parts[2]; mapLink = extractMapsUrl(parts[3]); }
        else if (parts.length >= 3) {
          if (/^https?:\/\//i.test(parts[2])) mapLink = extractMapsUrl(parts[2]);
          else loc = parts[2];
        }
        currentBlock.items.push({ time: parts[0], title: parts[1], loc, mapLink });
      } else {
        const m = line.match(/^(\d{1,2}[:h]\d{2}(?:\s*[-–➔]\s*\d{1,2}[:h]\d{2})?)\s*[-–:]?\s*(.+)$/i);
        if (m) currentBlock.items.push({ time: m[1], title: m[2], loc: "", mapLink: "" });
        else currentBlock.items.push({ time: "•", title: line, loc: "", mapLink: "" });
      }
    });

    if (currentBlock.heading || currentBlock.items.length > 0) blocks.push(currentBlock);
    return blocks;
  }

  async function pullTripActivitiesIntoForm(tripId, isSilent = false) {
    const statusEl = document.getElementById("em-itin-status");
    const itinArea = document.getElementById("em-itinerary-text");
    const miniArea = document.getElementById("em-mini-schedule");
    const dateInput = document.getElementById("em-date-day");
    const locInput = document.getElementById("em-date-location");
    const startInput = document.getElementById("em-date-start");
    const endInput = document.getElementById("em-date-end");

    if (!tripId || !db) {
      if (statusEl) statusEl.textContent = "Chọn 1 chuyến đi để tự kéo lịch trình chi tiết từng ngày.";
      updateEmailPreview();
      return;
    }

    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const trip = trips.find((t) => t.id === tripId);

    if (trip && EmailState.activeGroup === "date") {
      if (dateInput && trip.startDate) dateInput.value = trip.startDate;
      if (locInput && trip.destination) locInput.value = trip.destination;
    }

    if (statusEl) statusEl.textContent = "Đang kéo lịch trình từ sổ hành trình...";

    try {
      const snap = await db.collection("trips").doc(tripId).collection("activities").get();
      const acts = snap.docs.map((d) => d.data() || {});
      acts.sort((a, b) => {
        const da = String(a.date || ""), dbStr = String(b.date || "");
        if (da !== dbStr) return da.localeCompare(dbStr);
        return parseTimeToMinsEmail(a.startTime) - parseTimeToMinsEmail(b.startTime);
      });

      if (acts.length === 0) {
        if (statusEl) statusEl.textContent = "Chuyến đi này chưa có hoạt động nào — bạn có thể tự gõ nhanh vào ô bên dưới.";
        updateEmailPreview();
        return;
      }

      if (EmailState.activeGroup === "date") {
        if (miniArea) {
          miniArea.value = acts.map((a) => {
            const pin = extractMapsUrl(a.mapsUrl);
            if (a.location && pin) return `${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${a.location} | ${pin}`;
            if (a.location) return `${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${a.location}`;
            if (pin) return `${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${pin}`;
            return `${a.startTime || "•"} | ${a.title || "Hoạt động"}`;
          }).join("\n");
        }
        const firstTime = acts.find((a) => /^\d{2}:\d{2}$/.test(a.startTime || ""))?.startTime;
        if (firstTime && startInput) startInput.value = firstTime;
        const lastTime = [...acts].reverse().find((a) => /^\d{2}:\d{2}$/.test(a.startTime || ""))?.startTime;
        if (lastTime && endInput && lastTime > (startInput?.value || "")) {
          const [hh, mm] = lastTime.split(":").map(Number);
          endInput.value = `${String(Math.min(23, hh + 1)).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
        }
        if (!isSilent) emNotify(`Đã lấy ${acts.length} mốc hẹn từ "${trip ? trip.name : "chuyến đi"}"! 💙`, "success");
      } else {
        const grouped = {};
        acts.forEach((a) => { const k = a.date || "Chung"; (grouped[k] = grouped[k] || []).push(a); });
        const dateKeys = Object.keys(grouped).sort();
        const lines = [];
        dateKeys.forEach((dk, idx) => {
          lines.push(`=== ${dk === "Chung" ? `Ngày ${idx + 1}` : `Ngày ${idx + 1} · ${formatDateShortEmail(dk)}`} ===`);
          grouped[dk].forEach((a) => {
            const pin = extractMapsUrl(a.mapsUrl);
            if (a.location && pin) lines.push(`${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${a.location} | ${pin}`);
            else if (a.location) lines.push(`${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${a.location}`);
            else if (pin) lines.push(`${a.startTime || "•"} | ${a.title || "Hoạt động"} | ${pin}`);
            else lines.push(`${a.startTime || "•"} | ${a.title || "Hoạt động"}`);
          });
        });
        if (itinArea) itinArea.value = lines.join("\n");
        if (statusEl) statusEl.textContent = `Đã tự kéo ${acts.length} hoạt động (${dateKeys.length} ngày) — có thể sửa gọn trực tiếp bên dưới.`;
        if (!isSilent) emNotify(`Đã tải lịch trình ${dateKeys.length} ngày (${acts.length} hoạt động) vào thư! ✈️`, "success");
      }
      updateEmailPreview();
    } catch (err) {
      if (statusEl) statusEl.textContent = "Không tải được hoạt động từ Firestore, bạn có thể gõ tay trực tiếp.";
    }
  }

  // =========================================================
  // 4. DỰNG EMAIL HTML (TÁCH RÕ CHẾ ĐỘ XEM TRƯỚC & GỬI THẬT)
  // =========================================================

  function renderCompactTimelineHtml(blocks, theme) {
    if (!blocks || blocks.length === 0) return "";
    return blocks.map((blk) => {
      const headRow = blk.heading
        ? `<tr><td colspan="2" style="padding:8px 12px;background-color:${theme.dayHeadBg};color:${theme.dayHeadText};font-size:12px;font-weight:800;letter-spacing:0.4px;text-transform:uppercase;border-radius:8px;">🗓️ ${emailEscape(blk.heading)}</td></tr>`
        : "";

      const itemRows = blk.items.map((it) => {
        const titleHtml = it.mapLink && !it.loc
          ? `<a href="${emailEscape(it.mapLink)}" target="_blank" rel="noopener noreferrer" style="color:#123458;text-decoration:none;border-bottom:1.5px dashed ${theme.accent};">${emailEscape(it.title)} <span style="font-size:12px;color:${theme.accent};">📍Maps</span></a>`
          : emailEscape(it.title);

        let locHtml = "";
        if (it.loc) {
          const locHref = it.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it.loc)}`;
          locHtml = `<div style="font-size:12px;margin-top:3px;"><a href="${emailEscape(locHref)}" target="_blank" rel="noopener noreferrer" style="color:${theme.accent};text-decoration:none;font-weight:700;">📍 ${emailEscape(it.loc)} ↗</a></div>`;
        }

        return `
          <tr>
            <td width="64" valign="top" style="padding:8px 8px 8px 0;border-bottom:1px dashed #e5eef8;">
              <span style="display:inline-block;padding:3px 8px;border-radius:999px;background-color:${theme.accentSoft};color:${theme.accent};font-size:12px;font-weight:800;white-space:nowrap;">${emailEscape(it.time)}</span>
            </td>
            <td valign="top" style="padding:8px 0;border-bottom:1px dashed #e5eef8;">
              <div style="font-size:14px;font-weight:700;color:#123458;line-height:1.4;">${titleHtml}</div>
              ${locHtml}
            </td>
          </tr>
        `;
      }).join("");

      return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:12px;">${headRow}${itemRows}</table>`;
    }).join("");
  }

  function buildEmailHtml(formData, isPreview = false) {
    const tpl = getTemplateById(formData.templateId);
    const theme = getThemeById(formData.themeId || tpl.defaultTheme);
    const fromName = emailEscape(formData.fromName || "Chân Xìn");
    const toName = emailEscape(formData.toName || "Hỉu Dìa");
    const headline = emailEscape(formData.headline || tpl.defaultHeadline);
    const messageHtml = formatTextToHtml(formData.message || "");
    const extraLabel = emailEscape(tpl.defaultExtraLabel || "Ghi chú");
    const extraText = formatTextToHtml(formData.extra || "");
    const trip = formData.trip || null;

    const coverUrl = EmailState.coverStatus === "ok" && EmailState.coverValidUrl ? EmailState.coverValidUrl : "";
    const coverHtml = coverUrl
      ? `<tr><td style="padding:0;background-color:#eaf4ff;"><img src="${emailEscape(coverUrl)}" alt="Ảnh bìa thiệp" width="580" style="display:block;width:100%;max-height:245px;object-fit:cover;border:0;"></td></tr>`
      : "";

    let mainFeatureHtml = "";

    if (tpl.group === "date") {
      const dateStr = formData.dateDay ? formatEmailDateFullVN(formData.dateDay) : (trip ? formatEmailDateFullVN(trip.startDate) : "Sắp tới");
      const startT = (formData.startTime || "").trim();
      const endT = (formData.endTime || "").trim();
      const timeRange = startT && endT ? `${startT} ➔ ${endT}` : startT || endT || "Linh hoạt theo em";

      const rawLoc = (formData.location || (trip ? trip.destination : "") || "TP. Hồ Chí Minh").trim();
      const locInfo = parseLocationDisplay(rawLoc);
      const exactPinUrl = extractMapsUrl(formData.mapsUrl);
      const finalMapsHref = exactPinUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawLoc)}`;
      const mapsBtnLabel = exactPinUrl ? "🗺️ Mở ghim chính xác trên Google Maps" : "🗺️ Mở địa điểm trên Google Maps";
      const miniHtml = renderCompactTimelineHtml(parseScheduleTextToBlocks(formData.miniSchedule), theme);

      mainFeatureHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px dashed ${theme.ticketBorder};border-radius:18px;background-color:${theme.ticketBg};overflow:hidden;">
          <tr>
            <td style="padding:12px 18px;border-bottom:1.5px dashed ${theme.ticketBorder};background-color:${theme.accentSoft};">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:11px;font-weight:800;letter-spacing:1.1px;color:${theme.accent};text-transform:uppercase;">🎟️ CHI TIẾT BUỔI HẸN TP.HCM</td>
                  <td align="right" style="font-size:11px;font-weight:800;color:${theme.accent};">VIP · ${toName}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="50%" valign="top" style="padding:0 8px 12px 0;">
                    <div style="font-size:11px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">📅 Ngày hẹn</div>
                    <div style="font-size:15px;font-weight:800;color:#0f2f54;margin-top:4px;">${emailEscape(dateStr)}</div>
                  </td>
                  <td width="50%" valign="top" style="padding:0 0 12px 8px;">
                    <div style="font-size:11px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">⏰ Khung giờ</div>
                    <div style="font-size:17px;font-weight:900;color:${theme.accent};margin-top:3px;">${emailEscape(timeRange)}</div>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:12px;border-top:1px solid #eceff4;">
                    <div style="font-size:11px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;">📍 Địa điểm hẹn (nhấn để mở Google Maps)</div>
                    <div style="margin-top:5px;">
                      <a href="${emailEscape(finalMapsHref)}" target="_blank" rel="noopener noreferrer" style="font-size:16px;font-weight:800;color:${theme.accent};text-decoration:none;border-bottom:1.5px dashed ${theme.accent};line-height:1.45;">
                        ${emailEscape(locInfo.headline)} ↗
                      </a>
                    </div>
                    ${locInfo.fullAddress ? `<div style="font-size:13px;color:#475569;margin-top:4px;line-height:1.45;">${emailEscape(locInfo.fullAddress)}</div>` : ""}
                    <div style="margin-top:11px;">
                      <a href="${emailEscape(finalMapsHref)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 15px;border-radius:999px;background-color:#ffffff;border:1.5px solid ${theme.accentBorder};color:${theme.accent};font-size:12px;font-weight:800;text-decoration:none;">${mapsBtnLabel}</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        ${
          miniHtml
            ? `<div style="margin:18px 0 6px;font-size:13px;font-weight:800;color:${theme.accent};text-transform:uppercase;letter-spacing:0.6px;">✨ Kế hoạch nho nhỏ của buổi hẹn</div>
               <div style="padding:12px 14px 4px;border-radius:14px;background-color:#ffffff;border:1px solid ${theme.cardBorder};">${miniHtml}</div>`
            : ""
        }
      `;
    } else if (tpl.group === "trip") {
      const tripName = emailEscape((trip && trip.name) || "Chuyến du lịch riêng của hai đứa");
      const tripDest = emailEscape((trip && trip.destination) || "Đang chọn điểm đến");
      const tripRange = emailEscape(trip ? formatTripRangeForEmail(trip) : "Sắp khởi hành");
      const tripHoliday = trip && trip.holiday ? ` · ${emailEscape(trip.holiday)}` : "";
      const departInfo = (formData.departInfo || "").trim();
      const departMaps = extractMapsUrl(formData.departMapsUrl);
      const itinHtml = formData.includeItinerary ? renderCompactTimelineHtml(parseScheduleTextToBlocks(formData.itineraryText), theme) : "";

      mainFeatureHtml = `
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px dashed ${theme.ticketBorder};border-radius:18px;background-color:${theme.ticketBg};overflow:hidden;">
          <tr>
            <td style="padding:12px 18px;border-bottom:1.5px dashed ${theme.ticketBorder};background-color:${theme.accentSoft};">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:11px;font-weight:800;letter-spacing:1.1px;color:${theme.accent};text-transform:uppercase;">✈️ BOARDING PASS · CHUYẾN DU LỊCH</td>
                  <td align="right" style="font-size:11px;font-weight:800;color:${theme.accent};">CX ❤️ HD</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 18px;">
              <div style="font-size:19px;font-weight:800;color:#0f2f54;margin-bottom:12px;">${tripName}</div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="50%" valign="top" style="padding:0 8px 10px 0;">
                    <div style="font-size:11px;color:#64748b;text-transform:uppercase;font-weight:800;">📍 Điểm đến</div>
                    <div style="font-size:14px;color:#0f2f54;font-weight:800;margin-top:3px;">${tripDest}</div>
                  </td>
                  <td width="50%" valign="top" style="padding:0 0 10px 8px;">
                    <div style="font-size:11px;color:#64748b;text-transform:uppercase;font-weight:800;">📅 Thời gian</div>
                    <div style="font-size:14px;color:${theme.accent};font-weight:800;margin-top:3px;">${tripRange}${tripHoliday}</div>
                  </td>
                </tr>
                ${
                  departInfo
                    ? `<tr><td colspan="2" style="padding-top:10px;border-top:1px solid #eceff4;">
                        <div style="font-size:11px;color:#64748b;text-transform:uppercase;font-weight:800;">🚌 Giờ xuất phát &amp; Điểm đón</div>
                        <div style="font-size:14px;color:#0f2f54;font-weight:700;margin-top:3px;">
                          ${departMaps ? `<a href="${emailEscape(departMaps)}" target="_blank" rel="noopener noreferrer" style="color:${theme.accent};text-decoration:none;border-bottom:1.5px dashed ${theme.accent};">${emailEscape(departInfo)} ↗</a>` : emailEscape(departInfo)}
                        </div>
                      </td></tr>`
                    : ""
                }
              </table>
            </td>
          </tr>
        </table>

        ${
          itinHtml
            ? `<div style="margin:20px 0 8px;font-size:13px;font-weight:800;color:${theme.accent};text-transform:uppercase;letter-spacing:0.6px;">🗺️ Lịch trình chi tiết từng ngày</div>
               <div style="padding:14px 15px 4px;border-radius:16px;background-color:#ffffff;border:1.5px solid ${theme.cardBorder};">${itinHtml}</div>`
            : ""
        }
      `;
    }

    let extraBoxHtml = "";
    if (extraText) {
      if (tpl.id === "apology-voucher") {
        extraBoxHtml = `
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;border:2px dashed ${theme.ticketBorder};border-radius:16px;background-color:${theme.ticketBg};">
            <tr><td style="padding:18px;text-align:center;">
              <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;color:${theme.accent};text-transform:uppercase;margin-bottom:6px;">🎟️ ${extraLabel}</div>
              <div style="font-size:16px;font-weight:800;color:#0f2f54;line-height:1.55;">${extraText}</div>
              <div style="font-size:12px;color:#64748b;margin-top:8px;">Hạn sử dụng: Vô thời hạn · Áp dụng ngay khi ${toName} hết giận 💙</div>
            </td></tr>
          </table>
        `;
      } else {
        extraBoxHtml = `
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;background-color:${theme.accentSoft};border:1px solid ${theme.accentBorder};border-radius:14px;">
            <tr><td style="padding:14px 16px;">
              <div style="font-size:12px;font-weight:800;color:${theme.accent};margin-bottom:4px;">✨ ${extraLabel}</div>
              <div style="font-size:14px;color:#244161;line-height:1.6;">${extraText}</div>
            </td></tr>
          </table>
        `;
      }
    }

    const replyEmail =
      (EmailState.config.chanxinEmail && formData.toEmail !== EmailState.config.chanxinEmail
        ? EmailState.config.chanxinEmail
        : EmailState.config.hiudiaEmail) || "";

    let ctaHtml = "";
    if (replyEmail) {
      const btnText = tpl.group === "apology" ? "💙 Nhắn lại cho anh nhé" : "💙 Chốt kèo này luôn!";
      if (isPreview) {
        ctaHtml = `
          <div style="text-align:center;margin:22px 0 8px;">
            <span title="Khi người nhận bấm nút này trong Gmail, ứng dụng sẽ mở khung trả lời nhanh cho bạn" style="display:inline-block;padding:12px 26px;border-radius:999px;background-color:${theme.btnBg};color:#ffffff;font-size:14px;font-weight:800;cursor:default;">${btnText}</span>
            <div style="font-size:11px;color:#64748b;margin-top:5px;">(Nút trả lời nhanh — hoạt động khi người nhận mở trong Gmail)</div>
          </div>
        `;
      } else {
        const replySub = tpl.group === "apology" ? `Re: ${formData.subject || "Hết giận rồi nè"}` : `💙 Chốt kèo: ${formData.subject || "Đi chơi thôi!"}`;
        const replyBody = tpl.group === "apology" ? `Anh ơi, em đã đọc thư rồi nè...` : `Chốt kèo này luôn nha! Em đã xem lịch rồi 💙`;
        const mailtoHref = `mailto:${encodeURIComponent(replyEmail)}?subject=${encodeURIComponent(replySub)}&body=${encodeURIComponent(replyBody)}`;
        ctaHtml = `<div style="text-align:center;margin:22px 0 8px;"><a href="${mailtoHref}" style="display:inline-block;padding:12px 26px;border-radius:999px;background-color:${theme.btnBg};color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;">${btnText}</a></div>`;
      }
    }

    return `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:${theme.outerBg};font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c3552;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${theme.outerBg};padding:22px 10px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:${theme.cardBg};border-radius:22px;overflow:hidden;border:1.5px solid ${theme.cardBorder};">
        <tr>
          <td style="background:${theme.headerBg};padding:28px 24px 26px;text-align:center;color:${theme.headerText};">
            <div style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:${theme.pillBg};font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#ffffff;margin-bottom:12px;">
              ${tpl.topEmoji} ${emailEscape(tpl.pillText)}
            </div>
            <h1 style="margin:0;font-size:23px;line-height:1.35;font-weight:800;color:#ffffff;">${headline}</h1>
            <div style="margin-top:8px;font-size:12px;opacity:0.9;letter-spacing:0.5px;">Chuyện của Chân Xìn và Hỉu Dìa 💙</div>
          </td>
        </tr>
        ${coverHtml}
        <tr>
          <td style="padding:26px 24px 20px;">
            <p style="margin:0 0 12px;font-size:15px;color:#0f2f54;">Gửi <strong>${toName}</strong> thương mến,</p>
            <div style="font-size:15px;line-height:1.75;color:#274463;">${messageHtml}</div>
            ${mainFeatureHtml}
            ${extraBoxHtml}
            ${ctaHtml}
            <div style="margin-top:22px;padding-top:16px;border-top:1px dashed ${theme.cardBorder};font-size:14px;color:#476482;">
              Thương nhiều,<br><strong style="font-size:16px;color:${theme.accent};">${fromName}</strong> 💙
            </div>
          </td>
        </tr>
        <tr>
          <td style="background-color:${theme.footerBg};padding:14px 20px;text-align:center;font-size:12px;color:#64748b;border-top:1px solid ${theme.cardBorder};">
            Gửi từ sổ hành trình riêng <strong>Chuyện của Chân Xìn và Hỉu Dìa</strong> 🌊
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  }

  // =========================================================
  // 5. DỰNG GIAO DIỆN TAB GỬI THƯ V8 + MODAL XÁC NHẬN GỬI
  // =========================================================

  function mountEmailTabUI() {
    const panel = getEmailTabPanel();
    if (!panel || document.getElementById("em-root")) return;

    const themePillsHtml = Object.values(EMAIL_THEMES)
      .map((th) => `<button type="button" class="em-theme-pill ${th.id === EmailState.selectedThemeId ? "active" : ""}" data-em-theme="${th.id}"><span class="em-theme-dot" style="background:${th.dot};"></span> ${emailEscape(th.name)}</button>`)
      .join("");

    panel.innerHTML = `
      <div id="em-root" class="em-wrap">
        <div class="em-host-bar">
          <div class="em-host-bar-info"><i class="fa-solid fa-user-shield"></i><span>Chế độ Host · Đã bật khóa chống gửi nhầm (Enter không gửi thư)</span></div>
          <div class="em-host-bar-actions">
            <button type="button" id="em-change-mainpass-btn" class="em-host-btn"><i class="fa-solid fa-lock"></i> Đổi mật khẩu chính</button>
            <button type="button" id="em-change-passcode-btn" class="em-host-btn"><i class="fa-solid fa-key"></i> Đổi Passcode Host</button>
            <button type="button" id="em-lock-host-btn" class="em-host-btn lock-now"><i class="fa-solid fa-eye-slash"></i> Ẩn &amp; Khóa ngay</button>
          </div>
        </div>

        <div class="card em-config-card">
          <div class="em-config-head">
            <div class="em-status-line">
              <span id="em-status-dot" class="em-status-dot"></span>
              <div>
                <div id="em-status-title" class="em-status-title">Trạm gửi thư chưa kết nối</div>
                <div id="em-status-sub" class="em-status-sub">Bấm "Cài đặt trạm gửi" để dán link Google Apps Script.</div>
              </div>
            </div>
            <button type="button" id="em-toggle-config-btn" class="btn btn-soft btn-sm"><i class="fa-solid fa-gear"></i> Cài đặt trạm gửi</button>
          </div>
          <form id="em-config-form" class="em-config-body hidden">
            <div class="form-group em-span-2"><label for="em-cfg-url">URL Ứng dụng web (Google Apps Script) <span class="req">*</span></label><input type="url" id="em-cfg-url" placeholder="https://script.google.com/macros/s/.../exec" required></div>
            <div class="form-group"><label for="em-cfg-secret">Mã bí mật (SECRET_TOKEN) <span class="req">*</span></label><input type="password" id="em-cfg-secret" placeholder="Nhập mã bí mật khớp với Apps Script..." required></div>
            <div class="form-group"><label for="em-cfg-sender-name">Tên hiển thị khi gửi Gmail</label><input type="text" id="em-cfg-sender-name" placeholder="Chân Xìn 💙"></div>
            <div class="form-group"><label for="em-cfg-hiudia">Email mặc định của Hỉu Dìa</label><input type="email" id="em-cfg-hiudia" placeholder="hiudia@gmail.com"></div>
            <div class="form-group"><label for="em-cfg-chanxin">Email mặc định của Chân Xìn</label><input type="email" id="em-cfg-chanxin" placeholder="chanxin@gmail.com"></div>
            <div class="em-config-actions">
              <span class="em-secret-note"><i class="fa-solid fa-shield-halved"></i> Lưu kín trên Firestore.</span>
              <button type="submit" id="em-cfg-save-btn" class="btn btn-primary btn-sm"><i class="fa-solid fa-floppy-disk"></i> Lưu cấu hình</button>
            </div>
          </form>
        </div>

        <div class="em-workspace">
          <div class="card em-panel">
            <div class="em-panel-title">
              <span><i class="fa-solid fa-wand-magic-sparkles"></i> Thiết kế thiệp gửi thư</span>
              <button type="button" id="em-reset-tpl-btn" class="btn btn-soft btn-sm"><i class="fa-solid fa-rotate-left"></i> Mẫu gốc</button>
            </div>

            <div class="em-group-tabs" role="tablist">
              <button type="button" class="em-group-btn active" data-em-group="date"><i class="fa-solid fa-heart"></i> Hẹn TP.HCM</button>
              <button type="button" class="em-group-btn" data-em-group="trip"><i class="fa-solid fa-plane-departure"></i> Du lịch 2N1Đ/3N2Đ</button>
              <button type="button" class="em-group-btn" data-em-group="apology"><i class="fa-solid fa-hand-holding-heart"></i> Xin lỗi (3)</button>
            </div>

            <div class="em-theme-bar"><span class="em-theme-label"><i class="fa-solid fa-palette"></i> Tông màu:</span>${themePillsHtml}</div>
            <div id="em-templates-grid" class="em-templates-grid"></div>

            <form id="em-compose-form" class="em-form" novalidate>
              <div class="form-group">
                <label for="em-to-email">Email người nhận <span class="req">*</span> (mặc định để trống để tránh gửi nhầm)</label>
                <div id="em-quick-recipients" class="em-quick-recipients"></div>
                <input type="email" id="em-to-email" placeholder="Bấm nút chọn nhanh ở trên hoặc tự nhập email...">
              </div>

              <div class="form-row">
                <div class="form-group"><label for="em-from-name">Người gửi (ký tên)</label><input type="text" id="em-from-name" value="Chân Xìn"></div>
                <div class="form-group"><label for="em-to-name">Gọi người nhận là</label><input type="text" id="em-to-name" value="Hỉu Dìa"></div>
              </div>

              <div class="form-group" id="em-trip-select-group">
                <label for="em-trip-select" id="em-trip-select-label">Lấy nhanh từ chuyến đi đã tạo</label>
                <select id="em-trip-select"><option value="">-- Tự nhập thủ công --</option></select>
              </div>

              <div id="em-date-fields" class="em-sub-box">
                <div class="em-sub-box-head"><span><i class="fa-regular fa-clock"></i> Thời gian &amp; Ghim Google Maps chính xác</span></div>
                <div class="form-group"><label for="em-date-day">Ngày hẹn</label><input type="date" id="em-date-day"></div>
                <div class="form-row">
                  <div class="form-group"><label for="em-date-start">Từ mấy giờ</label><input type="time" id="em-date-start" value="17:30"></div>
                  <div class="form-group"><label for="em-date-end">Đến mấy giờ</label><input type="time" id="em-date-end" value="22:00"></div>
                </div>
                <div class="form-group">
                  <div class="em-label-row">
                    <label for="em-date-location">Tên quán &amp; Địa chỉ (cách bằng dấu phẩy để tự hiện Tên quán · Phường)</label>
                    <button type="button" id="em-find-maps-btn" class="em-mini-action"><i class="fa-solid fa-magnifying-glass-location"></i> Tìm quán trên Maps</button>
                  </div>
                  <input type="text" id="em-date-location" placeholder="VD: Quán Pizza A, 123 đường số A, P. Bình Đông, TP.HCM">
                </div>
                <div class="form-group">
                  <label for="em-date-maps-url">Link ghim Google Maps chính xác (bấm Chia sẻ trên Maps rồi dán vào đây)</label>
                  <input type="text" id="em-date-maps-url" placeholder="https://maps.app.goo.gl/... hoặc https://www.google.com/maps/place/...">
                  <div id="em-pin-status"></div>
                </div>
                <div class="form-group">
                  <label for="em-mini-schedule">Lịch trình mini (mỗi dòng: Giờ | Hoạt động | Link Maps nếu có)</label>
                  <textarea id="em-mini-schedule" rows="3" placeholder="17:30 | Đón em đi chơi&#10;18:30 | Ăn Pizza A, P. Bình Đông | https://maps.app.goo.gl/..."></textarea>
                </div>
              </div>

              <div id="em-trip-fields" class="em-sub-box hidden">
                <div class="em-sub-box-head">
                  <span><i class="fa-solid fa-route"></i> Lịch trình chuyến đi 2N1Đ / 3N2Đ</span>
                  <button type="button" id="em-reload-itin-btn" class="btn btn-soft btn-sm"><i class="fa-solid fa-arrows-rotate"></i> Kéo lại lịch trình</button>
                </div>
                <div class="form-group"><label for="em-depart-info">Giờ xuất phát &amp; Điểm đón</label><input type="text" id="em-depart-info" placeholder="VD: 22:00 · Bến xe Miền Tây, P. An Lạc, TP.HCM"></div>
                <div class="form-group"><label for="em-depart-maps-url">Link ghim Google Maps điểm đón (tùy chọn)</label><input type="text" id="em-depart-maps-url" placeholder="https://maps.app.goo.gl/..."></div>
                <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.84rem;font-weight:800;cursor:pointer;">
                  <input type="checkbox" id="em-include-itin" checked style="width:16px;height:16px;accent-color:#2185ea;">
                  Đính kèm bảng lịch trình từng ngày vào trong thư
                </label>
                <div id="em-itin-status" class="em-hint">Chọn chuyến đi ở trên để tự kéo toàn bộ hoạt động từng ngày.</div>
                <div class="form-group">
                  <textarea id="em-itinerary-text" rows="6" placeholder="=== Ngày 1 · 14/12 ===&#10;07:00 | Ăn sáng đặc sản | Trung tâm"></textarea>
                </div>
              </div>

              <div class="form-group">
                <div class="em-label-row">
                  <label for="em-cover-url">Link ảnh bìa thiệp (tùy chọn — ảnh Drive công khai hoặc link .jpg/.png)</label>
                  <button type="button" id="em-clear-cover-btn" class="em-mini-action"><i class="fa-solid fa-eraser"></i> Xóa ảnh</button>
                </div>
                <input type="url" id="em-cover-url" placeholder="https://drive.google.com/file/d/.../view hoặc https://.../anh.jpg">
                <div id="em-cover-status" class="em-cover-status hidden"></div>
                <div id="em-album-picks" class="em-album-picks hidden"></div>
              </div>

              <div class="form-group"><label for="em-subject">Tiêu đề email (Subject) <span class="req">*</span></label><input type="text" id="em-subject"></div>
              <div class="form-group"><label for="em-headline">Dòng tiêu đề lớn trên thiệp</label><input type="text" id="em-headline"></div>
              <div class="form-group"><label for="em-message">Lời nhắn gửi <span class="req">*</span></label><textarea id="em-message" rows="4"></textarea></div>
              <div class="form-group"><label for="em-extra" id="em-extra-label">Ghi chú đặc biệt</label><textarea id="em-extra" rows="2"></textarea></div>

              <div class="em-send-bar">
                <span class="em-secret-note"><i class="fa-solid fa-shield-check"></i> Sẽ hỏi xác nhận 2 bước trước khi gửi thật.</span>
                <button type="button" id="em-send-btn" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Gửi thiệp ngay</button>
              </div>
            </form>
          </div>

          <div class="card em-panel em-preview-sticky">
            <div class="em-panel-title">
              <span><i class="fa-regular fa-envelope-open"></i> Xem trước thiệp sẽ gửi</span>
              <span id="em-preview-badge" class="badge badge-upcoming">Mẫu thiệp</span>
            </div>
            <div class="em-preview-meta">
              <div><strong>Đến:</strong> <span id="em-preview-to">(chưa nhập email)</span></div>
              <div><strong>Tiêu đề:</strong> <span id="em-preview-subject">...</span></div>
            </div>
            <div class="em-preview-frame-wrap">
              <iframe id="em-preview-iframe" class="em-preview-iframe" title="Xem trước email" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
            </div>
          </div>
        </div>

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

    if (!document.getElementById("em-confirm-send-modal")) {
      const cm = document.createElement("div");
      cm.id = "em-confirm-send-modal";
      cm.className = "modal hidden";
      cm.setAttribute("role", "dialog");
      cm.setAttribute("aria-modal", "true");
      cm.innerHTML = `
        <div class="modal-backdrop" data-close-confirm-send="true"></div>
        <div class="modal-box modal-sm">
          <div class="modal-header">
            <h3><i class="fa-solid fa-paper-plane"></i> Xác nhận gửi thư thật?</h3>
            <button type="button" class="icon-btn" data-close-confirm-send="true"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div id="em-confirm-send-body" class="em-confirm-summary"></div>
          <div class="modal-actions">
            <button type="button" class="btn btn-soft" data-close-confirm-send="true">Hủy, kiểm tra lại</button>
            <button type="button" id="em-confirm-send-yes" class="btn btn-primary"><i class="fa-solid fa-check"></i> Xác nhận gửi thật</button>
          </div>
        </div>
      `;
      document.body.appendChild(cm);
      cm.querySelectorAll("[data-close-confirm-send]").forEach((el) => el.addEventListener("click", () => {
        EmailState.pendingSendData = null;
        emCloseModal("em-confirm-send-modal");
      }));
      document.getElementById("em-confirm-send-yes").addEventListener("click", executeSendEmail);
    }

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
            <button type="button" class="icon-btn" data-close-em-modal="true"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div id="em-hist-modal-meta" class="em-preview-meta"></div>
          <div class="em-preview-frame-wrap">
            <iframe id="em-hist-modal-iframe" class="em-preview-iframe" title="Nội dung thư đã gửi" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
          </div>
          <div class="modal-actions" style="margin-top:12px;"><button type="button" class="btn btn-soft" data-close-em-modal="true">Đóng</button></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelectorAll("[data-close-em-modal]").forEach((el) => el.addEventListener("click", () => emCloseModal("em-history-modal")));
    }
  }

  // =========================================================
  // 6. ĐỒNG BỘ FIRESTORE, CHUYỂN MẪU & XEM TRƯỚC
  // =========================================================

  function subscribeEmailData() {
    if (!db || !EmailState.hostUnlocked) return;

    if (EmailState.unsubConfig) EmailState.unsubConfig();
    EmailState.unsubConfig = db.collection("settings").doc("emailConfig").onSnapshot(
      (doc) => {
        if (doc.exists) {
          const d = doc.data() || {};
          EmailState.config = {
            scriptUrl: d.scriptUrl || "",
            secretToken: d.secretToken || "",
            senderName: d.senderName || "Chân Xìn 💙",
            hiudiaEmail: d.hiudiaEmail || "",
            chanxinEmail: d.chanxinEmail || ""
          };
          if (d.hostPasscodeHash) EmailState.hostPasscodeHash = d.hostPasscodeHash;
        }
        renderEmailConfigStatus();
        renderQuickRecipients();
        updateEmailPreview();
      },
      (err) => emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi tải cấu hình thư.", "error")
    );

    if (EmailState.unsubHistory) EmailState.unsubHistory();
    EmailState.unsubHistory = db.collection("sentEmails").onSnapshot(
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => ((b.sentAt && b.sentAt.seconds) || 0) - ((a.sentAt && a.sentAt.seconds) || 0));
        EmailState.history = list;
        renderEmailHistory();
      },
      (err) => emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi tải lịch sử thư.", "error")
    );
  }

  function cleanupEmailData() {
    if (EmailState.unsubConfig) { EmailState.unsubConfig(); EmailState.unsubConfig = null; }
    if (EmailState.unsubHistory) { EmailState.unsubHistory(); EmailState.unsubHistory = null; }
    EmailState.history = [];
  }

  function syncEmailTripSelect() {
    if (!EmailState.hostUnlocked) return;
    const select = document.getElementById("em-trip-select");
    if (!select) return;
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    const prev = select.value;

    select.innerHTML = [
      `<option value="">-- Không chọn / Tự nhập thủ công --</option>`,
      ...trips.map((t) => `<option value="${emailEscape(t.id)}">${emailEscape(t.name)} — ${emailEscape(t.destination)} (${formatDateShortEmail(t.startDate)})</option>`)
    ].join("");

    if (prev && trips.some((t) => t.id === prev)) select.value = prev;
    else if (EmailState.activeGroup === "trip" && trips.length > 0) {
      select.value = AppState.selectedTripId || trips[0].id;
      pullTripActivitiesIntoForm(select.value, true);
    }
    updateEmailPreview();
  }

  function renderEmailConfigStatus() {
    const dot = document.getElementById("em-status-dot");
    if (!dot) return;
    const cfg = EmailState.config;
    const isReady = Boolean(cfg.scriptUrl && cfg.secretToken);
    dot.classList.toggle("connected", isReady);
    document.getElementById("em-status-title").textContent = isReady ? "Trạm gửi Gmail đã sẵn sàng" : "Trạm gửi thư chưa kết nối";
    document.getElementById("em-status-sub").textContent = isReady
      ? `Đã kết nối Google Apps Script · Người gửi: ${cfg.senderName || "Chân Xìn 💙"}`
      : 'Bấm "Cài đặt trạm gửi" để dán URL Google Apps Script và mã bí mật.';

    const bindVal = (id, val) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = val; };
    bindVal("em-cfg-url", cfg.scriptUrl || "");
    bindVal("em-cfg-secret", cfg.secretToken || "");
    bindVal("em-cfg-sender-name", cfg.senderName || "Chân Xìn 💙");
    bindVal("em-cfg-hiudia", cfg.hiudiaEmail || "");
    bindVal("em-cfg-chanxin", cfg.chanxinEmail || "");

    const cfgForm = document.getElementById("em-config-form");
    if (cfgForm && !isReady && !EmailState.settingsOpen) cfgForm.classList.remove("hidden");
  }

  function renderQuickRecipients() {
    const wrap = document.getElementById("em-quick-recipients");
    if (!wrap) return;
    const chips = [];
    if (EmailState.config.chanxinEmail) chips.push(`<button type="button" class="em-chip-btn" data-quick-to="chanxin">🧪 Gửi test Chân Xìn (${emailEscape(EmailState.config.chanxinEmail)})</button>`);
    if (EmailState.config.hiudiaEmail) chips.push(`<button type="button" class="em-chip-btn" data-quick-to="hiudia">💙 Gửi Hỉu Dìa (${emailEscape(EmailState.config.hiudiaEmail)})</button>`);
    wrap.innerHTML = chips.join("");
  }

  function renderTemplateCards() {
    const grid = document.getElementById("em-templates-grid");
    if (!grid) return;
    grid.innerHTML = EMAIL_TEMPLATES.filter((t) => t.group === EmailState.activeGroup)
      .map((t) => `<button type="button" class="em-tpl-card ${t.id === EmailState.selectedTemplateId ? "active" : ""}" data-em-tpl="${t.id}"><span class="em-tpl-icon"><i class="fa-solid ${t.icon}"></i></span><span class="em-tpl-name">${emailEscape(t.name)}</span><span class="em-tpl-desc">${emailEscape(t.desc)}</span></button>`)
      .join("");
  }

  function syncThemePillsUI() {
    document.querySelectorAll("[data-em-theme]").forEach((b) => b.classList.toggle("active", b.dataset.emTheme === EmailState.selectedThemeId));
  }

  function renderPinStatusBadge() {
    const el = document.getElementById("em-pin-status");
    if (!el) return;
    const exact = extractMapsUrl(document.getElementById("em-date-maps-url")?.value || "");
    el.innerHTML = exact
      ? `<span class="em-pin-badge exact"><i class="fa-solid fa-location-dot"></i> Đã ghim link Maps chính xác — bấm vào tên quán trên mail sẽ nhảy đúng vị trí!</span>`
      : `<span class="em-pin-badge search"><i class="fa-solid fa-circle-info"></i> Chưa dán link ghim (đang dùng tìm kiếm theo địa chỉ). Nên dán link Chia sẻ từ Maps để chuẩn sau sáp nhập phường/xã.</span>`;
  }

  function applyTemplateToForm(templateId) {
    const tpl = getTemplateById(templateId);
    EmailState.selectedTemplateId = tpl.id;
    EmailState.activeGroup = tpl.group;
    EmailState.selectedThemeId = tpl.defaultTheme || "pastel";

    document.querySelectorAll("[data-em-group]").forEach((b) => b.classList.toggle("active", b.dataset.emGroup === tpl.group));
    syncThemePillsUI();

    const tripSelectGroup = document.getElementById("em-trip-select-group");
    const tripSelectLabel = document.getElementById("em-trip-select-label");
    const tripSelect = document.getElementById("em-trip-select");
    const dateBox = document.getElementById("em-date-fields");
    const tripBox = document.getElementById("em-trip-fields");

    if (tpl.group === "date") {
      tripSelectGroup?.classList.remove("hidden");
      if (tripSelectLabel) tripSelectLabel.textContent = "Lấy nhanh ngày & điểm hẹn từ kèo đã tạo (tùy chọn)";
      dateBox?.classList.remove("hidden"); tripBox?.classList.add("hidden");
      const dayEl = document.getElementById("em-date-day");
      if (dayEl && !dayEl.value) dayEl.value = new Date().toISOString().slice(0, 10);
      if (tpl.defaultStartTime) document.getElementById("em-date-start").value = tpl.defaultStartTime;
      if (tpl.defaultEndTime) document.getElementById("em-date-end").value = tpl.defaultEndTime;
      if (tpl.defaultLocation) document.getElementById("em-date-location").value = tpl.defaultLocation;
      if (tpl.defaultMiniSchedule) document.getElementById("em-mini-schedule").value = tpl.defaultMiniSchedule;
      renderPinStatusBadge();
    } else if (tpl.group === "trip") {
      tripSelectGroup?.classList.remove("hidden");
      if (tripSelectLabel) tripSelectLabel.textContent = "Chọn chuyến đi 2N1Đ / 3N2Đ (tự kéo lịch trình từng ngày)";
      dateBox?.classList.add("hidden"); tripBox?.classList.remove("hidden");
      if (tpl.defaultDepartInfo) document.getElementById("em-depart-info").value = tpl.defaultDepartInfo;
      const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
      if (tripSelect && !tripSelect.value && trips.length > 0) tripSelect.value = AppState.selectedTripId || trips[0].id;
      if (tripSelect && tripSelect.value) pullTripActivitiesIntoForm(tripSelect.value, true);
    } else {
      tripSelectGroup?.classList.add("hidden");
      dateBox?.classList.add("hidden"); tripBox?.classList.add("hidden");
    }

    document.getElementById("em-subject").value = tpl.defaultSubject;
    document.getElementById("em-headline").value = tpl.defaultHeadline;
    document.getElementById("em-message").value = tpl.defaultMessage;
    document.getElementById("em-extra-label").textContent = tpl.defaultExtraLabel;
    document.getElementById("em-extra").value = tpl.defaultExtra;

    renderTemplateCards();
    renderAlbumCoverPicks();
    updateEmailPreview();
  }

  function collectCurrentEmailData() {
    const tripId = document.getElementById("em-trip-select")?.value || "";
    const trips = typeof AppState !== "undefined" && AppState.trips ? AppState.trips : [];
    return {
      templateId: EmailState.selectedTemplateId,
      themeId: EmailState.selectedThemeId,
      toEmail: (document.getElementById("em-to-email")?.value || "").trim(),
      fromName: (document.getElementById("em-from-name")?.value || "Chân Xìn").trim(),
      toName: (document.getElementById("em-to-name")?.value || "Hỉu Dìa").trim(),
      subject: (document.getElementById("em-subject")?.value || "").trim(),
      headline: (document.getElementById("em-headline")?.value || "").trim(),
      message: document.getElementById("em-message")?.value || "",
      extra: document.getElementById("em-extra")?.value || "",
      dateDay: document.getElementById("em-date-day")?.value || "",
      startTime: document.getElementById("em-date-start")?.value || "",
      endTime: document.getElementById("em-date-end")?.value || "",
      location: document.getElementById("em-date-location")?.value || "",
      mapsUrl: document.getElementById("em-date-maps-url")?.value || "",
      miniSchedule: document.getElementById("em-mini-schedule")?.value || "",
      departInfo: document.getElementById("em-depart-info")?.value || "",
      departMapsUrl: document.getElementById("em-depart-maps-url")?.value || "",
      includeItinerary: Boolean(document.getElementById("em-include-itin")?.checked),
      itineraryText: document.getElementById("em-itinerary-text")?.value || "",
      trip: tripId ? trips.find((t) => t.id === tripId) || null : null
    };
  }

  function updateEmailPreview() {
    const iframe = document.getElementById("em-preview-iframe");
    if (!iframe) return;
    const data = collectCurrentEmailData();
    const tpl = getTemplateById(data.templateId);
    document.getElementById("em-preview-to").textContent = data.toEmail || "(chưa nhập email người nhận)";
    document.getElementById("em-preview-subject").textContent = data.subject || "(chưa có tiêu đề)";
    document.getElementById("em-preview-badge").textContent = tpl.name;
    iframe.srcdoc = buildEmailHtml(data, true);
  }

  function formatSentTimeVN(ts) {
    if (!ts || !ts.seconds) return "Vừa gửi xong";
    const d = new Date(ts.seconds * 1000);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  function renderEmailHistory() {
    const listEl = document.getElementById("em-history-list");
    if (!listEl) return;
    document.getElementById("em-history-count").textContent = String(EmailState.history.length);
    if (EmailState.history.length === 0) {
      listEl.innerHTML = `<div class="empty-state small">Chưa gửi bức thư nào. Hãy chọn mẫu và gửi thử bức đầu tiên nhé! 💙</div>`;
      return;
    }
    listEl.innerHTML = EmailState.history.map((item) => {
      const tpl = getTemplateById(item.templateId);
      return `
        <div class="em-history-item">
          <div class="em-history-info">
            <div class="em-history-top">
              <span class="badge ${tpl.group === "apology" ? "badge-wishlist" : "badge-upcoming"}">${emailEscape(tpl.name)}</span>
              <span class="em-history-subject">${emailEscape(item.subject || "(Không tiêu đề)")}</span>
            </div>
            <div class="em-history-sub"><i class="fa-regular fa-paper-plane"></i> Tới: <strong>${emailEscape(item.toEmail)}</strong> · <i class="fa-regular fa-clock"></i> ${formatSentTimeVN(item.sentAt)}</div>
          </div>
          <div class="em-history-actions">
            <button type="button" class="btn btn-soft btn-sm" data-view-history="${emailEscape(item.id)}"><i class="fa-regular fa-eye"></i> Xem lại</button>
            <button type="button" class="icon-btn" data-del-history="${emailEscape(item.id)}" title="Xóa khỏi lịch sử"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        </div>
      `;
    }).join("");
  }

  // =========================================================
  // 7. LƯU CẤU HÌNH, XÁC NHẬN 2 BƯỚC & GỬI THƯ THẬT
  // =========================================================

  async function handleSaveEmailConfig(e) {
    e.preventDefault();
    if (!navigator.onLine) { emNotify("Đang mất mạng, không thể lưu cấu hình.", "error"); return; }
    const scriptUrl = document.getElementById("em-cfg-url").value.trim();
    const secretToken = document.getElementById("em-cfg-secret").value.trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(scriptUrl)) {
      emNotify("Link chưa đúng định dạng Apps Script (bắt đầu bằng https://script.google.com/macros/s/... và kết thúc bằng /exec).", "error");
      return;
    }
    const btn = document.getElementById("em-cfg-save-btn");
    btn.disabled = true; btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...`;
    try {
      await db.collection("settings").doc("emailConfig").set({
        scriptUrl,
        secretToken,
        senderName: document.getElementById("em-cfg-sender-name").value.trim() || "Chân Xìn 💙",
        hiudiaEmail: document.getElementById("em-cfg-hiudia").value.trim(),
        chanxinEmail: document.getElementById("em-cfg-chanxin").value.trim(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      EmailState.settingsOpen = false;
      document.getElementById("em-config-form").classList.add("hidden");
      emNotify("Đã lưu cấu hình trạm gửi thư an toàn trên Firestore! 💙", "success");
    } catch (err) {
      emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi lưu cấu hình.", "error");
    } finally {
      btn.disabled = false; btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Lưu cấu hình`;
    }
  }

  function requestSendConfirmation() {
    if (EmailState.isSending) return;
    if (!navigator.onLine) { emNotify("Đang mất mạng, không thể gửi thư lúc này.", "error"); return; }

    const cfg = EmailState.config;
    if (!cfg.scriptUrl || !cfg.secretToken) {
      document.getElementById("em-config-form").classList.remove("hidden");
      emNotify('Bạn cần dán link Google Apps Script và mã bí mật vào mục "Cài đặt trạm gửi" trước nhé!', "error");
      return;
    }

    const data = collectCurrentEmailData();
    if (!data.toEmail || !data.toEmail.includes("@")) {
      emNotify("Vui lòng nhập hoặc chọn email người nhận trước khi gửi.", "error");
      document.getElementById("em-to-email")?.focus();
      return;
    }
    if (!data.subject || !data.message.trim()) {
      emNotify("Vui lòng nhập đầy đủ tiêu đề và nội dung lời nhắn.", "error");
      return;
    }

    const sig = `${data.toEmail}|${data.subject}`;
    if (sig === EmailState.lastSentSignature && Date.now() - EmailState.lastSentAtMs < 15000) {
      emNotify("Thư giống hệt này vừa mới được gửi cách đây vài giây. Đợi 15 giây nếu bạn thật sự muốn gửi lại.", "info");
      return;
    }

    EmailState.pendingSendData = data;
    const tpl = getTemplateById(data.templateId);
    const bodyEl = document.getElementById("em-confirm-send-body");
    const rawCover = (document.getElementById("em-cover-url")?.value || "").trim();
    const coverWarn = rawCover && EmailState.coverStatus === "invalid"
      ? `<div style="color:#d97706;font-size:0.8rem;">⚠️ Link ảnh bìa đang lỗi nên thiệp sẽ gửi không kèm ảnh bìa.</div>` : "";
    const locLine = tpl.group === "date"
      ? `<div><strong>Địa điểm:</strong> ${emailEscape(data.location || "(chưa nhập)")}</div>`
      : (data.trip ? `<div><strong>Chuyến đi:</strong> ${emailEscape(data.trip.name)}</div>` : "");

    bodyEl.innerHTML = `
      <div class="em-confirm-to">📩 Người nhận: ${emailEscape(data.toEmail)}</div>
      <div><strong>Tiêu đề:</strong> ${emailEscape(data.subject)}</div>
      <div><strong>Mẫu thiệp:</strong> ${emailEscape(tpl.name)}</div>
      ${locLine}
      ${coverWarn}
    `;
    emOpenModal("em-confirm-send-modal");
  }

  async function executeSendEmail() {
    if (EmailState.isSending || !EmailState.pendingSendData) return;
    const data = EmailState.pendingSendData;
    const cfg = EmailState.config;
    const htmlBody = buildEmailHtml(data, false);

    const yesBtn = document.getElementById("em-confirm-send-yes");
    const sendBtn = document.getElementById("em-send-btn");
    EmailState.isSending = true;
    if (yesBtn) { yesBtn.disabled = true; yesBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...`; }
    if (sendBtn) { sendBtn.disabled = true; sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...`; }

    try {
      const res = await fetch(cfg.scriptUrl, {
        method: "POST", redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          secret: cfg.secretToken,
          to: data.toEmail,
          subject: data.subject,
          htmlBody,
          senderName: cfg.senderName || data.fromName || "Chuyện của Chân Xìn và Hỉu Dìa"
        })
      });
      const result = await res.json();
      if (!result || !result.ok) throw new Error((result && result.error) || "Trạm gửi thư trả về lỗi không xác định.");

      await db.collection("sentEmails").add({
        templateId: data.templateId, themeId: data.themeId, toEmail: data.toEmail,
        fromName: data.fromName, toName: data.toName, subject: data.subject,
        tripName: data.trip ? data.trip.name : "", htmlBody,
        sentAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      EmailState.lastSentSignature = `${data.toEmail}|${data.subject}`;
      EmailState.lastSentAtMs = Date.now();
      EmailState.pendingSendData = null;
      emCloseModal("em-confirm-send-modal");

      const qNote = typeof result.remainingQuota === "number" ? ` (Còn ${result.remainingQuota} thư hôm nay)` : "";
      emNotify(`Đã gửi thiệp thành công tới ${data.toEmail}! 💌${qNote}`, "success");
    } catch (err) {
      emNotify(err && err.message ? err.message : "Gửi thư thất bại, kiểm tra lại link Apps Script hoặc mã bí mật.", "error");
    } finally {
      EmailState.isSending = false;
      if (yesBtn) { yesBtn.disabled = false; yesBtn.innerHTML = `<i class="fa-solid fa-check"></i> Xác nhận gửi thật`; }
      if (sendBtn) { sendBtn.disabled = false; sendBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Gửi thiệp ngay`; }
    }
  }

  async function deleteSentEmail(id) {
    if (!navigator.onLine) { emNotify("Đang mất mạng, chưa thể xóa lịch sử.", "error"); return; }
    try { await db.collection("sentEmails").doc(id).delete(); emNotify("Đã xóa thư khỏi lịch sử.", "info"); }
    catch (err) { emNotify(typeof translateFirebaseError === "function" ? translateFirebaseError(err) : "Lỗi xóa lịch sử.", "error"); }
  }

  function bindEmailEvents() {
    const composeForm = document.getElementById("em-compose-form");
    if (!composeForm || composeForm.dataset.bound) return;
    composeForm.dataset.bound = "1";

    composeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    composeForm.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target && e.target.tagName === "INPUT") {
        e.preventDefault();
        updateEmailPreview();
      }
    });

    document.getElementById("em-send-btn")?.addEventListener("click", requestSendConfirmation);

    document.getElementById("em-lock-host-btn")?.addEventListener("click", () => lockHostEmails(false));
    document.getElementById("em-change-passcode-btn")?.addEventListener("click", () => openHostGateModal("change"));
    document.getElementById("em-change-mainpass-btn")?.addEventListener("click", () => openMainPassModal());

    const cfgForm = document.getElementById("em-config-form");
    document.getElementById("em-toggle-config-btn")?.addEventListener("click", () => {
      EmailState.settingsOpen = cfgForm.classList.contains("hidden");
      cfgForm.classList.toggle("hidden");
    });
    cfgForm?.addEventListener("submit", handleSaveEmailConfig);

    document.querySelectorAll("[data-em-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const first = EMAIL_TEMPLATES.find((t) => t.group === btn.dataset.emGroup);
        if (first) applyTemplateToForm(first.id);
      });
    });

    document.querySelectorAll("[data-em-theme]").forEach((btn) => {
      btn.addEventListener("click", () => { EmailState.selectedThemeId = btn.dataset.emTheme; syncThemePillsUI(); updateEmailPreview(); });
    });

    document.getElementById("em-templates-grid")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-em-tpl]");
      if (card) applyTemplateToForm(card.dataset.emTpl);
    });

    document.getElementById("em-quick-recipients")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-to]");
      if (!btn) return;
      if (btn.dataset.quickTo === "hiudia") {
        document.getElementById("em-to-email").value = EmailState.config.hiudiaEmail;
        document.getElementById("em-from-name").value = "Chân Xìn";
        document.getElementById("em-to-name").value = "Hỉu Dìa";
      } else {
        document.getElementById("em-to-email").value = EmailState.config.chanxinEmail;
        document.getElementById("em-from-name").value = "Chân Xìn";
        document.getElementById("em-to-name").value = "Hỉu Dìa";
      }
      updateEmailPreview();
    });

    document.getElementById("em-reset-tpl-btn")?.addEventListener("click", () => {
      applyTemplateToForm(EmailState.selectedTemplateId);
      emNotify("Đã khôi phục nội dung mẫu gốc!", "info");
    });

    document.getElementById("em-find-maps-btn")?.addEventListener("click", () => {
      const q = (document.getElementById("em-date-location")?.value || "").trim() || "TP. Hồ Chí Minh";
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`, "_blank", "noopener,noreferrer");
    });

    const mapsUrlInput = document.getElementById("em-date-maps-url");
    mapsUrlInput?.addEventListener("input", () => {
      const extracted = extractMapsUrl(mapsUrlInput.value);
      const locInput = document.getElementById("em-date-location");
      if (extracted && locInput && !locInput.value.trim()) {
        const autoName = tryExtractPlaceNameFromDesktopMapsUrl(extracted);
        if (autoName) locInput.value = autoName;
      }
      renderPinStatusBadge();
      updateEmailPreview();
    });

    const coverInput = document.getElementById("em-cover-url");
    let coverDebounce = null;
    coverInput?.addEventListener("input", () => {
      clearTimeout(coverDebounce);
      coverDebounce = setTimeout(() => validateCoverImageLive(coverInput.value), 350);
    });

    document.getElementById("em-clear-cover-btn")?.addEventListener("click", () => {
      if (coverInput) coverInput.value = "";
      validateCoverImageLive("");
    });

    document.getElementById("em-album-picks")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-cover]");
      if (!btn || !coverInput) return;
      coverInput.value = btn.dataset.pickCover;
      validateCoverImageLive(coverInput.value);
    });

    const tripSelect = document.getElementById("em-trip-select");
    tripSelect?.addEventListener("change", () => {
      if (tripSelect.value) pullTripActivitiesIntoForm(tripSelect.value, false);
      else updateEmailPreview();
    });

    document.getElementById("em-reload-itin-btn")?.addEventListener("click", () => {
      const id = tripSelect?.value || "";
      if (!id) { emNotify("Hãy chọn một chuyến đi ở ô phía trên trước nhé!", "info"); return; }
      pullTripActivitiesIntoForm(id, false);
    });

    document.getElementById("em-include-itin")?.addEventListener("change", updateEmailPreview);

    [
      "em-to-email", "em-from-name", "em-to-name",
      "em-date-day", "em-date-start", "em-date-end", "em-date-location", "em-mini-schedule",
      "em-depart-info", "em-depart-maps-url", "em-itinerary-text",
      "em-subject", "em-headline", "em-message", "em-extra"
    ].forEach((id) => document.getElementById(id)?.addEventListener("input", updateEmailPreview));

    document.getElementById("em-history-list")?.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view-history]");
      if (viewBtn) {
        const item = EmailState.history.find((x) => x.id === viewBtn.dataset.viewHistory);
        if (item) {
          document.getElementById("em-hist-modal-title").textContent = item.subject || "Xem lại bức thư";
          document.getElementById("em-hist-modal-meta").innerHTML = `<div><strong>Tới:</strong> ${emailEscape(item.toEmail)}</div><div><strong>Thời gian gửi:</strong> ${formatSentTimeVN(item.sentAt)}</div>`;
          document.getElementById("em-hist-modal-iframe").srcdoc = item.htmlBody || "";
          emOpenModal("em-history-modal");
        }
        return;
      }
      const delBtn = e.target.closest("[data-del-history]");
      if (delBtn) {
        const item = EmailState.history.find((x) => x.id === delBtn.dataset.delHistory);
        if (item && typeof openConfirmModal === "function") {
          openConfirmModal("Xóa khỏi lịch sử?", `Xóa bản lưu của thư "${item.subject}" khỏi lịch sử?`, () => deleteSentEmail(item.id));
        }
      }
    });
  }

  window.Stage3Hooks = window.Stage3Hooks || [];
  window.Stage3Hooks.push(syncEmailTripSelect);

  if (!window._stage3HookInstalled && typeof window.renderTripsList === "function") {
    window._stage3HookInstalled = true;
    const _orig = window.renderTripsList;
    window.renderTripsList = function () {
      _orig();
      window.Stage3Hooks.forEach((fn) => { try { fn(); } catch (err) {} });
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectEmailStyles();
    lockHostEmails(true);
    bindSecretHostTriggers();
    if (typeof auth !== "undefined" && auth) {
      auth.onAuthStateChanged((user) => {
        if (user && user.email) { try { localStorage.setItem(AUTH_EMAIL_STORAGE_KEY, user.email); } catch (e) {} }
        if (!user) lockHostEmails(true);
        else enforceEmailTabVisibility();
      });
    }
  });
})();
