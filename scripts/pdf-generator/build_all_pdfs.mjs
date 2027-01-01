// Unified PHYS 201 Study-Booklet PDF Generator (15 PDFs: 7 Detailed Summaries + 8 Quick Revision)
// Usage: node Electronics/scripts/pdf-generator/build_all_pdfs.mjs

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { renderPage, wrapDocument } from './styles.mjs';
import { PAGES_L1_L4 } from './content_L1_L4.mjs';
import { PAGES_L5_L7 } from './content_L5_L7.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHARED_DIR = path.resolve(__dirname, '../../shared');
const SUMMARIES_DIR = path.join(SHARED_DIR, 'summaries');
const QUICK_REV_DIR = path.join(SHARED_DIR, 'quick-revision');
const COURSE_JSON = path.join(SHARED_DIR, 'course_data.json');

fs.mkdirSync(SUMMARIES_DIR, { recursive: true });
fs.mkdirSync(QUICK_REV_DIR, { recursive: true });

const course = JSON.parse(fs.readFileSync(COURSE_JSON, 'utf8'));
const allQuickPages = [...PAGES_L1_L4, ...PAGES_L5_L7]; // 14 pages (2 per lecture L01..L07)

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMathSubSup(escapedLtr) {
  let s = escapedLtr;
  s = s.replace(/([A-Za-z0-9)\]])_(\{[^}]+\}|[A-Za-z0-9]+)/g, (_, base, sub) => {
    const cleanSub = sub.startsWith('{') && sub.endsWith('}') ? sub.slice(1, -1) : sub;
    return `${base}<sub>${cleanSub}</sub>`;
  });
  s = s.replace(/([A-Za-z0-9)\]])\^(\([^)]+\)|\{[^}]+\}|[+\-−]?[A-Za-z0-9]+)/g, (_, base, sup) => {
    const cleanSup = sup.startsWith('{') && sup.endsWith('}') ? sup.slice(1, -1) : sup;
    return `${base}<sup>${cleanSup}</sup>`;
  });
  return s;
}

const LTR_RE =
  /([A-Za-z0-9(+\-−–<>≤≥=][A-Za-z0-9₀-₉⁰-⁹ⁿ'’".,:/\\+\-−–×÷=<>≤≥≈≠⊕⊙·•μΩ°→←↔()[\]{}_^\s…]*[A-Za-z0-9₀-₉⁰-⁹ⁿ'’%)Ω°}\]]?(?:\.{2,3}|…)?)/g;

function richAr(rawText) {
  const text = String(rawText || '')
    .replace(/السّم والحمل/g, 'ناتج الجمع (Sum) والباقي المرحّل (Carry)')
    .replace(/الجامع متموج الحمل/g, 'الجامع التسلسلي (Ripple-Carry Adder)')
    .replace(/بلا ذاكرة/g, 'بدون ذاكرة')
    .replace(/عدد الوحايد/g, 'عدد الآحاد (1s)')
    .replace(/←/g, '→')
    .trim();
  if (!/[\u0600-\u06FF]/.test(text)) {
    return `<span class="ltr" dir="ltr">${formatMathSubSup(esc(text))}</span>`;
  }
  let out = '';
  let last = 0;
  LTR_RE.lastIndex = 0;
  let m;
  while ((m = LTR_RE.exec(text)) !== null) {
    const raw = m[0];
    const trimmedStart = raw.replace(/^[\s،؛:]+/, '');
    const lead = raw.length - trimmedStart.length;
    const trimmed = trimmedStart.replace(/[\s،؛:.]+$/, (tail) => (tail === '...' ? '...' : ''));
    if (!trimmed || !/[A-Za-z0-9]/.test(trimmed)) continue;
    const s = m.index + lead;
    const e = s + trimmed.length;
    if (s > last) out += esc(text.slice(last, s));
    out += `<span class="ltr" dir="ltr">${formatMathSubSup(esc(trimmed))}</span>`;
    last = e;
  }
  if (last < text.length) out += esc(text.slice(last));
  return out;
}

