// TEMPLATE GENERATOR
// ════════════════════════════════════════════
let currentFormat = "email";

function switchFormat(fmt, el) {
  currentFormat = fmt;
  document
    .querySelectorAll(".format-tab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("email-subtabs").style.display =
    fmt === "email" ? "flex" : "none";
  document.getElementById("ig-subtabs").style.display =
    fmt === "ig" ? "flex" : "none";
  renderTemplate();
}

function switchEmailSub(sub, el) {
  currentEmailSub = sub;
  document
    .querySelectorAll("#email-subtabs .email-subtab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  renderTemplate();
}

function switchIgSub(ratio, el) {
  currentIgRatio = ratio;
  document
    .querySelectorAll("#ig-subtabs .email-subtab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  renderTemplate();
}

function generateCompactGuide(s, u, format, sub) {
  if (format === "email")
    return sub === "news"
      ? generateNewsEmailSpec(s, u)
      : generateGeneralEmailSpec(s, u);
  if (format === "html") return generateHTMLSpec(s, u);
  if (format === "markdown") return generateMarkdownSpec(s, u);
  if (format === "word") return generateWordGuide(s, u);
  if (format === "ppt") return generatePPTGuide(s, u);
  if (format === "ig") return generateIGSpec(s, u, sub);
  return "";
}

function generateNewsEmailSpec(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  return `══════════════════════════════════════════════════
新聞摘要 Email — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 色彩系統
──────────────────────────────────────
  主色   ${accent}
    → 「必讀 01」標籤背景、速覽方塊整體背景
    → Header 底部 3px 分隔線、眉標文字色
    → 「閱讀全文 →」按鈕外框 + 文字色

  背景   ${bg}
    → 整體 Email 底色、所有文章卡片區塊背景

  文字   ${text}
    → 品牌名、H1 主標題、所有文章標題連結
    → 內文段落、「必讀 02」標籤背景

  次要   ${muted}
    → Header 副標籤、日期、出處媒體名稱
    → 編輯導讀、結語斜體、「必讀 03」標籤背景

② 間距系統
──────────────────────────────────────
  Header padding              24px 36px 20px
  主標題區 padding             28px 36px 20px
  文章區塊 padding             24px 36px 0
  速覽方塊 padding             18px 20px
  文章標題 → 出處 間距          6px (padding-top)
  出處 → 說明段落 間距          12px (padding-top)
  段落間距                     10px (padding-top)
  說明 → 按鈕 間距             14px 0 20px
  文章間分隔線透明度             0.08

③ 字體層級
──────────────────────────────────────
  品牌名       Georgia, 20px, 700, letter-spacing -0.3px, 色 ${text}
  Header 副標  9px, uppercase, letter-spacing 3px, 色 ${muted}
  日期         10px, letter-spacing 1px, 色 ${muted}
  速覽區標題   10px, 700, uppercase, letter-spacing 2px, 白色
  速覽條目     13px, 白色, 行距 1.6
  眉標         9px, uppercase, letter-spacing 3px, 色 ${accent}
  H1 主標      Georgia, 24px, 700, 行距 1.3, 色 ${text}
  編輯導讀     12px, 行距 1.7, 色 ${muted}
  文章標題     Georgia, 18px, 700, 行距 1.3, 色 ${text}
  出處說明     10px, 色 ${muted}
  出處連結     10px, 700, 色 ${accent}, 無底線
  內文正文     13px, 行距 1.9, 色 ${text}
  結語斜體     13px, italic, 行距 1.8, 色 ${muted}

④ 元件規格
──────────────────────────────────────
  「必讀 01」標籤
    background: ${accent}  color: #fff
    font-size: 9px  font-weight: 700  letter-spacing: 2px
    text-transform: uppercase
    padding: 3px 10px  border-radius: 3px

  「必讀 02」標籤
    background: ${text}  color: ${bg}（其餘同上）

  「必讀 03」標籤
    background: ${muted}  color: #fff（其餘同上）

  速覽條目編號
    display: inline-block
    background: rgba(255,255,255,0.25)  border-radius: 3px
    padding: 1px 7px  font-size: 10px  font-weight: 700

  文章標題連結
    font-family: Georgia,serif  font-size: 18px  font-weight: 700
    color: ${text}  text-decoration: none  line-height: 1.3

  「閱讀全文 →」按鈕
    background: transparent  border: 1.5px solid ${accent}
    color: ${accent}  font-size: 11px  font-weight: 700
    padding: 7px 18px  border-radius: 4px
    letter-spacing: 0.5px  display: inline-block

  文章間分隔線
    height: 1px  background: ${text}  opacity: 0.08

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  Header
  ├─ 品牌名（Georgia 20px 700）＋ 右側日期
  └─ 底部 3px solid ${accent}

  主標題區
  ├─ 眉標（9px uppercase 主色）
  ├─ H1（Georgia 24px 700）
  ├─ 速覽方塊（${accent} 背景，3 條條目）
  └─ 編輯導讀（12px 次要色）

  文章 01
  ├─「必讀 01」標籤（${accent} 背景）
  ├─ 文章標題連結（Georgia 18px）
  ├─ 出處媒體 + 日期
  ├─ 📌 這篇在說什麼（2–3 句）
  ├─ 💡 為什麼值得讀（1–2 句）
  └─「閱讀全文 →」按鈕

  文章 02（標籤改 ${text} 背景、${bg} 文字）
  文章 03（標籤改 ${muted} 背景、白字）

  結語
  └─ 斜體感謝語（13px italic 次要色）

  Footer（背景 ${text}）
  ├─ Emoji + 品牌名 ${name}
  ├─ Email / 網站（若有）
  └─ 取消訂閱連結`;
}

function generateGeneralEmailSpec(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  return `══════════════════════════════════════════════════
一般電子報 Email — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 色彩系統
──────────────────────────────────────
  主色   ${accent}
    → Header 底部 3px 分隔線
    → 眉標（Vol. / 期別）文字色
    → 強調引言左側線、重點方塊外框
    → CTA 按鈕背景

  背景   ${bg}
    → 整體底色、所有區塊背景

  文字   ${text}
    → 品牌名、H1 主標題
    → 內文段落、Footer 反白文字

  次要   ${muted}
    → 期號說明、副標摘要
    → 引言文字、Footer 輔助說明

② 間距系統
──────────────────────────────────────
  Header padding              28px 36px 20px
  Hero 區 padding             32px 36px 24px
  內文區 padding              0 36px 28px
  重點方塊 padding             18px 20px
  引言左側線內距               14px (padding-left)
  段落間距                     16px (margin-bottom)
  Footer padding               20px 36px

③ 字體層級
──────────────────────────────────────
  品牌名      Georgia, 22px, 700, 色 ${text}
  副標籤      10px, uppercase, letter-spacing 3px, 色 ${muted}
  眉標        9px, uppercase, letter-spacing 3px, 色 ${accent}
  H1 主標     Georgia, 28px, 700, 行距 1.25, 色 ${text}
  引言文字    14px, italic, 行距 1.8, 色 ${muted}
              ← border-left 3px solid ${accent}，padding-left 14px
  重點標題    11px, 700, uppercase, letter-spacing 2px, 色 ${accent}
  重點內文    13px, 行距 1.8, 色 ${text}
  內文正文    14px, 行距 1.9, 色 ${text}
  CTA 文字    13px, 700, letter-spacing 0.5px, 白色

④ 元件規格
──────────────────────────────────────
  引言區塊（Hero 下方）
    border-left: 3px solid ${accent}
    padding-left: 14px
    font-size: 14px  font-style: italic
    color: ${muted}  line-height: 1.8

  重點摘要方塊
    border: 1px solid ${accent}  border-radius: 6px
    padding: 18px 20px
    標題：11px 700 uppercase 色 ${accent}
    條列：13px ${text} 行距 1.8

  CTA 按鈕
    background: ${accent}  color: #fff
    font-size: 13px  font-weight: 700
    padding: 10px 24px  border-radius: 5px
    text-decoration: none

  分隔線
    height: 1px  background: ${text}  opacity: 0.15

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  Header
  ├─ 品牌名（Georgia 22px 700）
  └─ 副標籤（10px uppercase 次要色）
     底線：3px solid ${accent}

  Hero 區
  ├─ 眉標（9px uppercase 主色）
  ├─ H1（Georgia 28px 700）
  ├─ 分隔線（opacity 0.15）
  └─ 引言（14px italic 左側線）

  內文區
  ├─ 第一段（14px 正文）
  ├─ 第二段
  ├─ 重點摘要方塊（可選）
  └─ CTA 按鈕（${accent} 背景）

  Footer（背景 ${text}）
  ├─ Emoji + 品牌名 ${name}
  ├─ Email / 網站（若有）
  └─ 取消訂閱連結`;
}

function generateHTMLSpec(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  return `══════════════════════════════════════════════════
HTML 網頁 — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 色彩系統
──────────────────────────────────────
  主色   ${accent}   (--accent)
    → Header 底部 3px 邊線
    → H2 底部裝飾線、引言左側線
    → CTA 按鈕背景、連結 hover 色

  背景   ${bg}   (--bg)
    → body 底色、頁面整體背景

  文字   ${text}   (--text)
    → H1、H2、H3、內文段落、一般連結色

  次要   ${muted}   (--muted)
    → 副標、日期、圖說、頁尾文字

② 間距系統
──────────────────────────────────────
  容器寬度          max-width: 760px  margin: 0 auto
  容器 padding      48px 24px（桌面）/ 32px 16px（行動）
  Header 底部       padding-bottom 20px + margin-bottom 36px
  H1 底部           margin-bottom: 12px
  H2 上方           margin-top: 36px  下方 margin-bottom: 14px
  段落              margin-bottom: 16px
  引言左側線        padding-left: 14px
  CTA 按鈕          margin-top: 20px

③ 字體層級
──────────────────────────────────────
  --font-serif: 'Georgia', 'Playfair Display', serif
  --font-sans:  'Helvetica Neue', Arial, 'Noto Sans TC', sans-serif

  品牌名 .brand     serif, 24px, 700, 色 ${text}
  副標籤 .brand-sub 10px, uppercase, letter-spacing 3px, 色 ${muted}
  H1                serif, 38px, 700, line-height 1.2, 色 ${text}
  H2                22px, 700, border-bottom 1px solid ${accent}
  H3                17px, 700, 色 ${accent}
  引言 .deck        15px, italic（或正常）, 色 ${muted}
                    border-left 3px solid ${accent}, padding-left 14px
  內文 p            15px, line-height 1.8, 色 ${text}
  圖說              12px, 色 ${muted}, text-align center

④ 元件規格
──────────────────────────────────────
  引言 .deck
    border-left: 3px solid ${accent}
    padding-left: 14px
    color: ${muted}  font-size: 15px  line-height: 1.8

  CTA 按鈕 .btn
    display: inline-block
    background: ${accent}  color: #fff
    padding: 10px 24px  border-radius: 5px
    font-size: 13px  font-weight: 700
    text-decoration: none

  連結 a
    color: ${text}  text-decoration: none
    border-bottom: 1px solid ${accent}（:hover 時）

  header
    border-bottom: 3px solid ${accent}
    padding-bottom: 20px  margin-bottom: 36px

  footer
    margin-top: 60px
    border-top: 1px solid ${muted}
    padding-top: 20px
    font-size: 12px  color: ${muted}

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  <header>
  ├─ .brand（品牌名 Georgia 24px 700）
  └─ .brand-sub（10px uppercase 次要色）
     底線：3px solid ${accent}

  <main> .container
  ├─ <h1>（主標題 38px）
  ├─ <p class="deck">（引言 左側線）
  ├─ <h2>（章節一）
  ├─ <p>（內文段落）
  ├─ <h2>（章節二）
  ├─ <p>（內文段落）
  └─ <a class="btn">（CTA 按鈕）

  <footer>
  ├─ Emoji + 品牌名 ${name}
  └─ Email · 網站（若有）

  CSS :root 變數
  --bg: ${bg}
  --text: ${text}
  --accent: ${accent}
  --muted: ${muted}`;
}

function generateMarkdownSpec(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  const emojiNote =
    u.emojiRule === "always"
      ? "每個標題前加對應 Emoji"
      : u.emojiRule === "never"
        ? "不使用 Emoji，保持純文字"
        : "僅在重點標題或摘要處點綴";
  return `══════════════════════════════════════════════════
Markdown 文件 — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 視覺對應色彩
──────────────────────────────────────
  主色   ${accent}
    → 渲染後的連結色、引言左側框線
    → 程式碼 highlight 邊框（CSS 自訂時）

  背景   ${bg}   → 頁面底色（CSS 自訂時）
  文字   ${text}   → 所有正文與標題
  次要   ${muted}   → meta 資訊、圖說、補充備注

② 間距規則（空行）
──────────────────────────────────────
  H1 前後            各空 1 行
  H2 / H3 前         空 1 行，後緊接內文
  段落間              空 1 行（單換行不生效）
  清單前後            各空 1 行，項目緊接
  程式碼區塊          前後各空 1 行
  分隔線 ---         前後各空 1 行
  Front Matter       檔案最頂端，用 --- 包夾

③ 語法 / 格式層級
──────────────────────────────────────
  H1   # 文章主標題         ← 每篇只用一次
  H2   ## 章節標題          ← 主要段落分隔
  H3   ### 子章節標題       ← 次要細節分層

  斜體    *文字*            → 新術語、書名、輕調
  粗體    **文字**          → 重點詞、關鍵結論
  刪除    ~~刪除線~~         → 修正或對比資訊

  連結    [顯示文字](URL)
  圖片    ![說明文字](圖片路徑)
  引用    > 這是引用段落
  清單    - 項目（無序）  /  1. 項目（有序）
  行內碼  \`inline code\`
  程式碼區塊
          \`\`\`語言
          程式碼內容
          \`\`\`
  分隔線  ---

④ Front Matter 規格
──────────────────────────────────────
  ---
  title: 文章標題
  author: ${name}
  date: YYYY-MM-DD
  tags: [標籤1, 標籤2]
  description: 一句話摘要（SEO / 分享用，100字以內）
  ---

  ✦ date 統一 ISO 格式 YYYY-MM-DD
  ✦ tags 至少 1 個，最多 5 個
  ✦ description 控制在 100 字以內

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  ---
  （Front Matter）
  ---

  # 文章主標題

  > 副標引言：一句話說明本文重點。

  ---

  ## 第一個章節

  第一段正文，介紹背景或主題。

  第二段正文，展開細節或舉例。

  ## 重點整理${(u.emojiRule || "selective") !== "never" ? " 💡" : ""}

  - 重點一
  - 重點二
  - 重點三

  ---

  ## 第二個章節

  繼續正文…

  \`\`\`（程式碼或格式化內容，若有）
  \`\`\`

  ---

  *${(u.emojiRule || "selective") !== "never" ? "✍️ " : ""}${name}${u.userTitle ? " · " + u.userTitle : ""}*${u.userWebsite ? "  \n  *" + u.userWebsite + "*" : ""}

  Emoji 使用原則：${emojiNote}`;
}

function renderTemplate() {
  const s = state.styles[state.activeStyleId];
  if (!s) return;
  const u = state;
  const sigEmoji = u.sigEmoji || "✍️";

  const labels = {
    email:
      currentEmailSub === "news"
        ? "🗞 新聞收集摘要 Email 模板"
        : "📧 一般電子報 Email 模板",
    html: "HTML 網頁模板",
    markdown: "Markdown 模板",
    word: "Word 設計指引",
    ppt: "PPT 設計指引",
    ig: currentIgRatio === "11" ? "📸 IG 方形圖片 (1:1)" : "📱 IG 限時動態 (9:16)",
  };
  document.getElementById("template-format-label").textContent =
    labels[currentFormat];

  const frame = document.getElementById("email-preview-frame");
  const iframe = document.getElementById("preview-iframe");

  // 顯示緊湊設計指引於 code 區
  document.getElementById("template-code").textContent = generateCompactGuide(
    s,
    u,
    currentFormat,
    currentFormat === "ig" ? currentIgRatio : currentEmailSub,
  );

  if (currentFormat === "email") {
    const htmlCode =
      currentEmailSub === "news"
        ? generateNewsDigestEmail(s, u, sigEmoji)
        : generateEmailTemplate(s, u, sigEmoji);
    frame.style.display = "block";
    iframe.srcdoc = htmlCode;
  } else if (currentFormat === "html") {
    frame.style.display = "block";
    iframe.srcdoc = generateHTMLTemplate(s, u, sigEmoji);
  } else if (currentFormat === "ig") {
    frame.style.display = "block";
    iframe.srcdoc = generateIGPreview(s, u, currentIgRatio);
  } else {
    frame.style.display = "none";
  }
}

function generateNewsDigestEmail(s, u, emoji) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  const today = new Date().toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} · 新聞摘要</title>
</head>
<body style="margin:0;padding:0;background:#e8e4dc;font-family:'Helvetica Neue',Arial,'Noto Sans TC',sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#e8e4dc;">
<tr><td align="center" style="padding:32px 16px 48px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

  <!-- ── HEADER ── -->
  <tr>
    <td style="background:${bg};border-bottom:3px solid ${accent};padding:24px 36px 20px;">
<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td>
      <div style="font-family:'Georgia',serif;font-size:20px;font-weight:700;color:${text};letter-spacing:-0.3px;">${name}</div>
      <div style="font-size:9px;color:${muted};letter-spacing:3px;text-transform:uppercase;margin-top:2px;">新聞週報 · News Digest</div>
    </td>
    <td align="right">
      <div style="font-size:10px;color:${muted};letter-spacing:1px;">${today}</div>
      <div style="font-size:10px;color:${accent};font-weight:600;margin-top:3px;">📰 本週精選</div>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- ── INTRO / SUMMARY BOX ── -->
  <tr>
    <td style="background:${bg};padding:28px 36px 20px;">
<div style="font-size:9px;letter-spacing:3px;text-transform:uppercase;color:${accent};margin-bottom:10px;">本週摘要 · Weekly Briefing</div>
<h1 style="font-family:'Georgia',serif;font-size:24px;font-weight:700;color:${text};margin:0 0 14px;line-height:1.3;">本週你不能錯過的<br>三件大事</h1>
<!-- Summary bullet block -->
<table width="100%" cellpadding="0" cellspacing="0" style="background:${accent};border-radius:8px;margin-bottom:8px;">
  <tr>
    <td style="padding:18px 20px;">
      <div style="font-size:10px;font-weight:700;color:#fff;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px;">本期重點速覽</div>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:5px 0;font-size:13px;color:#fff;line-height:1.6;">
            <span style="display:inline-block;background:rgba(255,255,255,0.25);border-radius:3px;padding:1px 7px;font-size:10px;font-weight:700;margin-right:8px;">01</span>
            【文章一主題】一句話說明這篇的核心洞見
          </td>
        </tr>
        <tr>
          <td style="padding:5px 0;font-size:13px;color:#fff;line-height:1.6;">
            <span style="display:inline-block;background:rgba(255,255,255,0.25);border-radius:3px;padding:1px 7px;font-size:10px;font-weight:700;margin-right:8px;">02</span>
            【文章二主題】一句話說明這篇的核心洞見
          </td>
        </tr>
        <tr>
          <td style="padding:5px 0;font-size:13px;color:#fff;line-height:1.6;">
            <span style="display:inline-block;background:rgba(255,255,255,0.25);border-radius:3px;padding:1px 7px;font-size:10px;font-weight:700;margin-right:8px;">03</span>
            【文章三主題】一句話說明這篇的核心洞見
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
<div style="font-size:12px;color:${muted};line-height:1.7;margin-top:12px;">
  在這裡補充一段編輯導讀，說明本週選題的脈絡，或你對這三篇文章的整體觀察與思考。2-3 句即可。
</div>
    </td>
  </tr>

  <!-- ── DIVIDER ── -->
  <tr>
    <td style="background:${bg};padding:0 36px;">
<div style="height:1px;background:${text};opacity:0.1;"></div>
    </td>
  </tr>

  <!-- ── ARTICLE 1 ── -->
  <tr>
    <td style="background:${bg};padding:24px 36px 0;">
<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td>
      <div style="display:inline-block;background:${accent};color:#fff;font-size:9px;font-weight:700;letter-spacing:2px;padding:3px 10px;border-radius:3px;text-transform:uppercase;">必讀 01</div>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <a href="https://article-url-1.com" style="font-family:'Georgia',serif;font-size:18px;font-weight:700;color:${text};text-decoration:none;line-height:1.3;display:block;">
        文章一標題：放入原文標題或你改寫的標題
      </a>
    </td>
  </tr>
  <tr>
    <td style="padding-top:6px;">
      <span style="font-size:10px;color:${muted};">出處：</span>
      <a href="https://article-url-1.com" style="font-size:10px;color:${accent};text-decoration:none;font-weight:600;">來源媒體名稱（如 The Economist）</a>
      <span style="font-size:10px;color:${muted};"> · 2026.04.22</span>
    </td>
  </tr>
  <tr>
    <td style="padding-top:12px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${accent};">📌 這篇在說什麼：</strong>用 2-3 句話說明文章的核心主張或報導重點，讓讀者快速掌握內容。
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${text};">💡 為什麼值得讀：</strong>說明這篇文章對讀者有什麼具體價值？帶來什麼新視角、新知識或行動啟發？
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding:14px 0 20px;">
      <a href="https://article-url-1.com" style="display:inline-block;border:1.5px solid ${accent};color:${accent};font-size:11px;font-weight:700;padding:7px 18px;border-radius:4px;text-decoration:none;letter-spacing:0.5px;">閱讀全文 →</a>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- ── DIVIDER ── -->
  <tr>
    <td style="background:${bg};padding:0 36px;">
<div style="height:1px;background:${text};opacity:0.08;"></div>
    </td>
  </tr>

  <!-- ── ARTICLE 2 ── -->
  <tr>
    <td style="background:${bg};padding:24px 36px 0;">
<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td>
      <div style="display:inline-block;background:${text};color:${bg};font-size:9px;font-weight:700;letter-spacing:2px;padding:3px 10px;border-radius:3px;text-transform:uppercase;">必讀 02</div>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <a href="https://article-url-2.com" style="font-family:'Georgia',serif;font-size:18px;font-weight:700;color:${text};text-decoration:none;line-height:1.3;display:block;">
        文章二標題：放入原文標題或你改寫的標題
      </a>
    </td>
  </tr>
  <tr>
    <td style="padding-top:6px;">
      <span style="font-size:10px;color:${muted};">出處：</span>
      <a href="https://article-url-2.com" style="font-size:10px;color:${accent};text-decoration:none;font-weight:600;">來源媒體名稱</a>
      <span style="font-size:10px;color:${muted};"> · 2026.04.21</span>
    </td>
  </tr>
  <tr>
    <td style="padding-top:12px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${accent};">📌 這篇在說什麼：</strong>用 2-3 句話說明文章的核心主張或報導重點。
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${text};">💡 為什麼值得讀：</strong>說明這篇文章的獨特價值與你的推薦理由。
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding:14px 0 20px;">
      <a href="https://article-url-2.com" style="display:inline-block;border:1.5px solid ${accent};color:${accent};font-size:11px;font-weight:700;padding:7px 18px;border-radius:4px;text-decoration:none;letter-spacing:0.5px;">閱讀全文 →</a>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- ── DIVIDER ── -->
  <tr>
    <td style="background:${bg};padding:0 36px;">
<div style="height:1px;background:${text};opacity:0.08;"></div>
    </td>
  </tr>

  <!-- ── ARTICLE 3 ── -->
  <tr>
    <td style="background:${bg};padding:24px 36px 0;">
<table width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td>
      <div style="display:inline-block;background:${muted};color:#fff;font-size:9px;font-weight:700;letter-spacing:2px;padding:3px 10px;border-radius:3px;text-transform:uppercase;">必讀 03</div>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <a href="https://article-url-3.com" style="font-family:'Georgia',serif;font-size:18px;font-weight:700;color:${text};text-decoration:none;line-height:1.3;display:block;">
        文章三標題：放入原文標題或你改寫的標題
      </a>
    </td>
  </tr>
  <tr>
    <td style="padding-top:6px;">
      <span style="font-size:10px;color:${muted};">出處：</span>
      <a href="https://article-url-3.com" style="font-size:10px;color:${accent};text-decoration:none;font-weight:600;">來源媒體名稱</a>
      <span style="font-size:10px;color:${muted};"> · 2026.04.20</span>
    </td>
  </tr>
  <tr>
    <td style="padding-top:12px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${accent};">📌 這篇在說什麼：</strong>用 2-3 句話說明文章的核心主張或報導重點。
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <p style="font-size:13px;color:${text};line-height:1.9;margin:0;">
        <strong style="color:${text};">💡 為什麼值得讀：</strong>說明這篇文章的獨特價值與你的推薦理由。
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding:14px 0 24px;">
      <a href="https://article-url-3.com" style="display:inline-block;border:1.5px solid ${accent};color:${accent};font-size:11px;font-weight:700;padding:7px 18px;border-radius:4px;text-decoration:none;letter-spacing:0.5px;">閱讀全文 →</a>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- ── CLOSING NOTE ── -->
  <tr>
    <td style="background:${bg};padding:4px 36px 24px;">
<table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${text};opacity-tweak:1;">
  <tr>
    <td style="padding-top:20px;">
      <p style="font-size:13px;color:${muted};line-height:1.8;margin:0;font-style:italic;">
        本週就到這裡。如果你覺得有幫助，歡迎把這封信轉寄給你覺得會喜歡的朋友 🙌
      </p>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- ── FOOTER ── -->
  <tr>
    <td style="background:${text};padding:20px 36px;text-align:center;">
<div style="font-size:13px;color:${bg};font-weight:600;">${emoji} ${name}${u.userTitle ? " · " + u.userTitle : ""}</div>
${u.userEmail ? `<div style="font-size:11px;color:${bg};opacity:0.6;margin-top:5px;">${u.userEmail}</div>` : ""}
${u.userWebsite ? `<div style="margin-top:8px;"><a href="${u.userWebsite}" style="font-size:11px;color:${accent === bg ? "#aaa" : accent};text-decoration:none;">${u.userWebsite}</a></div>` : ""}
<div style="font-size:10px;color:${bg};opacity:0.4;margin-top:12px;letter-spacing:1px;">如不想繼續收到此信件，請點此 <a href="#" style="color:${bg};opacity:0.5;">取消訂閱</a></div>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}

function generateEmailTemplate(s, u, emoji) {
  const [bg, text, accent, muted] = s.colors;
  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${u.userName || "Julia"} | 電子報</title>
</head>
<body style="margin:0;padding:0;background:#f0ece4;font-family:'Helvetica Neue',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0">
<tr><td align="center" style="padding:32px 16px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

  <!-- Header -->
  <tr>
    <td style="background:${bg};padding:28px 36px 20px;border-bottom:3px solid ${accent};">
<div style="font-family:'Georgia',serif;font-size:22px;font-weight:700;color:${text};">${u.userName || "Julia"}</div>
<div style="font-size:10px;color:${muted};letter-spacing:3px;text-transform:uppercase;margin-top:2px;">${u.userTitle || "Newsletter"}</div>
    </td>
  </tr>

  <!-- Hero -->
  <tr>
    <td style="background:${bg};padding:32px 36px 24px;">
<div style="font-size:9px;letter-spacing:3px;text-transform:uppercase;color:${accent};margin-bottom:10px;">Vol.01 · 2026</div>
<h1 style="font-family:'Georgia',serif;font-size:28px;font-weight:700;color:${text};margin:0 0 12px;line-height:1.25;">在這裡寫下<br>你的主標題</h1>
<div style="height:1px;background:${text};opacity:0.15;margin-bottom:14px;"></div>
<p style="font-size:14px;color:${muted};line-height:1.8;margin:0;border-left:3px solid ${accent};padding-left:14px;">
  在這裡放副標或摘要說明，2-3 句話概述這封信的重點。
</p>
    </td>
  </tr>

  <!-- Main Content -->
  <tr>
    <td style="background:${bg};padding:0 36px 28px;">
<p style="font-size:14px;color:${text};line-height:1.9;margin:0 0 16px;">正文內容從這裡開始。這裡是第一段，介紹本期主題。</p>
<p style="font-size:14px;color:${text};line-height:1.9;margin:0 0 24px;">第二段內容，可以繼續展開細節或分享故事。</p>

<!-- Highlight Block -->
<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
  <tr>
    <td style="background:${bg};border:1px solid ${accent};border-radius:6px;padding:18px 20px;">
      <div style="font-size:11px;font-weight:700;color:${accent};letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">重點摘要</div>
      <div style="font-size:13px;color:${text};line-height:1.8;">
        • 第一個重要觀點<br>
        • 第二個重要觀點<br>
        • 第三個重要觀點
      </div>
    </td>
  </tr>
</table>

<!-- CTA -->
<table cellpadding="0" cellspacing="0">
  <tr>
    <td style="background:${accent};border-radius:5px;padding:10px 24px;">
      <a href="#" style="color:#fff;font-size:13px;font-weight:700;text-decoration:none;letter-spacing:0.5px;">了解更多 →</a>
    </td>
  </tr>
</table>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="background:${text};padding:20px 36px;text-align:center;">
<div style="font-size:12px;color:${bg};opacity:0.8;">${emoji} ${u.userName || "Julia"}${u.userTitle ? " · " + u.userTitle : ""}</div>
${u.userEmail ? `<div style="font-size:11px;color:${bg};opacity:0.5;margin-top:4px;">${u.userEmail}</div>` : ""}
${u.userWebsite ? `<div style="margin-top:8px;"><a href="${u.userWebsite}" style="font-size:11px;color:${accent};text-decoration:none;">${u.userWebsite}</a></div>` : ""}
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}

function generateHTMLTemplate(s, u, emoji) {
  const [bg, text, accent, muted] = s.colors;
  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${u.userName || "Julia"}</title>
<style>
  :root {
    --bg: ${bg};
    --text: ${text};
    --accent: ${accent};
    --muted: ${muted};
  }
  body { margin: 0; padding: 0; background: var(--bg); color: var(--text);
   font-family: 'Georgia', serif; line-height: 1.8; }
  .container { max-width: 760px; margin: 0 auto; padding: 48px 24px; }
  header { border-bottom: 3px solid var(--accent); padding-bottom: 20px; margin-bottom: 36px; }
  .brand { font-size: 24px; font-weight: 700; }
  .brand-sub { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--muted); }
  h1 { font-size: 38px; line-height: 1.2; margin: 0 0 12px; }
  h2 { font-size: 22px; border-bottom: 1px solid; border-color: var(--accent); padding-bottom: 6px; margin: 36px 0 14px; }
  .deck { border-left: 3px solid var(--accent); padding-left: 14px; color: var(--muted); font-size: 15px; }
  .btn { display: inline-block; background: var(--accent); color: #fff !important;
   padding: 10px 24px; border-radius: 5px; text-decoration: none; font-size: 13px; font-weight: 700; margin-top: 20px; }
  footer { margin-top: 60px; padding-top: 20px; border-top: 1px solid; border-color: var(--muted);
     font-size: 12px; color: var(--muted); }
</style>
</head>
<body>
<div class="container">
  <header>
    <div class="brand">${u.userName || "Julia"}</div>
    <div class="brand-sub">${u.userTitle || "Personal Site"}</div>
  </header>
  <h1>在這裡寫下<br>你的頁面主標題</h1>
  <p class="deck">副標說明放在這裡，2-3 句話概述頁面內容。</p>
  <h2>第一個段落標題</h2>
  <p>正文內容從這裡開始，這是第一段。</p>
  <h2>第二個段落標題</h2>
  <p>第二段內容，繼續展開細節。</p>
  <a href="#" class="btn">行動按鈕 →</a>
  <footer>${emoji} ${u.userName || "Julia"}${u.userEmail ? " · " + u.userEmail : ""}${u.userWebsite ? " · " + u.userWebsite : ""}</footer>
</div>
</body>
</html>`;
}

function generateMarkdownTemplate(s, u, emoji) {
  return `---
title: 文章標題
author: ${u.userName || "Julia"}
date: ${new Date().toISOString().slice(0, 10)}
tags: [標籤1, 標籤2]
---

# 文章主標題

> 副標摘要放在這裡，簡短說明本文重點。${u.emojiRule !== "never" ? " ✍️" : ""}

---

## 第一個段落標題${u.emojiRule === "always" ? " 📌" : ""}

正文內容從這裡開始。這是第一段，介紹主題。

這是第二段，可以繼續展開細節或舉例說明。

---

## 重點整理${u.emojiRule === "always" ? " 💡" : ""}

- 第一個重要觀點
- 第二個重要觀點  
- 第三個重要觀點

---

## 第二個段落標題${u.emojiRule === "always" ? " 🔍" : ""}

繼續你的內容...

\`\`\`
（如果需要放程式碼或格式化內容，可以放在這裡）
\`\`\`

---

*${emoji} ${u.userName || "Julia"}${u.userTitle ? " · " + u.userTitle : ""}*  
${u.userWebsite ? `*${u.userWebsite}*` : ""}`;
}

