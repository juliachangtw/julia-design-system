// SETTINGS
// ════════════════════════════════════════════
function loadSettings() {
  document.getElementById("s-name").value = state.userName || "Julia";
  document.getElementById("s-title").value = state.userTitle || "";
  document.getElementById("s-email").value = state.userEmail || "";
  document.getElementById("s-website").value = state.userWebsite || "";
  document.getElementById("s-emoji").value =
    state.emojiRule || "selective";
  document.getElementById("s-sig-emoji").value = state.sigEmoji || "✍️";
  document.getElementById("s-apikey").value = state.apiKey || "";
}

function saveSettings() {
  state.userName = document.getElementById("s-name").value;
  state.userTitle = document.getElementById("s-title").value;
  state.userEmail = document.getElementById("s-email").value;
  state.userWebsite = document.getElementById("s-website").value;
  state.emojiRule = document.getElementById("s-emoji").value;
  state.sigEmoji = document.getElementById("s-sig-emoji").value;
  state.apiKey = document.getElementById("s-apikey").value.trim();
  saveState();
  renderTemplate();
  showToast("✅ 設定已儲存");
}

function toggleApiKeyVisibility() {
  const input = document.getElementById("s-apikey");
  const btn = document.getElementById("apikey-toggle");
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "隱藏";
  } else {
    input.type = "password";
    btn.textContent = "顯示";
  }
}

// ════════════════════════════════════════════
// COPY
// ════════════════════════════════════════════
function copyTemplate() {
  const code = document.getElementById("template-code").textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById("copy-btn");
    btn.textContent = "已複製！";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "複製全部";
      btn.classList.remove("copied");
    }, 2000);
  });
}

// ════════════════════════════════════════════
// NAVIGATION
// ════════════════════════════════════════════
function switchView(name, el) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("view-" + name).classList.add("active");
  if (el) el.classList.add("active");
  if (name === "templates") renderTemplate();
}

// ════════════════════════════════════════════
// TOAST
// ════════════════════════════════════════════
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ════════════════════════════════════════════
// ANALYZE MODE SWITCHER
// ════════════════════════════════════════════
let analyzeMode = "api"; // 'api' | 'claude'

function switchAnalyzeMode(mode) {
  analyzeMode = mode;
  document
    .getElementById("mode-btn-api")
    .classList.toggle("active", mode === "api");
  document
    .getElementById("mode-btn-claude")
    .classList.toggle("active", mode === "claude");
  document.getElementById("mode-a-section").style.display =
    mode === "api" ? "block" : "none";
  document.getElementById("mode-c-section").style.display =
    mode === "claude" ? "block" : "none";
  if (mode === "api") checkApiKeyStatus();
}

function goToSettings() {
  switchView(
    "settings",
    document.querySelector('[data-view="settings"]'),
  );
}

function checkApiKeyStatus() {
  const bar = document.getElementById("apikey-status-bar");
  if (!bar) return;
  if (state.apiKey) {
    bar.style.display = "flex";
    bar.style.background = "rgba(39,174,96,0.12)";
    bar.style.border = "1px solid rgba(39,174,96,0.3)";
    bar.style.color = "#27ae60";
    bar.innerHTML = "✅ API Key 已設定，可直接分析";
  } else {
    bar.style.display = "flex";
    bar.style.background = "rgba(192,57,43,0.1)";
    bar.style.border = "1px solid rgba(192,57,43,0.3)";
    bar.style.color = "var(--accent)";
    bar.innerHTML =
      '⚠️ 尚未設定 API Key &nbsp;—&nbsp; <span style="cursor:pointer;text-decoration:underline;" onclick="goToSettings()">前往設定 →</span>';
  }
}

// ════════════════════════════════════════════
// MODE C — Claude.ai workflow
// ════════════════════════════════════════════
let uploadedImagesC = [];

function handleFileSelectC(e) {
  const files = Array.from(e.target.files);
  addFilesC(files);
  e.target.value = "";
}

