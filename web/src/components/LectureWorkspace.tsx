import React, { useEffect, useMemo, useState } from "react";
import type { ExamAttempt, Lang, Lecture, SolvedNumerical } from "../types";
import { courseData, t } from "../data";
import { CircuitDiagram, MathBlock } from "./MathAndDiagrams";
import { MiniLab } from "./MiniLabs";
import { ExamEngine, PracticeEngine } from "./PracticeAndExamEngine";
import { PdfCanvasViewer } from "./PdfCanvasViewer";
import { BiDiText, isLtrTableCell } from "./BiDiText";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Flame,
  HelpCircle,
  Lightbulb,
  Star,
  Zap
} from "lucide-react";

interface LectureWorkspaceProps {
  lecture: Lecture;
  accentColor: string;
  accentSoft: string;
  lang: Lang;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onBack: () => void;
  bookmarkedQuestions: string[];
  onToggleBookmarkQuestion: (qId: string) => void;
  bookmarkedSections: string[];
  onToggleBookmarkSection: (sId: string) => void;
  bookmarkedFormulas: string[];
  onToggleBookmarkFormula: (fId: string) => void;
  onRecordAnswer: (qId: string, selectedIndex: number, correct: boolean) => void;
  onFinishExam: (attempt: ExamAttempt) => void;
}

type LectureTab = "explain" | "revision" | "practice" | "exam" | "pdf";

function splitBriefAndDetail(text: string): { brief: string; rest: string } {
  // Break long paragraphs into a crisp 1-2 sentence brief + remaining detail
  const sentences = text.split(/(?<=[.!؟])\s+/);
  if (sentences.length <= 2) return { brief: text, rest: "" };
  return {
    brief: sentences.slice(0, 2).join(" "),
    rest: sentences.slice(2).join(" ")
  };
}

