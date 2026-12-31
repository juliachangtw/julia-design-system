// ════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════
const STORAGE_KEY = "julia_ds_v2";
let state = {
  activeStyleId: "editorial",
  userName: "Julia",
  userTitle: "",
  userEmail: "",
  userWebsite: "",
  emojiRule: "selective",
  sigEmoji: "✍️",
  theme: "dark",
  apiKey: "",
  styles: {},
};
let currentEmailSub = "general";
let currentIgRatio = "11";

// ════════════════════════════════════════════
// THEME
// ════════════════════════════════════════════
function setTheme(t, el) {
  document.documentElement.setAttribute(
    "data-theme",
    t === "dark" ? "" : t,
  );
  if (t === "dark")
    document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
  document
    .querySelectorAll(".theme-btn")
    .forEach((b) => b.classList.remove("active"));
  if (el) el.classList.add("active");
  state.theme = t;
  saveState();
}

function applyTheme(t) {
  if (!t || t === "dark")
    document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
  document.querySelectorAll(".theme-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.t === (t || "dark"));
  });
}

// ════════════════════════════════════════════
// BUILT-IN STYLES
// ════════════════════════════════════════════
const BUILTIN_STYLES = {
  editorial: {
    id: "editorial",
    name: "雜誌編輯風",
    desc: "米白底黑字，紅色點綴，報刊質感。適合深度文章、知識型電子報。",
    colors: ["#f9f5ee", "#1a1a1a", "#c0392b", "#888888"],
    colorNames: ["背景", "文字", "強調", "次要"],
    builtin: true,
    previewHtml: `
<div style="background:#f9f5ee;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:8px;font-family:'Playfair Display',serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <div style="font-size:17px;font-weight:900;color:#1a1a1a;letter-spacing:-0.5px;">THE DIGEST</div>
    <div style="font-size:9px;color:#888;letter-spacing:2px;">2026 · Julia</div>
  </div>
  <div style="height:2px;background:#1a1a1a;"></div>
  <div style="font-size:16px;font-weight:700;color:#1a1a1a;line-height:1.25;">深度觀察：值得關注的<br>五個設計趨勢</div>
  <div style="font-size:11px;color:#555;border-left:3px solid #c0392b;padding-left:9px;">精選內容，每週送達你的信箱。</div>
</div>`,
  },
  corporate: {
    id: "corporate",
    name: "企業簡潔風",
    desc: "深藍白底，清晰層級，專業可信。適合企業報告、B2B 溝通。",
    colors: ["#ffffff", "#1e3a8a", "#2563eb", "#64748b"],
    colorNames: ["背景", "深藍", "主色", "次要"],
    builtin: true,
    previewHtml: `
<div style="background:#fff;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;font-family:sans-serif;">
  <div style="display:flex;align-items:center;gap:8px;">
    <div style="width:24px;height:24px;background:#1e3a8a;border-radius:5px;"></div>
    <span style="font-size:13px;font-weight:700;color:#1e3a8a;">Julia Brand</span>
  </div>
  <div style="font-size:16px;font-weight:700;color:#111;">季度業績報告摘要</div>
  <div style="height:2px;background:#2563eb;width:36px;"></div>
  <div style="font-size:11px;color:#555;line-height:1.6;">本季業績超出目標 12%，主要動能來自亞太市場擴展。</div>
  <div style="background:#2563eb;color:#fff;padding:5px 14px;border-radius:4px;font-size:10px;font-weight:600;width:fit-content;">查看完整報告 →</div>
</div>`,
  },
  warm: {
    id: "warm",
    name: "活潑暖色風",
    desc: "橘色系搭配米白，活力帶溫度。適合品牌電子報、行銷推廣。",
    colors: ["#fff7ed", "#431407", "#ea580c", "#fed7aa"],
    colorNames: ["背景", "深色", "主橘", "淺橘"],
    builtin: true,
    previewHtml: `
<div style="background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;">
  <div style="background:#ea580c;color:#fff;font-size:9px;font-weight:700;padding:3px 10px;border-radius:20px;width:fit-content;">🔥 本週精選</div>
  <div style="font-size:16px;font-weight:700;color:#431407;font-family:'Playfair Display',serif;">打造有溫度的品牌體驗</div>
  <div style="display:flex;gap:8px;">
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">🎯</div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">達成率</div>
      <div style="font-size:13px;font-weight:700;color:#431407;">94%</div>
    </div>
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">⭐</div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">評分</div>
      <div style="font-size:13px;font-weight:700;color:#431407;">4.8</div>
    </div>
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">🚀</div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">成長</div>
      <div style="font-size:13px;font-weight:700;color:#431407;">+32%</div>
    </div>
  </div>
</div>`,
  },
  luxury: {
    id: "luxury",
    name: "高端奢華風",
    desc: "黑金配色，纖細排版，沉穩貴氣。適合精品、高端服務。",
    colors: ["#0a0a0a", "#f5f0e8", "#d4af37", "#2a2a2a"],
    colorNames: ["背景", "文字", "金色", "邊框"],
    builtin: true,
    previewHtml: `
<div style="background:#0a0a0a;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center;">
  <div style="width:60px;height:1px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
  <div style="font-size:9px;letter-spacing:5px;text-transform:uppercase;color:#d4af37;">Exclusive</div>
  <div style="font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#f5f0e8;letter-spacing:1px;line-height:1.2;">致臻之選<br>無可比擬</div>
  <div style="width:60px;height:1px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
</div>`,
  },
  tech: {
    id: "tech",
    name: "科技數據風",
    desc: "深底藍綠螢光，數據視覺化感強。適合科技產品、AI 服務。",
    colors: ["#020b14", "#e0f7ff", "#00d4ff", "#0066ff"],
    colorNames: ["背景", "文字", "青藍", "深藍"],
    builtin: true,
    previewHtml: `
<div style="background:#020b14;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:10px;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(0,212,255,0.05)1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.05)1px,transparent 1px);background-size:22px 22px;"></div>
  <div style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#00d4ff;letter-spacing:2px;position:relative;">SYSTEM REPORT</div>
  <div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:#e0f7ff;position:relative;">AI <span style="color:#00d4ff;">驅動</span>分析報告</div>
  <div style="display:flex;gap:10px;position:relative;">
    <div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.25);border-radius:5px;padding:5px 10px;">
      <div style="font-family:monospace;font-size:14px;color:#00d4ff;font-weight:700;">98.2%</div>
      <div style="font-size:8px;color:#4a8fa0;">準確率</div>
    </div>
    <div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.25);border-radius:5px;padding:5px 10px;">
      <div style="font-family:monospace;font-size:14px;color:#00d4ff;font-weight:700;">2.4M</div>
      <div style="font-size:8px;color:#4a8fa0;">筆數</div>
    </div>
  </div>
</div>`,
  },
  pastel: {
    id: "pastel",
    name: "柔和粉彩風",
    desc: "紫粉綠柔色系，圓潤版型，溫柔氛圍。適合個人品牌、創作者。",
    colors: ["#fdf4ff", "#1e1b4b", "#7c3aed", "#f0fdf4"],
    colorNames: ["背景", "深色", "紫色", "綠底"],
    builtin: true,
    previewHtml: `
<div style="background:linear-gradient(135deg,#fdf4ff,#f0f4ff,#f0fdf4);padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:10px;">
  <div style="display:inline-flex;align-items:center;gap:5px;background:#ede9fe;border-radius:20px;padding:4px 12px;width:fit-content;">
    <div style="width:6px;height:6px;border-radius:50%;background:#7c3aed;"></div>
    <span style="font-size:10px;color:#5b21b6;font-weight:600;">每週精選更新</span>
  </div>
  <div style="font-size:16px;font-weight:700;color:#1e1b4b;line-height:1.3;">用更輕鬆的方式<br>獲取重要資訊 ✨</div>
  <div style="display:flex;gap:8px;">
    <div style="background:#ede9fe;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">💜</div>
    <div style="background:#dcfce7;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">🌱</div>
    <div style="background:#fce7f3;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">🌸</div>
  </div>
</div>`,
  },
  groupkit_landing: {
    id: "groupkit_landing",
    name: "柔霧粉紫・長頁敘事風",
    desc: "暖白、淡粉紫漸層與深紫數字區，適合數位產品、課程與互動式 Landing Page。完整規格見 docs/design-references/ecsoga-groupkit/DESIGN.md。",
    colors: ["#fffdfa", "#221d3a", "#ca2860", "#625b73"],
    colorNames: ["暖白", "深墨紫", "莓紅", "次要"],
    builtin: true,
    previewHtml: `
<div style="box-sizing:border-box;background:linear-gradient(130deg,#fffdfa,#fff6f2 54%,#f8f2ff);padding:12px 15px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;font-family:system-ui,'Noto Sans TC',sans-serif;">
  <div style="display:flex;gap:12px;align-items:center;">
    <div style="flex:1;min-width:0;">
      <div style="display:inline-block;background:#ffe2eb;color:#ca2860;border-radius:12px;padding:3px 7px;font-size:9px;font-weight:700;">數位產品展示</div>
      <div style="color:#221d3a;font-size:15px;font-weight:800;line-height:1.25;margin-top:5px;">讓複雜流程<br><span style="color:#ca2860;">變得簡單</span></div>
      <div style="font-size:10px;color:#625b73;margin-top:4px;">一步一步，看見成果</div>
    </div>
    <div style="flex:1;min-width:0;background:#fff;border:1px solid #e8e2eb;border-radius:12px;padding:9px;box-shadow:0 6px 16px rgba(34,29,58,.10);">
      <div style="display:flex;gap:4px;align-items:center;"><span style="width:16px;height:16px;border-radius:50%;background:#ffe2eb;flex:none;"></span><span style="font-size:10px;font-weight:700;color:#221d3a;">互動工具</span></div>
      <div style="height:6px;background:#f8f2ff;border-radius:4px;margin-top:7px;"></div>
      <div style="height:6px;background:#ffe2eb;border-radius:4px;width:70%;margin-top:5px;"></div>
      <div style="height:6px;background:#087f65;border-radius:4px;width:45%;margin-top:5px;"></div>
    </div>
  </div>
  <div style="background:#2a2350;border-radius:9px;color:#fff;padding:7px 9px;display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:700;"><span>理解 → 體驗 → 行動</span><span style="color:#ffabba;">查看流程</span></div>
</div>`,
  },
};

