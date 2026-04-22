// ????????????????????????????????????????????
// IMAGE UPLOAD & AI ANALYSIS (multi-image)
// ????????????????????????????????????????????
let generatedStyle = null;
let uploadedImages = []; // [{src, type, name}]

function handleFileSelect(e) {
  const files = Array.from(e.target.files);
  addFiles(files);
  e.target.value = ""; // allow re-selecting same files
}

function addFiles(files) {
  const remaining = 5 - uploadedImages.length;
  const toAdd = files.slice(0, remaining);
  toAdd.forEach((file) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedImages.push({
        src: ev.target.result,
        type: file.type,
        name: file.name,
      });
      renderThumbnails();
    };
    reader.readAsDataURL(file);
  });
  if (files.length > remaining) showToast(`?? ?憭?5 撘蛛?撌脩??擗??);
}

function renderThumbnails() {
  const zone = document.getElementById("upload-zone");
  const previewsEl = document.getElementById("upload-previews");
  const metaEl = document.getElementById("upload-meta");
  const countEl = document.getElementById("upload-count");
  const titleEl = document.getElementById("upload-title");
  const descEl = document.getElementById("upload-desc");
  const iconEl = document.getElementById("upload-icon");

  if (uploadedImages.length === 0) {
    previewsEl.style.display = "none";
    metaEl.style.display = "none";
    iconEl.style.display = "";
    titleEl.style.display = "";
    descEl.style.display = "";
    zone.onclick = () => document.getElementById("file-input").click();
    return;
  }

  // Hide default prompt, show thumbnails
  iconEl.style.display = "none";
  titleEl.style.display = "none";
  descEl.style.display = "none";
  zone.onclick = null;

  previewsEl.style.display = "flex";
  metaEl.style.display = "flex";
  countEl.textContent = `撌脤 ${uploadedImages.length} / 5 撘琛;

  previewsEl.innerHTML =
    uploadedImages
      .map(
        (img, i) => `
    <div class="thumb-wrap">
<img src="${img.src}" alt="img${i}">
<div class="thumb-remove" data-idx="${i}">??/div>
<div class="thumb-label">${i + 1}</div>
    </div>`,
      )
      .join("") +
    (uploadedImages.length < 5
      ? `
    <div class="thumb-add" onclick="document.getElementById('file-input').click()">
<span style="font-size:20px;">嚗?/span>
<span>?啣?</span>
    </div>`
      : "");

  previewsEl.querySelectorAll(".thumb-remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      uploadedImages.splice(parseInt(btn.dataset.idx), 1);
      renderThumbnails();
    });
  });
}

// Drag & drop
const zone = document.getElementById("upload-zone");
zone.addEventListener("dragover", (e) => {
  e.preventDefault();
  zone.classList.add("drag-over");
});
zone.addEventListener("dragleave", () =>
  zone.classList.remove("drag-over"),
);
zone.addEventListener("drop", (e) => {
  e.preventDefault();
  zone.classList.remove("drag-over");
  const files = Array.from(e.dataTransfer.files).filter((f) =>
    f.type.startsWith("image/"),
  );
  if (files.length) addFiles(files);
});

async function analyzeImages() {
  if (uploadedImages.length === 0) {
    showToast("隢?銝??");
    return;
  }

  const box = document.getElementById("analyzing-box");
  const status = document.getElementById("analyzing-status");
  const bar = document.getElementById("analyze-bar");
  const resultBox = document.getElementById("result-box");
  resultBox.classList.remove("show");
  box.classList.add("show");
  document.getElementById("upload-meta").style.display = "none";

  const steps = [
    "霈?????摰?..",
    "?????蜓閬敶?..",
    "瘥???蝯?撌桃...",
    "??璅?????惜甈?..",
    "蝬????????閮剛?隤?...",
    "?Ｙ?蝯曹?憸冽閬...",
  ];
  let si = 0;
  const interval = setInterval(() => {
    if (si < steps.length) {
      status.textContent = steps[si++];
      bar.style.width = `${Math.round((si / steps.length) * 85)}%`;
    }
  }, 900);

  try {
    // Build multi-image content array for API
    const contentArr = uploadedImages.map((img, i) => ({
      type: "image",
      source: {
        type: "base64",
        media_type: img.type || "image/jpeg",
        data: img.src.split(",")[1],
      },
    }));

    const prompt = `You are a professional design system analyst. I'm providing ${uploadedImages.length} reference image(s) that together represent a desired design style. These images may show different aspects: overall layout, title areas, body text sections, or color usage examples.

Analyze ALL images holistically and synthesize a unified design style specification that captures the common visual language across all of them.

Return ONLY a valid JSON object (no markdown, no backticks, no explanation) with exactly this structure:
{
  "name": "憸冽?迂嚗?-6?葉??嚗??祆擃除鞈迎?",
  "desc": "憸冽?膩嚗?5-45?葉??嚗牧??閬箇?脰??拙??券?",
  "mood": "?湧?瘞?嚗?嚗澈?扛?陛瞏?璆准暑瞏??移蝺鳴?",
  "colors": ["#hex_bg","#hex_text","#hex_accent","#hex_muted"],
  "colorNames": ["?","銝餅?摮?,"撘瑁矽??,"甈∟???],
  "bgColor": "#hex",
  "textColor": "#hex",
  "accentColor": "#hex",
  "mutedColor": "#hex",
  "fontStyle": "摮?憸冽撱箄降嚗erif/sans-serif/mixed嚗?瘞?釭?膩嚗?,
  "layoutNote": "???寡嚗?嚗祝擛??賬?皝?閮??嚗?
}

Focus on: the dominant background tone, the primary text/heading color, the most prominent accent/brand color, and a secondary muted color for subtitles or captions. Make name and desc in Traditional Chinese.`;

    contentArr.push({ type: "text", text: prompt });

    // Get API key ??from state (user entered) or env (Claude Artifacts context)
    const apiKey = state.apiKey || "";
    if (!apiKey) {
      clearInterval(interval);
      box.classList.remove("show");
      document.getElementById("upload-meta").style.display = "flex";
      bar.style.width = "0%";
      showToast("?? 隢??啜犖閮剖??‵??Anthropic API Key");
      switchView(
        "settings",
        document.querySelector('[data-view="settings"]'),
      );
      return;
    }

    const response = await fetch(
      "https://api.anthropic.com/v1/messages",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: contentArr }],
        }),
      },
    );

    clearInterval(interval);
    bar.style.width = "100%";

    const data = await response.json();
    const rawText = data.content.map((c) => c.text || "").join("");
    const clean = rawText.replace(/```json|```/g, "").trim();
    const spec = JSON.parse(clean);

    generatedStyle = {
      id: "custom_" + Date.now(),
      name: spec.name || "?芾?憸冽",
      desc: spec.desc || "敺??????閮剛?憸冽",
      colors: spec.colors || [
        spec.bgColor,
        spec.textColor,
        spec.accentColor,
        spec.mutedColor,
      ],
      colorNames: spec.colorNames || ["?", "??", "撘瑁矽", "甈∟?"],
      builtin: false,
      previewHtml: generatePreviewHtml(spec),
    };

    box.classList.remove("show");
    showResult(generatedStyle, spec);
  } catch (err) {
    clearInterval(interval);
    box.classList.remove("show");
    document.getElementById("upload-meta").style.display = "flex";
    bar.style.width = "0%";
    showToast("????憭望?嚗??岫");
    console.error(err);
  }
}

