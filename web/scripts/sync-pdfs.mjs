import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, "../../shared/pdfs");
const destDir = path.resolve(__dirname, "../public/pdfs");
const pdfjsNodeDir = path.resolve(__dirname, "../node_modules/pdfjs-dist");
const pdfjsPublicDir = path.resolve(__dirname, "../public/pdfjs");

// 1. Sync lecture PDFs with clean URL-safe filenames (lecture-01.pdf .. lecture-07.pdf)
fs.mkdirSync(destDir, { recursive: true });
for (const existing of fs.readdirSync(destDir)) {
  if (existing.toLowerCase().endsWith(".pdf")) {
    fs.unlinkSync(path.join(destDir, existing));
  }
}

if (fs.existsSync(srcDir)) {
  const files = fs
    .readdirSync(srcDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => a.localeCompare(b));

  let copied = 0;
  for (const file of files) {
    const match = file.match(/Lecture0?(\d+)/i);
    const num = match ? Number(match[1]) : copied + 1;
    const cleanName = `lecture-${String(num).padStart(2, "0")}.pdf`;
    fs.copyFileSync(path.join(srcDir, file), path.join(destDir, cleanName));
    copied++;
  }
  console.log(`[sync-pdfs] Copied ${copied} lecture PDFs to web/public/pdfs/ (lecture-01.pdf .. lecture-0${copied}.pdf)`);
} else {
  console.warn(`[sync-pdfs] Source directory not found: ${srcDir}`);
}

// 2. Sync lecture Summary PDFs (summary-01.pdf .. summary-07.pdf) to web/public/summaries/
const summarySrcDir = path.resolve(__dirname, "../../shared/summaries");
const summaryDestDir = path.resolve(__dirname, "../public/summaries");
fs.mkdirSync(summaryDestDir, { recursive: true });
for (const existing of fs.readdirSync(summaryDestDir)) {
  if (existing.toLowerCase().endsWith(".pdf")) {
    fs.unlinkSync(path.join(summaryDestDir, existing));
  }
}
if (fs.existsSync(summarySrcDir)) {
  const sFiles = fs
    .readdirSync(summarySrcDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => a.localeCompare(b));
  for (const file of sFiles) {
    fs.copyFileSync(path.join(summarySrcDir, file), path.join(summaryDestDir, file));
  }
  console.log(`[sync-pdfs] Copied ${sFiles.length} summary PDFs to web/public/summaries/`);
}

// 2b. Sync Official Question Bank PDFs to web/public/qbank/
const qbankSrcDir = path.resolve(__dirname, "../../shared/qbank");
const qbankDestDir = path.resolve(__dirname, "../public/qbank");
fs.mkdirSync(qbankDestDir, { recursive: true });
for (const existing of fs.readdirSync(qbankDestDir)) {
  if (existing.toLowerCase().endsWith(".pdf")) {
    fs.unlinkSync(path.join(qbankDestDir, existing));
  }
}
if (fs.existsSync(qbankSrcDir)) {
  const qFiles = fs
    .readdirSync(qbankSrcDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => a.localeCompare(b));
  for (const file of qFiles) {
    fs.copyFileSync(path.join(qbankSrcDir, file), path.join(qbankDestDir, file));
  }
  console.log(`[sync-pdfs] Copied ${qFiles.length} Question Bank PDFs to web/public/qbank/`);
}

// 2c. Sync Quick Revision PDFs (quick-rev-all.pdf, quick-rev-01.pdf .. quick-rev-07.pdf) to web/public/quick-revision/
const qrSrcDir = path.resolve(__dirname, "../../shared/quick-revision");
const qrDestDir = path.resolve(__dirname, "../public/quick-revision");
fs.mkdirSync(qrDestDir, { recursive: true });
for (const existing of fs.readdirSync(qrDestDir)) {
  if (existing.toLowerCase().endsWith(".pdf")) {
    fs.unlinkSync(path.join(qrDestDir, existing));
  }
}
if (fs.existsSync(qrSrcDir)) {
  const qrFiles = fs
    .readdirSync(qrSrcDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => a.localeCompare(b));
  for (const file of qrFiles) {
    fs.copyFileSync(path.join(qrSrcDir, file), path.join(qrDestDir, file));
  }
  console.log(`[sync-pdfs] Copied ${qrFiles.length} Quick Revision PDFs to web/public/quick-revision/`);
}

// 3. Sync pdfjs-dist standard_fonts & cmaps for razor-sharp, accurate PDF font rendering
for (const sub of ["standard_fonts", "cmaps"]) {
  const from = path.join(pdfjsNodeDir, sub);
  const to = path.join(pdfjsPublicDir, sub);
  if (fs.existsSync(from)) {
    fs.mkdirSync(to, { recursive: true });
    fs.cpSync(from, to, { recursive: true, force: true });
    const count = fs.readdirSync(to).length;
    console.log(`[sync-pdfs] Copied ${count} files to web/public/pdfjs/${sub}/`);
  } else {
    console.warn(`[sync-pdfs] pdfjs-dist/${sub} not found at ${from}`);
  }
}
