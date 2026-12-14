// =========================================================
// TRANG TRÍ & HIỆU ỨNG ĐỘNG TƯƠNG TÁC (decorations.js)
// - 4 chế độ: Giáng sinh (Noel) · Biển xanh (Bong bóng) · Tết (Hoa & Pháo hoa) · Tắt
// - Tự tối ưu hiệu năng cho điện thoại & tự tạm dừng khi ẩn tab
// - Không cản trở thao tác bấm nút hay cửa bí mật 5 lần bấm
// =========================================================

(() => {
  const STORAGE_KEY = "cx_hd_decor_theme";
  const THEMES = {
    noel: { id: "noel", label: "Giáng sinh", icon: "🎄" },
    ocean: { id: "ocean", label: "Biển xanh", icon: "🫧" },
    tet: { id: "tet", label: "Tết rực rỡ", icon: "🌸" },
    off: { id: "off", label: "Tắt hiệu ứng", icon: "✨" }
  };

  const TREE_MESSAGES = [
    "Giáng sinh thật ấm áp nhé Chân Xìn & Hỉu Dìa 💙🎄",
    "Tuyết rơi rồi, đi chơi nhớ mặc áo ấm nha Hỉu Dìa ❄️",
    "Sắp tới Noel 24/12 rồi — lên đồ đi dạo phố thôi! ✨",
    "Chúc hai đứa năm mới đi thêm thật nhiều chuyến đẹp 🌊",
    "Bấm tiếp vào cây thông để nhận thêm phép màu lấp lánh 🌟",
    "Chân Xìn ❤️ Hỉu Dìa — Mùa đông không lạnh 🧣💙"
  ];

  const state = {
    theme: "noel",
    menuOpen: false,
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

  let canvas = null;
  let ctx = null;

  // =========================================================
  // 1. NẠP CSS HIỆU ỨNG (ĐÈN BLINK, CÂY THÔNG, NÚT CHUYỂN CHẾ ĐỘ)
  // =========================================================

  function injectDecorStyles() {
    if (document.getElementById("decor-v1-styles")) return;
    const style = document.createElement("style");
    style.id = "decor-v1-styles";
    style.textContent = `
      /* Lớp Canvas nền: không bao giờ chặn click của người dùng */
      #decor-canvas {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none !important;
        z-index: 800;
      }

      /* Dây đèn LED nhấp nháy dọc mép trên (chế độ Noel) */
      #decor-garland {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 36px;
        pointer-events: none !important;
        z-index: 805;
        display: flex;
        justify-content: space-around;
        align-items: flex-start;
        overflow: hidden;
        padding: 0 8px;
      }

      #decor-garland.hidden {
        display: none !important;
      }

      .decor-wire {
        position: absolute;
        top: -12px;
        left: -10px;
        right: -10px;
        height: 22px;
        border-bottom: 2px solid rgba(15, 47, 84, 0.28);
        border-radius: 0 0 50% 50%;
      }

      .decor-bulb {
        position: relative;
        width: 11px;
        height: 16px;
        border-radius: 50% 50% 55% 55%;
        margin-top: 7px;
        transform-origin: top center;
        animation: decorBlink 1.8s ease-in-out infinite, decorSway 3.4s ease-in-out infinite;
      }

      .decor-bulb::before {
        content: "";
        position: absolute;
        top: -4px;
        left: 2px;
        width: 7px;
        height: 5px;
        border-radius: 2px;
        background: #1e3a5f;
      }

      .decor-bulb:nth-child(4n + 1) {
        background: #ff5c6c;
        box-shadow: 0 0 12px 3px rgba(255, 92, 108, 0.78);
        animation-delay: 0s, 0.2s;
      }
      .decor-bulb:nth-child(4n + 2) {
        background: #ffd166;
        box-shadow: 0 0 12px 3px rgba(255, 209, 102, 0.82);
        animation-delay: 0.45s, 0.7s;
      }
      .decor-bulb:nth-child(4n + 3) {
        background: #5eead4;
        box-shadow: 0 0 12px 3px rgba(94, 234, 212, 0.78);
        animation-delay: 0.9s, 1.1s;
      }
      .decor-bulb:nth-child(4n + 4) {
        background: #60a5fa;
        box-shadow: 0 0 12px 3px rgba(96, 165, 250, 0.85);
        animation-delay: 1.35s, 0.4s;
      }

      @keyframes decorBlink {
        0%, 100% { opacity: 1; filter: brightness(1.18); }
        50% { opacity: 0.35; filter: brightness(0.75); }
      }

      @keyframes decorSway {
        0%, 100% { transform: rotate(-4deg); }
        50% { transform: rotate(4deg); }
      }

      /* Cây thông Noel tương tác góc dưới bên phải */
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

      #decor-tree-wrap.hidden {
        display: none !important;
      }

      .decor-speech {
        max-width: 240px;
        padding: 9px 13px;
        border-radius: 14px 14px 4px 14px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid #bfe0ff;
        color: #103763;
        font-family: 'Nunito', sans-serif;
        font-size: 0.82rem;
        font-weight: 800;
        line-height: 1.4;
        box-shadow: 0 8px 22px rgba(20, 98, 184, 0.18);
        transform-origin: bottom right;
        animation: decorPopIn 0.25s cubic-bezier(0.22, 1.25, 0.36, 1);
      }

      .decor-speech.hidden {
        display: none !important;
      }

      @keyframes decorPopIn {
        from { opacity: 0; transform: scale(0.8) translateY(8px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }

      .decor-tree-box {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      #decor-tree-btn {
        border: none;
        background: transparent;
        padding: 0;
        cursor: pointer;
        width: 92px;
        height: 112px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 8px 14px rgba(15, 47, 84, 0.22));
        transition: transform 0.2s ease;
        -webkit-tap-highlight-color: transparent;
      }

      #decor-tree-btn:hover {
        transform: scale(1.06);
      }

      #decor-tree-btn.is-bouncing {
        animation: decorTreeBounce 0.55s cubic-bezier(0.25, 1.35, 0.5, 1);
      }

      @keyframes decorTreeBounce {
        0% { transform: scale(1) rotate(0deg); }
        25% { transform: scale(1.14, 0.92) rotate(-5deg); }
        55% { transform: scale(0.95, 1.08) rotate(4deg); }
        80% { transform: scale(1.03, 0.98) rotate(-2deg); }
        100% { transform: scale(1) rotate(0deg); }
      }

      #decor-tree-hide {
        position: absolute;
        top: -2px;
        right: -2px;
        width: 22px;
        height: 22px;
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

      #decor-tree-hide:hover {
        opacity: 1;
        background: #ef4444;
        border-color: #ef4444;
        color: #ffffff;
      }

      /* Nhấp nháy đèn trên cây thông SVG */
      .tree-star {
        transform-origin: 60px 16px;
        animation: starGlow 1.7s ease-in-out infinite;
      }
      .tree-orn-1 { animation: ornBlink 1.3s ease-in-out infinite; }
      .tree-orn-2 { animation: ornBlink 1.3s ease-in-out 0.4s infinite; }
      .tree-orn-3 { animation: ornBlink 1.3s ease-in-out 0.8s infinite; }

      @keyframes starGlow {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 0 6px #fde047); }
        50% { transform: scale(1.14); filter: drop-shadow(0 0 12px #facc15); }
      }

      @keyframes ornBlink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }

      /* Nút chuyển chế độ trang trí gọn ở góc dưới bên trái */
      #decor-switcher {
        position: fixed;
        left: 14px;
        bottom: 14px;
        z-index: 815;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        font-family: 'Nunito', sans-serif;
      }

      #decor-toggle-pill {
        border: 1.5px solid #cde5fd;
        background: rgba(255, 255, 255, 0.92);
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
        box-shadow: 0 6px 18px rgba(18, 62, 112, 0.14);
        transition: all 0.18s ease;
      }

      #decor-toggle-pill:hover {
        border-color: #4aa3f7;
        transform: translateY(-1px);
      }

      #decor-menu {
        background: rgba(255, 255, 255, 0.97);
        backdrop-filter: blur(10px);
        border: 1.5px solid #cde5fd;
        border-radius: 16px;
        padding: 8px;
        min-width: 178px;
        box-shadow: 0 12px 28px rgba(15, 47, 84, 0.18);
        display: flex;
        flex-direction: column;
        gap: 4px;
        animation: decorPopIn 0.18s ease;
      }

      #decor-menu.hidden {
        display: none !important;
      }

      .decor-menu-title {
        font-size: 0.72rem;
        font-weight: 800;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        padding: 3px 8px 5px;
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

      .decor-opt-btn:hover {
        background: #edf6ff;
      }

      .decor-opt-btn.active {
        background: linear-gradient(135deg, #1d84ec, #48a7ff);
        color: #ffffff;
      }

      @media (max-width: 640px) {
        #decor-tree-btn {
          width: 72px;
          height: 88px;
        }

        #decor-tree-wrap {
          right: 10px;
          bottom: 12px;
        }

        #decor-switcher {
          left: 10px;
          bottom: 12px;
        }

        #decor-toggle-pill {
          padding: 6px 11px;
          font-size: 0.76rem;
        }

        .decor-speech {
          max-width: 200px;
          font-size: 0.78rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================
  // 2. DỰNG CÁC THÀNH PHẦN GIAO DIỆN (CANVAS, ĐÈN, CÂY THÔNG, MENU)
  // =========================================================

  function mountDecorDOM() {
    if (document.getElementById("decor-canvas")) return;

    // 1. Canvas hiệu ứng toàn màn hình
    canvas = document.createElement("canvas");
    canvas.id = "decor-canvas";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");

    // 2. Dây đèn LED nhấp nháy dọc mép trên
    const garland = document.createElement("div");
    garland.id = "decor-garland";
    garland.setAttribute("aria-hidden", "true");
    const bulbCount = window.innerWidth < 640 ? 12 : 22;
    garland.innerHTML =
      `<div class="decor-wire"></div>` +
      Array.from({ length: bulbCount }, () => `<span class="decor-bulb"></span>`).join("");
    document.body.appendChild(garland);

    // 3. Cây thông Noel tương tác góc dưới phải
    const treeWrap = document.createElement("div");
    treeWrap.id = "decor-tree-wrap";
    treeWrap.innerHTML = `
      <div id="decor-speech" class="decor-speech hidden"></div>
      <div class="decor-tree-box">
        <button type="button" id="decor-tree-hide" title="Tạm ẩn cây thông (giữ tuyết rơi)">×</button>
        <button type="button" id="decor-tree-btn" title="Bấm vào cây thông Noel để xem phép màu!">
          <svg viewBox="0 0 120 146" width="100%" height="100%" aria-hidden="true">
            <defs>
              <linearGradient id="pineTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#34d399"/>
                <stop offset="100%" stop-color="#059669"/>
              </linearGradient>
              <linearGradient id="pineMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981"/>
                <stop offset="100%" stop-color="#047857"/>
              </linearGradient>
              <linearGradient id="pineBot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#059669"/>
                <stop offset="100%" stop-color="#065f46"/>
              </linearGradient>
            </defs>

            <!-- Bóng tuyết dưới gốc -->
            <ellipse cx="60" cy="136" rx="44" ry="7" fill="rgba(186, 230, 253, 0.72)"/>

            <!-- Thân cây -->
            <rect x="51" y="114" width="18" height="20" rx="4" fill="#8b5a2b"/>

            <!-- Tầng lá dưới -->
            <path d="M60 66 L104 118 Q60 126 16 118 Z" fill="url(#pineBot)"/>
            <!-- Tuyết phủ nhẹ tầng dưới -->
            <path d="M22 115 Q34 110 44 116 Q56 121 68 115 Q82 110 98 116 Q80 122 60 122 Q38 122 22 115 Z" fill="#e0f2fe" opacity="0.85"/>

            <!-- Tầng lá giữa -->
            <path d="M60 42 L95 88 Q60 95 25 88 Z" fill="url(#pineMid)"/>
            <path d="M30 85 Q42 81 54 86 Q68 90 88 85 Q74 91 60 91 Q44 91 30 85 Z" fill="#e0f2fe" opacity="0.85"/>

            <!-- Tầng lá trên -->
            <path d="M60 18 L85 58 Q60 64 35 58 Z" fill="url(#pineTop)"/>

            <!-- Dây kim tuyến uốn lượn -->
            <path d="M44 48 Q60 55 76 46" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <path d="M34 78 Q60 88 86 75" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <path d="M26 106 Q60 118 94 103" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 4"/>

            <!-- Đèn trang trí nhấp nháy -->
            <circle class="tree-orn-1" cx="53" cy="42" r="4" fill="#ff5c6c"/>
            <circle class="tree-orn-2" cx="69" cy="49" r="3.8" fill="#fde047"/>
            <circle class="tree-orn-3" cx="46" cy="68" r="4.2" fill="#38bdf8"/>
            <circle class="tree-orn-1" cx="64" cy="72" r="4.2" fill="#ff5c6c"/>
            <circle class="tree-orn-2" cx="78" cy="79" r="3.8" fill="#a7f3d0"/>
            <circle class="tree-orn-3" cx="38" cy="99" r="4.4" fill="#fde047"/>
            <circle class="tree-orn-1" cx="56" cy="96" r="4.4" fill="#60a5fa"/>
            <circle class="tree-orn-2" cx="74" cy="102" r="4.4" fill="#ff5c6c"/>
            <circle class="tree-orn-3" cx="87" cy="108" r="4" fill="#fde047"/>

            <!-- Hộp quà nhỏ dưới gốc -->
            <rect x="26" y="119" width="18" height="15" rx="3" fill="#2b8cee"/>
            <rect x="33.5" y="119" width="3" height="15" fill="#fde047"/>
            <rect x="26" y="125" width="18" height="3" fill="#fde047"/>

            <rect x="76" y="121" width="16" height="13" rx="3" fill="#fb7185"/>
            <rect x="82.5" y="121" width="3" height="13" fill="#ffffff"/>
            <rect x="76" y="126" width="16" height="2.8" fill="#ffffff"/>

            <!-- Ngôi sao vàng đỉnh cây -->
            <polygon class="tree-star" points="60,4 64,13 74,14 66.5,20.5 68.5,30 60,25 51.5,30 53.5,20.5 46,14 56,13" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/>
          </svg>
        </button>
      </div>
    `;
    document.body.appendChild(treeWrap);

    // 4. Nút đổi hiệu ứng góc dưới trái
    const switcher = document.createElement("div");
    switcher.id = "decor-switcher";
    switcher.innerHTML = `
      <div id="decor-menu" class="hidden" role="menu">
        <div class="decor-menu-title">Trang trí web</div>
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
      <button type="button" id="decor-toggle-pill" aria-label="Đổi hiệu ứng trang trí">
        <span id="decor-pill-text">🎄 Giáng sinh</span>
        <span style="font-size:0.7rem;opacity:0.7;">▾</span>
      </button>
    `;
    document.body.appendChild(switcher);
  }

  // =========================================================
  // 3. BỘ MÁY HOẠT ẢNH CANVAS (TUYẾT · BONG BÓNG · HOA & PHÁO HOA)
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
      const r = 1.6 + Math.random() * 3.6;
      return {
        kind: "snow",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -10 - Math.random() * 40,
        r,
        vy: 0.45 + r * 0.28 + Math.random() * 0.35,
        swayAmp: 0.35 + Math.random() * 0.85,
        swaySpeed: 0.01 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.45,
        crystal: r > 3.9 && Math.random() > 0.45
      };
    }

    if (theme === "ocean") {
      const r = 9 + Math.random() * 19;
      return {
        kind: "bubble",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + r + Math.random() * 60,
        r,
        vy: -(0.45 + Math.random() * 0.9),
        swayAmp: 0.4 + Math.random() * 0.7,
        swaySpeed: 0.015 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.35
      };
    }

    if (theme === "tet") {
      const isApricot = Math.random() > 0.45;
      return {
        kind: "petal",
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -16 - Math.random() * 50,
        size: 5 + Math.random() * 6,
        vy: 0.75 + Math.random() * 0.95,
        vx: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
        swayPhase: Math.random() * Math.PI * 2,
        color: isApricot ? "#fbbf24" : "#fb7185",
        alpha: 0.75 + Math.random() * 0.25
      };
    }

    return null;
  }

  function resetParticles() {
    state.particles = [];
    state.bursts = [];
    if (state.theme === "off") return;

    const isMobile = (state.width || window.innerWidth) < 640;
    const count =
      state.theme === "noel"
        ? isMobile ? 38 : 68
        : state.theme === "ocean"
          ? isMobile ? 16 : 26
          : isMobile ? 24 : 42;

    for (let i = 0; i < count; i++) {
      const p = createParticle(state.theme, true);
      if (p) state.particles.push(p);
    }
  }

  function spawnBurst(x, y, mode = "sparkle", amount = 18) {
    const palettes = {
      sparkle: ["#fde047", "#ffffff", "#7dd3fc", "#fb7185", "#5eead4"],
      bubblePop: ["#bae6fd", "#38bdf8", "#ffffff", "#60a5fa"],
      firework: ["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#34d399", "#fde047"]
    };
    const colors = palettes[mode] || palettes.sparkle;

    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = (mode === "firework" ? 2.2 : 1.5) + Math.random() * 3.2;
      state.bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === "sparkle" ? 1.2 : 0.4),
        r: 2 + Math.random() * 2.8,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.018 + Math.random() * 0.018,
        gravity: mode === "bubblePop" ? 0.04 : 0.065,
        star: mode !== "bubblePop" && Math.random() > 0.5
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

    // Gió nhẹ mượt theo chuyển động con trỏ
    state.windCurrent += (state.windTarget - state.windCurrent) * 0.05;
    state.windTarget *= 0.96;

    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];

      if (p.kind === "snow") {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp + state.windCurrent * (p.r * 0.35);
        p.y += p.vy;

        if (p.y > state.height + 12) {
          p.y = -10;
          p.x = Math.random() * state.width;
        }
        if (p.x > state.width + 12) p.x = -10;
        if (p.x < -12) p.x = state.width + 10;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.crystal) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.1;
          ctx.shadowColor = "#93c5fd";
          ctx.shadowBlur = 5;
          for (let k = 0; k < 3; k++) {
            const ang = (Math.PI / 3) * k + p.phase * 0.3;
            ctx.beginPath();
            ctx.moveTo(p.x - Math.cos(ang) * p.r, p.y - Math.sin(ang) * p.r);
            ctx.lineTo(p.x + Math.cos(ang) * p.r, p.y + Math.sin(ang) * p.r);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "rgba(147, 197, 253, 0.9)";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (p.kind === "bubble") {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp + state.windCurrent * 0.6;
        p.y += p.vy;

        if (p.y < -p.r - 12) {
          p.y = state.height + p.r + 10;
          p.x = Math.random() * state.width;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        const grad = ctx.createRadialGradient(
          p.x - p.r * 0.32,
          p.y - p.r * 0.32,
          p.r * 0.1,
          p.x,
          p.y,
          p.r
        );
        grad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
        grad.addColorStop(0.55, "rgba(125, 211, 252, 0.32)");
        grad.addColorStop(1, "rgba(37, 99, 235, 0.5)");

        ctx.fillStyle = grad;
        ctx.strokeStyle = "rgba(186, 230, 253, 0.9)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Chấm sáng bóng trên bong bóng
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.33, p.y - p.r * 0.33, p.r * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === "petal") {
        p.swayPhase += 0.025;
        p.rot += p.rotSpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.8 + state.windCurrent * 0.9;
        p.y += p.vy;

        if (p.y > state.height + 16) {
          p.y = -14;
          p.x = Math.random() * state.width;
        }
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

    // Vẽ các hạt pháo sao / giọt nước khi tương tác
    for (let i = state.bursts.length - 1; i >= 0; i--) {
      const b = state.bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.vx *= 0.985;
      b.life -= b.decay;

      if (b.life <= 0) {
        state.bursts.splice(i, 1);
        continue;
      }

      if (b.star) {
        drawStarShape(b.x, b.y, b.r * 1.45, b.color, b.life);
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
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(drawFrame);
    }
  }

  function stopLoop() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (ctx) ctx.clearRect(0, 0, state.width, state.height);
  }

  // =========================================================
  // 4. ĐỔI CHẾ ĐỘ & TƯƠNG TÁC CÂY THÔNG / BONG BÓNG / PHÁO HOA
  // =========================================================

  function applyDecorTheme(themeId, save = true) {
    const valid = THEMES[themeId] ? themeId : "noel";
    state.theme = valid;

    if (save) {
      try {
        localStorage.setItem(STORAGE_KEY, valid);
      } catch (e) {}
    }

    const garland = document.getElementById("decor-garland");
    const treeWrap = document.getElementById("decor-tree-wrap");
    const pillText = document.getElementById("decor-pill-text");

    if (garland) garland.classList.toggle("hidden", valid !== "noel");
    if (treeWrap) treeWrap.classList.toggle("hidden", valid !== "noel" || state.treeHidden);
    if (pillText) pillText.textContent = `${THEMES[valid].icon} ${THEMES[valid].label}`;

    document.querySelectorAll("[data-decor-set]").forEach((btn) => {
      const isAct = btn.dataset.decorSet === valid;
      btn.classList.toggle("active", isAct);
      const chk = btn.querySelector(".decor-check");
      if (chk) chk.textContent = isAct ? "✓" : "";
    });

    if (valid === "off") {
      stopLoop();
    } else {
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
    spawnBurst(rect.left + rect.width * 0.5, rect.top + 18, "sparkle", 26);

    // Thả thêm một đợt bông tuyết lấp lánh nhẹ
    if (state.particles.length < 95) {
      for (let i = 0; i < 6; i++) {
        const extra = createParticle("noel", false);
        if (extra) state.particles.push(extra);
      }
    }

    if (speech) {
      speech.textContent = TREE_MESSAGES[state.msgIndex % TREE_MESSAGES.length];
      state.msgIndex += 1;
      speech.classList.remove("hidden");
      clearTimeout(state.msgTimer);
      state.msgTimer = setTimeout(() => {
        speech.classList.add("hidden");
      }, 4200);
    }
  }

  function bindDecorEvents() {
    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    // Tương tác gió nhẹ theo chuột / vuốt tay
    let lastClientX = null;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (state.theme === "off") return;
        if (lastClientX !== null) {
          const dx = e.clientX - lastClientX;
          state.windTarget = Math.max(-2.6, Math.min(2.6, dx * 0.08));
        }
        lastClientX = e.clientX;
      },
      { passive: true }
    );

    // Tương tác khi bấm trên màn hình: vỡ bong bóng / bắn sao tuyết / pháo hoa
    document.addEventListener("click", (e) => {
      if (state.theme === "off") return;

      const x = e.clientX;
      const y = e.clientY;

      // Đóng menu trang trí nếu bấm ra ngoài
      const switcher = document.getElementById("decor-switcher");
      const menu = document.getElementById("decor-menu");
      if (state.menuOpen && switcher && menu && !switcher.contains(e.target)) {
        state.menuOpen = false;
        menu.classList.add("hidden");
      }

      // Chế độ Biển xanh: bấm trúng bong bóng là làm vỡ tung tóe!
      if (state.theme === "ocean") {
        let popped = false;
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          const dist = Math.hypot(p.x - x, p.y - y);
          if (dist <= p.r + 16) {
            spawnBurst(p.x, p.y, "bubblePop", 14);
            state.particles[i] = createParticle("ocean", false);
            popped = true;
            break;
          }
        }
        if (popped) return;
      }

      // Nếu bấm vào vùng trống (không phải ô nhập liệu / nút bấm) thì tạo hiệu ứng nhỏ vui mắt
      if (e.target && e.target.closest && !e.target.closest("button, a, input, textarea, select, label")) {
        if (state.theme === "tet") {
          spawnBurst(x, y, "firework", 22);
        } else if (state.theme === "noel") {
          spawnBurst(x, y, "sparkle", 12);
        } else if (state.theme === "ocean") {
          spawnBurst(x, y, "bubblePop", 10);
        }
      }
    });

    // Nút cây thông Noel tương tác
    document.getElementById("decor-tree-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerTreeMagic();
    });

    // Nút tạm ẩn cây thông (giữ nguyên tuyết rơi & đèn LED)
    document.getElementById("decor-tree-hide")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.treeHidden = true;
      document.getElementById("decor-tree-wrap")?.classList.add("hidden");
      if (typeof showToast === "function") {
        showToast("Đã tạm ẩn cây thông (chọn lại Giáng sinh ở góc trái để hiện lại).", "info");
      }
    });

    // Menu đổi chế độ trang trí góc dưới trái
    const toggleBtn = document.getElementById("decor-toggle-pill");
    const menu = document.getElementById("decor-menu");

    toggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.menuOpen = !state.menuOpen;
      menu?.classList.toggle("hidden", !state.menuOpen);
    });

    menu?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-decor-set]");
      if (!btn) return;
      e.stopPropagation();
      state.treeHidden = false;
      applyDecorTheme(btn.dataset.decorSet, true);
      state.menuOpen = false;
      menu.classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectDecorStyles();
    mountDecorDOM();
    resizeCanvas();
    bindDecorEvents();

    let saved = "noel";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && THEMES[stored]) saved = stored;
    } catch (e) {}

    applyDecorTheme(saved, false);
  });
})();
