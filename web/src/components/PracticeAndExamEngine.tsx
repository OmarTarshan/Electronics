import React, { useEffect, useMemo, useState } from "react";
import type { ExamAttempt, FormulaItem, Lang, QuestionItem } from "../types";
import { t, courseData } from "../data";
import { MathBlock } from "./MathAndDiagrams";
import { BiDiText } from "./BiDiText";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  Play,
  RotateCcw,
  Shuffle,
  X,
  XCircle
} from "lucide-react";

/* ==================== QUICK FORMULA PEEK MODAL ==================== */
export const FormulaPeekModal: React.FC<{
  formulas: FormulaItem[];
  lang: Lang;
  onClose: () => void;
}> = ({ formulas, lang, onClose }) => {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return formulas;
    return formulas.filter(
      (f) =>
        f.name.ar.toLowerCase().includes(term) ||
        f.name.en.toLowerCase().includes(term) ||
        f.latex.toLowerCase().includes(term)
    );
  }, [formulas, q]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="neu-card modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0 }}>{lang === "ar" ? "نظرة سريعة على القوانين" : "Quick Formula Peek"}</h3>
          <button type="button" className="icon-squircle" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <input
          className="neu-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={lang === "ar" ? "ابحث عن قانون أو رمز..." : "Search formula or symbol..."}
          style={{ marginBottom: 14 }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((f) => (
            <div key={f.id} className="neu-sm" style={{ padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: "0.94rem" }}>{t(f.name, lang)}</strong>
                <span className="badge badge-blue mono">{f.lectureId}</span>
              </div>
              <MathBlock latex={f.latex} />
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 8 }}>{t(f.variables, lang)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ==================== PRACTICE ENGINE ==================== */
interface PracticeEngineProps {
  questions: QuestionItem[];
  lang: Lang;
  bookmarkedQuestions: string[];
  onToggleBookmark: (qId: string) => void;
  onRecordAnswer: (qId: string, selectedIndex: number, correct: boolean) => void;
  lectureScopeId?: string;
}

export const PracticeEngine: React.FC<PracticeEngineProps> = ({
  questions,
  lang,
  bookmarkedQuestions,
  onToggleBookmark,
  onRecordAnswer,
  lectureScopeId
}) => {
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [qType, setQType] = useState<"all" | "conceptual" | "numerical" | "circuit">("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | "lecture" | "reference">("all");
  const [seed, setSeed] = useState(0);
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [showPeek, setShowPeek] = useState(false);

  const refCount = useMemo(() => questions.filter((q) => q.source === "reference").length, [questions]);

  const filtered = useMemo(() => {
    let list = questions.filter((q) => {
      if (difficulty !== "all" && q.difficulty !== difficulty) return false;
      if (qType !== "all" && q.type !== qType) return false;
      if (sourceFilter === "reference" && q.source !== "reference") return false;
      if (sourceFilter === "lecture" && q.source === "reference") return false;
      return true;
    });
    if (seed > 0) {
      list = [...list].sort((a, b) => {
        const ha = ((a.id.charCodeAt(1) * 31 + seed * 17) % 97);
        const hb = ((b.id.charCodeAt(1) * 31 + seed * 17) % 97);
        return ha - hb;
      });
    }
    return list;
  }, [questions, difficulty, qType, sourceFilter, seed]);

  const scopeFormulas = useMemo(
    () => (lectureScopeId ? courseData.formulas.filter((f) => f.lectureId === lectureScopeId) : courseData.formulas),
    [lectureScopeId]
  );

  const handleSelect = (q: QuestionItem, idx: number) => {
    if (selections[q.id] !== undefined) return;
    setSelections((prev) => ({ ...prev, [q.id]: idx }));
    onRecordAnswer(q.id, idx, idx === q.correctIndex);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Controls */}
      <div className="neu-card" style={{ padding: 16, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          {(["all", "easy", "medium", "hard"] as const).map((d) => (
            <button key={d} type="button" className={`btn-neu ${difficulty === d ? "active" : ""}`} onClick={() => setDifficulty(d)}>
              {d === "all"
                ? lang === "ar" ? "كل المستويات" : "All Levels"
                : d === "easy"
                ? lang === "ar" ? "سهل" : "Easy"
                : d === "medium"
                ? lang === "ar" ? "متوسط" : "Medium"
                : lang === "ar" ? "متقدم" : "Hard"}
            </button>
          ))}
          <span style={{ opacity: 0.3 }}>|</span>
          {(["all", "conceptual", "numerical", "circuit"] as const).map((tp) => (
            <button key={tp} type="button" className={`btn-neu ${qType === tp ? "active" : ""}`} onClick={() => setQType(tp)}>
              {tp === "all"
                ? lang === "ar" ? "الكل" : "All Types"
                : tp === "conceptual"
                ? lang === "ar" ? "مفاهيمي" : "Conceptual"
                : tp === "numerical"
                ? lang === "ar" ? "مسائل" : "Numerical"
                : lang === "ar" ? "دوائر" : "Circuit"}
            </button>
          ))}
          {refCount > 0 && (
            <>
              <span style={{ opacity: 0.3 }}>|</span>
              <button
                type="button"
                className={`btn-neu ${sourceFilter === "reference" ? "active" : ""}`}
                onClick={() => setSourceFilter((s) => (s === "reference" ? "all" : "reference"))}
              >
                {lang === "ar" ? `أسئلة من المرجع (${refCount})` : `Reference Questions (${refCount})`}
              </button>
            </>
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className="btn-neu" onClick={() => { setSeed((s) => s + 1); setSelections({}); }}>
            <Shuffle size={15} /> {lang === "ar" ? "ترتيب عشوائي" : "Shuffle"}
          </button>
          <button type="button" className="btn-primary" onClick={() => setShowPeek(true)}>
            <Eye size={15} /> {lang === "ar" ? "القوانين" : "Formula Peek"}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="neu-card" style={{ padding: 28, textAlign: "center", color: "var(--text-muted)" }}>
          {lang === "ar" ? "لا توجد أسئلة مطابقة لهذا الفلتر." : "No questions match the selected filters."}
        </div>
      ) : (
        filtered.map((q, idx) => {
          const picked = selections[q.id];
          const answered = picked !== undefined;
          const isBookmarked = bookmarkedQuestions.includes(q.id);
          return (
            <div key={q.id} className="neu-card" style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <span className="badge badge-blue mono">#{idx + 1} • {q.lectureId}</span>
                  <span className={`badge ${q.difficulty === "easy" ? "badge-green" : q.difficulty === "medium" ? "badge-amber" : "badge-red"}`}>
                    {q.difficulty}
                  </span>
                  {q.source === "reference" && (
                    <span className="badge badge-amber">
                      {q.referenceTag ? t(q.referenceTag, lang) : (lang === "ar" ? "أسئلة من المرجع" : "Reference Question")}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="icon-squircle"
                  style={{ width: 36, height: 36, color: isBookmarked ? "var(--warning)" : undefined }}
                  onClick={() => onToggleBookmark(q.id)}
                  title={lang === "ar" ? "حفظ السؤال" : "Bookmark question"}
                >
                  <Bookmark size={16} fill={isBookmarked ? "currentColor" : "none"} />
                </button>
              </div>
              <p style={{ fontWeight: 700, fontSize: "1.02rem", marginTop: 0, marginBottom: 14, lineHeight: 1.65 }}>
                <BiDiText text={t(q.prompt, lang)} lang={lang} />
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {q.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === q.correctIndex;
                  const isSelected = picked === optIdx;
                  let borderColor = "var(--rim)";
                  let bg = "linear-gradient(145deg, var(--surface-elevated), var(--surface))";
                  if (answered) {
                    if (isCorrectOpt) {
                      borderColor = "var(--success)";
                      bg = "var(--success-bg)";
                    } else if (isSelected && !isCorrectOpt) {
                      borderColor = "var(--danger)";
                      bg = "var(--danger-bg)";
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelect(q, optIdx)}
                      disabled={answered}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        textAlign: "start",
                        padding: "12px 16px",
                        borderRadius: 16,
                        border: `1.5px solid ${borderColor}`,
                        background: bg,
                        color: "var(--text)",
                        fontFamily: "inherit",
                        fontWeight: 600,
                        fontSize: "0.94rem",
                        cursor: answered ? "default" : "pointer",
                        boxShadow: answered ? "none" : "var(--neu-sm)"
                      }}
                    >
                      <span><BiDiText text={t(opt, lang)} lang={lang} /></span>
                      {answered && isCorrectOpt && <CheckCircle2 size={18} color="var(--success)" />}
                      {answered && isSelected && !isCorrectOpt && <XCircle size={18} color="var(--danger)" />}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className="callout" style={{ marginTop: 14 }}>
                  <strong style={{ display: "block", marginBottom: 4 }}>
                    {picked === q.correctIndex
                      ? lang === "ar" ? "إجابة صحيحة! التفسير:" : "Correct! Explanation:"
                      : lang === "ar" ? "التفسير الصحيح:" : "Explanation:"}
                  </strong>
                  <span style={{ fontSize: "0.92rem", lineHeight: 1.6 }}><BiDiText text={t(q.explanation, lang)} lang={lang} /></span>
                </div>
              )}
            </div>
          );
        })
      )}

      {showPeek && <FormulaPeekModal formulas={scopeFormulas} lang={lang} onClose={() => setShowPeek(false)} />}
    </div>
  );
};

/* ==================== EXAM ENGINE ==================== */
interface ExamEngineProps {
  questions: QuestionItem[];
  scope: string; // "ALL" or "L01".."L07"
  lang: Lang;
  onFinishExam: (attempt: ExamAttempt) => void;
  onRecordAnswer: (qId: string, selectedIndex: number, correct: boolean) => void;
}

export const ExamEngine: React.FC<ExamEngineProps> = ({
  questions,
  scope,
  lang,
  onFinishExam,
  onRecordAnswer
}) => {
  const maxQ = questions.length;
  const [phase, setPhase] = useState<"setup" | "running" | "review">("setup");
  const [count, setCount] = useState<number>(Math.min(maxQ, scope === "ALL" ? 20 : 10));
  const [minutes, setMinutes] = useState<number>(scope === "ALL" ? 25 : 12);

  const [examQuestions, setExamQuestions] = useState<QuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startEpoch, setStartEpoch] = useState(0);

  const startExam = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, Math.min(count, maxQ));
    setExamQuestions(shuffled);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setSecondsLeft(minutes * 60);
    setStartEpoch(Date.now());
    setPhase("running");
  };

  const submitExam = () => {
    let score = 0;
    for (const q of examQuestions) {
      const sel = answers[q.id];
      const correct = sel === q.correctIndex;
      if (correct) score++;
      if (sel !== undefined) onRecordAnswer(q.id, sel, correct);
    }
    const total = examQuestions.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    onFinishExam({
      id: `EX-${Date.now()}`,
      scope,
      date: Date.now(),
      score,
      total,
      percent,
      durationSec: Math.max(1, Math.round((Date.now() - startEpoch) / 1000))
    });
    setPhase("review");
  };

  useEffect(() => {
    if (phase !== "running") return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const id = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [phase, secondsLeft]);

  if (phase === "setup") {
    return (
      <div className="neu-card" style={{ padding: 26, maxWidth: 640, margin: "0 auto" }}>
        <h3 style={{ marginTop: 0, marginBottom: 8 }}>
          {scope === "ALL"
            ? lang === "ar" ? "الاختبار الشامل للمقرر (PHYS 201)" : "Full Course Exam (PHYS 201)"
            : lang === "ar" ? `اختبار المحاضرة (${scope})` : `Lecture Exam (${scope})`}
        </h3>
        <p style={{ color: "var(--text-muted)", marginTop: 0 }}>
          {lang === "ar"
            ? "اختر عدد الأسئلة ومدة الاختبار، مع تصحيح تلقائي ومراجعة شاملة بعد التسليم."
            : "Configure question count and timer. Auto-graded with full post-exam review."}
        </p>

        <div className="grid-2" style={{ margin: "20px 0" }}>
          <label className="neu-inset" style={{ padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "0.9rem" }}>
              <span>{lang === "ar" ? "عدد الأسئلة" : "Questions"}</span>
              <span className="mono">{count} / {maxQ}</span>
            </div>
            <input type="range" min={Math.min(5, maxQ)} max={maxQ} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: "100%", marginTop: 8 }} />
          </label>
          <label className="neu-inset" style={{ padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "0.9rem" }}>
              <span>{lang === "ar" ? "الوقت (دقائق)" : "Timer (min)"}</span>
              <span className="mono">{minutes} min</span>
            </div>
            <input type="range" min={5} max={60} step={1} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} style={{ width: "100%", marginTop: 8 }} />
          </label>
        </div>

        <button type="button" className="btn-primary" style={{ width: "100%", padding: "14px 20px" }} onClick={startExam}>
          <Play size={18} /> {lang === "ar" ? "ابدأ الاختبار الآن" : "Start Timed Exam"}
        </button>
      </div>
    );
  }

  if (phase === "running") {
    const q = examQuestions[currentIdx];
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const ss = String(secondsLeft % 60).padStart(2, "0");
    const answeredCount = Object.keys(answers).length;

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Header bar */}
        <div className="neu-card" style={{ padding: 16, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className={`badge mono ${secondsLeft < 60 ? "badge-red" : "badge-blue"}`} style={{ fontSize: "0.95rem", padding: "6px 14px" }}>
              <Clock size={15} /> {mm}:{ss}
            </span>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text-muted)" }}>
              {lang === "ar" ? `تم حل ${answeredCount} من ${examQuestions.length}` : `Answered ${answeredCount} / ${examQuestions.length}`}
            </span>
          </div>
          <button type="button" className="btn-primary" onClick={submitExam}>
            {lang === "ar" ? "تسليم الاختبار والتصحيح" : "Submit & Grade"}
          </button>
        </div>

        {/* Question Navigator */}
        <div className="neu-inset" style={{ padding: 12, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {examQuestions.map((item, idx) => {
            const isCurr = idx === currentIdx;
            const isAns = answers[item.id] !== undefined;
            const isFlg = flagged[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className="mono"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 11,
                  border: isCurr ? "2px solid var(--blue-1)" : "1px solid var(--rim)",
                  background: isFlg ? "var(--warning-bg)" : isAns ? "var(--blue-soft)" : "var(--surface)",
                  color: isFlg ? "var(--warning)" : isAns ? "var(--blue-1)" : "var(--text)",
                  fontWeight: 800,
                  cursor: "pointer"
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active question */}
        <div className="neu-card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="badge badge-blue mono">Q {currentIdx + 1} / {examQuestions.length} • {q.lectureId}</span>
            <button
              type="button"
              className={`btn-neu ${flagged[q.id] ? "active" : ""}`}
              onClick={() => setFlagged((p) => ({ ...p, [q.id]: !p[q.id] }))}
            >
              <Flag size={14} /> {lang === "ar" ? "علّم للمراجعة" : "Mark for Review"}
            </button>
          </div>
          <p style={{ fontSize: "1.06rem", fontWeight: 700, lineHeight: 1.65, marginTop: 0 }}><BiDiText text={t(q.prompt, lang)} lang={lang} /></p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                  className={`btn-neu ${selected ? "active" : ""}`}
                  style={{ justifyContent: "flex-start", padding: "13px 16px", textAlign: "start" }}
                >
                  <BiDiText text={t(opt, lang)} lang={lang} />
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
            <button type="button" className="btn-neu" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)}>
              {lang === "ar" ? "السابق" : "Previous"}
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => (currentIdx < examQuestions.length - 1 ? setCurrentIdx((i) => i + 1) : submitExam())}
            >
              {currentIdx < examQuestions.length - 1
                ? lang === "ar" ? "التالي" : "Next"
                : lang === "ar" ? "إنهاء وتسليم" : "Finish & Grade"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Review phase
  const score = examQuestions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const percent = examQuestions.length ? Math.round((score / examQuestions.length) * 100) : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="neu-card" style={{ padding: 24, textAlign: "center" }}>
        <span className={`badge ${percent >= 70 ? "badge-green" : percent >= 50 ? "badge-amber" : "badge-red"}`} style={{ fontSize: "0.95rem", padding: "6px 16px" }}>
          {percent >= 70 ? (lang === "ar" ? "أداء ممتاز!" : "Great Job!") : lang === "ar" ? "راجع الأخطاء وحاول مجدداً" : "Review Mistakes & Retry"}
        </span>
        <div className="mono" style={{ fontSize: "2.4rem", fontWeight: 800, margin: "10px 0", color: "var(--blue-1)" }}>
          {score} / {examQuestions.length} ({percent}%)
        </div>
        <button type="button" className="btn-primary" onClick={() => setPhase("setup")}>
          <RotateCcw size={16} /> {lang === "ar" ? "إعادة الاختبار" : "Retake Exam"}
        </button>
      </div>

      {examQuestions.map((q, idx) => {
        const sel = answers[q.id];
        const ok = sel === q.correctIndex;
        return (
          <div key={q.id} className="neu-card" style={{ padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span className="badge badge-blue mono">#{idx + 1} • {q.lectureId}</span>
              <span className={`badge ${ok ? "badge-green" : "badge-red"}`}>
                {ok ? (lang === "ar" ? "صحيح ✓" : "Correct ✓") : (lang === "ar" ? "خطأ ✗" : "Incorrect ✗")}
              </span>
            </div>
            <p style={{ fontWeight: 700, marginTop: 0 }}><BiDiText text={t(q.prompt, lang)} lang={lang} /></p>
            <div style={{ fontSize: "0.9rem", marginBottom: 8 }}>
              <strong>{lang === "ar" ? "إجابتك:" : "Your answer:"}</strong>{" "}
              <span style={{ color: ok ? "var(--success)" : "var(--danger)", fontWeight: 700 }}>
                {sel !== undefined ? t(q.options[sel], lang) : (lang === "ar" ? "لم يُجب" : "Unanswered")}
              </span>
              {!ok && (
                <div>
                  <strong>{lang === "ar" ? "الإجابة الصحيحة:" : "Correct answer:"}</strong>{" "}
                  <span style={{ color: "var(--success)", fontWeight: 700 }}>{t(q.options[q.correctIndex], lang)}</span>
                </div>
              )}
            </div>
            <div className="callout" style={{ padding: "10px 14px", fontSize: "0.88rem" }}><BiDiText text={t(q.explanation, lang)} lang={lang} /></div>
          </div>
        );
      })}
    </div>
  );
};
