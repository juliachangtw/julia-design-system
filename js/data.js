// ????????????????????????????????????????????
// STATE
// ????????????????????????????????????????????
const STORAGE_KEY = "julia_ds_v2";
let state = {
  activeStyleId: "editorial",
  userName: "Julia",
  userTitle: "",
  userEmail: "",
  userWebsite: "",
  emojiRule: "selective",
  sigEmoji: "??",
  theme: "dark",
  apiKey: "",
  styles: {},
};
let currentEmailSub = "general";

// ????????????????????????????????????????????
// THEME
// ????????????????????????????????????????????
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

// ????????????????????????????????????????????
// BUILT-IN STYLES
// ????????????????????????????????????????????
const BUILTIN_STYLES = {
  editorial: {
    id: "editorial",
    name: "??蝺刻摩憸?,
    desc: "蝐喟摨?摮?蝝暺韌嚗?釭??楛摨行?蝡霅??餃??晞?,
    colors: ["#f9f5ee", "#1a1a1a", "#c0392b", "#888888"],
    colorNames: ["?", "??", "撘瑁矽", "甈∟?"],
    builtin: true,
    previewHtml: `
<div style="background:#f9f5ee;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:8px;font-family:'Playfair Display',serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <div style="font-size:17px;font-weight:900;color:#1a1a1a;letter-spacing:-0.5px;">THE DIGEST</div>
    <div style="font-size:9px;color:#888;letter-spacing:2px;">2026 繚 Julia</div>
  </div>
  <div style="height:2px;background:#1a1a1a;"></div>
  <div style="font-size:16px;font-weight:700;color:#1a1a1a;line-height:1.25;">瘛勗漲閫撖??澆??釣??br>鈭身閮隅??/div>
  <div style="font-size:11px;color:#555;border-left:3px solid #c0392b;padding-left:9px;">蝎暸?批捆嚗??梢?雿?靽∠拳??/div>
</div>`,
  },
  corporate: {
    id: "corporate",
    name: "隡平蝪⊥?憸?,
    desc: "瘛梯??賢?嚗??啣惜蝝?撠平?臭縑???璆剖?2B 皞?,
    colors: ["#ffffff", "#1e3a8a", "#2563eb", "#64748b"],
    colorNames: ["?", "瘛梯?", "銝餉", "甈∟?"],
    builtin: true,
    previewHtml: `
<div style="background:#fff;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;font-family:sans-serif;">
  <div style="display:flex;align-items:center;gap:8px;">
    <div style="width:24px;height:24px;background:#1e3a8a;border-radius:5px;"></div>
    <span style="font-size:13px;font-weight:700;color:#1e3a8a;">Julia Brand</span>
  </div>
  <div style="font-size:16px;font-weight:700;color:#111;">摮?漲璆剔蜀?勗???</div>
  <div style="height:2px;background:#2563eb;width:36px;"></div>
  <div style="font-size:11px;color:#555;line-height:1.6;">?砍迤璆剔蜀頞?格? 12%嚗蜓閬??賭??芯?憭芸??湔撅?/div>
  <div style="background:#2563eb;color:#fff;padding:5px 14px;border-radius:4px;font-size:10px;font-weight:600;width:fit-content;">?亦?摰?勗? ??/div>
</div>`,
  },
  warm: {
    id: "warm",
    name: "瘣餅??憸?,
    desc: "璈蝟餅?掖?踝?瘣餃?撣嗆澈摨艾???摮???瑟撱??,
    colors: ["#fff7ed", "#431407", "#ea580c", "#fed7aa"],
    colorNames: ["?", "瘛梯", "銝餅?", "瘛箸?"],
    builtin: true,
    previewHtml: `
<div style="background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;">
  <div style="background:#ea580c;color:#fff;font-size:9px;font-weight:700;padding:3px 10px;border-radius:20px;width:fit-content;">? ?祇梁移??/div>
  <div style="font-size:16px;font-weight:700;color:#431407;font-family:'Playfair Display',serif;">??皞怠漲????撽?/div>
  <div style="display:flex;gap:8px;">
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">?</div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">????/div>
      <div style="font-size:13px;font-weight:700;color:#431407;">94%</div>
    </div>
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">潃?/div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">閰?</div>
      <div style="font-size:13px;font-weight:700;color:#431407;">4.8</div>
    </div>
    <div style="background:#fff;border-radius:7px;padding:7px 10px;flex:1;text-align:center;">
      <div style="font-size:15px;">??</div>
      <div style="font-size:9px;color:#9a3412;font-weight:600;">?</div>
      <div style="font-size:13px;font-weight:700;color:#431407;">+32%</div>
    </div>
  </div>
</div>`,
  },
  luxury: {
    id: "luxury",
    name: "擃垢憟Ｚ憸?,
    desc: "暺??嚗?蝝唳???瘝帘鞎湔除??移??蝡舀???,
    colors: ["#0a0a0a", "#f5f0e8", "#d4af37", "#2a2a2a"],
    colorNames: ["?", "??", "?", "??"],
    builtin: true,
    previewHtml: `
<div style="background:#0a0a0a;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center;">
  <div style="width:60px;height:1px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
  <div style="font-size:9px;letter-spacing:5px;text-transform:uppercase;color:#d4af37;">Exclusive</div>
  <div style="font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#f5f0e8;letter-spacing:1px;line-height:1.2;">?渲銋<br>?∪瘥</div>
  <div style="width:60px;height:1px;background:linear-gradient(90deg,transparent,#d4af37,transparent);"></div>
</div>`,
  },
  tech: {
    id: "tech",
    name: "蝘??豢?憸?,
    desc: "瘛勗????Ｗ?嚗??閬箏??撥?????Ｗ??I ????,
    colors: ["#020b14", "#e0f7ff", "#00d4ff", "#0066ff"],
    colorNames: ["?", "??", "??", "瘛梯?"],
    builtin: true,
    previewHtml: `
<div style="background:#020b14;padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:10px;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(0,212,255,0.05)1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.05)1px,transparent 1px);background-size:22px 22px;"></div>
  <div style="font-family:'JetBrains Mono',monospace;font-size:9px;color:#00d4ff;letter-spacing:2px;position:relative;">SYSTEM REPORT</div>
  <div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:#e0f7ff;position:relative;">AI <span style="color:#00d4ff;">撽?</span>???勗?</div>
  <div style="display:flex;gap:10px;position:relative;">
    <div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.25);border-radius:5px;padding:5px 10px;">
      <div style="font-family:monospace;font-size:14px;color:#00d4ff;font-weight:700;">98.2%</div>
      <div style="font-size:8px;color:#4a8fa0;">皞Ⅱ??/div>
    </div>
    <div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.25);border-radius:5px;padding:5px 10px;">
      <div style="font-family:monospace;font-size:14px;color:#00d4ff;font-weight:700;">2.4M</div>
      <div style="font-size:8px;color:#4a8fa0;">蝑</div>
    </div>
  </div>
</div>`,
  },
  pastel: {
    id: "pastel",
    name: "??蝎蔗憸?,
    desc: "蝝怎?蝬??脩頂嚗?瞏斤???皞急?瘞???犖???雿?,
    colors: ["#fdf4ff", "#1e1b4b", "#7c3aed", "#f0fdf4"],
    colorNames: ["?", "瘛梯", "蝝怨", "蝬?"],
    builtin: true,
    previewHtml: `
<div style="background:linear-gradient(135deg,#fdf4ff,#f0f4ff,#f0fdf4);padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:10px;">
  <div style="display:inline-flex;align-items:center;gap:5px;background:#ede9fe;border-radius:20px;padding:4px 12px;width:fit-content;">
    <div style="width:6px;height:6px;border-radius:50%;background:#7c3aed;"></div>
    <span style="font-size:10px;color:#5b21b6;font-weight:600;">瘥梁移?豢??/span>
  </div>
  <div style="font-size:16px;font-weight:700;color:#1e1b4b;line-height:1.3;">?冽頛??撘?br>?脣???鞈? ??/div>
  <div style="display:flex;gap:8px;">
    <div style="background:#ede9fe;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">??</div>
    <div style="background:#dcfce7;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">?</div>
    <div style="background:#fce7f3;border-radius:9px;padding:9px 10px;flex:1;text-align:center;font-size:18px;">?</div>
  </div>
</div>`,
  },
};

// ????????????????????????????????????????????
// STORAGE
// ????????????????????????????????????????????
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
  // Only persist custom styles ??builtin are rebuilt from code every time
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