const SolvedNumericalCard: React.FC<{ item: SolvedNumerical; accentColor: string; lang: Lang }> = React.memo(
  ({ item, accentColor, lang }) => {
    const [revealed, setRevealed] = useState(1);
    const total = item.steps.length;

    return (
      <div className="neu-card" style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
          <h4 style={{ margin: 0, fontSize: "1.02rem", fontWeight: 800 }}>
            <BiDiText text={t(item.title, lang)} lang={lang} />
          </h4>
          <span className="badge mono" style={{ background: accentColor, color: "#ffffff" }}>
            {revealed} / {total} {lang === "ar" ? "خطوات" : "Steps"}
          </span>
        </div>
        <div className="card-inset" style={{ padding: 12, marginBottom: 12, fontWeight: 700, fontSize: "0.94rem", color: "var(--text)" }}>
          <BiDiText text={t(item.problem, lang)} lang={lang} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {item.steps.slice(0, revealed).map((st, idx) => (
            <div key={idx} className="neu-sm" style={{ padding: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                <span className="badge mono" style={{ background: accentColor, color: "#ffffff" }}>{idx + 1}</span>
                <strong style={{ color: "var(--text)" }}>
                  <BiDiText text={t(st.title, lang)} lang={lang} />
                </strong>
              </div>
              <p style={{ margin: "0 0 6px", fontSize: "0.92rem", color: "var(--text-body)", lineHeight: 1.7 }}>
                <BiDiText text={t(st.detail, lang)} lang={lang} />
              </p>
              {st.math && <MathBlock latex={st.math} />}
            </div>
          ))}
        </div>

        {revealed === total && (
          <div className="callout" style={{ marginTop: 12, background: "var(--success-bg)" }}>
            <strong>{lang === "ar" ? "الإجابة النهائية: " : "Final Answer: "}</strong>
            <bdi dir="ltr" className="mono" style={{ fontWeight: 800 }}>{t(item.answer, lang)}</bdi>
          </div>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
          {revealed < total && (
            <button type="button" className="btn-primary" style={{ background: accentColor }} onClick={() => setRevealed((r) => Math.min(total, r + 1))}>
              {lang === "ar" ? "إظهار الخطوة التالية" : "Reveal Next Step"}
            </button>
          )}
          {revealed < total ? (
            <button type="button" className="btn-outline" onClick={() => setRevealed(total)}>
              {lang === "ar" ? "إظهار كل الخطوات (6)" : "Show All Steps"}
            </button>
          ) : (
            <button type="button" className="btn-outline" onClick={() => setRevealed(1)}>
              {lang === "ar" ? "إخفاء وإعادة المحاولة" : "Reset Steps"}
            </button>
          )}
        </div>
      </div>
    );
  }
);

export const LectureWorkspace: React.FC<LectureWorkspaceProps> = ({
  lecture,
  accentColor,
  accentSoft,
  lang,
  isCompleted,
  onToggleComplete,
  onBack,
  bookmarkedQuestions,
  onToggleBookmarkQuestion,
  bookmarkedSections,
  onToggleBookmarkSection,
  bookmarkedFormulas,
  onToggleBookmarkFormula,
  onRecordAnswer,
  onFinishExam
}) => {
  const [activeTab, setActiveTab] = useState<LectureTab>("explain");
  const [cramMode, setCramMode] = useState(false);
  const [selectedTermIdx, setSelectedTermIdx] = useState(0);
  const [pdfDocMode, setPdfDocMode] = useState<"summary" | "original">("summary");
  const [inlinePdfTrigger, setInlinePdfTrigger] = useState(0);

  useEffect(() => {
    setActiveTab("explain");
    setSelectedTermIdx(0);
    setPdfDocMode("summary");
    setInlinePdfTrigger(0);
  }, [lecture.id]);

  const lectureQuestions = useMemo(
    () => courseData.questions.filter((q) => q.lectureId === lecture.id),
    [lecture.id]
  );
  const lectureFormulas = useMemo(
    () => courseData.formulas.filter((f) => f.lectureId === lecture.id),
    [lecture.id]
  );

  // Build interactive clickable Terms / Laws / Gates pills for this lecture (human-readable titles, never raw IDs)
  const interactiveTerms = useMemo(() => {
    const defItems = lecture.revision.definitions.map((d) => ({
      label: d.term,
      isLtrLabel: true,
      kind: lang === "ar" ? "مصطلح" : "Term",
      body: lang === "ar" ? d.ar : d.en,
      latex: undefined as string | undefined,
      example: undefined as string | undefined
    }));
    const formulaItems = lectureFormulas.map((f) => {
      const fullName = t(f.name, lang);
      // Use a concise human-readable title derived from the formula name
      const shortLabel = fullName.length > 34 ? fullName.slice(0, 32).trim() + "…" : fullName;
      return {
        label: shortLabel,
        isLtrLabel: lang === "en",
        kind: lang === "ar" ? "قانون" : "Law",
        body: `${fullName} — ${t(f.variables, lang)}`,
        latex: f.latex,
        example: t(f.example, lang)
      };
    });
    return [...defItems, ...formulaItems];
  }, [lecture.revision.definitions, lectureFormulas, lang]);

  const activeTerm = interactiveTerms[selectedTermIdx] ?? interactiveTerms[0];

  const padNum = String(lecture.number).padStart(2, "0");
  const cleanPdfFilename = `lecture-${padNum}.pdf`;
  const pdfUrl = `${import.meta.env.BASE_URL}pdfs/${cleanPdfFilename}`;
  const downloadFilename = `PHYS201-Lecture-${padNum}.pdf`;

  const summaryUrl = `${import.meta.env.BASE_URL}summaries/summary-${padNum}.pdf`;
  const summaryDownloadFilename = `PHYS201-Lecture-${padNum}-Summary.pdf`;

  const tabs: Array<{ id: LectureTab; label: { ar: string; en: string }; icon: React.ReactNode }> = [
    { id: "explain", label: { ar: "الشرح التفاعلي", en: "Interactive Guide" }, icon: <BookOpen size={15} /> },
    { id: "revision", label: { ar: "مراجعة سريعة", en: "Quick Revision" }, icon: <Zap size={15} /> },
    { id: "practice", label: { ar: `تدريب (${lectureQuestions.length})`, en: `Practice (${lectureQuestions.length})` }, icon: <HelpCircle size={15} /> },
    { id: "exam", label: { ar: "اختبار المحاضرة", en: "Lecture Exam" }, icon: <ClipboardCheck size={15} /> },
    { id: "pdf", label: { ar: "الملخص و PDF", en: "Summary & PDF" }, icon: <FileText size={15} /> }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Top Action Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <button type="button" className="btn-outline" onClick={onBack}>
          {lang === "ar" ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
          {lang === "ar" ? "العودة للمحاضرات" : "Back to Lectures"}
        </button>
        <button
          type="button"
          className={isCompleted ? "btn-outline active" : "btn-primary"}
          style={!isCompleted ? { background: accentColor } : undefined}
          onClick={onToggleComplete}
        >
          <CheckCircle2 size={16} />
          {isCompleted
            ? lang === "ar" ? "تمت المراجعة ✓" : "Completed ✓"
            : lang === "ar" ? "تحديد كمكتملة" : "Mark Complete"}
        </button>
      </div>

      {/* Vibrant Colored Lecture Banner (Matches Reference Screenshot Banner!) */}
      <div className="lecture-banner" style={{ background: accentColor }}>
        <div>
          <h2 style={{ margin: "0 0 4px", fontSize: "1.35rem", fontWeight: 800, color: "#ffffff" }}>
            <BiDiText text={t(lecture.title, lang)} lang={lang} />
          </h2>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255,255,255,0.92)", fontWeight: 600 }}>
            <BiDiText text={t(lecture.subtitle, lang)} lang={lang} />
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="lecture-dark-pill mono">LECTURE 0{lecture.number}</span>
        </div>
      </div>

      {/* 5-Tab Navigation Bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {tabs.map((tb) => (
          <button
            key={tb.id}
            type="button"
            className={`nav-pill ${activeTab === tb.id ? "active" : ""}`}
            style={{
              flex: "1 1 auto",
              justifyContent: "center",
              "--pill-color": accentColor
            } as React.CSSProperties}
            onClick={() => setActiveTab(tb.id)}
          >
            {tb.icon}
            <span>{t(tb.label, lang)}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: STRUCTURED STUDY CARDS, INTERACTIVE TERMS, MINI-LAB, 6-STEP NUMERICALS & PDF */}
      {activeTab === "explain" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Interactive Clickable Terms / Laws / Gates Box */}
          {interactiveTerms.length > 0 && (
            <div className="interactive-terms-box">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <strong style={{ fontSize: "0.95rem", color: "var(--text)" }}>
                  {lang === "ar"
                    ? "⚡ اضغط على أي مصطلح أو قانون لمعرفة شرحه الفوري:"
                    : "⚡ Click any Term, Gate, or Law pill to see its explanation:"}
                </strong>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {interactiveTerms.map((item, idx) => {
                  const active = idx === selectedTermIdx;
                  return (
                    <button
                      key={item.label + idx}
                      type="button"
                      className={`term-pill ${active ? "active" : ""}`}
                      style={active ? { background: accentColor, color: "#ffffff" } : undefined}
                      onClick={() => setSelectedTermIdx(idx)}
                    >
                      {item.isLtrLabel ? <bdi dir="ltr">{item.label}</bdi> : <BiDiText text={item.label} lang={lang} />}
                    </button>
                  );
                })}
              </div>

              {activeTerm && (
                <div className="term-detail-strip">
                  <div style={{ flex: 1, minWidth: 220, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-body)", lineHeight: 1.7 }}>
                      <BiDiText text={activeTerm.body} lang={lang} />
                    </div>
                    {activeTerm.latex && <MathBlock latex={activeTerm.latex} />}
                    {activeTerm.example && (
                      <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", fontWeight: 700 }}>
                        <strong>{lang === "ar" ? "مثال: " : "Example: "}</strong>
                        <BiDiText text={activeTerm.example} lang={lang} />
                      </div>
                    )}
                  </div>
                  <span className="badge" style={{ background: accentSoft, color: "var(--text)", flexShrink: 0 }}>
                    {activeTerm.isLtrLabel ? <bdi dir="ltr" className="mono">{activeTerm.label}</bdi> : <BiDiText text={activeTerm.label} lang={lang} />}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Structured Topic Study Cards */}
          {lecture.sections.map((sec, sIdx) => {
            const { brief, rest } = splitBriefAndDetail(t(sec.body, lang));
            const matchingCallout = lecture.callouts[sIdx] ?? (sIdx === 0 ? lecture.callouts[0] : undefined);
            const fallbackTip = lecture.revision.commonMistakes[sIdx % Math.max(1, lecture.revision.commonMistakes.length)];

            return (
              <section key={sec.id} className="topic-card">
                {/* Pastel-Tinted Header Bar with Numbered Square Badge */}
                <div className="topic-card-header" style={{ background: accentSoft }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="topic-num-box mono" style={{ background: accentColor }}>
                      0{sIdx + 1}
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "1.12rem", fontWeight: 800, color: "var(--text)" }}>
                        <BiDiText text={t(sec.title, lang)} lang={lang} />
                      </h3>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{
                        width: 34,
                        height: 34,
                        color: bookmarkedSections.includes(sec.id) ? "#D97706" : undefined
                      }}
                      onClick={() => onToggleBookmarkSection(sec.id)}
                      title={lang === "ar" ? "حفظ القسم في المحفوظات" : "Bookmark section"}
                      aria-label="Bookmark section"
                    >
                      <Star size={15} fill={bookmarkedSections.includes(sec.id) ? "#FBBF24" : "none"} />
                    </button>
                    <span
                      className="badge mono"
                      style={{
                        background: "var(--surface)",
                        color: accentColor,
                        borderColor: accentColor
                      }}
                    >
                      Lecture 0{lecture.number}
                    </span>
                  </div>
                </div>

                <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
                  {/* Side-by-side 2-Column Callout Boxes (Reference Layout!) */}
                  <div className="dual-callouts">
                    <div className="callout-brief">
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, marginBottom: 6, color: "var(--text)" }}>
                        <Lightbulb size={16} color={accentColor} />
                        <span>{lang === "ar" ? "الفكرة باختصار" : "Core Idea"}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.93rem", lineHeight: 1.7, color: "var(--text-body)" }}>
                        <BiDiText text={brief} lang={lang} />
                      </p>
                    </div>

                    <div className="callout-trap">
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, marginBottom: 6, color: "var(--text)" }}>
                        <AlertTriangle size={16} color="var(--warning)" />
                        <span>
                          {matchingCallout
                            ? t(matchingCallout.title, lang)
                            : lang === "ar" ? "حتة مهمة / فخ امتحاني" : "Important Note / Exam Trap"}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.91rem", lineHeight: 1.65, color: "var(--text)" }}>
                        <BiDiText
                          text={
                            matchingCallout
                              ? t(matchingCallout.body, lang)
                              : fallbackTip
                              ? t(fallbackTip, lang)
                              : t(lecture.objectives[sIdx % lecture.objectives.length], lang)
                          }
                          lang={lang}
                        />
                      </p>
                    </div>
                  </div>

                  {/* Remaining Concise Details (if any) */}
                  {rest && (
                    <p style={{ margin: 0, fontSize: "0.94rem", lineHeight: 1.75, color: "var(--text-body)" }}>
                      <BiDiText text={rest} lang={lang} />
                    </p>
                  )}

                  {sec.formulaLatex && <MathBlock latex={sec.formulaLatex} />}

                  {sec.keyPoints && (
                    <ul style={{ margin: 0, paddingInlineStart: 20, color: "var(--text-body)", lineHeight: 1.7, fontSize: "0.93rem" }}>
                      {sec.keyPoints.map((kp, i) => (
                        <li key={i}><BiDiText text={t(kp, lang)} lang={lang} /></li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="data-table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            {(lang === "ar" ? sec.table.headers.ar : sec.table.headers.en).map((h, i) => (
                              <th key={i}><BiDiText text={h} lang={lang} /></th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => {
                                const ltr = isLtrTableCell(cell);
                                return (
                                  <td key={ci} dir={ltr ? "ltr" : undefined} className={ltr ? "mono" : undefined}>
                                    {ltr ? cell : <BiDiText text={cell} lang={lang} />}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.diagramId && (
                    <div className="card-inset" style={{ padding: 12 }}>
                      <CircuitDiagram id={sec.diagramId} />
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {/* Interactive Mini-Lab */}
          <MiniLab type={lecture.miniLabType} lang={lang} />

          {/* 6-Step Solved Numericals */}
          <h3 style={{ margin: "4px 0 0", fontWeight: 800 }}>
            {lang === "ar" ? "مسائل محلولة خطوة بخطوة (6 خطوات)" : "6-Step Solved Numericals"}
          </h3>
          {lecture.solvedNumericals.map((num) => (
            <SolvedNumericalCard key={num.id} item={num} accentColor={accentColor} lang={lang} />
          ))}

          {/* Lecture Summary PDF + Original Lecture PDF Quick Cards */}
          <div className="neu-card" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <FileText size={18} color={accentColor} />
                <strong style={{ fontSize: "0.98rem" }}>
                  {lang === "ar" ? "ملخص المحاضرة (PDF) والملف الأصلي" : "Lecture Summary PDF & Original Slides"}
                </strong>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  className={pdfDocMode === "summary" ? "btn-primary" : "btn-outline"}
                  style={pdfDocMode === "summary" ? { background: accentColor } : undefined}
                  onClick={() => {
                    setPdfDocMode("summary");
                    setInlinePdfTrigger((n) => n + 1);
                  }}
                >
                  {lang === "ar" ? "ملخص المحاضرة (PDF)" : "Study Summary PDF"}
                </button>
                <button
                  type="button"
                  className={pdfDocMode === "original" ? "btn-primary" : "btn-outline"}
                  style={pdfDocMode === "original" ? { background: accentColor } : undefined}
                  onClick={() => {
                    setPdfDocMode("original");
                    setInlinePdfTrigger((n) => n + 1);
                  }}
                >
                  {lang === "ar" ? "ملف المحاضرة الأصلي (PDF)" : "Original Lecture PDF"}
                </button>
              </div>
            </div>
            <PdfCanvasViewer
              key={`${lecture.id}-inline`}
              url={pdfDocMode === "summary" ? summaryUrl : pdfUrl}
              downloadName={pdfDocMode === "summary" ? summaryDownloadFilename : downloadFilename}
              title={
                pdfDocMode === "summary"
                  ? lang === "ar" ? "ملخص المحاضرة — PDF" : "Lecture Summary — PDF"
                  : lang === "ar" ? "ملف المحاضرة الأصلي — PDF" : "Original Lecture — PDF"
              }
              accentColor={accentColor}
              defaultOpen={false}
              openTrigger={inlinePdfTrigger}
              lang={lang}
            />
          </div>
        </div>
      )}

      {/* TAB 2: QUICK REVISION */}
      {activeTab === "revision" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="neu-card" style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <strong style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Flame size={16} color="var(--warning)" />
                {lang === "ar" ? "وضع المراجعة السريعة (Cram Mode)" : "Exam-Night Cram Mode"}
              </strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {lang === "ar" ? "يعرض فقط الخلاصة والقوانين والأخطاء الشائعة." : "Shows only compact summary, formulas, and pitfalls."}
              </span>
            </div>
            <button type="button" className={cramMode ? "btn-primary" : "btn-outline"} onClick={() => setCramMode((c) => !c)}>
              {cramMode ? (lang === "ar" ? "مفعّل" : "Cram ON") : (lang === "ar" ? "تفعيل Cram Mode" : "Enable Cram Mode")}
            </button>
          </div>

          <div className="neu-card" style={{ padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>{lang === "ar" ? "الخلاصة المركزة" : "High-Yield Summary"}</h3>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: "flex", flexDirection: "column", gap: 7, lineHeight: 1.7 }}>
              {lecture.revision.summary.map((s, i) => (
                <li key={i}><BiDiText text={t(s, lang)} lang={lang} /></li>
              ))}
            </ul>
          </div>

          <div className="neu-card" style={{ padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>{lang === "ar" ? "قوانين المحاضرة" : "Lecture Formulas"}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {lectureFormulas.map((f) => {
                const isBm = bookmarkedFormulas.includes(f.id);
                return (
                  <div key={f.id} className="neu-sm" style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <div style={{ fontWeight: 800 }}><BiDiText text={t(f.name, lang)} lang={lang} /></div>
                      <button
                        type="button"
                        className="icon-squircle"
                        style={{ width: 32, height: 32, color: isBm ? "#D97706" : undefined }}
                        onClick={() => onToggleBookmarkFormula(f.id)}
                        title={lang === "ar" ? "حفظ القانون" : "Bookmark formula"}
                        aria-label="Bookmark formula"
                      >
                        <Star size={15} fill={isBm ? "#FBBF24" : "none"} />
                      </button>
                    </div>
                    <MathBlock latex={f.latex} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="callout-trap">
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>{lang === "ar" ? "أخطاء شائعة تجنّبها" : "Common Mistakes"}</h3>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: "flex", flexDirection: "column", gap: 7, lineHeight: 1.7 }}>
              {lecture.revision.commonMistakes.map((m, i) => (
                <li key={i}><BiDiText text={t(m, lang)} lang={lang} /></li>
              ))}
            </ul>
          </div>

          {!cramMode && (
            <>
              <div className="neu-card" style={{ padding: 18 }}>
                <h3 style={{ marginTop: 0 }}>{lang === "ar" ? "المصطلحات والتعريفات الأساسية" : "Key Definitions"}</h3>
                <div className="grid-2">
                  {lecture.revision.definitions.map((d, i) => (
                    <div key={i} className="neu-sm" style={{ padding: 12 }}>
                      <div className="mono" style={{ fontWeight: 800, color: accentColor, marginBottom: 4 }}>{d.term}</div>
                      <div style={{ fontSize: "0.9rem", lineHeight: 1.65 }}>
                        <BiDiText text={lang === "ar" ? d.ar : d.en} lang={lang} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {lecture.revision.comparisons.map((cmp, idx) => (
                <div key={idx} className="neu-card" style={{ padding: 18 }}>
                  <h3 style={{ marginTop: 0 }}><BiDiText text={t(cmp.title, lang)} lang={lang} /></h3>
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          {(lang === "ar" ? cmp.headers.ar : cmp.headers.en).map((h, i) => (
                            <th key={i}><BiDiText text={h} lang={lang} /></th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {cmp.rows.map((r, ri) => (
                          <tr key={ri}>
                            {(lang === "ar" ? r.ar : r.en).map((cell, ci) => {
                              const ltr = isLtrTableCell(cell);
                              return (
                                <td key={ci} dir={ltr ? "ltr" : undefined} className={ltr ? "mono" : undefined}>
                                  {ltr ? cell : <BiDiText text={cell} lang={lang} />}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* TAB 3: LECTURE PRACTICE */}
      {activeTab === "practice" && (
        <PracticeEngine
          questions={lectureQuestions}
          lang={lang}
          bookmarkedQuestions={bookmarkedQuestions}
          onToggleBookmark={onToggleBookmarkQuestion}
          onRecordAnswer={onRecordAnswer}
          lectureScopeId={lecture.id}
        />
      )}

      {/* TAB 4: LECTURE EXAM */}
      {activeTab === "exam" && (
        <ExamEngine
          questions={lectureQuestions}
          scope={lecture.id}
          lang={lang}
          onFinishExam={onFinishExam}
          onRecordAnswer={onRecordAnswer}
        />
      )}

      {/* TAB 5: SUMMARY PDF & ORIGINAL LECTURE PDF */}
      {activeTab === "pdf" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="neu-card" style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button
                type="button"
                className={pdfDocMode === "summary" ? "btn-primary" : "btn-outline"}
                style={pdfDocMode === "summary" ? { background: accentColor } : undefined}
                onClick={() => setPdfDocMode("summary")}
              >
                <FileText size={15} />
                {lang === "ar" ? "ملخص المحاضرة (PDF)" : "Lecture Summary PDF"}
              </button>
              <button
                type="button"
                className={pdfDocMode === "original" ? "btn-primary" : "btn-outline"}
                style={pdfDocMode === "original" ? { background: accentColor } : undefined}
                onClick={() => setPdfDocMode("original")}
              >
                <FileText size={15} />
                {lang === "ar" ? "ملف المحاضرة الأصلي (PDF)" : "Original Lecture PDF"}
              </button>
            </div>
            <a
              href={pdfDocMode === "summary" ? summaryUrl : pdfUrl}
              download={pdfDocMode === "summary" ? summaryDownloadFilename : downloadFilename}
              className="btn-outline"
              style={{ textDecoration: "none" }}
            >
              {lang === "ar" ? "تحميل PDF مباشرة ↓" : "Download PDF ↓"}
            </a>
          </div>

          <PdfCanvasViewer
            key={`${lecture.id}-tab`}
            url={pdfDocMode === "summary" ? summaryUrl : pdfUrl}
            downloadName={pdfDocMode === "summary" ? summaryDownloadFilename : downloadFilename}
            title={
              pdfDocMode === "summary"
                ? lang === "ar" ? "ملخص المحاضرة — PDF" : "Lecture Summary — PDF"
                : lang === "ar" ? "ملف المحاضرة الأصلي — PDF" : "Original Lecture — PDF"
            }
            accentColor={accentColor}
            defaultOpen={true}
            lang={lang}
          />
        </div>
      )}
    </div>
  );
};