function addFilesC(files) {
  const remaining = 5 - uploadedImagesC.length;
  files.slice(0, remaining).forEach((file) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedImagesC.push({
        src: ev.target.result,
        type: file.type,
        name: file.name,
      });
      renderThumbnailsC();
      generateClaudePrompt();
    };
    reader.readAsDataURL(file);
  });
}

function renderThumbnailsC() {
  const previewsEl = document.getElementById("upload-previews-c");
  const metaEl = document.getElementById("upload-meta-c");
  const countEl = document.getElementById("upload-count-c");
  const iconEl = document.getElementById("upload-icon-c");
  const titleEl = document.getElementById("upload-title-c");

  if (!uploadedImagesC.length) {
    previewsEl.style.display = "none";
    metaEl.style.display = "none";
    iconEl.style.display = "";
    titleEl.style.display = "";
    return;
  }
  iconEl.style.display = "none";
  titleEl.style.display = "none";
  previewsEl.style.display = "flex";
  metaEl.style.display = "flex";
  countEl.textContent = "已選 " + uploadedImagesC.length + " / 5 張";

  previewsEl.innerHTML =
    uploadedImagesC
      .map(
        (img, i) => `
    <div style="position:relative;">
<img src="${img.src}" style="width:80px;height:60px;object-fit:cover;border-radius:6px;border:2px solid var(--accent);">
<div style="position:absolute;top:3px;right:3px;background:rgba(0,0,0,0.6);color:#fff;width:16px;height:16px;border-radius:50%;font-size:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;" onclick="removeImageC(${i})">✕</div>
    </div>`,
      )
      .join("") +
    (uploadedImagesC.length < 5
      ? `<div style="width:80px;height:60px;border:2px dashed var(--border);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--muted);cursor:pointer;" onclick="document.getElementById('file-input-c').click()">＋</div>`
      : "");
}

function removeImageC(i) {
  uploadedImagesC.splice(i, 1);
  renderThumbnailsC();
  if (uploadedImagesC.length) generateClaudePrompt();
  else {
    document.getElementById("claude-prompt-box").style.display = "none";
    document.getElementById("step2-card").style.opacity = "0.4";
    document.getElementById("step2-card").style.pointerEvents = "none";
    document.getElementById("step3-card").style.opacity = "0.4";
    document.getElementById("step3-card").style.pointerEvents = "none";
  }
}

function generateClaudePrompt() {
  if (!uploadedImagesC.length) return;
  const roles = [
    "整體版面",
    "標題區",
    "內文段落",
    "色彩應用",
    "細節元素",
  ];
  const imageList = uploadedImagesC
    .map((_, i) => `圖片 ${i + 1}：${roles[i] || "參考圖"}`)
    .join("\n");

  const prompt = `請幫我分析以下 ${uploadedImagesC.length} 張設計參考圖，每張各代表不同設計面向：
${imageList}

請綜合所有圖片，產生一個統一的設計風格規格，並以下列 JSON 格式回覆（只要 JSON，不要其他說明）：

{
  "name": "風格名稱（3-6個中文字）",
  "desc": "風格描述（25-45個中文字，說明視覺特色與適合用途）",
  "mood": "整體氛圍（如：溫暖親切、簡潔專業）",
  "bgColor": "#hex（背景主色）",
  "textColor": "#hex（主文字色）",
  "accentColor": "#hex（強調色）",
  "mutedColor": "#hex（次要文字色）",
  "colors": ["#hex_bg","#hex_text","#hex_accent","#hex_muted"],
  "colorNames": ["背景","主文字","強調色","次要色"],
  "fontStyle": "字體風格建議",
  "layoutNote": "版型特色描述"
}`;

  document.getElementById("claude-prompt-text").textContent = prompt;
  document.getElementById("claude-prompt-box").style.display = "block";
  document.getElementById("step2-card").style.opacity = "1";
  document.getElementById("step2-card").style.pointerEvents = "auto";
  document.getElementById("step3-card").style.opacity = "1";
  document.getElementById("step3-card").style.pointerEvents = "auto";
}

function copyClaudePrompt() {
  const text = document.getElementById("claude-prompt-text").textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("copy-prompt-btn");
    btn.textContent = "✅ 已複製！";
    setTimeout(() => {
      btn.textContent = "📋 複製提示詞";
    }, 2000);
  });
}

