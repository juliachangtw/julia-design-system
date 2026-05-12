# 📋 Changelog

所有版本更新紀錄依照 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/) 格式撰寫，
版本號遵循 [Semantic Versioning](https://semver.org/lang/zh-TW/)。

---

## [1.3.0] — 2026-05-12

### ✨ 新增

- **IG 圖片模板**：模板產生器新增「📸 IG 圖片」格式，支援兩種比例：
  - 1:1 方形貼文（1080×1080 px）
  - 9:16 限時動態（1080×1920 px）
  - 每種比例提供 iframe 視覺預覽 + 完整設計規格書（色彩、字體、間距、結構骨架、製作工具建議）

### 🐛 修復

- **Email / IG 子分頁互相干擾**：`switchEmailSub()` 改為只清除 `#email-subtabs` 內的按鈕 active 狀態，避免誤清 IG 子分頁；新增 `switchIgSub()` 同理只清 `#ig-subtabs`

### 🚀 部署

- **主程式改名**：`julia-design-system.html` → `index.html`，符合 GitHub Pages 慣例
- **啟用 GitHub Pages**：repo 改為 public，Pages 部署於 `main` branch 根目錄
- **網頁連結**：[https://juliachangtw.github.io/julia-design-system/](https://juliachangtw.github.io/julia-design-system/)

### 📝 文件

- **README 全面更新**：加入網頁連結、IG 功能說明、正確的專案結構（含 `js/` 資料夾）、修正所有 markdown lint 警告

---

## [1.2.0] — 2026-04-22

### ✨ 新增
- 上傳圖片建立風格：支援同時上傳 **1–5 張**圖片，每張附帶角色說明（整體版面 / 標題區 / 內文段落 / 色彩應用 / 細節元素）
- 縮圖管理介面：每張圖可單獨移除（✕ 按鈕），並顯示剩餘可新增數量
- AI 分析結果新增：**標題比例**、**版面密度**、**字型風格**三項規格

### 🐛 修復
- **刪除自訂風格失效**：根本原因為 `saveState()` 將 builtin 風格的大量 HTML 寫入 storage 導致 JSON 過大，存入失敗。修法：`saveState()` 改為只儲存自訂風格（`builtin: false`），builtin 風格由程式碼重新建構
- 修復重新載入頁面後自訂風格消失的問題

### 🔄 調整
- `loadState()` 重構：明確分離 builtin 與自訂風格的合併邏輯
- `saveState()` 重構：輸出結構改為 `{ activeStyleId, userName, ..., customStyles: {} }`

---

## [1.1.0] — 2026-04-22

### ✨ 新增
- **5 種面板主題切換**：深色 🌑 / 淺色 ☀️ / 暖米 📜 / 藍灰 🌊 / 純白 ⬜
- 主題選擇持久儲存，重啟後自動還原
- CSS Custom Properties 主題系統（`data-theme` attribute 切換）
- **新聞收集摘要 Email 模板**（全新格式）：
  - 本期重點速覽（3 項條列）
  - 3 篇必讀文章區塊，每篇含：標題連結、出處媒體、日期、「這篇在說什麼」、「為什麼值得讀」、閱讀全文按鈕
  - 編輯導讀與結語
- Email 格式新增子分頁切換（一般電子報 / 新聞收集摘要）

### 🔄 調整
- Sidebar 新增主題切換列，取代原本固定的深色面板

---

## [1.0.0] — 2026-04-22

### 🎉 首次發布

#### 核心功能
- **風格庫**：6 種內建設計風格（雜誌編輯 / 企業簡潔 / 活潑暖色 / 高端奢華 / 科技數據 / 柔和粉彩）
- **設為使用中**：切換後所有模板即時套用新風格
- **上傳圖片建立風格**：單張圖片 AI 分析，自動萃取色彩、排版、氣質，產生新風格加入風格庫
- **模板產生器**：5 種格式一鍵輸出
  - 📧 HTML Email（一般電子報）
  - 🌐 HTML 網頁
  - 📝 Markdown
  - 📄 Word 設計指引
  - 📊 PPT 設計指引
- **個人設定**：名稱、職稱、Email、網站、Emoji 規則，自動帶入所有模板
- **持久儲存**：`window.storage` API，設定與自訂風格跨 session 保留

#### 設計決策
- 純前端單檔架構（無框架、無 build step）
- CSS Custom Properties 驅動的主題色系
- 風格卡片預覽 HTML 內嵌（builtin 不存 storage，避免 JSON 肥大）

---

## [0.2.0] — 2026-04-22（開發階段）

### 內容
- 加入持久儲存（`window.storage`）
- 加入圖片上傳 → AI 分析 → 產生風格流程
- 加入風格庫管理（新增、刪除、切換）
- 加入模板產生器（Email / HTML / Markdown / Word / PPT）

---

## [0.1.0] — 2026-04-22（概念驗證）

### 內容
- 6 種風格視覺選擇器（互動式卡片預覽）
- 用戶可點選風格並回報偏好
- 確認核心風格方向：雜誌編輯風（米白 × 紅黑 × Playfair Display）