function generateWordGuide(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  return `══════════════════════════════════════════════════
Word 文件 — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 色彩系統
──────────────────────────────────────
  主色   ${accent}
    → H2 標題文字色、章節橫線色
    → 引用區塊左側框線
    → 表格標題列背景

  背景   ${bg}
    → 頁面底色、重點區塊底色

  文字   ${text}
    → H1、H3、內文段落、頁首品牌名

  次要   ${muted}
    → 頁尾說明、圖說文字、補充備注

② 間距系統
──────────────────────────────────────
  頁面邊距          上下 2.5cm，左右 3cm
  H1 段前間距       18pt
  H1 段後間距       12pt
  H2 段後間距       8pt
  H3 段後間距       6pt
  內文段後間距      6pt
  引用縮排          左右各 1cm
  清單縮排          0.5cm（每層遞增）

③ 字體層級
──────────────────────────────────────
  中文標題字體      標楷體 / Noto Serif TC
  中文內文字體      微軟正黑體 / Noto Sans TC
  英文標題字體      Georgia Bold / Playfair Display
  英文內文字體      Calibri / Helvetica

  H1（標題 1）      24pt，粗體，色 ${text}，段後 12pt
  H2（標題 2）      16pt，粗體，色 ${accent}，段後 8pt
  H3（標題 3）      13pt，粗體，色 ${text}，段後 6pt
  內文正文          11pt，行距 1.5，色 ${text}
  引用區塊          11pt，斜體，色 ${muted}，左框線 ${accent}
  表格內文          10pt，色 ${text}
  圖說              9pt，色 ${muted}，置中

④ 元件規格
──────────────────────────────────────
  章節上方橫線
    寬度：頁面全寬  高度：2pt  色：${accent}
    位置：H1 段前自動加入（段落框線設定）

  引用區塊
    左側框線：${accent}  縮排：左右 1cm
    字體：11pt italic  色：${muted}

  表格
    標題列背景：${accent}  文字：白色 11pt 粗體
    奇數列底色：${bg}

  頁首 / 頁尾
    頁首左側：品牌名「${name}」
    頁首右側：頁碼
    頁尾：${u.userEmail || "聯絡信箱"} · ${u.userWebsite || "網站網址"}

  Emoji 使用
    ${u.emojiRule === "always" ? "每個標題前加對應 Emoji" : u.emojiRule === "never" ? "不使用 Emoji，保持純文字專業感" : "僅在重點標題或摘要處點綴使用"}

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  封面頁
  ├─ 品牌名（Georgia 大號 粗體）
  ├─ 文件主標題（H1 樣式）
  └─ 日期 + 作者（次要色）

  目錄頁（依需求）

  內文章節
  ├─ 橫線（${accent} 2pt，H1 上方）
  ├─ H1 章節標題
  ├─ H2 次標題
  ├─ 內文段落
  ├─ 引用區塊（重點摘錄）
  └─ 圖片 + 圖說（置中）

  最後一頁
  └─ 作者聯絡資訊 + ${u.userWebsite || "網站"}`;
}

