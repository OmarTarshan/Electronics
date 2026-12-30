import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, "../../shared/pdfs");
const destDir = path.resolve(__dirname, "../public/pdfs");

fs.mkdirSync(destDir, { recursive: true });

// Clean old PDFs in destDir so only clean lecture-01.pdf .. lecture-07.pdf exist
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
