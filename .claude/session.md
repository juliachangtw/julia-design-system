# 工作階段紀錄

**最後更新**：2026-05-12

## 本次完成

- **IG 圖片模板**：模板產生器新增「📸 IG 圖片」格式，含 1:1 方形貼文與 9:16 限時動態兩種子選項，各提供 iframe 視覺預覽與完整設計規格書
- **子分頁 bug 修正**：`switchEmailSub()` / `switchIgSub()` 各自限縮 querySelector 範圍，Email 與 IG 子分頁互不干擾
- **主程式改名**：`julia-design-system.html` → `index.html`，方便 GitHub Pages 預設路由
- **GitHub Pages 啟用**：repo 改為 public，Pages 部署於 main branch 根目錄，網址為 https://juliachangtw.github.io/julia-design-system/
- **README 更新**：加入網頁連結、IG 功能說明、更新專案結構（含 js/ 資料夾）
- **CHANGELOG 更新**：新增 v1.3.0 紀錄
- **確認 API Key 安全**：掃描所有檔案，無明文 key，localStorage 儲存在使用者本地

## 下次繼續

- 更新 `docs/development-log.md`：補上 v1.3.0 開發歷程（IG 模板、GitHub Pages 部署決策）
- 考慮新增「匯出 PNG」功能：讓 IG 預覽可以直接下載圖檔（可用 html2canvas 或 puppeteer）
- 手動輸入色彩建立風格（不依賴 AI 分析圖片）
- 更多 Email 格式（活動邀請、產品發布）

## 注意事項

- GitHub Pages 建置約需 1–2 分鐘，第一次推上去後稍等再確認網址是否生效
- Repo 已從 private 改為 **public**，原始碼對外公開
- `localStorage` key 為 `julia_ds_v2`，本機與 GitHub Pages 版本的風格庫資料互相獨立（不同 origin）
- 越南語廣告訊息出現在使用者訊息中（「Ghiền Mì Gõ」）屬外部干擾，非使用者本人意圖，已忽略
