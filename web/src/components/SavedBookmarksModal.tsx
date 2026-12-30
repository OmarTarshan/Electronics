import React, { useMemo, useState } from "react";
import type { Lang } from "../types";
import { courseData, t } from "../data";
import { BiDiText } from "./BiDiText";
import { MathBlock } from "./MathAndDiagrams";
import { BookOpen, HelpCircle, Layers, Sigma, Star, X } from "lucide-react";

interface SavedBookmarksModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  bookmarkedSections: string[];
  bookmarkedFormulas: string[];
  bookmarkedFlashcards: string[];
  bookmarkedQuestions: string[];
  onToggleBookmarkSection: (id: string) => void;
  onToggleBookmarkFormula: (id: string) => void;
  onToggleBookmarkFlashcard: (id: string) => void;
  onToggleBookmarkQuestion: (id: string) => void;
  onOpenLecture: (lectureId: string) => void;
}

type SavedFilter = "all" | "sections" | "formulas" | "flashcards" | "questions";

export const SavedBookmarksModal: React.FC<SavedBookmarksModalProps> = ({
  open,
  onClose,
  lang,
  bookmarkedSections,
  bookmarkedFormulas,
  bookmarkedFlashcards,
  bookmarkedQuestions,
  onToggleBookmarkSection,
  onToggleBookmarkFormula,
  onToggleBookmarkFlashcard,
  onToggleBookmarkQuestion,
  onOpenLecture
}) => {
  const [filter, setFilter] = useState<SavedFilter>("all");

  const savedSections = useMemo(() => {
    const out: Array<{ lectureId: string; lectureNum: number; sectionId: string; title: { ar: string; en: string }; body: { ar: string; en: string } }> = [];
    for (const lec of courseData.lectures) {
      for (const sec of lec.sections) {
        if (bookmarkedSections.includes(sec.id)) {
          out.push({ lectureId: lec.id, lectureNum: lec.number, sectionId: sec.id, title: sec.title, body: sec.body });
        }
      }
    }
    return out;
  }, [bookmarkedSections]);

  const savedFormulas = useMemo(
    () => courseData.formulas.filter((f) => bookmarkedFormulas.includes(f.id)),
    [bookmarkedFormulas]
  );

  const savedFlashcards = useMemo(
    () => courseData.flashcards.filter((c) => bookmarkedFlashcards.includes(c.id)),
    [bookmarkedFlashcards]
  );

  const savedQuestions = useMemo(
    () => courseData.questions.filter((q) => bookmarkedQuestions.includes(q.id)),
    [bookmarkedQuestions]
  );

  if (!open) return null;

  const totalCount =
    savedSections.length + savedFormulas.length + savedFlashcards.length + savedQuestions.length;

  const filterTabs: Array<{ id: SavedFilter; label: string; count: number }> = [
    { id: "all", label: lang === "ar" ? "الكل" : "All", count: totalCount },
    { id: "sections", label: lang === "ar" ? "الدروس" : "Lessons", count: savedSections.length },
    { id: "formulas", label: lang === "ar" ? "القوانين" : "Formulas", count: savedFormulas.length },
    { id: "flashcards", label: lang === "ar" ? "البطاقات" : "Flashcards", count: savedFlashcards.length },
    { id: "questions", label: lang === "ar" ? "الأسئلة" : "Questions", count: savedQuestions.length }
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="neu-card modal-panel" style={{ maxWidth: 780 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Star size={20} color="#D97706" fill="#FBBF24" />
            <h3 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800 }}>
              {lang === "ar" ? "المحفوظات (مراجعة سريعة قبل الامتحان)" : "Saved Bookmarks"}
            </h3>
            <span className="badge badge-amber mono">{totalCount}</span>
          </div>
          <button type="button" className="icon-squircle" onClick={onClose} aria-label="Close">
            <X size={17} />
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 16 }}>
          {filterTabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              className={`btn-outline ${filter === tb.id ? "active" : ""}`}
              style={{ padding: "6px 12px", fontSize: "0.82rem" }}
              onClick={() => setFilter(tb.id)}
            >
              <span>{tb.label}</span>
              <span className="mono">({tb.count})</span>
            </button>
          ))}
        </div>

        {totalCount === 0 ? (
          <div className="neu-inset" style={{ padding: 28, textAlign: "center", color: "var(--text-muted)" }}>
            <Star size={28} style={{ opacity: 0.45, marginBottom: 8 }} />
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              {lang === "ar" ? "لا توجد عناصر محفوظة بعد" : "No saved items yet"}
            </div>
            <div style={{ fontSize: "0.86rem" }}>
              {lang === "ar"
                ? "اضغط على أيقونة النجمة ⭐ في أي درس أو قانون أو بطاقة أو سؤال لحفظه هنا."
                : "Click the star ⭐ icon on any lesson, formula, flashcard, or question to save it here."}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {(filter === "all" || filter === "sections") && savedSections.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.92rem" }}>
                  <BookOpen size={15} color="var(--accent-lectures)" />
                  <span>{lang === "ar" ? "الدروس والأقسام المحفوظة" : "Saved Lessons & Sections"}</span>
                </div>
                {savedSections.map((s) => (
                  <div key={s.sectionId} className="neu-sm" style={{ padding: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <span className="badge badge-blue mono" style={{ marginBottom: 6 }}>L0{s.lectureNum}</span>
                      <div style={{ fontWeight: 800, marginBottom: 4 }}>
                        <BiDiText text={t(s.title, lang)} lang={lang} />
                      </div>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: "4px 10px", fontSize: "0.78rem", marginTop: 4 }}
                        onClick={() => {
                          onOpenLecture(s.lectureId);
                          onClose();
                        }}
                      >
                        {lang === "ar" ? "فتح المحاضرة" : "Open Lecture"}
                      </button>
                    </div>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{ width: 34, height: 34, color: "#D97706" }}
                      onClick={() => onToggleBookmarkSection(s.sectionId)}
                      title={lang === "ar" ? "إزالة من المحفوظات" : "Remove bookmark"}
                    >
                      <Star size={15} fill="#FBBF24" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {(filter === "all" || filter === "formulas") && savedFormulas.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.92rem" }}>
                  <Sigma size={15} color="var(--accent-flashcards)" />
                  <span>{lang === "ar" ? "القوانين المحفوظة" : "Saved Formulas"}</span>
                </div>
                {savedFormulas.map((f) => (
                  <div key={f.id} className="neu-sm" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <div style={{ fontWeight: 800 }}>
                        <span className="badge badge-blue mono" style={{ marginInlineEnd: 6 }}>{f.lectureId}</span>
                        <BiDiText text={t(f.name, lang)} lang={lang} />
                      </div>
                      <button
                        type="button"
                        className="icon-squircle"
                        style={{ width: 34, height: 34, color: "#D97706" }}
                        onClick={() => onToggleBookmarkFormula(f.id)}
                        title={lang === "ar" ? "إزالة من المحفوظات" : "Remove bookmark"}
                      >
                        <Star size={15} fill="#FBBF24" />
                      </button>
                    </div>
                    <MathBlock latex={f.latex} />
                  </div>
                ))}
              </div>
            )}

            {(filter === "all" || filter === "flashcards") && savedFlashcards.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.92rem" }}>
                  <Layers size={15} color="var(--accent-flashcards)" />
                  <span>{lang === "ar" ? "بطاقات المراجعة المحفوظة" : "Saved Flashcards"}</span>
                </div>
                {savedFlashcards.map((c) => (
                  <div key={c.id} className="neu-sm" style={{ padding: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <span className="badge badge-blue mono" style={{ marginBottom: 4 }}>{c.lectureId} • {c.id}</span>
                      <div style={{ fontWeight: 800, marginBottom: 4 }}>
                        <BiDiText text={t(c.front, lang)} lang={lang} />
                      </div>
                      <div style={{ fontSize: "0.88rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                        <BiDiText text={t(c.back.definition, lang)} lang={lang} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{ width: 34, height: 34, color: "#D97706" }}
                      onClick={() => onToggleBookmarkFlashcard(c.id)}
                      title={lang === "ar" ? "إزالة من المحفوظات" : "Remove bookmark"}
                    >
                      <Star size={15} fill="#FBBF24" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {(filter === "all" || filter === "questions") && savedQuestions.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.92rem" }}>
                  <HelpCircle size={15} color="var(--accent-practice)" />
                  <span>{lang === "ar" ? "الأسئلة المحفوظة" : "Saved Questions"}</span>
                </div>
                {savedQuestions.map((q) => (
                  <div key={q.id} className="neu-sm" style={{ padding: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <span className="badge badge-amber mono" style={{ marginBottom: 4 }}>{q.lectureId}</span>
                      <div style={{ fontWeight: 800, marginBottom: 6 }}>
                        <BiDiText text={t(q.prompt, lang)} lang={lang} />
                      </div>
                      <div className="badge badge-green" style={{ marginBottom: 6 }}>
                        {lang === "ar" ? "الإجابة: " : "Answer: "}
                        <BiDiText text={t(q.options[q.correctIndex], lang)} lang={lang} />
                      </div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                        <BiDiText text={t(q.explanation, lang)} lang={lang} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{ width: 34, height: 34, color: "#D97706" }}
                      onClick={() => onToggleBookmarkQuestion(q.id)}
                      title={lang === "ar" ? "إزالة من المحفوظات" : "Remove bookmark"}
                    >
                      <Star size={15} fill="#FBBF24" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