function generatePPTGuide(s, u) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  const yr = new Date().getFullYear();
  return `══════════════════════════════════════════════════
PowerPoint — 完整設計規格書
樣式：${s.name}
══════════════════════════════════════════════════

① 色彩系統
──────────────────────────────────────
  主色   ${accent}
    → 封面主標色、章節過場頁背景
    → 頁首裝飾線、重點數據色
    → 圓點條列色、圖表強調色

  背景   ${bg}
    → 所有內容頁底色

  文字   ${text}
    → 大標題、內文條列、說明文字

  次要   ${muted}
    → 補充說明、來源標注、頁碼

② 間距系統
──────────────────────────────────────
  投影片尺寸        16:9，1920×1080px
  安全邊距          上下 80px，左右 120px
  標題下方間距      32px
  條列項目行距      1.4
  條列縮排          32px（每層遞增）
  圖文間距          40px

③ 字體層級
──────────────────────────────────────
  中文字體          Noto Sans TC / 微軟正黑體
  英文字體          Montserrat / Helvetica Neue
  強調英文          Playfair Display / Georgia

  封面大標          48pt，粗體，色 ${text}
  封面副標          24pt，色 ${muted}
  章節過場頁        36–40pt，粗體，白色（${accent} 背景）
  內容頁標題        28–32pt，粗體，色 ${text}
  條列內文          18–20pt，色 ${text}
  補充說明          14pt，色 ${muted}
  強調數字          60–72pt，粗體，色 ${accent}
  頁碼              12pt，色 ${muted}

④ 元件規格
──────────────────────────────────────
  封面頁
    底色：${bg}
    左側裝飾線：8px solid ${accent}
    大標：48pt 粗體 ${text}，左對齊

  章節過場頁
    全版底色：${accent}
    標題：36pt 粗體 白色，居中

  標準內容頁
    頁首線：高 4px，色 ${accent}
    標題：28–32pt ${text}
    條列：18–20pt ${text}

  數據強調頁
    主數字：64–72pt，色 ${accent}
    說明：16pt，色 ${muted}

  每頁固定元素
    左下：${name} · ${yr}（12pt ${muted}）
    右下：頁碼數字（12pt ${muted}）
    頁首：4px 裝飾線，色 ${accent}

  動畫建議
    進場：Fade In，時間 0.4s
    段落延遲：每行遞增 0.1s
    禁用：旋轉、彈跳等誇張動畫

  Emoji 使用
    ${u.emojiRule === "always" ? "每個條列項目前加對應 Emoji" : u.emojiRule === "never" ? "不使用 Emoji，保持純文字專業感" : "僅在封面或重點強調頁使用 Emoji"}

⑤ 結構模板（骨架順序）
──────────────────────────────────────
  第 01 頁：封面
  ├─ 品牌名（${name}）
  ├─ 主題大標（48pt）
  └─ 日期 / 場合（次要色）

  第 02 頁：目錄（依需求）

  第 03 頁：章節過場頁（${accent} 全版）

  內容頁 × N
  ├─ 標題（28–32pt）
  ├─ 條列內容（18–20pt，最多 5 條）
  └─ 圖表或圖片（右側或底部）

  數據頁（每章可選）
  └─ 主數字 + 2 行說明

  結尾頁
  ├─ 謝謝 / Thank You
  ├─ 聯絡資訊
  └─ QR Code（依需求）`;
}

