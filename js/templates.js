// TEMPLATE GENERATOR
// ════════════════════════════════════════════
let currentFormat = "email";

function switchFormat(fmt, el) {
  currentFormat = fmt;
  document
    .querySelectorAll(".format-tab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  // Show/hide email subtabs
  const subtabs = document.getElementById("email-subtabs");
  subtabs.style.display = fmt === "email" ? "flex" : "none";
  renderTemplate();
}

function switchEmailSub(sub, el) {
  currentEmailSub = sub;
  document
    .querySelectorAll(".email-subtab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  renderTemplate();
}

function generateCompactGuide(s, format, sub) {
  const [bg, text, accent, muted] = s.colors;
  if (format === "email") {
    const label = sub === "news" ? "新聞收集摘要 Email" : "HTML Email";
    return `【${label} 設計指引】
Header:背景 ${bg},底部 3px 紅線 ${accent}
標題字體:Georgia,28px,粗體,行距 1.25
內文:14px,行距 1.9,顏色 ${text}
強調色塊:左側 3px 紅線,內距 14px
CTA 按鈕:背景 ${accent},白字,5px 圓角`;
  } else if (format === "html") {
    return `【HTML 網頁設計指引】
Header:背景 ${bg},底部 3px 線 ${accent}
標題字體:Georgia,38px,粗體,行距 1.2
內文:16px,行距 1.8,顏色 ${text}
強調色塊:左側 3px 線 ${accent},內距 14px
按鈕:背景 ${accent},白字,5px 圓角`;
  } else if (format === "markdown") {
    return `【Markdown 設計指引】
H1:# 開頭,最大字體,行距 1.5
H2:## 開頭,底部分隔線 ---
內文:正常大小,行距 1.8
引用:> 開頭,斜體,左側線 ${accent}
強調:粗體 **文字**,強調色 ${accent}`;
  } else if (format === "word") {
    return `【Word 設計指引】
H1:24pt,粗體,顏色 ${text},段後 12pt
H2:16pt,粗體,顏色 ${accent},段後 8pt
內文:11pt,1.5 倍行距,顏色 ${text}
引用區塊:左側框線 ${accent},縮排 1cm
頁面邊距:上下 2.5cm,左右 3cm`;
  } else if (format === "ppt") {
    return `【PPT 設計指引】
投影片尺寸:16:9,1920×1080px
大標題:48pt,粗體,顏色 ${text}
章節標題:28pt,粗體,顏色 ${accent}
內文條列:18pt,顏色 ${text}
強調數據:64pt,顏色 ${accent}`;
  }
  return "";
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
  };
  document.getElementById("template-format-label").textContent =
    labels[currentFormat];

  const frame = document.getElementById("email-preview-frame");
  const iframe = document.getElementById("preview-iframe");

  // 顯示緊湊設計指引於 code 區
  document.getElementById("template-code").textContent =
    generateCompactGuide(s, currentFormat, currentEmailSub);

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
  return `══════════════════════════════════════
  Word 文件設計規格 — ${u.userName || "Julia"} · ${s.name}
══════════════════════════════════════

【色彩系統】
  主背景色：${bg}
  主文字色：${text}
  強調色  ：${accent}
  次要色  ：${muted}

【字體規格】
  標題字體：標楷體 或 Times New Roman（粗體）
  內文字體：微軟正黑體 或 Calibri（常規）
  英文標題：Georgia Bold / Playfair Display

【段落樣式設定】
  H1（標題1）：24pt，粗體，顏色 ${text}，段後間距 12pt
  H2（標題2）：16pt，粗體，顏色 ${accent}，段後間距 8pt
  H3（標題3）：13pt，粗體，顏色 ${text}
  內文：11pt，1.5 倍行距，顏色 ${text}
  引用區塊：11pt，斜體，左側框線（顏色 ${accent}），縮排 1cm

【版型設定】
  頁面邊距：上下 2.5cm，左右 3cm
  頁首：左側品牌名「${u.userName || "Julia"}」，右側頁碼
  頁尾：${u.userEmail || "聯絡信箱"} · ${u.userWebsite || "網站網址"}

【重複元素規則】
  • 每個大章節標題上方加一條 ${accent} 色橫線（寬度：頁面全寬，高度：2pt）
  • 重點引用方塊：左側框線色 ${accent}，背景色淺化版本
  • 表格標題列背景：${accent}，文字色白色
  • Emoji 使用：${u.emojiRule === "always" ? "每個標題都加" : u.emojiRule === "never" ? "不使用" : "只在重點處點綴"}`;
}

function generatePPTGuide(s, u) {
  const [bg, text, accent, muted] = s.colors;
  return `══════════════════════════════════════
  PowerPoint 設計規格 — ${u.userName || "Julia"} · ${s.name}
══════════════════════════════════════

【投影片尺寸】
  寬螢幕 16:9，1920×1080px

【主題色彩】
  背景色    ：${bg}
  主文字    ：${text}
  強調 / 重點：${accent}
  次要說明  ：${muted}

【字體系統】
  大標題    ：44-48pt，粗體（Playfair Display / 標楷體）
  章節標題  ：28-32pt，粗體
  內文 / 條列：18-20pt，常規
  補充說明  ：14pt，${muted} 色

【版型規則】
  封面頁：左對齊，品牌名上方加 ${accent} 色橫線
  內容頁：左側 1/3 為標題區（背景 ${accent}），右側 2/3 為內容
  數據頁：大數字 64pt ${accent} 色，說明 16pt ${muted} 色
  結尾頁：居中，${u.userName || "Julia"} + 聯絡資訊

【動畫建議】
  進場：Fade In（淡入），時間 0.4s
  段落延遲：每行遞增 0.1s（避免同時出現）
  禁用：旋轉、彈跳等誇張動畫

【每頁固定元素】
  左下角：${u.userName || "Julia"} · ${new Date().getFullYear()}
  右下角：頁碼（數字形式）
  頁首：細線（顏色 ${accent}，高度 3px）

【Emoji 使用】
  ${u.emojiRule === "always" ? "每個項目標題前加對應 Emoji" : u.emojiRule === "never" ? "不使用 Emoji，保持純文字專業感" : "僅在封面或重點強調頁面使用 Emoji"}`;
}

// ════════════════════════════════════════════
