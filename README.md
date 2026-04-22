# 🎨 Julia's Design System

> 一個由 AI 驅動的個人跨格式設計系統工具，讓所有文件輸出保持一致的視覺風格。

[![Version](https://img.shields.io/badge/version-1.2.0-c0392b)](#)
[![Built with](https://img.shields.io/badge/built%20with-Claude%20AI-orange)](#)
[![License](https://img.shields.io/badge/license-MIT-green)](#)

---

## ✨ 功能特色

| 功能 | 說明 |
|---|---|
| 🗂 **風格庫** | 內建 6 種設計風格，可切換、管理 |
| 🖼 **圖片建立風格** | 上傳 1–5 張參考圖，AI 自動分析產生新風格 |
| 📄 **模板產生器** | 一鍵輸出 HTML Email / 網頁 / Markdown / Word / PPT 格式 |
| 🗞 **新聞摘要 Email** | 專屬格式：3 篇必讀文章 + 摘要 + 出處連結 |
| 🌗 **5 種面板主題** | 深色 / 淺色 / 暖米 / 藍灰 / 純白 |
| 💾 **持久儲存** | 風格庫與設定自動儲存，下次開啟即時還原 |

---

## 🚀 快速開始

這是一個**純前端單檔工具**，無需安裝任何套件。

```bash
# 1. Clone 專案
git clone https://github.com/juliachangtw/julia-design-system.git

# 2. 直接用瀏覽器開啟
open julia-design-system.html   # Mac
start julia-design-system.html  # Windows
```

> ⚠️ 圖片 AI 分析功能需在 [Claude.ai Artifacts](https://claude.ai) 環境中執行才能呼叫 API。

---

## 📁 專案結構

```
julia-design-system/
├── julia-design-system.html   # 主程式（單檔應用）
├── CHANGELOG.md               # 版本更新紀錄
├── README.md                  # 專案說明
└── docs/
    └── development-log.md     # 開發歷程筆記
```

---

## 🛠 開發歷程摘要

這個工具從一個簡單的問題出發：

> *「我每次都要重新告訴 AI 我的設計風格，能不能做成一個隨時可以用的工具？」*

整個開發過程透過與 Claude AI 的對話迭代完成，從風格選擇器 → 設計系統管理工具 → 多格式模板產生器，共歷經 **5 個主要版本**。

詳細開發日誌請見 [`docs/development-log.md`](docs/development-log.md)

---

## 📋 支援的輸出格式

### Email 格式
- **一般電子報** — 標題、摘要、重點區塊、CTA 按鈕
- **新聞收集摘要** — 3 篇精選文章 + 說明 + 出處連結

### 其他格式
- `HTML` 網頁
- `Markdown`（適合 Notion、GitHub）
- `Word` 設計指引
- `PowerPoint` 設計指引

---

## 🎨 內建風格

| # | 風格名稱 | 色系 | 適合用途 |
|---|---|---|---|
| 01 | 雜誌編輯風 ⭐ | 米白 × 紅黑 | 深度內容、知識型電子報 |
| 02 | 企業簡潔風 | 深藍 × 白 | 企業報告、B2B |
| 03 | 活潑暖色風 | 橘 × 米白 | 品牌行銷、電子報 |
| 04 | 高端奢華風 | 黑 × 金 | 精品、高端服務 |
| 05 | 科技數據風 | 深底 × 青藍 | 科技產品、AI 報告 |
| 06 | 柔和粉彩風 | 紫粉綠 | 個人品牌、創作者 |

---

## 🔧 技術架構

- **純前端**：HTML + CSS + Vanilla JavaScript，零依賴
- **AI 整合**：Anthropic Claude API（圖片分析、風格生成）
- **儲存**：`window.storage` 持久化（Claude Artifacts 環境）
- **主題系統**：CSS Custom Properties（`data-theme` 切換）

---

## 📝 版本紀錄

詳見 [CHANGELOG.md](CHANGELOG.md)

---

## 👤 作者

**Julia Chang** — [@juliachangtw](https://github.com/juliachangtw)

*Built with ❤️ and Claude AI*
