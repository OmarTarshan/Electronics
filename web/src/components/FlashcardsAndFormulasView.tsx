import React, { useMemo, useState } from "react";
import type { Lang, Sm2State } from "../types";
import { courseData, t } from "../data";
import { MathBlock } from "./MathAndDiagrams";
import { BiDiText } from "./BiDiText";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  RotateCw,
  Search,
  Sigma,
  Star
} from "lucide-react";

interface FlashcardsAndFormulasProps {
  initialTab?: "flashcards" | "formulas";
  lang: Lang;
  sm2Map: Record<string, Sm2State>;
  onRateFlashcard: (cardId: string, rating: "know" | "review") => void;
  bookmarkedFormulas: string[];
  onToggleBookmarkFormula: (fId: string) => void;
  bookmarkedFlashcards: string[];
  onToggleBookmarkFlashcard: (cId: string) => void;
}

export const FlashcardsAndFormulasView: React.FC<FlashcardsAndFormulasProps> = ({
  initialTab = "flashcards",
  lang,
  sm2Map,
  onRateFlashcard,
  bookmarkedFormulas,
  onToggleBookmarkFormula,
  bookmarkedFlashcards,
  onToggleBookmarkFlashcard
}) => {
  const [subTab, setSubTab] = useState<"flashcards" | "formulas">(initialTab);
  const [lecFilter, setLecFilter] = useState<string>("ALL");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);

  const [formulaQuery, setFormulaQuery] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Strictly stable, deterministic deck order by card ID (NEVER re-sorts on rating!)
  const deck = useMemo(() => {
    const list =
      lecFilter === "ALL"
        ? courseData.flashcards
        : courseData.flashcards.filter((c) => c.lectureId === lecFilter);
    return [...list].sort((a, b) => a.id.localeCompare(b.id));
  }, [lecFilter]);

  const safeIdx = Math.min(cardIdx, Math.max(0, deck.length - 1));
  const activeCard = deck[safeIdx];

  const masteredCount = useMemo(
    () => courseData.flashcards.filter((c) => (sm2Map[c.id]?.repetitions ?? 0) >= 1).length,
    [sm2Map]
  );

  const filteredFormulas = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return courseData.formulas.filter((f) => {
      if (lecFilter !== "ALL" && f.lectureId !== lecFilter) return false;
      if (onlyBookmarked && !bookmarkedFormulas.includes(f.id)) return false;
      if (!q) return true;
      return (
        f.name.ar.toLowerCase().includes(q) ||
        f.name.en.toLowerCase().includes(q) ||
        f.category.ar.toLowerCase().includes(q) ||
        f.category.en.toLowerCase().includes(q) ||
        f.latex.toLowerCase().includes(q)
      );
    });
  }, [lecFilter, formulaQuery, onlyBookmarked, bookmarkedFormulas]);

  const selectFilter = (filterId: string) => {
    setLecFilter(filterId);
    setCardIdx(0);
    setFlipped(false);
    setSessionDone(false);
  };

  const goPrev = () => {
    if (safeIdx <= 0) return;
    setFlipped(false);
    setSessionDone(false);
    setCardIdx(safeIdx - 1);
  };

  const goNext = () => {
    setFlipped(false);
    if (safeIdx + 1 >= deck.length) {
      setSessionDone(true);
    } else {
      setCardIdx(safeIdx + 1);
    }
  };

  const handleRate = (rating: "know" | "review") => {
    if (!activeCard) return;
    onRateFlashcard(activeCard.id, rating);
    setFlipped(false);
    if (safeIdx + 1 >= deck.length) {
      setSessionDone(true);
    } else {
      setCardIdx(safeIdx + 1);
    }
  };

  const restartDeck = () => {
    setCardIdx(0);
    setFlipped(false);
    setSessionDone(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Top switch + Lecture filter */}
      <div className="neu-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "inline-flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className={`nav-pill ${subTab === "flashcards" ? "active" : ""}`} onClick={() => setSubTab("flashcards")}>
              <Layers size={15} /> {lang === "ar" ? `بطاقات المراجعة (${courseData.flashcards.length})` : `Flashcards (${courseData.flashcards.length})`}
            </button>
            <button type="button" className={`nav-pill ${subTab === "formulas" ? "active" : ""}`} onClick={() => setSubTab("formulas")}>
              <Sigma size={15} /> {lang === "ar" ? `مكتبة القوانين (${courseData.formulas.length})` : `Formula Library (${courseData.formulas.length})`}
            </button>
          </div>
          {subTab === "flashcards" && (
            <span className="badge badge-green">
              <CheckCircle2 size={14} /> {lang === "ar" ? `متقَن: ${masteredCount} / ${courseData.flashcards.length}` : `Mastered: ${masteredCount} / ${courseData.flashcards.length}`}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className={`btn-neu ${lecFilter === "ALL" ? "active" : ""}`} onClick={() => selectFilter("ALL")}>
            {lang === "ar" ? "كل المحاضرات" : "All Lectures"}
          </button>
          {courseData.lectures.map((l) => (
            <button key={l.id} type="button" className={`btn-neu mono ${lecFilter === l.id ? "active" : ""}`} onClick={() => selectFilter(l.id)}>
              {l.id}
            </button>
          ))}
        </div>
      </div>

      {/* FLASHCARDS */}
      {subTab === "flashcards" && sessionDone ? (
        <div className="neu-card" style={{ padding: 34, textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
          <CheckCircle2 size={42} color="var(--success)" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: "0 0 8px" }}>
            {lang === "ar" ? "أنهيت بطاقات هذه المحاضرة!" : "Session Complete!"}
          </h3>
          <p style={{ color: "var(--text-muted)", margin: "0 0 18px", fontWeight: 600 }}>
            {lang === "ar"
              ? `راجعت جميع البطاقات (${deck.length} بطاقات) بالترتيب دون تكرار.`
              : `You reviewed all ${deck.length} unique flashcards in this deck.`}
          </p>
          <button type="button" className="btn-primary" onClick={restartDeck}>
            <RotateCcw size={16} /> {lang === "ar" ? "إعادة المراجعة من البداية" : "Restart Deck"}
          </button>
        </div>
      ) : subTab === "flashcards" && activeCard ? (
        <div style={{ maxWidth: 740, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Progress + Prev/Next Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <button type="button" className="btn-outline" disabled={safeIdx <= 0} onClick={goPrev}>
              {lang === "ar" ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              <span>{lang === "ar" ? "السابق" : "Previous"}</span>
            </button>

            <span className="badge badge-section mono" style={{ padding: "6px 14px", fontSize: "0.86rem" }}>
              {safeIdx + 1} / {deck.length} • {activeCard.lectureId} • {activeCard.id}
            </span>

            <button type="button" className="btn-outline" onClick={goNext}>
              <span>{lang === "ar" ? "التالي" : "Next"}</span>
              {lang === "ar" ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          </div>

          <div className="flip-scene" onClick={() => setFlipped((f) => !f)}>
            <div className={`flip-card ${flipped ? "flipped" : ""}`}>
              {/* FRONT */}
              <div className="neu-card flip-face">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge badge-blue mono">{activeCard.lectureId} • {activeCard.id}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="badge badge-amber">{lang === "ar" ? "السؤال / المصطلح" : "Question / Term"}</span>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{
                        width: 34,
                        height: 34,
                        color: bookmarkedFlashcards.includes(activeCard.id) ? "#D97706" : undefined
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmarkFlashcard(activeCard.id);
                      }}
                      title={lang === "ar" ? "حفظ البطاقة" : "Bookmark flashcard"}
                      aria-label="Bookmark flashcard"
                    >
                      <Star size={15} fill={bookmarkedFlashcards.includes(activeCard.id) ? "#FBBF24" : "none"} />
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: "center", padding: "24px 10px" }}>
                  <h3 style={{ margin: 0, fontSize: "1.32rem", lineHeight: 1.6 }}>
                    <BiDiText text={t(activeCard.front, lang)} lang={lang} />
                  </h3>
                </div>
                <div style={{ textAlign: "center", color: "var(--section-accent)", fontWeight: 700, fontSize: "0.9rem", display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
                  <RotateCw size={15} /> {lang === "ar" ? "اضغط لعرض الإجابة الكاملة" : "Tap to reveal full answer"}
                </div>
              </div>

              {/* BACK */}
              <div className="neu-card flip-face flip-face-back">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge badge-green">{lang === "ar" ? "الإجابة والشرح" : "Answer & Explanation"}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="badge badge-blue mono">{activeCard.lectureId} • {activeCard.id}</span>
                    <button
                      type="button"
                      className="icon-squircle"
                      style={{
                        width: 34,
                        height: 34,
                        color: bookmarkedFlashcards.includes(activeCard.id) ? "#D97706" : undefined
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmarkFlashcard(activeCard.id);
                      }}
                      title={lang === "ar" ? "حفظ البطاقة" : "Bookmark flashcard"}
                      aria-label="Bookmark flashcard"
                    >
                      <Star size={15} fill={bookmarkedFlashcards.includes(activeCard.id) ? "#FBBF24" : "none"} />
                    </button>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "12px 0" }}>
                  <div className="neu-inset" style={{ padding: 12 }}>
                    <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--section-accent)", marginBottom: 3 }}>
                      {lang === "ar" ? "التعريف / القاعدة" : "Definition / Rule"}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "0.96rem", lineHeight: 1.6 }}>
                      <BiDiText text={t(activeCard.back.definition, lang)} lang={lang} />
                    </div>
                  </div>
                  <div style={{ fontSize: "0.92rem", color: "var(--text-body)", lineHeight: 1.65 }}>
                    <strong style={{ color: "var(--text)" }}>{lang === "ar" ? "التبسيط: " : "Explanation: "}</strong>
                    <BiDiText text={t(activeCard.back.explanation, lang)} lang={lang} />
                  </div>
                  <div className="callout" style={{ padding: "10px 14px", fontSize: "0.86rem" }}>
                    <strong style={{ display: "block", marginBottom: 6 }}>
                      {lang === "ar" ? "مثال محلول خطوة بخطوة:" : "Step-by-Step Worked Example:"}
                    </strong>
                    <div className="worked-steps-list">
                      {t(activeCard.back.example, lang)
                        .split("\n")
                        .filter(Boolean)
                        .map((line, i) => (
                          <div key={i} className="worked-step-line">
                            <BiDiText text={line} lang={lang} />
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  {lang === "ar" ? "قيّم مستواك بالأسفل للانتقال للبطاقة التالية" : "Rate below to advance to the next card"}
                </div>
              </div>
            </div>
          </div>

          {/* Rating buttons appear ONLY after flipping */}
          {flipped ? (
            <div className="grid-2">
              <button
                type="button"
                className="btn-neu"
                style={{ padding: "13px 18px", color: "var(--warning)", borderColor: "var(--warning)" }}
                onClick={() => handleRate("review")}
              >
                {lang === "ar" ? "تحتاج مراجعة" : "Need Review"}
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: "13px 18px" }}
                onClick={() => handleRate("know")}
              >
                <CheckCircle2 size={17} /> {lang === "ar" ? "أعرفها جيداً ✓" : "I Know This ✓"}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button type="button" className="btn-primary" onClick={() => setFlipped(true)}>
                <RotateCw size={16} /> {lang === "ar" ? "اقلب البطاقة" : "Flip Card"}
              </button>
            </div>
          )}
        </div>
      ) : null}

      {/* FORMULA LIBRARY */}
      {subTab === "formulas" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative", flex: "1 1 260px" }}>
              <input
                className="neu-input"
                value={formulaQuery}
                onChange={(e) => setFormulaQuery(e.target.value)}
                placeholder={lang === "ar" ? "ابحث في القوانين بالاسم أو الرمز..." : "Search formulas by name or symbol..."}
              />
            </div>
            <button type="button" className={`btn-neu ${onlyBookmarked ? "active" : ""}`} onClick={() => setOnlyBookmarked((b) => !b)}>
              <Bookmark size={15} /> {lang === "ar" ? "المحفوظة فقط" : "Bookmarked Only"}
            </button>
          </div>

          {filteredFormulas.length === 0 ? (
            <div className="neu-card" style={{ padding: 28, textAlign: "center", color: "var(--text-muted)" }}>
              <Search size={24} style={{ opacity: 0.5, marginBottom: 8 }} />
              <div>{lang === "ar" ? "لا توجد قوانين مطابقة للبحث." : "No matching formulas found."}</div>
            </div>
          ) : (
            <div className="grid-2">
              {filteredFormulas.map((f) => {
                const isBm = bookmarkedFormulas.includes(f.id);
                return (
                  <div key={f.id} className="neu-card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                      <div>
                        <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                          <span className="badge badge-blue mono">{f.lectureId}</span>
                          <span className="badge badge-amber">{t(f.category, lang)}</span>
                        </div>
                        <h4 style={{ margin: 0, fontSize: "1.02rem" }}>
                          <BiDiText text={t(f.name, lang)} lang={lang} />
                        </h4>
                      </div>
                      <button
                        type="button"
                        className="icon-squircle"
                        style={{ width: 36, height: 36, color: isBm ? "var(--warning)" : undefined }}
                        onClick={() => onToggleBookmarkFormula(f.id)}
                        aria-label="Bookmark formula"
                      >
                        <Bookmark size={16} fill={isBm ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <MathBlock latex={f.latex} />
                    <div style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                      <BiDiText text={t(f.variables, lang)} lang={lang} />
                    </div>
                    <div className="callout" style={{ padding: "8px 12px", fontSize: "0.85rem" }}>
                      <strong>{lang === "ar" ? "مثال: " : "Example: "}</strong>
                      <BiDiText text={t(f.example, lang)} lang={lang} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