function generateIGSpec(s, u, ratio) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  const isSquare = ratio === "11";
  const ratioLabel = isSquare ? "1:1 方形貼文" : "9:16 限時動態";
  const sizeLabel = isSquare ? "1080 × 1080 px" : "1080 × 1920 px";
  const safeMargin = isSquare ? "60px" : "80px";
  const titleSize = isSquare ? "60–80px" : "72–96px";
  const subSize = isSquare ? "22–26px" : "26–32px";
  const titleSubGap = isSquare ? "28px" : "40px";
  const bottomInfo = `${name}${u.userTitle ? " · " + u.userTitle : ""}`;

  return `══════════════════════════════════════════════════
Instagram 圖片 — 完整設計規格書
比例：${ratioLabel}
樣式：${s.name}
══════════════════════════════════════════════════

① 畫布規格
──────────────────────────────────────
  尺寸         ${sizeLabel}
  解析度       72 dpi（社群用）
  色彩模式     RGB
  格式         PNG（優先）或 JPG 品質 90%+

② 色彩系統
──────────────────────────────────────
  主色   ${accent}
    → 頂部裝飾橫線（全寬 4px）
    → 品牌標籤背景色

  背景   ${bg}
    → 整體底色

  文字   ${text}
    → 主標題、底部品牌名稱
    → 分隔線色（opacity 0.12）

  次要   ${muted}
    → 副標說明、hashtag 區（opacity 0.7）

③ 字體層級
──────────────────────────────────────
  品牌標籤     9px，700，白色，letter-spacing 2.5px，uppercase
  主標題       ${titleSize}，700，serif（Georgia），color ${text}，行距 1.25
  副標說明     ${subSize}，400，color ${muted}，行距 1.7
  底部品牌名   18–20px，700，color ${text}
  Hashtag      14–16px，color ${muted}，opacity 0.7

④ 間距規格
──────────────────────────────────────
  全邊安全邊距   ${safeMargin}（距畫布邊緣）
  頂部裝飾線     高 4px，${accent}，全寬（緊貼畫布頂部）
  標籤 → 標題    ${isSquare ? "40px" : "56px"}
  標題 → 副標    ${titleSubGap}
  副標 → 分隔線  ${isSquare ? "36px" : "48px"}（依內容調整）
  分隔線透明度   0.12

⑤ 結構骨架
──────────────────────────────────────
  ┌──────────────────────────────────────┐
  │████ 頂部 4px 裝飾線（${accent}）        │
  │                                      │
  │  [${name}]  ← 品牌標籤（${accent} 背景）│
  │                                      │
  │  主標題文字                           │
  │  可以換行顯示                         │
  │${isSquare ? "" : "\n  （限動比方形垂直空間更多）\n  "}                                      │
  │  副標說明，簡短 2–3 句話              │
  │  補充資訊或引言放這裡                 │
  │                                      │
  │  ─────────────────────────────────   │
  │  ${bottomInfo.slice(0, 24).padEnd(24)}   #hashtag   │
  └──────────────────────────────────────┘

⑥ 製作工具建議
──────────────────────────────────────
  Canva    選「${isSquare ? "Instagram 貼文（方形）1080×1080" : "Instagram 限時動態 1080×1920"}」
           套用以上色號與字體規格
  Figma    新建 Frame → ${sizeLabel}，貼上以上規格
  直接截圖  對下方預覽右鍵 → 另存圖片（低解析度測試用）`;
}