// ════════════════════════════════════════════
// STORAGE
// ════════════════════════════════════════════
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      [
        "activeStyleId",
        "userName",
        "userTitle",
        "userEmail",
        "userWebsite",
        "emojiRule",
        "sigEmoji",
        "theme",
        "apiKey",
      ].forEach((k) => {
        if (saved[k] !== undefined) state[k] = saved[k];
      });
      state.styles = { ...BUILTIN_STYLES, ...(saved.customStyles || {}) };
    } else {
      state.styles = { ...BUILTIN_STYLES };
    }
  } catch (e) {
    state.styles = { ...BUILTIN_STYLES };
  }
  applyTheme(state.theme || "dark");
  renderAll();
}

function saveState() {
  // Only persist custom styles — builtin are rebuilt from code every time
  const customStyles = {};
  Object.entries(state.styles).forEach(([k, v]) => {
    if (!v.builtin) customStyles[k] = v;
  });
  const toSave = {
    activeStyleId: state.activeStyleId,
    userName: state.userName,
    userTitle: state.userTitle,
    userEmail: state.userEmail,
    userWebsite: state.userWebsite,
    emojiRule: state.emojiRule,
    sigEmoji: state.sigEmoji,
    theme: state.theme,
    apiKey: state.apiKey || "",
    customStyles,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn("localStorage save failed", e);
  }
}

// ════════════════════════════════════════════
