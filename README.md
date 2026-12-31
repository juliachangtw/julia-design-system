# Julia's Design System

> 一個由 AI 驅動的個人跨格式設計系統工具，讓所有文件輸出保持一致的視覺風格。

[![Version](https://img.shields.io/badge/version-1.3.0-c0392b)](CHANGELOG.md)
[![Built with](https://img.shields.io/badge/built%20with-Claude%20AI-orange)](https://claude.ai)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-blue)](https://juliachangtw.github.io/julia-design-system/)

---

## 立即使用

**直接在瀏覽器開啟（無需安裝）：**

👉 [https://juliachangtw.github.io/julia-design-system/](https://juliachangtw.github.io/julia-design-system/)

---

## 功能特色

| 功能 | 說明 |
| --- | --- |
| 🗂 **風格庫** | 內建 7 種設計風格，可切換、管理，自訂風格自動儲存 |
| 🖼 **圖片建立風格** | 上傳 1–5 張參考圖，AI 自動分析產生新風格 |
| 📄 **模板產生器** | 一鍵輸出 HTML Email / 網頁 / Markdown / Word / PPT 格式 |
| 📸 **IG 圖片規格** | 產生 1:1 方形貼文或 9:16 限時動態的設計規格與視覺預覽 |
| 🗞 **新聞摘要 Email** | 專屬格式：3 篇必讀文章 + 摘要 + 出處連結 |
| 🌗 **5 種面板主題** | 深色 / 淺色 / 暖米 / 藍灰 / 純白 |
| 💾 **持久儲存** | 風格庫與設定自動存入 localStorage，下次開啟即時還原 |

---

## 快速開始

### 方式一：直接用網頁（推薦）

[https://juliachangtw.github.io/julia-design-system/](https://juliachangtw.github.io/julia-design-system/)

### 方式二：Clone 到本機

```bash
git clone https://github.com/juliachangtw/julia-design-system.git

# 直接用瀏覽器開啟
open index.html   # Mac
start index.html  # Windows
```

> 圖片 AI 分析功能需在「個人設定」填入 Anthropic API Key，或在 Claude.ai Artifacts 環境中執行。

---

## 專案結構

```text
julia-design-system/
├── index.html             # 主程式入口
├── style.css              # 全域樣式
├── js/
│   ├── data.js            # 狀態管理 & localStorage 儲存
│   ├── render.js          # 風格庫渲染 & 操作
│   ├── templates.js       # 模板產生器（含 IG 圖片）
│   ├── upload.js          # 圖片上傳 & AI 分析
│   └── app.js             # 設定、導航、工具函數
├── CHANGELOG.md           # 版本更新紀錄
├── README.md              # 專案說明
└── docs/
    └── development-log.md # 開發歷程筆記
```

---

## 支援的輸出格式

### Email 格式

- **一般電子報** — 標題、摘要、重點區塊、CTA 按鈕
- **新聞收集摘要** — 3 篇精選文章 + 說明 + 出處連結

### 圖片格式

- **IG 方形貼文** — 1:1（1080×1080 px），含設計規格書與視覺預覽
- **IG 限時動態** — 9:16（1080×1920 px），含設計規格書與視覺預覽

### 其他文件格式

- `HTML` 網頁
- `Markdown`（適合 Notion、GitHub）
- `Word` 設計指引
- `PowerPoint` 設計指引

---

## 內建風格

| # | 風格名稱 | 色系 | 適合用途 |
| --- | --- | --- | --- |
| 01 | 雜誌編輯風 ⭐ | 米白 × 紅黑 | 深度內容、知識型電子報 |
| 02 | 企業簡潔風 | 深藍 × 白 | 企業報告、B2B |
| 03 | 活潑暖色風 | 橘 × 米白 | 品牌行銷、電子報 |
| 04 | 高端奢華風 | 黑 × 金 | 精品、高端服務 |
| 05 | 科技數據風 | 深底 × 青藍 | 科技產品、AI 報告 |
| 06 | 柔和粉彩風 | 紫粉綠 | 個人品牌、創作者 |
| 07 | [柔霧粉紫・長頁敘事風](docs/design-references/ecsoga-groupkit/DESIGN.md) | 暖白 × 莓紅 × 深紫 | 數位產品、課程、互動 Landing Page |

第 07 種提供通用模板配色與風格卡片；製作長頁網站時另參閱完整設計規格的區塊與互動指引。

---

## 技術架構

- **純前端**：HTML + CSS + Vanilla JavaScript，零依賴
- **AI 整合**：Anthropic Claude API（圖片分析、風格生成）
- **儲存**：`localStorage` 持久化，關閉瀏覽器再開也不會消失
- **主題系統**：CSS Custom Properties（`data-theme` 切換）
- **部署**：GitHub Pages（零設定，自動部署）

---

## 開發歷程摘要

這個工具從一個簡單的問題出發：

> *「我每次都要重新告訴 AI 我的設計風格，能不能做成一個隨時可以用的工具？」*

整個開發過程透過與 Claude AI 的對話迭代完成，從風格選擇器 → 設計系統管理工具 → 多格式模板產生器，共歷經數個主要版本。

詳細開發日誌請見 [docs/development-log.md](docs/development-log.md)

---

## 版本紀錄

詳見 [CHANGELOG.md](CHANGELOG.md)

---

## 作者

**Julia Chang** — [@juliachangtw](https://github.com/juliachangtw)

Built with [Claude AI](https://claude.ai)
