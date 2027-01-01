// Reusable University Engineering Study-Booklet Template (PHYS 201)
// Inspired by vibrant 2-column framed revision booklets, elevated for modern engineering study.

export const BOOKLET_CSS = `
@page {
  size: A4;
  margin: 0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 210mm;
  font-family: 'Cairo', 'Tajawal', 'Dubai', 'Segoe UI', 'Tahoma', sans-serif;
  font-size: 8.6pt;
  line-height: 1.48;
  color: #0f172a;
  background: #ffffff;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

/* ===== PERSISTENT ROUNDED OUTER PAGE FRAME ===== */
.page {
  width: 210mm;
  height: 297mm;
  padding: 5.5mm 6mm 5.5mm 6mm;
  background: #0d5c63;
  background: linear-gradient(180deg, #0b3b5b 0%, #0d6e6e 50%, #0b3b5b 100%);
  display: flex;
  flex-direction: column;
  page-break-after: always;
  break-after: page;
  overflow: hidden;
  position: relative;
}
.page:last-child {
  page-break-after: auto;
  break-after: auto;
}

/* Top Header Band (sits inside the colored outer frame) */
.page-header {
  height: 11.5mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2mm 1.5mm 2mm;
  flex-shrink: 0;
}
.header-pill {
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 800;
  font-size: 8.2pt;
  padding: 2.2px 11px;
  border-radius: 999px;
  border: 1.5px solid #38bdf8;
  box-shadow: 0 1px 2px rgba(0,0,0,0.12);
  white-space: nowrap;
}
.header-center {
  text-align: center;
  color: #ffffff;
  line-height: 1.15;
}
.header-center .brand-main {
  font-size: 11.5pt;
  font-weight: 900;
  color: #fde047;
  letter-spacing: 0.2px;
}
.header-center .brand-sub {
  font-size: 7.4pt;
  font-weight: 600;
  color: #e0f2fe;
}

/* White Rounded Interior Canvas */
.page-canvas {
  flex: 1;
  background: #ffffff;
  border-radius: 14px;
  padding: 4.5mm 5mm 4mm 5mm;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1.5px solid rgba(255,255,255,0.85);
}

/* Bottom Footer Band */
.page-footer {
  height: 9mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5mm 2mm 0 2mm;
  flex-shrink: 0;
}
.footer-pill {
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 700;
  font-size: 7.6pt;
  padding: 1.8px 11px;
  border-radius: 999px;
  border: 1.2px solid #5eead4;
  white-space: nowrap;
}
.footer-dua {
  background: #fef9c3;
  color: #854d0e;
  border-color: #facc15;
  font-weight: 800;
}
.page-num-badge {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  color: #0b3b5b;
  font-weight: 900;
  font-size: 9pt;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fde047;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}

/* ===== LECTURE TITLE BANNER ===== */
.lec-banner {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3.5mm;
  flex-shrink: 0;
}
.lec-tag {
  background: linear-gradient(135deg, #be123c 0%, #e11d48 100%);
  color: #ffffff;
  font-weight: 800;
  font-size: 8.6pt;
  padding: 4px 11px;
  border-radius: 8px;
  white-space: nowrap;
}
.lec-title-bar {
  flex: 1;
  background: linear-gradient(90deg, #dcfce7 0%, #e0f2fe 100%);
  border: 1.4px solid #0d9488;
  border-radius: 8px;
  padding: 3.5px 12px;
  font-size: 10.6pt;
  font-weight: 900;
  color: #0f2942;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.lec-part-pill {
  background: #0f2942;
  color: #fde047;
  font-size: 7.4pt;
  font-weight: 700;
  padding: 1.5px 8px;
  border-radius: 999px;
}

/* ===== SMART 2-COLUMN GRID WITH FULL-WIDTH SPANS ===== */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.2mm 4mm;
  align-content: start;
  flex: 1;
}
.col-box {
  display: flex;
  flex-direction: column;
  gap: 2.6mm;
  min-width: 0;
}
.span-full {
  grid-column: 1 / -1;
}

/* ===== NUMBERED CIRCULAR SECTION HEADERS ===== */
.sec-head {
  display: flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(90deg, #e0f2fe 0%, #bae6fd 100%);
  border-right: 4px solid #0369a1;
  border-radius: 999px 7px 7px 999px;
  padding: 2.5px 8px 2.5px 10px;
  margin-bottom: 1.6mm;
}
.sec-head.teal {
  background: linear-gradient(90deg, #ccfbf1 0%, #99f6e4 100%);
  border-right-color: #0f766e;
}
.sec-head.amber {
  background: linear-gradient(90deg, #fef3c7 0%, #fde68a 100%);
  border-right-color: #b45309;
}
.sec-num {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #be123c;
  color: #ffffff;
  font-size: 8.2pt;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sec-head.teal .sec-num { background: #0f766e; }
.sec-head.amber .sec-num { background: #b45309; }
.sec-title {
  font-size: 9pt;
  font-weight: 800;
  color: #0f2942;
}

/* ===== BODY LISTS & INLINE SEMANTIC HIGHLIGHTS ===== */
.notes-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.notes-list li {
  position: relative;
  padding-right: 11px;
  margin-bottom: 2.4px;
  text-align: right;
}
.notes-list li::before {
  content: "◆";
  position: absolute;
  right: 0;
  top: 0;
  color: #e11d48;
  font-size: 7pt;
}
.notes-list.teal-bul li::before { color: #0d9488; }

.k { color: #1d4ed8; font-weight: 800; }        /* Royal blue key term */
.r { color: #0f766e; font-weight: 800; }        /* Emerald/Teal rule */
.w { color: #be123c; font-weight: 800; }        /* Crimson trap/warning */
.hl-amber {
  background: #fef08a;
  color: #713f12;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}
.hl-mint {
  background: #d1fae5;
  color: #065f46;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}
.hl-rose {
  background: #ffe4e6;
  color: #9f1239;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 4px;
}

/* ===== STRICT LTR ISOLATION & REAL SUBSCRIPTS ===== */
.ltr {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
  font-family: 'Inter', 'Segoe UI', 'Consolas', sans-serif;
  font-weight: 700;
}
.eq {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  font-size: 8.1pt;
  font-weight: 700;
  background: #f1f5f9;
  color: #0f2942;
  padding: 0.5px 4.5px;
  border-radius: 4px;
  border: 0.8px solid #cbd5e1;
}
sub, sup {
  font-size: 0.72em;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}
sup { top: -0.45em; }
sub { bottom: -0.22em; }

/* Formula & Trap Boxes */
.formula-strip {
  background: linear-gradient(90deg, #eff6ff 0%, #f0fdfa 100%);
  border: 1.3px solid #38bdf8;
  border-right: 4px solid #1d4ed8;
  border-radius: 7px;
  padding: 4.5px 8px;
  text-align: center;
  direction: ltr;
  unicode-bidi: isolate;
  font-family: 'JetBrains Mono', 'Consolas', monospace;
  font-size: 8.6pt;
  font-weight: 800;
  color: #0c4a6e;
}
.trap-box {
  background: #fffbeb;
  border: 1.3px solid #f59e0b;
  border-right: 4px solid #d97706;
  border-radius: 7px;
  padding: 4.5px 8px;
  font-size: 8.2pt;
}
.trap-box .trap-title {
  color: #b45309;
  font-weight: 900;
  margin-bottom: 1.5px;
}

/* ===== COLOR-CODED PASTEL TABLES ===== */
table.pastel-tbl {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 7px;
  overflow: hidden;
  border: 1.2px solid #cbd5e1;
  font-size: 7.9pt;
}
table.pastel-tbl th {
  background: #be123c;
  color: #ffffff;
  font-weight: 800;
  padding: 3.5px 5px;
  text-align: center;
  border-left: 1px solid rgba(255,255,255,0.25);
}
table.pastel-tbl.navy th { background: #0f2942; }
table.pastel-tbl.teal th { background: #0f766e; }
table.pastel-tbl td {
  padding: 3px 5px;
  text-align: center;
  border-top: 1px solid #e2e8f0;
  border-left: 1px solid #e2e8f0;
  vertical-align: middle;
}
table.pastel-tbl td.t-right { text-align: right; }
.c-amber { background: #fef9c3; font-weight: 700; color: #713f12; }
.c-mint  { background: #dcfce7; font-weight: 700; color: #14532d; }
.c-sky   { background: #e0f2fe; font-weight: 700; color: #0c4a6e; }
.c-rose  { background: #ffe4e6; font-weight: 700; color: #881337; }
.c-slate { background: #f8fafc; }

/* ===== RAPID EXAM Q&A SECTION (س / ج) ===== */
.qa-banner {
  background: linear-gradient(135deg, #be123c 0%, #9f1239 100%);
  color: #ffffff;
  font-weight: 900;
  font-size: 8.2pt;
  text-align: center;
  padding: 3.5px 8px;
  border-radius: 999px;
  margin-bottom: 2.2mm;
  box-shadow: 0 1px 2px rgba(190,18,60,0.25);
  white-space: nowrap;
}
.qa-item {
  margin-bottom: 1.6mm;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  break-inside: avoid;
}
.qa-q {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  background: #fef9c3;
  padding: 2.6px 5.5px;
  font-weight: 800;
  color: #0f2942;
  font-size: 7.8pt;
  border-bottom: 1px solid #fde047;
}
.qa-q-stack {
  display: flex;
  flex-direction: column;
  gap: 1.5px;
  flex: 1;
  min-width: 0;
}
.qa-en {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  font-size: 7.45pt;
  font-weight: 800;
  color: #0f2942;
  line-height: 1.3;
}
.qa-ar {
  direction: rtl;
  text-align: right;
  font-size: 7.05pt;
  font-weight: 600;
  color: #475569;
  line-height: 1.3;
}
.qa-a {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  background: #ffffff;
  padding: 2.6px 5.5px;
  font-size: 7.7pt;
  line-height: 1.4;
  color: #1e293b;
}
.badge-q {
  background: #be123c;
  color: #ffffff;
  font-weight: 900;
  font-size: 7.5pt;
  min-width: 22px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}
.badge-a {
  background: #0f766e;
  color: #ffffff;
  font-weight: 900;
  font-size: 7.6pt;
  min-width: 22px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

/* ===== SVG DIAGRAM CARDS ===== */
.svg-card {
  background: #f8fafc;
  border: 1.2px solid #cbd5e1;
  border-radius: 8px;
  padding: 4px 6px;
  text-align: center;
}
.svg-card svg {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
  direction: ltr;
}
.svg-card svg, .svg-card svg * {
  direction: ltr !important;
  unicode-bidi: isolate !important;
}
.svg-cap {
  font-size: 7.4pt;
  font-weight: 700;
  color: #334155;
  margin-top: 2px;
}

/* ===== DETAILED WORKED EXAMPLE CARDS (Detailed Summaries) ===== */
.worked-card {
  border: 1.2px solid #cbd5e1;
  border-radius: 8px;
  overflow: hidden;
  background: #ffffff;
  break-inside: avoid;
}
.worked-head {
  background: linear-gradient(90deg, #e0f2fe 0%, #f0fdfa 100%);
  border-bottom: 1.2px solid #0d9488;
  padding: 3.5px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 800;
  font-size: 8.4pt;
  color: #0f2942;
}
.worked-badge {
  background: #0f2942;
  color: #fde047;
  font-size: 7.2pt;
  font-weight: 800;
  padding: 1px 7px;
  border-radius: 999px;
  white-space: nowrap;
}
.worked-body {
  padding: 4px 8px 5px;
  font-size: 7.9pt;
  line-height: 1.44;
}
.worked-prob {
  font-weight: 800;
  color: #0f2942;
  margin-bottom: 3px;
}
.worked-steps {
  margin: 0 0 4px;
  padding: 0 15px 0 0;
}
.worked-steps li {
  margin-bottom: 2px;
  color: #1e293b;
}
.worked-ans {
  background: #dcfce7;
  border: 1px solid #16a34a;
  border-radius: 6px;
  padding: 3px 8px;
  font-weight: 800;
  font-size: 8pt;
  color: #14532d;
}
`;