function generateIGPreview(s, u, ratio) {
  const [bg, text, accent, muted] = s.colors;
  const name = u.userName || "Julia";
  const isSquare = ratio === "11";
  const frameW = isSquare ? 400 : 270;
  const frameH = isSquare ? 400 : 480;
  const titleSize = isSquare ? "26px" : "30px";
  const subSize = isSquare ? "13px" : "14px";
  const bodyPad = isSquare ? "28px 32px" : "30px 32px";
  const tagMargin = isSquare ? "20px" : "28px";
  const titleMargin = isSquare ? "14px" : "20px";
  const dividerMargin = isSquare ? "18px 0 14px" : "22px 0 16px";
  const bottomInfo = `${name}${u.userTitle ? " · " + u.userTitle : ""}`;

  return `<!DOCTYPE html>
<html lang="zh-TW"><head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #c0bdb8;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    font-family: 'Helvetica Neue', Arial, 'Noto Sans TC', sans-serif;
    padding: 20px;
  }
  .post {
    width: ${frameW}px;
    height: ${frameH}px;
    background: ${bg};
    display: flex;
    flex-direction: column;
    box-shadow: 0 12px 48px rgba(0,0,0,0.25);
    overflow: hidden;
  }
  .accent-bar { height: 4px; background: ${accent}; flex-shrink: 0; }
  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: ${bodyPad};
    overflow: hidden;
  }
  .tag {
    display: inline-flex;
    align-self: flex-start;
    background: ${accent};
    color: #fff;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    padding: 4px 12px;
    border-radius: 3px;
    margin-bottom: ${tagMargin};
    flex-shrink: 0;
  }
  .title {
    font-family: 'Georgia', 'Times New Roman', serif;
    font-size: ${titleSize};
    font-weight: 700;
    color: ${text};
    line-height: 1.25;
    margin-bottom: ${titleMargin};
    flex-shrink: 0;
  }
  .sub {
    font-size: ${subSize};
    color: ${muted};
    line-height: 1.7;
    flex: 1;
    overflow: hidden;
  }
  .divider {
    height: 1px;
    background: ${text};
    opacity: 0.12;
    margin: ${dividerMargin};
    flex-shrink: 0;
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .brand { font-size: 12px; font-weight: 700; color: ${text}; letter-spacing: 0.5px; }
  .tags { font-size: 10px; color: ${muted}; opacity: 0.7; }
</style>
</head>
<body>
<div class="post">
  <div class="accent-bar"></div>
  <div class="body">
    <div class="tag">${name}</div>
    <div class="title">在這裡放<br>主標題文字</div>
    <div class="sub">副標說明放這裡，簡短有力，2–3 句話即可，讓受眾一眼抓到重點。</div>
    <div class="divider"></div>
    <div class="foot">
      <div class="brand">${bottomInfo}</div>
      <div class="tags">#hashtag #tag</div>
    </div>
  </div>
</div>
</body>
</html>`;
}

// ════════════════════════════════════════════