function generatePreviewHtml(spec) {
  const bg = spec.bgColor || spec.colors?.[0] || "#fff";
  const text = spec.textColor || spec.colors?.[1] || "#000";
  const accent = spec.accentColor || spec.colors?.[2] || "#333";
  const muted = spec.mutedColor || spec.colors?.[3] || "#888";
  return `
    <div style="background:${bg};padding:22px 26px;height:160px;display:flex;flex-direction:column;justify-content:center;gap:9px;font-family:sans-serif;">
<div style="font-size:9px;letter-spacing:3px;text-transform:uppercase;color:${accent};">${spec.mood || "STYLE"}</div>
<div style="height:2px;background:${accent};width:40px;"></div>
<div style="font-size:17px;font-weight:700;color:${text};line-height:1.25;">${spec.name}</div>
<div style="font-size:12px;color:${muted};line-height:1.6;">${spec.desc}</div>
<div style="display:flex;gap:6px;margin-top:2px;">
  ${(spec.colors || [bg, text, accent, muted]).map((c) => `<div style="width:14px;height:14px;border-radius:50%;background:${c};border:1px solid rgba(0,0,0,0.1);"></div>`).join("")}
</div>
    </div>`;
}

function showResult(style, spec) {
  const resultBox = document.getElementById("result-box");
  const previewArea = document.getElementById("result-preview");
  const accent = spec.accentColor || style.colors[2];

  // Build thumbnail row from uploaded images
  const thumbs = uploadedImages
    .map(
      (img) =>
        `<img src="${img.src}" style="width:72px;height:72px;object-fit:cover;border-radius:6px;border:1px solid var(--border);">`,
    )
    .join("");

  previewArea.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px;">
<div>
  <div style="font-size:10px;color:var(--muted);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">????${uploadedImages.length} 撘蛛?</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;">${thumbs}</div>
</div>
<div>
  <div style="font-size:10px;color:var(--muted);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">?Ｙ??◢?潮?閬?/div>
  <div style="border-radius:8px;overflow:hidden;border:1px solid var(--border);">${style.previewHtml}</div>
  <div style="margin-top:12px;">
    <div style="font-size:13px;font-weight:700;color:${accent};margin-bottom:4px;">${style.name}</div>
    <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${style.desc}</div>
    <div style="font-size:11px;color:var(--muted);margin-bottom:8px;">瘞?嚗?{spec.mood || "??}??摮?嚗?{spec.fontStyle || "??}</div>
    <div style="display:flex;gap:6px;">
      ${style.colors
        .map(
          (c, i) => `
        <div style="text-align:center;">
          <div style="width:28px;height:28px;border-radius:50%;background:${c};border:1px solid var(--border);margin:0 auto 3px;"></div>
          <div style="font-size:9px;color:var(--muted);">${style.colorNames?.[i] || ""}</div>
        </div>`,
        )
        .join("")}
    </div>
  </div>
</div>
    </div>`;
  resultBox.classList.add("show");
}

function resetUpload() {
  uploadedImages = [];
  document.getElementById("analyzing-box").classList.remove("show");
  document.getElementById("result-box").classList.remove("show");
  document.getElementById("file-input").value = "";
  generatedStyle = null;
  renderThumbnails();
  document.getElementById("analyze-bar").style.width = "0%";
}

function saveGeneratedStyle() {
  if (!generatedStyle) return;
  state.styles[generatedStyle.id] = generatedStyle;
  saveState();
  renderStylesGrid();
  showToast(`??{generatedStyle.name}?歇?憸冽摨恬?`);
  switchView("styles", document.querySelector('[data-view="styles"]'));
}