let jsonGeneratedStyle = null;

function applyClaudeJson() {
  const raw = document.getElementById("claude-json-input").value.trim();
  if (!raw) {
    showToast("⚠️ 請先貼入 JSON");
    return;
  }
  try {
    const clean = raw.replace(/```json|```/g, "").trim();
    const spec = JSON.parse(clean);
    if (!spec.bgColor && !spec.colors) throw new Error("缺少色彩欄位");
    jsonGeneratedStyle = {
      id: "custom_" + Date.now(),
      name: spec.name || "自訂風格",
      desc: spec.desc || "從圖片分析產生的設計風格",
      colors: spec.colors || [
        spec.bgColor,
        spec.textColor,
        spec.accentColor,
        spec.mutedColor,
      ],
      colorNames: spec.colorNames || ["背景", "文字", "強調", "次要"],
      builtin: false,
      previewHtml: generatePreviewHtml(spec),
    };
    const resultEl = document.getElementById("json-result-box");
    const previewEl = document.getElementById("json-result-preview");
    previewEl.innerHTML = `
<div style="border-radius:8px;overflow:hidden;border:1px solid var(--border);margin-bottom:10px;">${jsonGeneratedStyle.previewHtml}</div>
<div style="font-size:13px;font-weight:700;color:${spec.accentColor || "var(--accent)"};">${jsonGeneratedStyle.name}</div>
<div style="font-size:12px;color:var(--muted);margin-top:4px;">${jsonGeneratedStyle.desc}</div>
<div style="display:flex;gap:6px;margin-top:8px;">
  ${jsonGeneratedStyle.colors.map((c, i) => `<div style="text-align:center;"><div style="width:24px;height:24px;border-radius:50%;background:${c};border:1px solid var(--border);margin:0 auto 2px;"></div><div style="font-size:9px;color:var(--muted);">${jsonGeneratedStyle.colorNames[i] || ""}</div></div>`).join("")}
</div>`;
    resultEl.style.display = "block";
    showToast("✅ 風格解析成功！");
  } catch (e) {
    showToast("❌ JSON 格式錯誤，請重新貼入");
    console.error(e);
  }
}

function saveJsonStyle() {
  if (!jsonGeneratedStyle) return;
  state.styles[jsonGeneratedStyle.id] = jsonGeneratedStyle;
  saveState();
  renderStylesGrid();
  showToast("✅「" + jsonGeneratedStyle.name + "」已加入風格庫！");
  switchView("styles", document.querySelector('[data-view="styles"]'));
}

function resetClaudeMode() {
  uploadedImagesC = [];
  jsonGeneratedStyle = null;
  document.getElementById("file-input-c").value = "";
  document.getElementById("claude-json-input").value = "";
  document.getElementById("claude-prompt-box").style.display = "none";
  document.getElementById("json-result-box").style.display = "none";
  document.getElementById("step2-card").style.opacity = "0.4";
  document.getElementById("step2-card").style.pointerEvents = "none";
  document.getElementById("step3-card").style.opacity = "0.4";
  document.getElementById("step3-card").style.pointerEvents = "none";
  renderThumbnailsC();
}

// Drag & drop for Mode C zone
document.addEventListener("DOMContentLoaded", () => {
  const zoneC = document.getElementById("upload-zone-c");
  if (zoneC) {
    zoneC.addEventListener("dragover", (e) => {
      e.preventDefault();
      zoneC.classList.add("drag-over");
    });
    zoneC.addEventListener("dragleave", () =>
      zoneC.classList.remove("drag-over"),
    );
    zoneC.addEventListener("drop", (e) => {
      e.preventDefault();
      zoneC.classList.remove("drag-over");
      addFilesC(
        Array.from(e.dataTransfer.files).filter((f) =>
          f.type.startsWith("image/"),
        ),
      );
    });
  }
});

// ════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════
loadState();
document.getElementById("email-subtabs").style.display = "flex";
// Initialize mode A as default and check API key
setTimeout(() => {
  checkApiKeyStatus();
}, 100);
