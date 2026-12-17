// =========================================================
// TRANG TRÍ DỊU NHẸ & TRÌNH PHÁT NHẠC YOUTUBE (decorations.js v4)
// - Giữ nguyên 100% giao diện Laptop (> 768px) & tối ưu điện thoại (<= 768px)
// - Tự động dừng phát nhạc YouTube khi thiết bị khác xóa hết playlist hoặc xóa bài đang phát
// - Hoàn thiện Dark Mode cho bảng nhạc, menu hiệu ứng & bong bóng lời chúc
// =========================================================

(() => {
  const THEME_STORAGE_KEY = "cx_hd_decor_theme";
  const MUSIC_STORAGE_KEY = "cx_hd_music_tracks";
  const VOLUME_STORAGE_KEY = "cx_hd_music_vol";

  const THEMES = {
    noel: { id: "noel", label: "Giáng sinh", icon: "🎄" },
    ocean: { id: "ocean", label: "Biển xanh", icon: "🫧" },
    tet: { id: "tet", label: "Tết rực rỡ", icon: "🌸" },
    off: { id: "off", label: "Tắt hiệu ứng", icon: "✨" }
  };

  const TREE_MESSAGES = [
    "Giáng sinh thật ấm áp nhé Chân Xìn & Hỉu Dìa 💙🎄",
    "Tuyết rơi nhẹ rồi, đi chơi nhớ mặc áo ấm nha Hỉu Dìa ❄️",
    "Bật thêm bài nhạc YouTube ở góc trái cho đúng không khí nhé 🎵",
    "Chúc hai đứa năm mới đi thêm thật nhiều chuyến đẹp 🌊",
    "Chân Xìn ❤️ Hỉu Dìa — Mùa đông không lạnh 🧣💙"
  ];

  const state = {
    theme: "noel",
    menuOpen: false,
    musicOpen: false,
    treeHidden: false,
    msgIndex: 0,
    msgTimer: null,
    rafId: null,
    width: 0,
    height: 0,
    dpr: 1,
    windTarget: 0,
    windCurrent: 0,
    particles: [],
    bursts: []
  };

  const music = {
    tracks: [],
    currentIndex: 0,
    isPlaying: false,
    loopOne: false,
    volume: 70,
    player: null,
    playerReady: false,
    pendingVideoId: "",
    ytApiLoading: false,
    unsubFirestore: null,
    consecutiveErrors: 0
  };

  let canvas = null;
  let ctx = null;

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function notify(msg, type = "info") {
    if (typeof showToast === "function") showToast(msg, type);
  }

  // =========================================================
  // 1. CSS (LAPTOP GIỮ NGUYÊN · MOBILE TỐI ƯU · DARK MODE ĐẦY ĐỦ)
  // =========================================================

  function injectDecorStyles() {
    if (document.getElementById("decor-v4-styles")) return;
    const style = document.createElement("style");
    style.id = "decor-v4-styles";
    style.textContent = `
      #decor-canvas {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none !important;
        z-index: 800;
      }

      /* Dây đèn LED mép trên (bản Laptop) */
      #decor-garland {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 30px;
        pointer-events: none !important;
        z-index: 805;
        display: flex;
        justify-content: space-around;
        align-items: flex-start;
        overflow: hidden;
        padding: 0 14px;
      }

      #decor-garland.hidden { display: none !important; }

      .decor-wire {
        position: absolute;
        top: -13px;
        left: -10px;
        right: -10px;
        height: 20px;
        border-bottom: 1.5px solid rgba(15, 47, 84, 0.2);
        border-radius: 0 0 50% 50%;
      }

      .decor-bulb {
        position: relative;
        width: 9px;
        height: 13px;
        border-radius: 50% 50% 55% 55%;
        margin-top: 6px;
        transform-origin: top center;
        animation: decorBlinkSoft 3.8s ease-in-out infinite, decorSwaySoft 6s ease-in-out infinite;
      }

      .decor-bulb::before {
        content: "";
        position: absolute;
        top: -3px;
        left: 1.5px;
        width: 6px;
        height: 4px;
        border-radius: 2px;
        background: #274463;
      }

      .decor-bulb:nth-child(4n + 1) { background: #fb7185; box-shadow: 0 0 8px 2px rgba(251, 113, 133, 0.55); animation-delay: 0s, 0.3s; }
      .decor-bulb:nth-child(4n + 2) { background: #fde047; box-shadow: 0 0 8px 2px rgba(253, 224, 71, 0.58); animation-delay: 0.95s, 1.4s; }
      .decor-bulb:nth-child(4n + 3) { background: #5eead4; box-shadow: 0 0 8px 2px rgba(94, 234, 212, 0.52); animation-delay: 1.9s, 2.5s; }
      .decor-bulb:nth-child(4n + 4) { background: #60a5fa; box-shadow: 0 0 8px 2px rgba(96, 165, 250, 0.6); animation-delay: 2.85s, 0.9s; }

      @keyframes decorBlinkSoft {
        0%, 100% { opacity: 0.92; filter: brightness(1.08); }
        50% { opacity: 0.45; filter: brightness(0.85); }
      }

      @keyframes decorSwaySoft {
        0%, 100% { transform: rotate(-2.5deg); }
        50% { transform: rotate(2.5deg); }
      }

      /* Cây thông Noel góc dưới phải (Laptop) */
      #decor-tree-wrap {
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 815;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
      }

      #decor-tree-wrap.hidden { display: none !important; }

      .decor-speech {
        max-width: 235px;
        padding: 9px 13px;
        border-radius: 14px 14px 4px 14px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid #bfe0ff;
        color: #103763;
        font-family: 'Nunito', sans-serif;
        font-size: 0.81rem;
        font-weight: 800;
        line-height: 1.42;
        box-shadow: 0 8px 22px rgba(20, 98, 184, 0.16);
        transform-origin: bottom right;
        animation: decorPopIn 0.25s ease;
      }

      .decor-speech.hidden { display: none !important; }

      @keyframes decorPopIn {
        from { opacity: 0; transform: scale(0.88) translateY(6px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }

      .decor-tree-box { position: relative; display: inline-flex; }

      #decor-tree-btn {
        border: none;
        background: transparent;
        padding: 0;
        cursor: pointer;
        width: 84px;
        height: 102px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 6px 12px rgba(15, 47, 84, 0.18));
        transition: transform 0.22s ease;
        -webkit-tap-highlight-color: transparent;
      }

      #decor-tree-btn:hover { transform: scale(1.05); }
      #decor-tree-btn.is-bouncing { animation: decorTreeBounce 0.6s ease; }

      @keyframes decorTreeBounce {
        0% { transform: scale(1) rotate(0deg); }
        30% { transform: scale(1.1, 0.94) rotate(-4deg); }
        65% { transform: scale(0.97, 1.05) rotate(3deg); }
        100% { transform: scale(1) rotate(0deg); }
      }

      #decor-tree-hide {
        position: absolute;
        top: -2px;
        right: -2px;
        width: 21px;
        height: 21px;
        border-radius: 50%;
        border: 1px solid #d5e7fa;
        background: rgba(255, 255, 255, 0.92);
        color: #5b738c;
        font-size: 12px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0.72;
        transition: all 0.16s ease;
      }

      #decor-tree-hide:hover { opacity: 1; background: #ef4444; border-color: #ef4444; color: #fff; }

      .tree-star { transform-origin: 60px 16px; animation: starGlowSoft 3.2s ease-in-out infinite; }
      .tree-orn-1 { animation: ornBlinkSoft 2.8s ease-in-out infinite; }
      .tree-orn-2 { animation: ornBlinkSoft 2.8s ease-in-out 0.9s infinite; }
      .tree-orn-3 { animation: ornBlinkSoft 2.8s ease-in-out 1.8s infinite; }

      @keyframes starGlowSoft {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px #fde047); }
        50% { transform: scale(1.08); filter: drop-shadow(0 0 9px #facc15); }
      }

      @keyframes ornBlinkSoft {
        0%, 100% { opacity: 0.95; }
        50% { opacity: 0.45; }
      }

      /* Dock góc dưới trái (Laptop) */
      #decor-dock {
        position: fixed;
        left: 14px;
        bottom: 14px;
        z-index: 825;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        font-family: 'Nunito', sans-serif;
      }

      .decor-pill-row {
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
      }

      .decor-pill-btn {
        border: 1.5px solid #cde5fd;
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(8px);
        color: #123e70;
        border-radius: 999px;
        padding: 7px 13px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.8rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-shadow: 0 6px 18px rgba(18, 62, 112, 0.13);
        transition: all 0.18s ease;
        -webkit-tap-highlight-color: transparent;
      }

      .decor-pill-btn:hover { border-color: #4aa3f7; transform: translateY(-1px); }

      .decor-pill-btn.is-playing {
        background: linear-gradient(135deg, #1d84ec 0%, #48a7ff 100%);
        border-color: #176fd0;
        color: #ffffff;
        box-shadow: 0 6px 18px rgba(29, 132, 236, 0.28);
      }

      .decor-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 11px; }
      .decor-eq span { width: 2.5px; background: currentColor; border-radius: 2px; height: 4px; }
      .decor-pill-btn.is-playing .decor-eq span:nth-child(1) { animation: eqBar 0.9s ease-in-out infinite; }
      .decor-pill-btn.is-playing .decor-eq span:nth-child(2) { animation: eqBar 0.9s ease-in-out 0.25s infinite; }
      .decor-pill-btn.is-playing .decor-eq span:nth-child(3) { animation: eqBar 0.9s ease-in-out 0.5s infinite; }

      @keyframes eqBar { 0%, 100% { height: 4px; } 50% { height: 11px; } }

      .decor-popover {
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(12px);
        border: 1.5px solid #cde5fd;
        border-radius: 16px;
        padding: 10px;
        box-shadow: 0 14px 32px rgba(15, 47, 84, 0.2);
      }

      #decor-menu.hidden { display: none !important; }

      #decor-menu {
        min-width: 185px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .decor-menu-title {
        font-size: 0.72rem;
        font-weight: 800;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        padding: 2px 8px 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .decor-opt-btn {
        border: none;
        background: transparent;
        color: #14365c;
        font-family: 'Nunito', sans-serif;
        font-size: 0.84rem;
        font-weight: 800;
        padding: 8px 10px;
        border-radius: 10px;
        cursor: pointer;
        text-align: left;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .decor-opt-btn:hover { background: #edf6ff; }
      .decor-opt-btn.active { background: linear-gradient(135deg, #1d84ec, #48a7ff); color: #ffffff; }

      /* Bảng nhạc YouTube: KHÔNG dùng display:none khi đóng để Android giữ nhạc phát nền */
      #decor-music-panel {
        width: 325px;
        max-width: calc(100vw - 20px);
        max-height: 74vh;
        overflow-y: auto;
        padding: 13px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        transition: opacity 0.16s ease;
      }

      #decor-music-panel.is-closed {
        position: fixed !important;
        left: -9999px !important;
        top: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }

      .ym-player-box {
        width: 100%;
        height: 158px;
        border-radius: 11px;
        overflow: hidden;
        background: #0f2138;
        border: 1px solid #cfe4fa;
        position: relative;
        flex-shrink: 0;
      }

      .ym-player-box.is-empty {
        height: 54px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #cbd5e1;
        font-size: 0.78rem;
        font-weight: 700;
        text-align: center;
        padding: 0 12px;
      }

      .ym-player-box iframe,
      #decor-yt-player {
        width: 100% !important;
        height: 100% !important;
        border: none;
        display: block;
      }

      .ym-now {
        background: linear-gradient(135deg, #eef7ff 0%, #f8fbff 100%);
        border: 1px solid #d5e8fc;
        border-radius: 12px;
        padding: 9px 11px;
      }

      .ym-now-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 2px;
      }

      .ym-now-label {
        font-size: 0.7rem;
        font-weight: 800;
        color: #1b70c7;
        text-transform: uppercase;
        letter-spacing: 0.4px;
      }

      .ym-yt-link {
        font-size: 0.72rem;
        font-weight: 800;
        color: #dc2626;
        text-decoration: none;
      }

      .ym-now-title {
        font-family: 'Quicksand', sans-serif;
        font-size: 0.9rem;
        font-weight: 700;
        color: #0f2f54;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .ym-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 8px;
      }

      .ym-ctrl-group { display: flex; align-items: center; gap: 6px; }

      .ym-btn {
        width: 33px;
        height: 33px;
        border-radius: 50%;
        border: 1px solid #cde5fd;
        background: #ffffff;
        color: #14569e;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.82rem;
      }

      .ym-btn:hover { background: #e8f4ff; }

      .ym-btn.play-main {
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, #1d84ec, #48a7ff);
        border-color: #176fd0;
        color: #ffffff;
      }

      .ym-btn.is-on { background: #1d84ec; border-color: #1d84ec; color: #ffffff; }

      .ym-vol-wrap { display: flex; align-items: center; gap: 5px; color: #4b6b8c; font-size: 0.78rem; }
      #ym-volume { width: 68px; accent-color: #1d84ec; cursor: pointer; }

      .ym-list {
        max-height: 130px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .ym-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 7px 9px;
        border-radius: 10px;
        border: 1px solid #e4effb;
        background: #fafdff;
        cursor: pointer;
      }

      .ym-item:hover { background: #edf6ff; border-color: #b7dafc; }
      .ym-item.active { background: #e6f2ff; border-color: #5caaf7; }

      .ym-item-title {
        flex: 1;
        min-width: 0;
        font-size: 0.81rem;
        font-weight: 700;
        color: #123458;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .ym-item-del {
        border: none;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
        padding: 2px 5px;
        font-size: 0.82rem;
        border-radius: 6px;
      }

      .ym-item-del:hover { color: #dc2626; background: #fee2e2; }

      .ym-add-form {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding-top: 8px;
        border-top: 1px dashed #d8e9fa;
      }

      .ym-add-form input {
        width: 100%;
        padding: 7px 10px;
        border-radius: 9px;
        border: 1.5px solid #d4e8fb;
        font-family: 'Nunito', sans-serif;
        font-size: 0.8rem;
        color: #123458;
        background: #fafdff;
        box-sizing: border-box;
      }

      .ym-add-form input:focus { outline: none; border-color: #2b8cee; background: #ffffff; }
      .ym-add-row { display: flex; gap: 6px; }

      .ym-add-btn {
        border: none;
        background: #1d84ec;
        color: #ffffff;
        border-radius: 9px;
        padding: 7px 12px;
        font-family: 'Nunito', sans-serif;
        font-size: 0.8rem;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
      }

      .ym-note { font-size: 0.72rem; color: #64748b; line-height: 1.38; }

      /* Dark Mode trọn bộ cho decorations.js */
      html.dark-mode .decor-speech {
        background: #182b47 !important;
        border-color: #29466e !important;
        color: #e2eeff !important;
      }
      html.dark-mode #decor-tree-hide {
        background: #132238 !important;
        border-color: #2e4d78 !important;
        color: #cbd5e1 !important;
      }
      html.dark-mode .decor-menu-title,
      html.dark-mode .ym-vol-wrap {
        color: #94b2d4 !important;
      }
      html.dark-mode .decor-opt-btn:not(.active):hover {
        background: #1b3152 !important;
      }
      html.dark-mode .ym-now-label { color: #7dd3fc !important; }
      html.dark-mode .ym-item:hover { background: #1f3759 !important; border-color: #3b82f6 !important; }
      html.dark-mode .ym-add-form { border-color: #29466e !important; }
      html.dark-mode .ym-player-box { border-color: #29466e !important; }

      /* TỐI ƯU RIÊNG CHO ĐIỆN THOẠI (<= 768px) — KHÔNG ĐỤNG LAPTOP */
      @media (max-width: 768px) {
        body { padding-bottom: 120px !important; }

        #decor-garland { height: 18px; padding: 0 8px; opacity: 0.85; }
        .decor-wire { top: -15px; height: 18px; }
        .decor-bulb { width: 6px; height: 9px; margin-top: 3px; }
        .decor-bulb::before { top: -2px; left: 1px; width: 4px; height: 3px; }

        #decor-dock {
          left: 10px;
          bottom: calc(78px + env(safe-area-inset-bottom, 0px));
        }

        .decor-pill-btn {
          padding: 5px 10px;
          font-size: 0.74rem;
          gap: 5px;
          box-shadow: 0 4px 12px rgba(18, 62, 112, 0.16);
        }

        #decor-tree-wrap {
          right: 8px;
          bottom: calc(76px + env(safe-area-inset-bottom, 0px));
        }

        #decor-tree-btn { width: 54px; height: 66px; }
        #decor-tree-hide { width: 19px; height: 19px; font-size: 11px; }
        .decor-speech { max-width: 185px; font-size: 0.74rem; padding: 7px 10px; }

        #decor-music-panel {
          width: calc(100vw - 20px);
          max-width: 340px;
          max-height: 68vh;
        }
        .ym-player-box { height: 150px; }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. DỰNG GIAO DIỆN
  // =========================================================

  function mountDecorDOM() {
    if (document.getElementById("decor-canvas")) return;

    canvas = document.createElement("canvas");
    canvas.id = "decor-canvas";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");

    const garland = document.createElement("div");
    garland.id = "decor-garland";
    garland.setAttribute("aria-hidden", "true");
    const bulbCount = window.innerWidth <= 768 ? 10 : 16;
    garland.innerHTML =
      `<div class="decor-wire"></div>` +
      Array.from({ length: bulbCount }, () => `<span class="decor-bulb"></span>`).join("");
    document.body.appendChild(garland);

    const treeWrap = document.createElement("div");
    treeWrap.id = "decor-tree-wrap";
    treeWrap.innerHTML = `
      <div id="decor-speech" class="decor-speech hidden"></div>
      <div class="decor-tree-box">
        <button type="button" id="decor-tree-hide" title="Tạm ẩn cây thông (giữ tuyết rơi)">×</button>
        <button type="button" id="decor-tree-btn" title="Bấm vào cây thông Noel!">
          <svg viewBox="0 0 120 146" width="100%" height="100%" aria-hidden="true">
            <defs>
              <linearGradient id="pineTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/></linearGradient>
              <linearGradient id="pineMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/></linearGradient>
              <linearGradient id="pineBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#065f46"/></linearGradient>
            </defs>
            <ellipse cx="60" cy="136" rx="44" ry="7" fill="rgba(186, 230, 253, 0.72)"/>
            <rect x="51" y="114" width="18" height="20" rx="4" fill="#8b5a2b"/>
            <path d="M60 66 L104 118 Q60 126 16 118 Z" fill="url(#pineBot)"/>
            <path d="M22 115 Q34 110 44 116 Q56 121 68 115 Q82 110 98 116 Q80 122 60 122 Q38 122 22 115 Z" fill="#e0f2fe" opacity="0.85"/>
            <path d="M60 42 L95 88 Q60 95 25 88 Z" fill="url(#pineMid)"/>
            <path d="M30 85 Q42 81 54 86 Q68 90 88 85 Q74 91 60 91 Q44 91 30 85 Z" fill="#e0f2fe" opacity="0.85"/>
            <path d="M60 18 L85 58 Q60 64 35 58 Z" fill="url(#pineTop)"/>
            <path d="M44 48 Q60 55 76 46" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <path d="M34 78 Q60 88 86 75" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <path d="M26 106 Q60 118 94 103" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <circle class="tree-orn-1" cx="53" cy="42" r="3.8" fill="#fb7185"/>
            <circle class="tree-orn-2" cx="69" cy="49" r="3.6" fill="#fde047"/>
            <circle class="tree-orn-3" cx="46" cy="68" r="4" fill="#38bdf8"/>
            <circle class="tree-orn-1" cx="64" cy="72" r="4" fill="#fb7185"/>
            <circle class="tree-orn-2" cx="78" cy="79" r="3.6" fill="#a7f3d0"/>
            <circle class="tree-orn-3" cx="38" cy="99" r="4.1" fill="#fde047"/>
            <circle class="tree-orn-1" cx="56" cy="96" r="4.1" fill="#60a5fa"/>
            <circle class="tree-orn-2" cx="74" cy="102" r="4.1" fill="#fb7185"/>
            <circle class="tree-orn-3" cx="87" cy="108" r="3.8" fill="#fde047"/>
            <rect x="26" y="119" width="18" height="15" rx="3" fill="#2b8cee"/>
            <rect x="33.5" y="119" width="3" height="15" fill="#fde047"/>
            <rect x="26" y="125" width="18" height="3" fill="#fde047"/>
            <rect x="76" y="121" width="16" height="13" rx="3" fill="#fb7185"/>
            <rect x="82.5" y="121" width="3" height="13" fill="#ffffff"/>
            <rect x="76" y="126" width="16" height="2.8" fill="#ffffff"/>
            <polygon class="tree-star" points="60,4 64,13 74,14 66.5,20.5 68.5,30 60,25 51.5,30 53.5,20.5 46,14 56,13" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/>
          </svg>
        </button>
      </div>
    `;
    document.body.appendChild(treeWrap);

    const dock = document.createElement("div");
    dock.id = "decor-dock";
    dock.innerHTML = `
      <div id="decor-menu" class="decor-popover hidden" role="menu">
        <div class="decor-menu-title">Trang trí web (dịu nhẹ)</div>
        ${Object.values(THEMES)
          .map((t) => `<button type="button" class="decor-opt-btn" data-decor-set="${t.id}"><span>${t.icon} ${t.label}</span><span class="decor-check"></span></button>`)
          .join("")}
      </div>

      <div id="decor-music-panel" class="decor-popover is-closed">
        <div class="decor-menu-title" style="padding:0 2px;">
          <span>🎵 Nhạc nền YouTube</span>
          <button type="button" id="ym-close-btn" style="border:none;background:transparent;cursor:pointer;font-size:0.95rem;color:#64748b;" title="Thu gọn (nhạc vẫn phát)">✕</button>
        </div>

        <div id="ym-player-box" class="ym-player-box is-empty">
          <div id="decor-yt-player">Dán link YouTube bên dưới để nghe nhạc chung 🎵</div>
        </div>

        <div class="ym-now">
          <div class="ym-now-top">
            <span class="ym-now-label" id="ym-now-status">Sẵn sàng phát nhạc</span>
            <a id="ym-open-yt" class="ym-yt-link hidden" href="#" target="_blank" rel="noopener noreferrer">Mở YouTube ↗</a>
          </div>
          <div class="ym-now-title" id="ym-now-title">Chưa có bài nhạc nào</div>
          <div class="ym-controls">
            <div class="ym-ctrl-group">
              <button type="button" class="ym-btn" id="ym-prev-btn" title="Bài trước"><i class="fa-solid fa-backward-step"></i></button>
              <button type="button" class="ym-btn play-main" id="ym-play-btn" title="Phát / Tạm dừng"><i class="fa-solid fa-play"></i></button>
              <button type="button" class="ym-btn" id="ym-next-btn" title="Bài tiếp"><i class="fa-solid fa-forward-step"></i></button>
              <button type="button" class="ym-btn" id="ym-loop-btn" title="Lặp lại 1 bài"><i class="fa-solid fa-repeat"></i></button>
            </div>
            <div class="ym-vol-wrap">
              <i class="fa-solid fa-volume-low"></i>
              <input type="range" id="ym-volume" min="0" max="100" value="70" aria-label="Âm lượng">
            </div>
          </div>
        </div>

        <div id="ym-list" class="ym-list"></div>

        <form id="ym-add-form" class="ym-add-form">
          <input type="url" id="ym-url-input" placeholder="Dán link YouTube (youtube.com / youtu.be)..." required>
          <div class="ym-add-row">
            <input type="text" id="ym-title-input" placeholder="Tên bài hát (tùy chọn)...">
            <button type="submit" class="ym-add-btn">+ Thêm</button>
          </div>
          <div class="ym-note">Trên điện thoại: nếu bấm nút xanh chưa chạy, hãy chạm trực tiếp nút ▶ đỏ trong khung video phía trên (nên mở web bằng <strong>Chrome</strong> thay vì trong Zalo/Messenger).</div>
        </form>
      </div>

      <div class="decor-pill-row">
        <button type="button" id="decor-toggle-pill" class="decor-pill-btn" aria-label="Đổi hiệu ứng trang trí">
          <span id="decor-pill-text">🎄 Giáng sinh</span>
          <span style="font-size:0.7rem;opacity:0.7;">▾</span>
        </button>
        <button type="button" id="ym-toggle-pill" class="decor-pill-btn" aria-label="Mở nhạc nền YouTube">
          <span class="decor-eq" aria-hidden="true"><span></span><span></span><span></span></span>
          <span id="ym-pill-text">Nhạc</span>
        </button>
      </div>
    `;
    document.body.appendChild(dock);
  }

  // =========================================================
  // 3. HOẠT ẢNH CANVAS (DỊU NHẸ, CHẬM RÃI)
  // =========================================================

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function createParticle(theme, randomY = false) {
    const w = state.width || window.innerWidth;
    const h = state.height || window.innerHeight;

    if (theme === "noel") {
      const r = 1.4 + Math.random() * 2.6;
      return {
        kind: "snow",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -12 - Math.random() * 45,
        r,
        vy: 0.24 + r * 0.14 + Math.random() * 0.16,
        swayAmp: 0.18 + Math.random() * 0.36,
        swaySpeed: 0.006 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.4 + Math.random() * 0.36,
        crystal: r > 3.1 && Math.random() > 0.55
      };
    }

    if (theme === "ocean") {
      const r = 8 + Math.random() * 14;
      return {
        kind: "bubble",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + r + Math.random() * 70,
        r,
        vy: -(0.24 + Math.random() * 0.42),
        swayAmp: 0.2 + Math.random() * 0.36,
        swaySpeed: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.26
      };
    }

    if (theme === "tet") {
      const isApricot = Math.random() > 0.45;
      return {
        kind: "petal",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -16 - Math.random() * 50,
        size: 4.5 + Math.random() * 4.5,
        vy: 0.36 + Math.random() * 0.46,
        vx: -0.16 + Math.random() * 0.32,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        color: isApricot ? "#fbbf24" : "#fb7185",
        alpha: 0.6 + Math.random() * 0.26
      };
    }

    return null;
  }

  function resetParticles() {
    state.particles = [];
    state.bursts = [];
    if (state.theme === "off") return;

    const isMobile = (state.width || window.innerWidth) <= 768;
    const count =
      state.theme === "noel"
        ? isMobile ? 14 : 26
        : state.theme === "ocean"
          ? isMobile ? 7 : 13
          : isMobile ? 10 : 18;

    for (let i = 0; i < count; i++) {
      const p = createParticle(state.theme, true);
      if (p) state.particles.push(p);
    }
  }

  function spawnBurst(x, y, mode = "sparkle", amount = 10) {
    const palettes = {
      sparkle: ["#fde047", "#ffffff", "#7dd3fc", "#fb7185", "#5eead4"],
      bubblePop: ["#bae6fd", "#38bdf8", "#ffffff", "#60a5fa"],
      firework: ["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#34d399"]
    };
    const colors = palettes[mode] || palettes.sparkle;

    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = (mode === "firework" ? 1.5 : 1.0) + Math.random() * 2.0;
      state.bursts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === "sparkle" ? 0.7 : 0.25),
        r: 1.7 + Math.random() * 2.1,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.022 + Math.random() * 0.016,
        gravity: mode === "bubblePop" ? 0.03 : 0.042,
        star: mode !== "bubblePop" && Math.random() > 0.55
      });
    }
  }

  function drawStarShape(x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      ctx.lineTo(x + Math.cos(outer) * r, y + Math.sin(outer) * r);
      ctx.lineTo(x + Math.cos(inner) * (r * 0.45), y + Math.sin(inner) * (r * 0.45));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFrame() {
    if (!ctx || state.theme === "off") { state.rafId = null; return; }
    ctx.clearRect(0, 0, state.width, state.height);

    state.windCurrent += (state.windTarget - state.windCurrent) * 0.04;
    state.windTarget *= 0.95;

    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];

      if (p.kind === "snow") {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp + state.windCurrent * (p.r * 0.2);
        p.y += p.vy;
        if (p.y > state.height + 12) { p.y = -10; p.x = Math.random() * state.width; }
        if (p.x > state.width + 12) p.x = -10;
        if (p.x < -12) p.x = state.width + 10;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.crystal) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1;
          ctx.shadowColor = "#93c5fd";
          ctx.shadowBlur = 4;
          for (let k = 0; k < 3; k++) {
            const ang = (Math.PI / 3) * k + p.phase * 0.2;
            ctx.beginPath();
            ctx.moveTo(p.x - Math.cos(ang) * p.r, p.y - Math.sin(ang) * p.r);
            ctx.lineTo(p.x + Math.cos(ang) * p.r, p.y + Math.sin(ang) * p.r);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "rgba(147, 197, 253, 0.85)";
          ctx.shadowBlur = 5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (p.kind === "bubble") {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp + state.windCurrent * 0.35;
        p.y += p.vy;
        if (p.y < -p.r - 12) { p.y = state.height + p.r + 10; p.x = Math.random() * state.width; }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        const grad = ctx.createRadialGradient(p.x - p.r * 0.32, p.y - p.r * 0.32, p.r * 0.1, p.x, p.y, p.r);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
        grad.addColorStop(0.55, "rgba(125, 211, 252, 0.28)");
        grad.addColorStop(1, "rgba(37, 99, 235, 0.45)");
        ctx.fillStyle = grad;
        ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.33, p.y - p.r * 0.33, p.r * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === "petal") {
        p.swayPhase += 0.015;
        p.rot += p.rotSpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45 + state.windCurrent * 0.45;
        p.y += p.vy;
        if (p.y > state.height + 16) { p.y = -14; p.x = Math.random() * state.width; }
        if (p.x > state.width + 16) p.x = -14;
        if (p.x < -16) p.x = state.width + 14;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.55 + Math.abs(Math.sin(p.swayPhase)) * 0.45);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = state.bursts.length - 1; i >= 0; i--) {
      const b = state.bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += b.gravity; b.vx *= 0.985; b.life -= b.decay;
      if (b.life <= 0) { state.bursts.splice(i, 1); continue; }
      if (b.star) drawStarShape(b.x, b.y, b.r * 1.4, b.color, b.life);
      else {
        ctx.save();
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    state.rafId = requestAnimationFrame(drawFrame);
  }

  function startLoop() {
    if (state.theme === "off" || document.hidden) return;
    if (!state.rafId) state.rafId = requestAnimationFrame(drawFrame);
  }

  function stopLoop() {
    if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
    if (ctx) ctx.clearRect(0, 0, state.width, state.height);
  }

  // =========================================================
  // 4. TRÌNH PHÁT NHẠC YOUTUBE (TỰ DỪNG KHI XÓA SẠCH PLAYLIST)
  // =========================================================

  function extractYouTubeId(url) {
    const s = String(url || "").trim();
    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
    ];
    for (const re of patterns) {
      const m = s.match(re);
      if (m) return m[1];
    }
    return "";
  }

  function loadLocalTracks() {
    try {
      const raw = localStorage.getItem(MUSIC_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) music.tracks = parsed;
      }
      const vol = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
      if (!isNaN(vol) && vol >= 0 && vol <= 100) music.volume = vol;
    } catch (e) {}
  }

  function saveTracksEverywhere() {
    try { localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(music.tracks)); } catch (e) {}
    if (typeof auth !== "undefined" && auth && auth.currentUser && typeof db !== "undefined" && db) {
      db.collection("settings").doc("musicPlaylist").set(
        { tracks: music.tracks, updatedAt: firebase.firestore.FieldValue.serverTimestamp() },
        { merge: true }
      ).catch(() => {});
    }
  }

  function stopPlaybackCleanly() {
    music.isPlaying = false;
    music.pendingVideoId = "";
    if (music.player && music.playerReady) {
      try { music.player.stopVideo(); } catch (e) {}
    }
  }

  function subscribeFirestoreTracks() {
    if (typeof db === "undefined" || !db) return;
    if (music.unsubFirestore) music.unsubFirestore();
    music.unsubFirestore = db.collection("settings").doc("musicPlaylist").onSnapshot(
      (doc) => {
        if (!doc.exists || !doc.data() || !Array.isArray(doc.data().tracks)) return;

        const prevTrackId = music.tracks[music.currentIndex]?.videoId || "";
        music.tracks = doc.data().tracks;
        try { localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(music.tracks)); } catch (e) {}

        // Nếu máy khác xóa sạch danh sách -> dừng phát ngay lập tức
        if (music.tracks.length === 0) {
          music.currentIndex = 0;
          stopPlaybackCleanly();
          renderMusicUI();
          return;
        }

        // Giữ đúng vị trí bài đang nghe nếu còn trong danh sách, hoặc dừng nếu đúng bài đang phát bị xóa
        if (prevTrackId) {
          const newIdx = music.tracks.findIndex((t) => t.videoId === prevTrackId);
          if (newIdx >= 0) {
            music.currentIndex = newIdx;
          } else {
            music.currentIndex = Math.min(music.currentIndex, music.tracks.length - 1);
            if (music.isPlaying) stopPlaybackCleanly();
          }
        } else if (music.currentIndex >= music.tracks.length) {
          music.currentIndex = 0;
        }

        renderMusicUI();
        if (!music.player) {
          preloadYouTubeAPI(false);
        } else if (music.playerReady && !music.isPlaying) {
          try {
            const curId = music.player.getVideoData ? music.player.getVideoData().video_id : "";
            if (!curId || !music.tracks.some((t) => t.videoId === curId)) {
              music.player.cueVideoById(music.tracks[music.currentIndex].videoId);
            }
          } catch (e) {}
        }
      },
      () => {}
    );
  }

  function preloadYouTubeAPI(autoPlayOnReady = false) {
    if (music.playerReady && music.player) return;
    if (autoPlayOnReady && music.tracks[music.currentIndex]) {
      music.pendingVideoId = music.tracks[music.currentIndex].videoId;
    }

    if (window.YT && window.YT.Player) {
      createYTPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") { try { prevReady(); } catch (e) {} }
      createYTPlayer();
    };

    if (!music.ytApiLoading) {
      music.ytApiLoading = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  }

  function createYTPlayer() {
    if (music.player || music.tracks.length === 0) return;
    const box = document.getElementById("ym-player-box");
    if (box) {
      box.classList.remove("is-empty");
      box.innerHTML = `<div id="decor-yt-player"></div>`;
    }

    const firstId = music.pendingVideoId || music.tracks[music.currentIndex]?.videoId || "";
    const playerVars = {
      autoplay: 0,
      controls: 1,
      playsinline: 1,
      rel: 0,
      modestbranding: 1
    };
    if (window.location && /^https?:/i.test(window.location.origin || "")) {
      playerVars.origin = window.location.origin;
    }

    music.player = new window.YT.Player("decor-yt-player", {
      width: "100%",
      height: "158",
      videoId: firstId,
      playerVars,
      events: {
        onReady: () => {
          music.playerReady = true;
          try { music.player.setVolume(music.volume); } catch (e) {}
          if (music.pendingVideoId) {
            const vid = music.pendingVideoId;
            music.pendingVideoId = "";
            try { music.player.loadVideoById(vid); } catch (e) {}
          }
          renderMusicUI();
        },
        onStateChange: (ev) => {
          const YTState = window.YT.PlayerState;
          if (ev.data === YTState.PLAYING) {
            music.isPlaying = true;
            music.consecutiveErrors = 0;
            try {
              const info = music.player.getVideoData();
              const cur = music.tracks[music.currentIndex];
              if (cur && info && info.title && (!cur.title || cur.title.startsWith("Bài hát YouTube"))) {
                cur.title = info.title;
                saveTracksEverywhere();
              }
            } catch (e) {}
            renderMusicUI();
          } else if (ev.data === YTState.PAUSED || ev.data === YTState.CUED) {
            music.isPlaying = false;
            renderMusicUI();
          } else if (ev.data === YTState.ENDED) {
            if (music.tracks.length === 0) {
              stopPlaybackCleanly();
              renderMusicUI();
            } else if (music.loopOne) {
              playTrackAt(music.currentIndex);
            } else if (music.tracks.length > 1) {
              playTrackAt((music.currentIndex + 1) % music.tracks.length);
            } else {
              playTrackAt(0);
            }
          }
        },
        onError: (ev) => {
          music.isPlaying = false;
          music.consecutiveErrors += 1;
          const code = ev && ev.data;
          if (code === 101 || code === 150 || code === 153) {
            notify("Video YouTube này chủ kênh chặn phát nhúng — hãy đổi sang link bản Lyrics / Lofi / Cover nhé!", "error");
          } else {
            notify("Không phát được bài YouTube này (link hỏng hoặc bị ẩn).", "error");
          }
          renderMusicUI();
          if (music.tracks.length > 1 && music.consecutiveErrors < music.tracks.length) {
            setTimeout(() => playTrackAt((music.currentIndex + 1) % music.tracks.length), 700);
          }
        }
      }
    });
  }

  function openMusicPanel(open) {
    state.musicOpen = open;
    const panel = document.getElementById("decor-music-panel");
    if (panel) panel.classList.toggle("is-closed", !open);
    if (open && music.tracks.length > 0 && !music.player) {
      preloadYouTubeAPI(false);
    }
  }

  function playTrackAt(idx) {
    if (music.tracks.length === 0) {
      openMusicPanel(true);
      document.getElementById("ym-url-input")?.focus();
      notify("Hãy dán ít nhất 1 link YouTube vào danh sách nhạc trước nhé! 🎵", "info");
      return;
    }

    music.currentIndex = ((idx % music.tracks.length) + music.tracks.length) % music.tracks.length;
    const track = music.tracks[music.currentIndex];
    if (!track) return;

    renderMusicUI();

    if (music.playerReady && music.player) {
      try {
        music.player.setVolume(music.volume);
        music.player.loadVideoById(track.videoId);
        music.player.playVideo();
      } catch (e) {}
    } else {
      music.pendingVideoId = track.videoId;
      preloadYouTubeAPI(true);
    }
  }

  function togglePlayPause() {
    if (music.tracks.length === 0) {
      openMusicPanel(true);
      document.getElementById("ym-url-input")?.focus();
      notify("Dán 1 link YouTube vào đây để bắt đầu phát nhạc nhé! 🎵", "info");
      return;
    }

    if (music.isPlaying && music.player && music.playerReady) {
      try { music.player.pauseVideo(); } catch (e) {}
      music.isPlaying = false;
      renderMusicUI();
      return;
    }

    if (music.player && music.playerReady) {
      try {
        const curData = music.player.getVideoData ? music.player.getVideoData() : null;
        const target = music.tracks[music.currentIndex];
        music.player.setVolume(music.volume);
        if (curData && curData.video_id === target.videoId) {
          music.player.playVideo();
        } else {
          music.player.loadVideoById(target.videoId);
        }
      } catch (e) {
        playTrackAt(music.currentIndex);
      }
    } else {
      playTrackAt(music.currentIndex);
    }
  }

  function renderMusicUI() {
    const pill = document.getElementById("ym-toggle-pill");
    const pillText = document.getElementById("ym-pill-text");
    const statusEl = document.getElementById("ym-now-status");
    const titleEl = document.getElementById("ym-now-title");
    const openYtEl = document.getElementById("ym-open-yt");
    const playBtn = document.getElementById("ym-play-btn");
    const loopBtn = document.getElementById("ym-loop-btn");
    const volSlider = document.getElementById("ym-volume");
    const listEl = document.getElementById("ym-list");
    const playerBox = document.getElementById("ym-player-box");

    const cur = music.tracks[music.currentIndex] || null;

    if (playerBox && !cur && !music.player) {
      playerBox.classList.add("is-empty");
    }

    if (pill) pill.classList.toggle("is-playing", music.isPlaying);
    if (pillText) {
      pillText.textContent = music.isPlaying
        ? (cur && cur.title ? cur.title.slice(0, 12) + (cur.title.length > 12 ? "…" : "") : "Đang phát")
        : "Nhạc";
    }
    if (statusEl) {
      statusEl.textContent = !cur
        ? "Chưa có bài nhạc nào"
        : music.isPlaying
          ? "Đang phát từ YouTube"
          : "Nhấn ▶ để phát (hoặc chạm khung video)";
    }
    if (titleEl) {
      titleEl.textContent = cur ? cur.title || "Bài hát YouTube" : "Dán link YouTube bên dưới để thêm";
    }
    if (openYtEl) {
      if (cur && cur.url) {
        openYtEl.href = cur.url;
        openYtEl.classList.remove("hidden");
      } else {
        openYtEl.classList.add("hidden");
      }
    }
    if (playBtn) {
      playBtn.innerHTML = `<i class="fa-solid ${music.isPlaying ? "fa-pause" : "fa-play"}"></i>`;
    }
    if (loopBtn) loopBtn.classList.toggle("is-on", music.loopOne);
    if (volSlider && document.activeElement !== volSlider) volSlider.value = String(music.volume);

    if (!listEl) return;
    if (music.tracks.length === 0) {
      listEl.innerHTML = `<div class="ym-note" style="text-align:center;padding:6px 4px;">Danh sách trống — dán link YouTube bên dưới để lưu nhạc chung của hai đứa 🎵</div>`;
      return;
    }

    listEl.innerHTML = music.tracks
      .map((tr, i) => {
        const isAct = i === music.currentIndex;
        return `
          <div class="ym-item ${isAct ? "active" : ""}" data-ym-play="${i}">
            <span style="font-size:0.78rem;color:#1d84ec;">${isAct && music.isPlaying ? "🔊" : "🎵"}</span>
            <span class="ym-item-title" title="${escHtml(tr.title)}">${escHtml(tr.title)}</span>
            <button type="button" class="ym-item-del" data-ym-del="${i}" title="Xóa bài này">✕</button>
          </div>
        `;
      })
      .join("");
  }

  // =========================================================
  // 5. ĐỔI CHẾ ĐỘ & GẮN SỰ KIỆN
  // =========================================================

  function applyDecorTheme(themeId, save = true) {
    const valid = THEMES[themeId] ? themeId : "noel";
    state.theme = valid;
    if (save) { try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (e) {} }

    document.getElementById("decor-garland")?.classList.toggle("hidden", valid !== "noel");
    document.getElementById("decor-tree-wrap")?.classList.toggle("hidden", valid !== "noel" || state.treeHidden);
    const pillText = document.getElementById("decor-pill-text");
    if (pillText) pillText.textContent = `${THEMES[valid].icon} ${THEMES[valid].label}`;

    document.querySelectorAll("[data-decor-set]").forEach((btn) => {
      const isAct = btn.dataset.decorSet === valid;
      btn.classList.toggle("active", isAct);
      const chk = btn.querySelector(".decor-check");
      if (chk) chk.textContent = isAct ? "✓" : "";
    });

    if (valid === "off") stopLoop();
    else { resetParticles(); startLoop(); }
  }

  function triggerTreeMagic() {
    const btn = document.getElementById("decor-tree-btn");
    const speech = document.getElementById("decor-speech");
    if (!btn) return;
    btn.classList.remove("is-bouncing");
    void btn.offsetWidth;
    btn.classList.add("is-bouncing");

    const rect = btn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width * 0.5, rect.top + 14, "sparkle", 14);

    if (speech) {
      speech.textContent = TREE_MESSAGES[state.msgIndex % TREE_MESSAGES.length];
      state.msgIndex += 1;
      speech.classList.remove("hidden");
      clearTimeout(state.msgTimer);
      state.msgTimer = setTimeout(() => speech.classList.add("hidden"), 4000);
    }
  }

  function bindAllEvents() {
    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    let lastClientX = null;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (state.theme === "off") return;
        if (lastClientX !== null) {
          state.windTarget = Math.max(-1.3, Math.min(1.3, (e.clientX - lastClientX) * 0.035));
        }
        lastClientX = e.clientX;
      },
      { passive: true }
    );

    document.getElementById("decor-dock")?.addEventListener("click", (e) => e.stopPropagation());

    document.addEventListener("click", (e) => {
      if (state.menuOpen) {
        state.menuOpen = false;
        document.getElementById("decor-menu")?.classList.add("hidden");
      }
      if (state.musicOpen) {
        openMusicPanel(false);
      }

      if (state.theme === "off") return;
      const x = e.clientX, y = e.clientY;

      if (state.theme === "ocean") {
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          if (Math.hypot(p.x - x, p.y - y) <= p.r + 16) {
            spawnBurst(p.x, p.y, "bubblePop", 10);
            state.particles[i] = createParticle("ocean", false);
            return;
          }
        }
      }

      if (e.target && e.target.closest && !e.target.closest("button, a, input, textarea, select, label")) {
        if (state.theme === "tet") spawnBurst(x, y, "firework", 14);
        else if (state.theme === "noel") spawnBurst(x, y, "sparkle", 7);
      }
    });

    document.getElementById("decor-tree-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerTreeMagic();
    });

    document.getElementById("decor-tree-hide")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.treeHidden = true;
      document.getElementById("decor-tree-wrap")?.classList.add("hidden");
      notify("Đã tạm ẩn cây thông (chọn lại Giáng sinh ở góc trái để hiện lại).", "info");
    });

    document.getElementById("decor-toggle-pill")?.addEventListener("click", () => {
      openMusicPanel(false);
      state.menuOpen = !state.menuOpen;
      document.getElementById("decor-menu")?.classList.toggle("hidden", !state.menuOpen);
    });

    document.getElementById("decor-menu")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-decor-set]");
      if (!btn) return;
      state.treeHidden = false;
      applyDecorTheme(btn.dataset.decorSet, true);
      state.menuOpen = false;
      document.getElementById("decor-menu")?.classList.add("hidden");
    });

    document.getElementById("ym-toggle-pill")?.addEventListener("click", () => {
      state.menuOpen = false;
      document.getElementById("decor-menu")?.classList.add("hidden");
      openMusicPanel(!state.musicOpen);
    });

    document.getElementById("ym-close-btn")?.addEventListener("click", () => openMusicPanel(false));
    document.getElementById("ym-play-btn")?.addEventListener("click", togglePlayPause);
    document.getElementById("ym-prev-btn")?.addEventListener("click", () => playTrackAt(music.currentIndex - 1));
    document.getElementById("ym-next-btn")?.addEventListener("click", () => playTrackAt(music.currentIndex + 1));

    document.getElementById("ym-loop-btn")?.addEventListener("click", () => {
      music.loopOne = !music.loopOne;
      renderMusicUI();
      notify(music.loopOne ? "Đang bật lặp lại 1 bài 🔁" : "Đang phát lần lượt danh sách 🎵", "info");
    });

    document.getElementById("ym-volume")?.addEventListener("input", (e) => {
      music.volume = Number(e.target.value);
      try { localStorage.setItem(VOLUME_STORAGE_KEY, String(music.volume)); } catch (err) {}
      if (music.player && music.playerReady) {
        try { music.player.setVolume(music.volume); } catch (err) {}
      }
    });

    document.getElementById("ym-list")?.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-ym-del]");
      if (delBtn) {
        const idx = Number(delBtn.dataset.ymDel);
        const wasCurrent = idx === music.currentIndex;
        music.tracks.splice(idx, 1);
        if (music.tracks.length === 0) {
          music.currentIndex = 0;
          stopPlaybackCleanly();
        } else if (wasCurrent) {
          music.currentIndex = idx % music.tracks.length;
          if (music.isPlaying) playTrackAt(music.currentIndex);
        } else if (idx < music.currentIndex) {
          music.currentIndex -= 1;
        }
        saveTracksEverywhere();
        renderMusicUI();
        return;
      }

      const row = e.target.closest("[data-ym-play]");
      if (row) playTrackAt(Number(row.dataset.ymPlay));
    });

    document.getElementById("ym-add-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const urlEl = document.getElementById("ym-url-input");
      const titleEl = document.getElementById("ym-title-input");
      const videoId = extractYouTubeId(urlEl.value);

      if (!videoId) {
        notify("Link YouTube chưa hợp lệ (hãy copy link dạng youtube.com/watch?v=... hoặc youtu.be/...).", "error");
        return;
      }

      const customTitle = (titleEl.value || "").trim() || `Bài hát YouTube #${music.tracks.length + 1}`;
      music.tracks.push({
        videoId,
        title: customTitle,
        url: `https://www.youtube.com/watch?v=${videoId}`
      });

      urlEl.value = "";
      titleEl.value = "";
      saveTracksEverywhere();
      notify(`Đã thêm "${customTitle}" vào danh sách nhạc! 🎵`, "success");
      playTrackAt(music.tracks.length - 1);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectDecorStyles();
    mountDecorDOM();
    resizeCanvas();
    loadLocalTracks();
    bindAllEvents();
    renderMusicUI();

    if (music.tracks.length > 0) {
      preloadYouTubeAPI(false);
    }

    let savedTheme = "noel";
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored && THEMES[stored]) savedTheme = stored;
    } catch (e) {}
    applyDecorTheme(savedTheme, false);

    if (typeof auth !== "undefined" && auth) {
      auth.onAuthStateChanged((user) => {
        if (user) {
          subscribeFirestoreTracks();
        } else if (music.unsubFirestore) {
          music.unsubFirestore();
          music.unsubFirestore = null;
        }
      });
    }
  });
})();