export function renderPage({
  pageNum,
  lecTag,
  lecTitle,
  partLabel,
  bodyHtml,
  headerMain = 'المراجعة النهائية الشاملة (<span class="ltr" dir="ltr">L01–L07</span>)',
  headerSub = 'PHYS 201 — الإلكترونيات الرقمية'
}) {
  return `
<section class="page" data-page="${pageNum}">
  <header class="page-header">
    <div class="header-pill">قسم <span class="ltr" dir="ltr">IT</span></div>
    <div class="header-center">
      <div class="brand-main">${headerMain}</div>
      <div class="brand-sub">${headerSub}</div>
    </div>
    <div class="header-pill"><span class="ltr" dir="ltr">PHYS 201</span> — الإلكترونيات الرقمية</div>
  </header>

  <main class="page-canvas">
    <div class="lec-banner">
      <div class="lec-tag">${lecTag}</div>
      <div class="lec-title-bar">
        <span>${lecTitle}</span>
        <span class="lec-part-pill">${partLabel}</span>
      </div>
    </div>
    <div class="content-grid">
      ${bodyHtml}
    </div>
  </main>

  <footer class="page-footer">
    <div class="footer-pill"><span class="ltr" dir="ltr">© 2026 • Developed by Eng. Omar Tarshan</span></div>
    <div class="page-num-badge">${pageNum}</div>
    <div class="footer-pill footer-dua">دعواتكم</div>
  </footer>
</section>`;
}

export function wrapDocument(pagesHtml, docTitle = 'PHYS 201 — الإلكترونيات الرقمية') {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<title>${docTitle}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Inter:wght@500;700;800&family=JetBrains+Mono:wght@600;700&display=swap" rel="stylesheet">
<style>${BOOKLET_CSS}</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}
