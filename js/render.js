// RENDER
// ════════════════════════════════════════════
function renderAll() {
  renderSidebar();
  renderStylesGrid();
  renderTemplate();
  loadSettings();
}

function renderSidebar() {
  const style = state.styles[state.activeStyleId];
  if (!style) return;
  document.getElementById("sidebar-style-name").textContent = style.name;
  const colorsEl = document.getElementById("sidebar-colors");
  colorsEl.innerHTML = style.colors
    .map(
      (c) =>
        `<div class="color-dot" style="background:${c}" title="${c}"></div>`,
    )
    .join("");
}

function renderStylesGrid() {
  const grid = document.getElementById("styles-grid");
  const styles = Object.values(state.styles);
  grid.innerHTML = styles
    .map(
      (s) => `
    <div class="style-card ${s.id === state.activeStyleId ? "active-card" : ""}" id="card-${s.id}">
<div class="active-badge">使用中</div>
<div class="card-preview">${s.previewHtml || `<div style="height:160px;background:${s.colors[0]};display:flex;align-items:center;justify-content:center;color:${s.colors[1]};font-size:20px;font-weight:700;">${s.name}</div>`}</div>
<div class="card-info">
  <div class="card-style-name" style="color:${s.colors[2] || s.colors[1]}">${s.name}</div>
  <div class="card-style-desc">${s.desc}</div>
  <div class="card-colors">
    ${s.colors.map((c, i) => `<div class="card-color" style="background:${c}" title="${s.colorNames?.[i] || c}"></div>`).join("")}
    <span style="font-size:11px;color:var(--muted);margin-left:4px;">${(s.colorNames || []).join(" · ")}</span>
  </div>
  <div class="card-actions">
    <button class="btn-sm btn-primary card-use-btn" data-id="${s.id}">設為使用中</button>
    ${!s.builtin ? `<button class="btn-sm btn-danger card-del-btn" data-id="${s.id}">刪除</button>` : ""}
  </div>
</div>
    </div>`,
    )
    .join("");

  // Attach events via delegation (avoids all quote-escaping issues with dynamic IDs)
  grid.querySelectorAll(".card-use-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveStyle(btn.dataset.id));
  });
  grid.querySelectorAll(".card-del-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteStyle(btn.dataset.id));
  });
}

// ════════════════════════════════════════════
// STYLE ACTIONS
// ════════════════════════════════════════════
function setActiveStyle(id) {
  state.activeStyleId = id;
  saveState();
  renderSidebar();
  renderStylesGrid();
  renderTemplate();
  showToast(`✅ 已切換至「${state.styles[id].name}」`);
}

function deleteStyle(id) {
  const style = state.styles[id];
  if (!style) {
    showToast("⚠️ 找不到此風格");
    return;
  }
  if (style.builtin) {
    showToast("⚠️ 內建風格無法刪除");
    return;
  }
  if (!confirm("確定要刪除「" + style.name + "」嗎？")) return;
  delete state.styles[id];
  if (state.activeStyleId === id) state.activeStyleId = "editorial";
  saveState();
  // Verify it was actually removed
  const check = localStorage.getItem(STORAGE_KEY);
  if (check) {
    const parsed = JSON.parse(check);
    if (parsed.customStyles && parsed.customStyles[id]) {
      delete parsed.customStyles[id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
  }
  renderAll();
  showToast("🗑 已刪除風格");
}

// ════════════════════════════════════════════
