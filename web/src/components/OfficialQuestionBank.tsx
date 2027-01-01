import React, { useMemo, useState } from "react";
import type { Lang } from "../types";
import rawQbank from "../../../shared/qbank_data.json";
import { PdfCanvasViewer } from "./PdfCanvasViewer";
import { BiDiText } from "./BiDiText";
import { BookOpenCheck, CheckCircle2, Download, FileText, XCircle } from "lucide-react";

interface QBankGroup {
  id: string;
  titleAr: string;
  titleEn: string;
  total: number;
  unsolvedPdf: string;
  solvedPdf: string;
}

interface QBankItem {
  id: string;
  group: string;
  kind: "tf" | "mcq";
  num: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  arExplain: string;
}

const qbankData = rawQbank as { groups: QBankGroup[]; items: QBankItem[] };

const GROUP_COLORS: Record<string, string> = {
  "L1-L2": "#2563EB",
  "L3-L4": "#7C3AED",
  "L5-L7": "#059669"
};

export const OfficialQuestionBank: React.FC<{
  lang: Lang;
  onRecordAnswer?: (qId: string, selectedIndex: number, correct: boolean) => void;
}> = ({ lang, onRecordAnswer }) => {
  const [groupFilter, setGroupFilter] = useState<string>("L1-L2");
  const [kindFilter, setKindFilter] = useState<"all" | "mcq" | "tf">("all");
  const [pdfGroup, setPdfGroup] = useState<string>("L1-L2");
  const [pdfMode, setPdfMode] = useState<"unsolved" | "solved">("unsolved");
  const [pdfOpenTrigger, setPdfOpenTrigger] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [page, setPage] = useState(0);

  const PAGE_SIZE = 15;

  const filteredItems = useMemo(() => {
    return qbankData.items.filter((it) => {
      if (groupFilter !== "ALL" && it.group !== groupFilter) return false;
      if (kindFilter !== "all" && it.kind !== kindFilter) return false;
      return true;
    });
  }, [groupFilter, kindFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleItems = filteredItems.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  const activeGroupObj = qbankData.groups.find((g) => g.id === pdfGroup) ?? qbankData.groups[0];
  const pdfFile = pdfMode === "solved" ? activeGroupObj.solvedPdf : activeGroupObj.unsolvedPdf;
  const pdfUrl = `${import.meta.env.BASE_URL}qbank/${pdfFile}`;
  const activeAccent = GROUP_COLORS[activeGroupObj.id] ?? "#2563EB";

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const it of filteredItems) {
      if (answers[it.id] !== undefined) {
        answered++;
        if (answers[it.id] === it.correctIndex) correct++;
      }
    }
    return { answered, correct };
  }, [filteredItems, answers]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header + PDF Downloads & Inline Viewer */}
      <div className="neu-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BookOpenCheck size={20} color="var(--section-accent)" />
            <div>
              <h3 style={{ margin: 0, fontSize: "1.08rem", fontWeight: 800 }}>
                {lang === "ar" ? "بنك أسئلة الدكتورة الرسمي (420 سؤالاً — مراجَع ومحلول بالكامل)" : "Official Doctor's Question Bank (420 Verified Questions)"}
              </h3>
              <p style={{ margin: "2px 0 0", fontSize: "0.86rem", color: "var(--text-muted)" }}>
                {lang === "ar"
                  ? "تصفّح وحمّل ملفات PDF (بدون حل للتدريب + محلولة خطوة بخطوة بالشرح العربي)، أو تدرّب تفاعلياً بالأسفل."
                  : "View & download both Unsolved Practice PDFs and Verified Step-by-Step Solved PDFs, or practice interactively below."}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Group PDF Cards */}
        <div className="grid-3">
          {qbankData.groups.map((grp) => {
            const color = GROUP_COLORS[grp.id] ?? "#2563EB";
            const isSelected = pdfGroup === grp.id;
            return (
              <div
                key={grp.id}
                className="neu-sm"
                style={{
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  borderColor: isSelected ? color : undefined
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                  <span className="badge mono" style={{ background: color, color: "#ffffff" }}>{grp.id}</span>
                  <span className="badge mono" style={{ fontSize: "0.75rem" }}>
                    {grp.total} {lang === "ar" ? "سؤالاً" : "Questions"}
                  </span>
                </div>
                <div style={{ fontWeight: 800, fontSize: "0.92rem", lineHeight: 1.5 }}>
                  {lang === "ar" ? grp.titleAr : grp.titleEn}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                  <button
                    type="button"
                    className={isSelected && pdfMode === "unsolved" ? "btn-primary" : "btn-outline"}
                    style={{
                      padding: "5px 10px",
                      fontSize: "0.78rem",
                      ...(isSelected && pdfMode === "unsolved" ? { background: color } : {})
                    }}
                    onClick={() => {
                      setPdfGroup(grp.id);
                      setPdfMode("unsolved");
                      setPdfOpenTrigger((n) => n + 1);
                    }}
                  >
                    <FileText size={13} /> {lang === "ar" ? "عرض بدون حل" : "View Unsolved"}
                  </button>
                  <button
                    type="button"
                    className={isSelected && pdfMode === "solved" ? "btn-primary" : "btn-outline"}
                    style={{
                      padding: "5px 10px",
                      fontSize: "0.78rem",
                      ...(isSelected && pdfMode === "solved" ? { background: color } : {})
                    }}
                    onClick={() => {
                      setPdfGroup(grp.id);
                      setPdfMode("solved");
                      setPdfOpenTrigger((n) => n + 1);
                    }}
                  >
                    <CheckCircle2 size={13} /> {lang === "ar" ? "عرض المحلول" : "View Solved"}
                  </button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  <a
                    href={`${import.meta.env.BASE_URL}qbank/${grp.unsolvedPdf}`}
                    download={grp.unsolvedPdf}
                    className="btn-outline"
                    style={{ padding: "4px 9px", fontSize: "0.75rem", textDecoration: "none" }}
                  >
                    <Download size={12} /> {lang === "ar" ? "تحميل بدون حل" : "Unsolved PDF"}
                  </a>
                  <a
                    href={`${import.meta.env.BASE_URL}qbank/${grp.solvedPdf}`}
                    download={grp.solvedPdf}
                    className="btn-outline"
                    style={{ padding: "4px 9px", fontSize: "0.75rem", textDecoration: "none" }}
                  >
                    <Download size={12} /> {lang === "ar" ? "تحميل المحلول" : "Solved PDF"}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline PDF Canvas Viewer */}
        <PdfCanvasViewer
          key="qbank-pdf-viewer"
          url={pdfUrl}
          downloadName={pdfFile}
          title={
            pdfMode === "solved"
              ? lang === "ar"
                ? `بنك أسئلة الدكتورة (${activeGroupObj.id}) — محلول خطوة بخطوة PDF`
                : `Doctor's Question Bank (${activeGroupObj.id}) — Step-by-Step Solved PDF`
              : lang === "ar"
                ? `بنك أسئلة الدكتورة (${activeGroupObj.id}) — بدون حل PDF`
                : `Doctor's Question Bank (${activeGroupObj.id}) — Unsolved PDF`
          }
          accentColor={activeAccent}
          defaultOpen={false}
          openTrigger={pdfOpenTrigger}
          lang={lang}
        />
      </div>

      {/* Interactive Practice Section */}
      <div className="neu-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 800 }}>
            {lang === "ar"
              ? `التدريب التفاعلي على بنك الأسئلة (${filteredItems.length} سؤالاً)`
              : `Interactive Question Bank Practice (${filteredItems.length} Questions)`}
          </h3>
          <span className="badge badge-green mono">
            {lang === "ar" ? "النتيجة: " : "Score: "}
            {stats.correct} / {stats.answered}
          </span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          {["L1-L2", "L3-L4", "L5-L7", "ALL"].map((gid) => (
            <button
              key={gid}
              type="button"
              className={`btn-neu mono ${groupFilter === gid ? "active" : ""}`}
              onClick={() => {
                setGroupFilter(gid);
                setPage(0);
              }}
            >
              {gid === "ALL" ? (lang === "ar" ? "الكل (240)" : "All (240)") : gid}
            </button>
          ))}
          <span style={{ opacity: 0.4 }}>|</span>
          {(["all", "mcq", "tf"] as const).map((k) => (
            <button
              key={k}
              type="button"
              className={`btn-outline ${kindFilter === k ? "active" : ""}`}
              onClick={() => {
                setKindFilter(k);
                setPage(0);
              }}
            >
              {k === "all"
                ? lang === "ar" ? "الكل" : "All Types"
                : k === "mcq"
                ? lang === "ar" ? "اختيار من متعدد" : "MCQ"
                : lang === "ar" ? "صح / خطأ" : "True / False"}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {visibleItems.map((q) => {
            const sel = answers[q.id];
            const answered = sel !== undefined;
            const isCorrect = sel === q.correctIndex;
            const badgeColor = GROUP_COLORS[q.group] ?? "#2563EB";

            return (
              <div key={q.id} className="neu-sm" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span className="badge mono" style={{ background: badgeColor, color: "#ffffff" }}>
                    {q.group} • {q.num}
                  </span>
                  {answered && (
                    <span className={`badge ${isCorrect ? "badge-green" : "badge-red"}`}>
                      {isCorrect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                      {isCorrect
                        ? lang === "ar" ? "إجابة صحيحة" : "Correct"
                        : lang === "ar" ? "إجابة خاطئة" : "Incorrect"}
                    </span>
                  )}
                </div>

                <div dir="ltr" style={{ fontWeight: 700, fontSize: "0.95rem", textAlign: "left", lineHeight: 1.55 }}>
                  {q.prompt}
                </div>

                <div className="grid-2" dir="ltr">
                  {q.options.map((opt, idx) => {
                    let bg = "var(--surface)";
                    let borderColor = "var(--border-ink)";
                    if (answered) {
                      if (idx === q.correctIndex) {
                        bg = "var(--success-bg)";
                        borderColor = "var(--success)";
                      } else if (idx === sel) {
                        bg = "var(--danger-bg)";
                        borderColor = "var(--danger)";
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className="btn-outline"
                        style={{
                          justifyContent: "flex-start",
                          textAlign: "left",
                          background: bg,
                          borderColor,
                          padding: "9px 12px"
                        }}
                        onClick={() => {
                          if (answers[q.id] !== undefined) return;
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          onRecordAnswer?.(q.id, idx, idx === q.correctIndex);
                        }}
                      >
                        <span className="mono" style={{ fontWeight: 800, marginRight: 6 }}>
                          {q.kind === "mcq" ? `(${"abcd"[idx]})` : idx === 0 ? "T" : "F"}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="callout-trap" dir="rtl" style={{ textAlign: "right", padding: "10px 14px", fontSize: "0.9rem" }}>
                    <strong style={{ marginLeft: 6 }}>{lang === "ar" ? "الشرح خطوة بخطوة:" : "Step-by-Step Explanation:"}</strong>
                    <BiDiText text={q.arExplain} lang="ar" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, paddingTop: 6 }}>
            <button
              type="button"
              className="btn-outline"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              {lang === "ar" ? "الصفحة السابقة" : "Previous Page"}
            </button>
            <span className="badge mono">
              {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              className="btn-outline"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            >
              {lang === "ar" ? "الصفحة التالية" : "Next Page"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
