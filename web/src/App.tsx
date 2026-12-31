import React, { useEffect, useMemo, useState } from "react";
import { courseData, t } from "./data";
import { usePreferences, useStudentProgress } from "./hooks/useAppState";
import { LectureWorkspace } from "./components/LectureWorkspace";
import { PracticeExamsHub } from "./components/PracticeExamsHub";
import { FlashcardsAndFormulasView } from "./components/FlashcardsAndFormulasView";
import { QuickRevisionView } from "./components/QuickRevisionView";
import { SavedBookmarksModal } from "./components/SavedBookmarksModal";
import { BiDiText } from "./components/BiDiText";
import {
  BookOpen,
  Check,
  ClipboardCheck,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Moon,
  Play,
  Search,
  Star,
  Sun,
  X,
  Zap
} from "lucide-react";

type MainTab = "lectures" | "practice" | "flashcards" | "revision";

// Distinct accent per lecture: Blue, Teal, Amber, Rose, Violet, Cyan, Indigo
const LECTURE_ACCENTS = [
  { color: "#2563EB", soft: "rgba(37, 99, 235, 0.12)" },  // L01 Blue
  { color: "#0D9488", soft: "rgba(13, 148, 136, 0.12)" }, // L02 Teal
  { color: "#D97706", soft: "rgba(217, 119, 6, 0.12)" },  // L03 Amber
  { color: "#E11D48", soft: "rgba(225, 29, 72, 0.12)" },  // L04 Rose
  { color: "#7C3AED", soft: "rgba(124, 58, 237, 0.12)" }, // L05 Violet
  { color: "#0284C7", soft: "rgba(2, 132, 199, 0.12)" },  // L06 Cyan
  { color: "#4F46E5", soft: "rgba(79, 70, 229, 0.12)" }   // L07 Indigo
];

