// =========================================================
// TRANG TRÍ DỊU NHẸ & TRÌNH PHÁT NHẠC YOUTUBE (decorations.js v2)
// - Hiệu ứng chậm rãi, mật độ thưa và dịu mắt hơn bản v1
// - 4 chế độ: Giáng sinh · Biển xanh · Tết rực rỡ · Tắt hiệu ứng
// - Trình phát nhạc trực tiếp từ link YouTube, đồng bộ playlist chung trên Firestore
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
    volume: 65,
    player: null,
    playerReady: false,
    pendingPlay: false,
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
  // 1. NẠP CSS (ĐÈN BLINK CHẬM DỊU + CÂY THÔNG + DOCK NHẠC YOUTUBE)
  // =========================================================

  function injectDecorStyles() {
    if (document.getElementById("decor-v2-styles")) return;
    const style = document.createElement("style");
    style.id = "decor-v2-styles";
    style.textContent = `
      #decor-canvas {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none !important;
        z-index: 800;
      }

      /* Dây đèn LED nhấp nháy chậm rãi, dịu mắt */
      #decor-garland {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 32px;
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
        height: 21px;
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

      .decor-bulb:nth-child(4n + 1) {
        background: #fb7185;
        box-shadow: 0 0 8px 2px rgba(251, 113, 133, 0.55);
        animation-delay: 0s, 0.3s;
      }
      .decor-bulb:nth-child(4n + 2) {
        background: #fde047;
        box-shadow: 0 0 8px 2px rgba(253, 224, 71, 0.58);
        animation-delay: 0.95s, 1.4s;
      }
      .decor-bulb:nth-child(4n + 3) {
        background: #5eead4;
        box-shadow: 0 0 8px 2px rgba(94, 234, 212, 0.52);
        animation-delay: 1.9s, 2.5s;
      }
      .decor-bulb:nth-child(4n + 4) {
        background: #60a5fa;
        box-shadow: 0 0 8px 2px rgba(96, 165, 250, 0.6);
        animation-delay: 2.85s, 0.9s;
      }

      @keyframes decorBlinkSoft {
        0%, 100% { opacity: 0.92; filter: brightness(1.08); }
        50% { opacity: 0.45; filter: brightness(0.85); }
      }

      @keyframes decorSwaySoft {
        0%, 100% { transform: rotate(-2.5deg); }
        50% { transform: rotate(2.5deg); }
      }

      /* Cây thông Noel góc dưới phải */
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
        opacity: 0.7;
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

      /* Dock góc dưới bên trái: Hiệu ứng + Nhạc YouTube */
      #decor-dock {
        position: fixed;
        left: 14px;
        bottom: 14px;
        z-index: 820;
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
      }

      .decor-pill-btn:hover { border-color: #4aa3f7; transform: translateY(-1px); }

      .decor-pill-btn.is-playing {
        background: linear-gradient(135deg, #1d84ec 0%, #48a7ff 100%);
        border-color: #176fd0;
        color: #ffffff;
        box-shadow: 0 6px 18px rgba(29, 132, 236, 0.28);
      }

      .decor-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 11px;
      }

      .decor-eq span {
        width: 2.5px;
        background: currentColor;
        border-radius: 2px;
        height: 4px;
      }

      .decor-pill-btn.is-playing .decor-eq span:nth-child(1) { animation: eqBar 0.9s ease-in-out infinite; }
      .decor-pill-btn.is-playing .decor-eq span:nth-child(2) { animation: eqBar 0.9s ease-in-out 0.25s infinite; }
      .decor-pill-btn.is-playing .decor-eq span:nth-child(3) { animation: eqBar 0.9s ease-in-out 0.5s infinite; }

      @keyframes eqBar {
        0%, 100% { height: 4px; }
        50% { height: 11px; }
      }

      .decor-popover {
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(12px);
        border: 1.5px solid #cde5fd;
        border-radius: 16px;
        padding: 10px;
        box-shadow: 0 14px 32px rgba(15, 47, 84, 0.18);
        animation: decorPopIn 0.18s ease;
      }

      .decor-popover.hidden { display: none !important; }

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
        transition: background 0.15s ease;
      }

      .decor-opt-btn:hover { background: #edf6ff; }
      .decor-opt-btn.active {
        background: linear-gradient(135deg, #1d84ec, #48a7ff);
        color: #ffffff;
      }

      /* Bảng điều khiển nhạc YouTube */
      #decor-music-panel {
        width: 320px;
        max-width: calc(100vw - 24px);
        padding: 13px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .ym-now {
        background: linear-gradient(135deg, #eef7ff 0%, #f8fbff 100%);
        border: 1px solid #d5e8fc;
        border-radius: 12px;
        padding: 10px 12px;
      }

      .ym-now-label {
        font-size: 0.71rem;
        font-weight: 800;
        color: #1b70c7;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 3px;
      }

      .ym-now-title {
        font-family: 'Quicksand', sans-serif;
        font-size: 0.92rem;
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
        margin-top: 9px;
      }

      .ym-ctrl-group {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .ym-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid #cde5fd;
        background: #ffffff;
        color: #14569e;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.85rem;
        transition: all 0.15s ease;
      }

      .ym-btn:hover { background: #e8f4ff; }

      .ym-btn.play-main {
        width: 38px;
        height: 38px;
        background: linear-gradient(135deg, #1d84ec, #48a7ff);
        border-color: #176fd0;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(29, 132, 236, 0.25);
      }

      .ym-btn.is-on {
        background: #1d84ec;
        border-color: #1d84ec;
        color: #ffffff;
      }

      .ym-vol-wrap {
        display: flex;
        align-items: center;
        gap: 5px;
        color: #4b6b8c;
        font-size: 0.78rem;
      }

      #ym-volume {
        width: 72px;
        accent-color: #1d84ec;
        cursor: pointer;
      }

      .ym-list {
        max-height: 165px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-right: 2px;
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
        transition: all 0.14s ease;
      }

      .ym-item:hover { background: #edf6ff; border-color: #b7dafc; }

      .ym-item.active {
        background: #e6f2ff;
        border-color: #5caaf7;
      }

      .ym-item-title {
        flex: 1;
        min-width: 0;
        font-size: 0.82rem;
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

      .ym-add-form input:focus {
        outline: none;
        border-color: #2b8cee;
        background: #ffffff;
      }

      .ym-add-row {
        display: flex;
        gap: 6px;
      }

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

      .ym-add-btn:hover { background: #146cc7; }

      .ym-note {
        font-size: 0.72rem;
        color: #64748b;
        line-height: 1.38;
      }

      /* Khung phát YouTube ẩn nhỏ xíu nhưng luôn render để không bị ngắt nhạc */
      #decor-yt-host {
        position: fixed;
        left: 0;
        bottom: 0;
        width: 1px;
        height: 1px;
        opacity: 0.01;
        overflow: hidden;
        pointer-events: none;
        z-index: -1;
      }

      @media (max-width: 640px) {
        #decor-tree-btn { width: 68px; height: 84px; }
        #decor-tree-wrap { right: 10px; bottom: 12px; }
        #decor-dock { left: 10px; bottom: 12px; }
        .decor-pill-btn { padding: 6px 10px; font-size: 0.75rem; }
        .decor-speech { max-width: 195px; font-size: 0.76rem; }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. DỰNG GIAO DIỆN (CANVAS + ĐÈN + CÂY THÔNG + DOCK NHẠC)
  // =========================================================

  function mountDecorDOM() {
    if (document.getElementById("decor-canvas")) return;

    canvas = document.createElement("canvas");
    canvas.id = "decor-canvas";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");

    // Giảm số bóng đèn xuống cho thoáng và tinh tế
    const garland = document.createElement("div");
    garland.id = "decor-garland";
    garland.setAttribute("aria-hidden", "true");
    const bulbCount = window.innerWidth < 640 ? 9 : 16;
    garland.innerHTML =
      `<div class="decor-wire"></div>` +
      Array.from({ length: bulbCount }, () => `<span class="decor-bulb"></span>`).join("");
    document.body.appendChild(garland);

    // Cây thông Noel góc dưới phải
    const treeWrap = document.createElement("div");
    treeWrap.id = "decor-tree-wrap";
    treeWrap.innerHTML = `
      <div id="decor-speech" class="decor-speech hidden"></div>
      <div class="decor-tree-box">
        <button type="button" id="decor-tree-hide" title="Tạm ẩn cây thông (giữ tuyết rơi)">×</button>
        <button type="button" id="decor-tree-btn" title="Bấm vào cây thông Noel!">
          <svg viewBox="0 0 120 146" width="100%" height="100%" aria-hidden="true">
            <defs>
              <linearGradient id="pineTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/>
              </linearGradient>
              <linearGradient id="pineMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/>
              </linearGradient>
              <linearGradient id="pineBot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#065f46"/>
              </linearGradient>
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

    // Dock góc dưới trái (Chuyển hiệu ứng + Trình phát nhạc YouTube)
    const dock = document.createElement("div");
    dock.id = "decor-dock";
    dock.innerHTML = `
      <!-- Menu đổi hiệu ứng -->
      <div id="decor-menu" class="decor-popover hidden" role="menu">
        <div class="decor-menu-title">Trang trí web (dịu nhẹ)</div>
        ${Object.values(THEMES)
          .map(
            (t) => `
              <button type="button" class="decor-opt-btn" data-decor-set="${t.id}">
                <span>${t.icon} ${t.label}</span>
                <span class="decor-check"></span>
              </button>
            `
          )
          .join("")}
      </div>

      <!-- Bảng điều khiển nhạc YouTube -->
      <div id="decor-music-panel" class="decor-popover hidden">
        <div class="decor-menu-title" style="padding:0 2px;">
          <span>🎵 Nhạc nền YouTube của hai đứa</span>
          <button type="button" id="ym-close-btn" style="border:none;background:transparent;cursor:pointer;font-size:0.95rem;color:#64748b;">✕</button>
        </div>

        <div class="ym-now">
          <div class="ym-now-label" id="ym-now-status">Sẵn sàng phát nhạc</div>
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
              <input type="range" id="ym-volume" min="0" max="100" value="65" aria-label="Âm lượng">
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
          <div class="ym-note">Mẹo: Nếu MV gốc bị chặn phát ngoài YouTube, hãy dùng link bản Lyrics / Lofi / Cover nhé.</div>
        </form>
      </div>

      <!-- Thanh 2 nút gọn góc dưới trái -->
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

    // Khung chứa YouTube IFrame Player
    const ytHost = document.createElement("div");
    ytHost.id = "decor-yt-host";
    ytHost.innerHTML = `<div id="decor-yt-player"></div>`;
    document.body.appendChild(ytHost);
  }

  // =========================================================
  // 3. HOẠT ẢNH CANVAS (CHẬM RÃI, THƯA VÀ DỊU MẮT)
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
      const r = 1.4 + Math.random() * 2.8;
      return {
        kind: "snow",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -12 - Math.random() * 45,
        r,
        // Rơi chậm và dịu hơn ~45% so với bản v1
        vy: 0.25 + r * 0.14 + Math.random() * 0.18,
        swayAmp: 0.18 + Math.random() * 0.4,
        swaySpeed: 0.006 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.42 + Math.random() * 0.38,
        crystal: r > 3.2 && Math.random() > 0.55
      };
    }

    if (theme === "ocean") {
      const r = 8 + Math.random() * 15;
      return {
        kind: "bubble",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + r + Math.random() * 70,
        r,
        vy: -(0.24 + Math.random() * 0.45),
        swayAmp: 0.2 + Math.random() * 0.38,
        swaySpeed: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.28
      };
    }

    if (theme === "tet") {
      const isApricot = Math.random() > 0.45;
      return {
        kind: "petal",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -16 - Math.random() * 50,
        size: 4.5 + Math.random() * 4.8,
        vy: 0.38 + Math.random() * 0.48,
        vx: -0.18 + Math.random() * 0.36,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        color: isApricot ? "#fbbf24" : "#fb7185",
        alpha: 0.62 + Math.random() * 0.28
      };
    }

    return null;
  }

  function resetParticles() {
    state.particles = [];
    state.bursts = [];
    if (state.theme === "off") return;

    const isMobile = (state.width || window.innerWidth) < 640;
    // Giảm số lượng hạt ~50% để màn hình thoáng và sang hơn
    const count =
      state.theme === "noel"
        ? isMobile ? 16 : 28
        : state.theme === "ocean"
          ? isMobile ? 8 : 13
          : isMobile ? 11 : 19;

    for (let i = 0; i < count; i++) {
      const p = createParticle(state.theme, true);
      if (p) state.particles.push(p);
    }
  }

  function spawnBurst(x, y, mode = "sparkle", amount = 12) {
    const palettes = {
      sparkle: ["#fde047", "#ffffff", "#7dd3fc", "#fb7185", "#5eead4"],
      bubblePop: ["#bae6fd", "#38bdf8", "#ffffff", "#60a5fa"],
      firework: ["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#34d399"]
    };
    const colors = palettes[mode] || palettes.sparkle;

    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = (mode === "firework" ? 1.6 : 1.1) + Math.random() * 2.1;
      state.bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === "sparkle" ? 0.8 : 0.3),
        r: 1.8 + Math.random() * 2.2,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.02 + Math.random() * 0.016,
        gravity: mode === "bubblePop" ? 0.03 : 0.045,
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
    if (!ctx || state.theme === "off") {
      state.rafId = null;
      return;
    }

    ctx.clearRect(0, 0, state.width, state.height);

    state.windCurrent += (state.windTarget - state.windCurrent) * 0.04;
    state.windTarget *= 0.95;

    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];

      if (p.kind === "snow") {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp + state.windCurrent * (p.r * 0.22);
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
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45 + state.windCurrent * 0.5;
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
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.vx *= 0.985;
      b.life -= b.decay;
      if (b.life <= 0) { state.bursts.splice(i, 1); continue; }

      if (b.star) {
        drawStarShape(b.x, b.y, b.r * 1.4, b.color, b.life);
      } else {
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
  // 4. TRÌNH PHÁT NHẠC YOUTUBE (IFRAME API + ĐỒNG BỘ FIRESTORE)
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
    try {
      localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(music.tracks));
    } catch (e) {}

    if (typeof auth !== "undefined" && auth && auth.currentUser && typeof db !== "undefined" && db) {
      db.collection("settings")
        .doc("musicPlaylist")
        .set(
          {
            tracks: music.tracks,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        )
        .catch(() => {});
    }
  }

  function subscribeFirestoreTracks() {
    if (typeof db === "undefined" || !db) return;
    if (music.unsubFirestore) music.unsubFirestore();
    music.unsubFirestore = db
      .collection("settings")
      .doc("musicPlaylist")
      .onSnapshot(
        (doc) => {
          if (doc.exists && doc.data() && Array.isArray(doc.data().tracks)) {
            music.tracks = doc.data().tracks;
            try { localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(music.tracks)); } catch (e) {}
            if (music.currentIndex >= music.tracks.length) music.currentIndex = 0;
            renderMusicUI();
          }
        },
        () => {}
      );
  }

  function ensureYouTubePlayer(callback) {
    if (music.playerReady && music.player) {
      if (callback) callback();
      return;
    }

    if (window.YT && window.YT.Player) {
      createYTPlayer(callback);
      return;
    }

    music.pendingPlay = true;
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") {
        try { prevReady(); } catch (e) {}
      }
      createYTPlayer(callback);
    };

    if (!music.ytApiLoading) {
      music.ytApiLoading = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  }

  function createYTPlayer(callback) {
    if (music.player) {
      if (music.playerReady && callback) callback();
      return;
    }

    const firstId = music.tracks[music.currentIndex]?.videoId || "";
    music.player = new window.YT.Player("decor-yt-player", {
      width: "1",
      height: "1",
      videoId: firstId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: () => {
          music.playerReady = true;
          try { music.player.setVolume(music.volume); } catch (e) {}
          if (callback) callback();
          else if (music.pendingPlay) {
            music.pendingPlay = false;
            playTrackAt(music.currentIndex);
          }
        },
        onStateChange: (ev) => {
          const YTState = window.YT.PlayerState;
          if (ev.data === YTState.PLAYING) {
            music.isPlaying = true;
            music.consecutiveErrors = 0;
            // Tự cập nhật tên bài thật từ YouTube nếu người dùng chưa đặt tên
            try {
              const info = music.player.getVideoData();
              const cur = music.tracks[music.currentIndex];
              if (cur && info && info.title && (!cur.title || cur.title.startsWith("Bài hát YouTube"))) {
                cur.title = info.title;
                saveTracksEverywhere();
              }
            } catch (e) {}
            renderMusicUI();
          } else if (ev.data === YTState.PAUSED) {
            music.isPlaying = false;
            renderMusicUI();
          } else if (ev.data === YTState.ENDED) {
            if (music.loopOne) {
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
          if (code === 101 || code === 150) {
            notify("Video YouTube này chủ kênh tắt phát nhúng ngoài YouTube — hãy thử link bản Lyrics/Lofi/Cover nhé!", "error");
          } else {
            notify("Không phát được bài YouTube này (link hỏng hoặc video bị ẩn).", "error");
          }
          renderMusicUI();
          if (music.tracks.length > 1 && music.consecutiveErrors < music.tracks.length) {
            setTimeout(() => playTrackAt((music.currentIndex + 1) % music.tracks.length), 600);
          }
        }
      }
    });
  }

  function playTrackAt(idx) {
    if (music.tracks.length === 0) {
      notify("Hãy dán ít nhất 1 link YouTube vào danh sách nhạc trước nhé! 🎵", "info");
      return;
    }
    music.currentIndex = ((idx % music.tracks.length) + music.tracks.length) % music.tracks.length;
    const track = music.tracks[music.currentIndex];
    if (!track) return;

    renderMusicUI();
    ensureYouTubePlayer(() => {
      try {
        music.player.setVolume(music.volume);
        music.player.loadVideoById(track.videoId);
        music.player.playVideo();
      } catch (e) {}
    });
  }

  function togglePlayPause() {
    if (music.tracks.length === 0) {
      state.musicOpen = true;
      document.getElementById("decor-music-panel")?.classList.remove("hidden");
      document.getElementById("ym-url-input")?.focus();
      notify("Dán 1 link YouTube vào đây để bắt đầu phát nhạc nhé! 🎵", "info");
      return;
    }

    if (music.isPlaying && music.player && music.playerReady) {
      try { music.player.pauseVideo(); } catch (e) {}
      music.isPlaying = false;
      renderMusicUI();
    } else if (music.player && music.playerReady) {
      try {
        const curData = music.player.getVideoData ? music.player.getVideoData() : null;
        const target = music.tracks[music.currentIndex];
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
    const playBtn = document.getElementById("ym-play-btn");
    const loopBtn = document.getElementById("ym-loop-btn");
    const volSlider = document.getElementById("ym-volume");
    const listEl = document.getElementById("ym-list");

    const cur = music.tracks[music.currentIndex] || null;

    if (pill) pill.classList.toggle("is-playing", music.isPlaying);
    if (pillText) {
      pillText.textContent = music.isPlaying
        ? (cur && cur.title ? cur.title.slice(0, 14) + (cur.title.length > 14 ? "…" : "") : "Đang phát")
        : "Nhạc";
    }
    if (statusEl) {
      statusEl.textContent = !cur
        ? "Chưa có bài nhạc nào"
        : music.isPlaying
          ? "Đang phát từ YouTube"
          : "Đang tạm dừng";
    }
    if (titleEl) {
      titleEl.textContent = cur ? cur.title || `Bài hát YouTube` : "Dán link YouTube bên dưới để thêm";
    }
    if (playBtn) {
      playBtn.innerHTML = `<i class="fa-solid ${music.isPlaying ? "fa-pause" : "fa-play"}"></i>`;
    }
    if (loopBtn) {
      loopBtn.classList.toggle("is-on", music.loopOne);
    }
    if (volSlider && document.activeElement !== volSlider) {
      volSlider.value = String(music.volume);
    }

    if (!listEl) return;
    if (music.tracks.length === 0) {
      listEl.innerHTML = `<div class="ym-note" style="text-align:center;padding:8px 4px;">Danh sách trống — dán link YouTube bên dưới để lưu nhạc chung của hai đứa 🎵</div>`;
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
  // 5. ĐỔI CHẾ ĐỘ & GẮN SỰ KIỆN TƯƠNG TÁC
  // =========================================================

  function applyDecorTheme(themeId, save = true) {
    const valid = THEMES[themeId] ? themeId : "noel";
    state.theme = valid;

    if (save) {
      try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (e) {}
    }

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
    else {
      resetParticles();
      startLoop();
    }
  }

  function triggerTreeMagic() {
    const btn = document.getElementById("decor-tree-btn");
    const speech = document.getElementById("decor-speech");
    if (!btn) return;

    btn.classList.remove("is-bouncing");
    void btn.offsetWidth;
    btn.classList.add("is-bouncing");

    const rect = btn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width * 0.5, rect.top + 16, "sparkle", 16);

    if (speech) {
      speech.textContent = TREE_MESSAGES[state.msgIndex % TREE_MESSAGES.length];
      state.msgIndex += 1;
      speech.classList.remove("hidden");
      clearTimeout(state.msgTimer);
      state.msgTimer = setTimeout(() => speech.classList.add("hidden"), 4200);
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
          const dx = e.clientX - lastClientX;
          state.windTarget = Math.max(-1.4, Math.min(1.4, dx * 0.04));
        }
        lastClientX = e.clientX;
      },
      { passive: true }
    );

    // Chặn sự kiện click trong Dock lan ra ngoài (tránh đụng cửa 5 lần bấm màn hình khóa)
    document.getElementById("decor-dock")?.addEventListener("click", (e) => e.stopPropagation());

    document.addEventListener("click", (e) => {
      // Đóng các menu đang mở nếu bấm ra ngoài
      if (state.menuOpen) {
        state.menuOpen = false;
        document.getElementById("decor-menu")?.classList.add("hidden");
      }
      if (state.musicOpen) {
        state.musicOpen = false;
        document.getElementById("decor-music-panel")?.classList.add("hidden");
      }

      if (state.theme === "off") return;
      const x = e.clientX;
      const y = e.clientY;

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
        if (state.theme === "tet") spawnBurst(x, y, "firework", 16);
        else if (state.theme === "noel") spawnBurst(x, y, "sparkle", 8);
      }
    });

    // Cây thông Noel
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

    // Menu hiệu ứng
    document.getElementById("decor-toggle-pill")?.addEventListener("click", () => {
      state.musicOpen = false;
      document.getElementById("decor-music-panel")?.classList.add("hidden");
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

    // Bảng nhạc YouTube
    document.getElementById("ym-toggle-pill")?.addEventListener("click", () => {
      state.menuOpen = false;
      document.getElementById("decor-menu")?.classList.add("hidden");
      state.musicOpen = !state.musicOpen;
      document.getElementById("decor-music-panel")?.classList.toggle("hidden", !state.musicOpen);
    });

    document.getElementById("ym-close-btn")?.addEventListener("click", () => {
      state.musicOpen = false;
      document.getElementById("decor-music-panel")?.classList.add("hidden");
    });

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
          music.isPlaying = false;
          if (music.player && music.playerReady) {
            try { music.player.stopVideo(); } catch (err) {}
          }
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
      if (row) {
        playTrackAt(Number(row.dataset.ymPlay));
      }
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
