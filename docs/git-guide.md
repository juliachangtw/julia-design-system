# 🚀 GitHub 發布指南（Windows）

## 第一次設定（只需做一次）

### 步驟 1：安裝 Git
如果還沒安裝，前往 https://git-scm.com 下載安裝。
安裝後開啟「Git Bash」或「命令提示字元」執行以下指令。

### 步驟 2：設定你的身份
```bash
git config --global user.name "Julia Chang"
git config --global user.email "你的GitHub信箱@example.com"
```

### 步驟 3：在 GitHub 建立 Repo
1. 前往 https://github.com/new
2. Repository name：`julia-design-system`
3. Description：`AI 驅動的個人跨格式設計系統工具`
4. 選 **Public**（讓別人看到你的作品）
5. ❌ 不要勾選任何初始化選項（README / .gitignore）
6. 點「Create repository」

---

## 首次上傳專案

在你存放專案的資料夾中，開啟 Git Bash，執行：

```bash
# 進入專案資料夾（路徑改成你實際的位置）
cd C:\Users\Julia\Documents\julia-design-system

# 初始化 Git
git init

# 加入所有檔案
git add .

# 第一次 commit
git commit -m "🎉 feat: initial release v1.2.0 — Julia's Design System"

# 設定主分支名稱
git branch -M main

# 連結到你的 GitHub repo
git remote add origin https://github.com/juliachangtw/julia-design-system.git

# 上傳！
git push -u origin main
```

完成後前往 https://github.com/juliachangtw/julia-design-system 確認。

---

## 之後每次更新的流程

每次修改檔案後，執行：

```bash
# 查看哪些檔案有變動
git status

# 加入所有變動
git add .

# 寫下這次改了什麼（commit 訊息格式見下方）
git commit -m "你的更新說明"

# 推送到 GitHub
git push
```

---

## Commit 訊息格式建議

好的 commit 訊息讓你未來翻查歷史一目了然：

```
類型: 簡短說明（50字以內）
```

| 類型 | 意思 | 範例 |
|---|---|---|
| `feat` | 新功能 | `feat: 新增多圖上傳功能` |
| `fix` | 修復 Bug | `fix: 修復刪除風格失效問題` |
| `style` | 視覺調整 | `style: 調整面板主題色` |
| `docs` | 文件更新 | `docs: 更新 README` |
| `refactor` | 重構程式碼 | `refactor: 重構 saveState 邏輯` |

---

## 版本標籤（Tags）— 標記重要版本

每次發布新版本時，打上標籤：

```bash
# 建立標籤
git tag -a v1.2.0 -m "新增多圖上傳 + 修復刪除 Bug"

# 推送標籤到 GitHub
git push origin v1.2.0

# 推送所有標籤
git push origin --tags
```

---

## 建議的版本號規則

```
v主版本.次版本.修補版本
  │      │      └── 修 Bug（v1.2.1）
  │      └────────── 新增功能（v1.3.0）
  └───────────────── 大改版（v2.0.0）
```

---

## 快速參考卡

| 動作 | 指令 |
|---|---|
| 查看狀態 | `git status` |
| 加入所有變動 | `git add .` |
| 提交 | `git commit -m "說明"` |
| 推送 | `git push` |
| 查看歷史 | `git log --oneline` |
| 建立標籤 | `git tag -a v1.x.x -m "說明"` |
| 推送標籤 | `git push origin --tags` |