export function App() {
  const { lang, toggleLang, theme, toggleTheme } = usePreferences();
  const {
    progress,
    toggleLectureComplete,
    toggleBookmarkQuestion,
    toggleBookmarkFormula,
    toggleBookmarkSection,
    toggleBookmarkFlashcard,
    recordAnswer,
    rateFlashcard,
    recordExamAttempt
  } = useStudentProgress();

  const [mainTab, setMainTab] = useState<MainTab>("lectures");
  const [selectedLectureId, setSelectedLectureId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedOpen, setSavedOpen] = useState(false);

  const totalSaved =
    progress.bookmarkedSections.length +
    progress.bookmarkedFormulas.length +
    progress.bookmarkedFlashcards.length +
    progress.bookmarkedQuestions.length;

  // Deterministically reset scroll on every view/tab/lecture switch
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mainTab, selectedLectureId]);

  const activeLectureIndex = useMemo(
    () => courseData.lectures.findIndex((l) => l.id === selectedLectureId),
    [selectedLectureId]
  );
  const activeLecture = activeLectureIndex >= 0 ? courseData.lectures[activeLectureIndex] : null;

  const filteredLectures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courseData.lectures;
    return courseData.lectures.filter(
      (lec) =>
        lec.id.toLowerCase().includes(q) ||
        lec.title.ar.toLowerCase().includes(q) ||
        lec.title.en.toLowerCase().includes(q) ||
        lec.subtitle.ar.toLowerCase().includes(q) ||
        lec.subtitle.en.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const navItems: Array<{
    id: MainTab;
    label: { ar: string; en: string };
    short: { ar: string; en: string };
    color: string;
    soft: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "lectures",
      label: { ar: "المحاضرات والشرح", en: "Lectures" },
      short: { ar: "المحاضرات", en: "Lectures" },
      color: "var(--accent-lectures)",
      soft: "var(--accent-lectures-soft)",
      icon: <BookOpen size={17} />
    },
    {
      id: "practice",
      label: { ar: "التدريب والامتحانات", en: "Practice & Exams" },
      short: { ar: "الامتحانات", en: "Practice" },
      color: "var(--accent-practice)",
      soft: "var(--accent-practice-soft)",
      icon: <ClipboardCheck size={17} />
    },
    {
      id: "flashcards",
      label: { ar: "الفلاش كاردز والقوانين", en: "Flashcards & Formulas" },
      short: { ar: "البطاقات", en: "Cards" },
      color: "var(--accent-flashcards)",
      soft: "var(--accent-flashcards-soft)",
      icon: <Layers size={17} />
    },
    {
      id: "revision",
      label: { ar: "الملخص السريع", en: "Quick Revision" },
      short: { ar: "الملخص", en: "Revision" },
      color: "var(--accent-revision)",
      soft: "var(--accent-revision-soft)",
      icon: <Zap size={17} />
    }
  ];

  const openLecture = (id: string) => {
    setSelectedLectureId(id);
    setMainTab("lectures");
  };

  const switchMainTab = (tab: MainTab) => {
    setMainTab(tab);
    if (tab !== "lectures") {
      setSelectedLectureId(null);
    }
  };

  return (
    <div className="app-shell" data-section={mainTab}>
      {/* Solid, Snappy 60fps Single-Row Header */}
      <header className="topbar">
        <div className="container topbar-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              setSelectedLectureId(null);
              setMainTab("lectures");
            }}
          >
            <div className="brand-logo">
              <Cpu size={19} />
            </div>
            <div className="brand-text">
              <span className="brand-code mono">PHYS 201</span>
              <span className="brand-sub">
                {lang === "ar" ? "إلكترونيات رقمية" : "Digital Electronics"}
              </span>
            </div>
          </button>

          <nav className="nav-pills" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-pill ${mainTab === item.id ? "active" : ""}`}
                style={{ "--pill-color": item.color, "--pill-soft": item.soft } as React.CSSProperties}
                onClick={() => switchMainTab(item.id)}
              >
                {item.icon}
                <span>{t(item.label, lang)}</span>
              </button>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-squircle saved-topbar-btn"
              style={{ width: "auto", padding: "0 11px", gap: 5, fontWeight: 800, fontSize: "0.8rem" }}
              onClick={() => setSavedOpen(true)}
              title={lang === "ar" ? "المحفوظات" : "Saved Bookmarks"}
            >
              <Star size={15} color="#D97706" fill={totalSaved > 0 ? "#FBBF24" : "none"} />
              <span className="saved-btn-label">{lang === "ar" ? "المحفوظات" : "Saved"}</span>
              {totalSaved > 0 && (
                <span className="mono" style={{ background: "#F59E0B", color: "#0F172A", borderRadius: 6, padding: "1px 6px", fontSize: "0.72rem", fontWeight: 800 }}>
                  {totalSaved}
                </span>
              )}
            </button>
            <button
              type="button"
              className="icon-squircle"
              style={{ width: "auto", padding: "0 11px", gap: 5, fontWeight: 800, fontSize: "0.8rem" }}
              onClick={toggleLang}
              title={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Globe size={15} />
              <span>{lang === "ar" ? "EN" : "AR"}</span>
            </button>
            <button
              type="button"
              className="icon-squircle"
              onClick={toggleTheme}
              title={theme === "light" ? (lang === "ar" ? "الوضع الليلي" : "Dark Mode") : (lang === "ar" ? "الوضع النهاري" : "Light Mode")}
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} color="#FBBF24" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ paddingTop: 20, paddingBottom: 36, flex: 1 }}>
        {mainTab === "lectures" && activeLecture ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Persistent 1-Click Lecture Switcher Pill Bar */}
            <div className="neu-card" style={{ padding: 12, display: "flex", flexWrap: "wrap", gap: 7, alignItems: "center" }}>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: "6px 12px", fontSize: "0.82rem" }}
                onClick={() => setSelectedLectureId(null)}
              >
                {lang === "ar" ? "كل المحاضرات (7)" : "All Lectures (7)"}
              </button>
              {courseData.lectures.map((lec, idx) => {
                const acc = LECTURE_ACCENTS[idx % LECTURE_ACCENTS.length];
                const active = selectedLectureId === lec.id;
                return (
                  <button
                    key={lec.id}
                    type="button"
                    className="btn-outline mono"
                    style={{
                      padding: "6px 12px",
                      fontSize: "0.82rem",
                      background: active ? acc.color : undefined,
                      color: active ? "#ffffff" : undefined,
                      borderColor: active ? acc.color : undefined
                    }}
                    onClick={() => openLecture(lec.id)}
                  >
                    {lec.id}
                  </button>
                );
              })}
            </div>

            <LectureWorkspace
              key={activeLecture.id}
              lecture={activeLecture}
              accentColor={LECTURE_ACCENTS[activeLectureIndex % LECTURE_ACCENTS.length].color}
              accentSoft={LECTURE_ACCENTS[activeLectureIndex % LECTURE_ACCENTS.length].soft}
              lang={lang}
              isCompleted={progress.completedLectures.includes(activeLecture.id)}
              onToggleComplete={() => toggleLectureComplete(activeLecture.id)}
              onBack={() => setSelectedLectureId(null)}
              bookmarkedQuestions={progress.bookmarkedQuestions}
              onToggleBookmarkQuestion={toggleBookmarkQuestion}
              bookmarkedSections={progress.bookmarkedSections}
              onToggleBookmarkSection={toggleBookmarkSection}
              bookmarkedFormulas={progress.bookmarkedFormulas}
              onToggleBookmarkFormula={toggleBookmarkFormula}
              onRecordAnswer={recordAnswer}
              onFinishExam={recordExamAttempt}
            />
          </div>
        ) : mainTab === "lectures" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Compact Top Filter Bar + Instant Search */}
            <div className="neu-card" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div style={{ position: "relative", flex: "1 1 280px" }}>
                  <Search
                    size={17}
                    style={{
                      position: "absolute",
                      top: "50%",
                      transform: "translateY(-50%)",
                      insetInlineStart: 13,
                      color: "var(--text-muted)",
                      pointerEvents: "none"
                    }}
                  />
                  <input
                    className="neu-input"
                    style={{ paddingInlineStart: 38 }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === "ar"
                        ? "ابحث في المحاضرات السبع (أنظمة العد، البوابات، BJT، 4011، MUX)..."
                        : "Search the 7 lectures (Binary, Gates, Boolean, BJT, 4011, MUX)..."
                    }
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      style={{
                        position: "absolute",
                        top: "50%",
                        transform: "translateY(-50%)",
                        insetInlineEnd: 10,
                        background: "none",
                        border: "none",
                        color: "var(--text-muted)",
                        cursor: "pointer"
                      }}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <span className="badge badge-section mono">
                  {progress.completedLectures.length} / 7 {lang === "ar" ? "مكتملة" : "Done"}
                </span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                <button
                  type="button"
                  className="btn-outline active"
                  style={{ padding: "6px 12px", fontSize: "0.82rem" }}
                  onClick={() => {
                    setSelectedLectureId(null);
                    setSearchQuery("");
                  }}
                >
                  {lang === "ar" ? "كل المحاضرات (7)" : "All Lectures (7)"}
                </button>
                {courseData.lectures.map((lec) => (
                  <button
                    key={lec.id}
                    type="button"
                    className="btn-outline mono"
                    style={{ padding: "6px 12px", fontSize: "0.82rem" }}
                    onClick={() => openLecture(lec.id)}
                  >
                    {lec.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Colored Lecture Banners */}
            {filteredLectures.length === 0 ? (
              <div className="neu-card" style={{ padding: 28, textAlign: "center", color: "var(--text-muted)" }}>
                {lang === "ar" ? "لا توجد محاضرات مطابقة للبحث." : "No matching lectures found."}
              </div>
            ) : (
              <div className="grid-2">
                {filteredLectures.map((lec) => {
                  const idx = lec.number - 1;
                  const acc = LECTURE_ACCENTS[idx % LECTURE_ACCENTS.length];
                  const done = progress.completedLectures.includes(lec.id);
                  const qCount = courseData.questions.filter((q) => q.lectureId === lec.id).length;

                  return (
                    <article
                      key={lec.id}
                      className="neu-card neu-card-hover"
                      style={{
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer"
                      }}
                      onClick={() => openLecture(lec.id)}
                    >
                      {/* Distinct Colored Top Accent Banner (Matches Reference Dark Pill Style) */}
                      <div
                        style={{
                          padding: "12px 16px",
                          background: acc.color,
                          borderBottom: "2px solid var(--border-ink)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span className="lecture-dark-pill mono">
                            LECTURE 0{lec.number}
                          </span>
                          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "rgba(255,255,255,0.95)" }}>
                            {t(lec.textbookRef, lang)}
                          </span>
                        </div>
                        {done && (
                          <span className="badge badge-green">
                            <Check size={13} strokeWidth={3} /> {lang === "ar" ? "مكتملة" : "Done"}
                          </span>
                        )}
                      </div>

                      <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                        <h3 style={{ margin: 0, fontSize: "1.08rem", lineHeight: 1.45, fontWeight: 800 }}>
                          <BiDiText text={t(lec.title, lang)} lang={lang} />
                        </h3>
                        <p style={{ margin: 0, fontSize: "0.89rem", color: "var(--text-body)", lineHeight: 1.65, flex: 1 }}>
                          <BiDiText text={t(lec.subtitle, lang)} lang={lang} />
                        </p>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            paddingTop: 12,
                            borderTop: "1px solid var(--border-soft)",
                            fontSize: "0.82rem",
                            fontWeight: 700
                          }}
                        >
                          <span style={{ color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <FileText size={14} color={acc.color} />
                            {qCount} {lang === "ar" ? "سؤالاً • PDF" : "Qs • PDF"}
                          </span>
                          <span style={{ color: acc.color, display: "inline-flex", alignItems: "center", gap: 4 }}>
                            {lang === "ar" ? "فتح" : "Open"}
                            <Play size={14} fill="currentColor" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Subtle External Reference Card (Secondary to the 7 Official Lectures) */}
            <div
              className="neu-sm"
              style={{
                padding: "14px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span className="badge badge-amber">
                  {lang === "ar" ? "مرجع خارجي" : "External Reference"}
                </span>
                <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--text-body)" }}>
                  {lang === "ar"
                    ? "مرجع إضافي للاستزادة (المصدر الأساسي هو المحاضرات السبع): "
                    : "Optional external textbook (the 7 lectures remain the primary source): "}
                  <bdi dir="ltr" className="mono">Kleitz — Digital Electronics (9th Ed.)</bdi>
                </span>
              </div>
              <a
                href="https://docs.google.com/file/d/0B1fbfXU5WmHtN2I1Yi1waWNHdU0/view?resourcekey=0-nq3JqLT8FbkHkVhDwfK37A"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ padding: "6px 12px", fontSize: "0.82rem", textDecoration: "none" }}
              >
                <span>{lang === "ar" ? "فتح المرجع" : "Open Reference"}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ) : mainTab === "practice" ? (
          <PracticeExamsHub
            key="practice-hub"
            lang={lang}
            mistakeIds={progress.mistakeQuestionIds}
            bookmarkedQuestions={progress.bookmarkedQuestions}
            onToggleBookmarkQuestion={toggleBookmarkQuestion}
            onRecordAnswer={recordAnswer}
            onFinishExam={recordExamAttempt}
          />
        ) : mainTab === "flashcards" ? (
          <FlashcardsAndFormulasView
            key="flashcards-hub"
            lang={lang}
            sm2Map={progress.flashcardSm2}
            onRateFlashcard={rateFlashcard}
            bookmarkedFormulas={progress.bookmarkedFormulas}
            onToggleBookmarkFormula={toggleBookmarkFormula}
            bookmarkedFlashcards={progress.bookmarkedFlashcards}
            onToggleBookmarkFlashcard={toggleBookmarkFlashcard}
          />
        ) : (
          <QuickRevisionView
            key="quick-revision"
            lang={lang}
            onOpenLecture={openLecture}
          />
        )}
      </main>

      {/* Saved Bookmarks Modal */}
      <SavedBookmarksModal
        open={savedOpen}
        onClose={() => setSavedOpen(false)}
        lang={lang}
        bookmarkedSections={progress.bookmarkedSections}
        bookmarkedFormulas={progress.bookmarkedFormulas}
        bookmarkedFlashcards={progress.bookmarkedFlashcards}
        bookmarkedQuestions={progress.bookmarkedQuestions}
        onToggleBookmarkSection={toggleBookmarkSection}
        onToggleBookmarkFormula={toggleBookmarkFormula}
        onToggleBookmarkFlashcard={toggleBookmarkFlashcard}
        onToggleBookmarkQuestion={toggleBookmarkQuestion}
        onOpenLecture={openLecture}
      />

      {/* Clear Bold Footer */}
      <footer className="site-footer">
        <div
          className="container"
          style={{
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap"
          }}
        >
          <span style={{ fontSize: "1.14rem", fontWeight: 900 }}>دعواتكم 🤍</span>
          <span aria-hidden="true" style={{ opacity: 0.45, fontSize: "1.1rem" }}>•</span>
          <span dir="ltr" style={{ fontSize: "1.04rem", fontWeight: 800 }}>
            © 2026 • Developed by{" "}
            <a
              href="https://omartarshan.github.io/Portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-dev-link"
            >
              Eng. Omar Tarshan
            </a>
          </span>
        </div>
      </footer>

      {/* Compact Mobile Bottom Navigation Bar */}
      <nav className="mobile-nav" aria-label="Mobile Navigation">
        <div className="mobile-nav-grid">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-btn ${mainTab === item.id ? "active" : ""}`}
              style={{ "--pill-color": item.color, "--pill-soft": item.soft } as React.CSSProperties}
              onClick={() => switchMainTab(item.id)}
            >
              {item.icon}
              <span>{t(item.short, lang)}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;