// Build Page 3 (Full Step-by-Step Worked Numericals + Definitions + Comparison) for each Detailed Lecture Summary
function buildDetailedPage3(lec, lecTag, lecTitle, headerMain) {
  const numericals = lec.solvedNumericals || [];
  const defs = (lec.revision?.definitions || []).slice(0, 5);
  const comp = (lec.revision?.comparisons || [])[0];
  const callouts = (lec.callouts || []).slice(0, 1);

  const workedHtml = numericals.map((num, idx) => `
    <div class="worked-card">
      <div class="worked-head">
        <span class="worked-badge">مسألة محلولة ${idx + 1}</span>
        <span>${richAr(num.title.ar)}</span>
      </div>
      <div class="worked-body">
        <div class="worked-prob">${richAr(num.problem.ar)}</div>
        <ol class="worked-steps">
          ${num.steps.map(st => `
            <li><strong>${richAr(st.title.ar)}:</strong> ${richAr(st.detail.ar)}</li>
          `).join('')}
        </ol>
        <div class="worked-ans">الإجابة النهائية: ${richAr(num.answer.ar)}</div>
      </div>
    </div>
  `).join('\n');

  const defsHtml = defs.length ? `
    <div>
      <div class="sec-head teal"><span class="sec-num">★</span><span class="sec-title">أهم المصطلحات والتعريفات (<span class="ltr" dir="ltr">Key Terms</span>)</span></div>
      <table class="pastel-tbl teal">
        <thead><tr><th style="width:32%">المصطلح (<span class="ltr" dir="ltr">Term</span>)</th><th>التعريف الهندسي المبسط</th></tr></thead>
        <tbody>
          ${defs.map(d => `<tr><td class="c-sky"><span class="ltr" dir="ltr">${esc(d.term)}</span></td><td class="t-right">${richAr(d.ar)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  ` : '';

  const compHtml = comp ? `
    <div class="span-full">
      <div class="sec-head amber"><span class="sec-num">❖</span><span class="sec-title">${richAr(comp.title.ar)}</span></div>
      <table class="pastel-tbl navy">
        <thead><tr>${comp.headers.ar.map(h => `<th>${richAr(h)}</th>`).join('')}</tr></thead>
        <tbody>
          ${comp.rows.map((r, ri) => `
            <tr>${r.ar.map((cell, ci) => `<td class="${ci === 0 ? (ri % 2 === 0 ? 'c-sky' : 'c-mint') : 't-right'}">${richAr(cell)}</td>`).join('')}</tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  ` : '';

  const calloutHtml = callouts.map(c => `
    <div class="trap-box span-full">
      <div class="trap-title">⚠ ${richAr(c.title.ar)}</div>
      <div>${richAr(c.body.ar)}</div>
    </div>
  `).join('');

  return renderPage({
    pageNum: 3,
    lecTag,
    lecTitle,
    partLabel: 'الجزء الثالث: المسائل المحلولة والمقارنات',
    headerMain,
    headerSub: 'PHYS 201 — الإلكترونيات الرقمية · قسم IT',
    bodyHtml: `
      <div class="span-full" style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;align-items:start;">
        ${workedHtml}
      </div>
      <div class="span-full">${defsHtml}</div>
      ${compHtml}
      ${calloutHtml}
    `
  });
}

async function waitForPort(port, ms = 12000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('CDP port did not open');
}

async function main() {
  const jobs = [];

  // 1. Master Full-Course Quick Revision PDF (14 pages: L01–L07)
  {
    const pagesHtml = allQuickPages.map((p, idx) =>
      renderPage({
        ...p,
        pageNum: idx + 1,
        headerMain: 'المراجعة النهائية الشاملة (<span class="ltr" dir="ltr">L01–L07</span>)',
        headerSub: 'PHYS 201 — الإلكترونيات الرقمية · قسم IT'
      })
    ).join('\n');
    jobs.push({
      id: 'quick-rev-all.pdf',
      outPath: path.join(QUICK_REV_DIR, 'quick-rev-all.pdf'),
      html: wrapDocument(pagesHtml, 'PHYS 201 — المراجعة النهائية الشاملة (L01–L07)')
    });
  }

  // 2. 7 Per-Lecture Quick Revision PDFs (2 pages each) + 7 Detailed Lecture Summary PDFs (3 pages each)
  for (let i = 0; i < 7; i++) {
    const num = i + 1;
    const pad = String(num).padStart(2, '0');
    const lec = course.lectures[i];
    const p1 = allQuickPages[i * 2];
    const p2 = allQuickPages[i * 2 + 1];

    // Quick Revision (2 pages)
    const qrHeaderMain = `المراجعة السريعة — المحاضرة ${num} (<span class="ltr" dir="ltr">L${pad}</span>)`;
    const qrPagesHtml = [p1, p2].map((p, idx) =>
      renderPage({
        ...p,
        pageNum: idx + 1,
        headerMain: qrHeaderMain,
        headerSub: 'PHYS 201 — الإلكترونيات الرقمية · قسم IT'
      })
    ).join('\n');
    jobs.push({
      id: `quick-rev-${pad}.pdf`,
      outPath: path.join(QUICK_REV_DIR, `quick-rev-${pad}.pdf`),
      html: wrapDocument(qrPagesHtml, `PHYS 201 — Quick Revision L${pad}`)
    });

    // Detailed Summary (3 pages: Core + Q&A + Worked Numericals & Comparisons)
    const sumHeaderMain = `ملخص المحاضرة ${num} التفصيلي (<span class="ltr" dir="ltr">L${pad}</span>)`;
    const sumPagesHtml = [
      renderPage({
        ...p1,
        pageNum: 1,
        partLabel: 'الجزء الأول: الشرح والمخططات',
        headerMain: sumHeaderMain,
        headerSub: 'PHYS 201 — الإلكترونيات الرقمية · قسم IT'
      }),
      renderPage({
        ...p2,
        pageNum: 2,
        partLabel: 'الجزء الثاني: القواعد و س/ج امتحاني',
        headerMain: sumHeaderMain,
        headerSub: 'PHYS 201 — الإلكترونيات الرقمية · قسم IT'
      }),
      buildDetailedPage3(lec, p1.lecTag, p1.lecTitle, sumHeaderMain)
    ].join('\n');
    jobs.push({
      id: `summary-${pad}.pdf`,
      outPath: path.join(SUMMARIES_DIR, `summary-${pad}.pdf`),
      html: wrapDocument(sumPagesHtml, `PHYS 201 — Lecture ${pad} Detailed Summary`)
    });
  }

  const jobMap = new Map(jobs.map(j => [j.id, j]));
  const server = http.createServer((req, res) => {
    const id = decodeURIComponent((req.url || '/').slice(1));
    const job = jobMap.get(id);
    if (job) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(job.html);
    } else {
      res.writeHead(404); res.end('404');
    }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  // Prefer Edge or Chrome headless via CDP for crisp font rendering
  const browserExe = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const cdpPort = 9348;
  const browser = spawn(browserExe, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${path.join(process.env.TEMP || 'C:\\Temp', 'pdf_booklet_' + Date.now())}`,
    '--no-first-run',
    '--disable-gpu',
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    await waitForPort(cdpPort);
    const targets = await (await fetch(`http://127.0.0.1:${cdpPort}/json`)).json();
    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let mid = 1;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { resolve, reject } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) reject(m.error); else resolve(m.result);
      }
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = mid++; pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
    await send('Page.enable');
    await send('Runtime.enable');

    for (const job of jobs) {
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/${encodeURIComponent(job.id)}` });
      await new Promise(r => setTimeout(r, 900));
      // Wait for Google Fonts (Cairo, Inter, JetBrains Mono) to finish loading
      await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
      await new Promise(r => setTimeout(r, 200));
      const pdf = await send('Page.printToPDF', {
        printBackground: true,
        preferCSSPageSize: true,
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0
      });
      const buf = Buffer.from(pdf.data, 'base64');
      fs.writeFileSync(job.outPath, buf);
      const latin = buf.toString('latin1');
      const counts = (latin.match(/\/Count\s+(\d+)/g) || []).map(x => Number(x.replace(/\/Count\s+/, '')));
      const pages = Math.max(...counts, 1);
      console.log(`Generated ${job.id.padEnd(20)} -> ${pages} pages (${(buf.length / 1024).toFixed(1)} KB)`);
    }
    ws.close();
  } finally {
    browser.kill();
    server.close();
  }
}

main().catch(e => { console.error(e); process.exit(1); });
