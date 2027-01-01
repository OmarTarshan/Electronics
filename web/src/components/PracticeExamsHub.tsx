import React, { useMemo, useState } from "react";
import type { ExamAttempt, Lang, QuestionItem } from "../types";
import { courseData } from "../data";
import rawQbank from "../../../shared/qbank_data.json";
import { ExamEngine, PracticeEngine } from "./PracticeAndExamEngine";
import { OfficialQuestionBank } from "./OfficialQuestionBank";
import { AlertCircle, Award, BookOpenCheck, CalendarClock, HelpCircle } from "lucide-react";

interface PracticeExamsHubProps {
  initialTab?: "bank" | "official-qbank" | "mistakes" | "full-exam" | "past-exams";
  lang: Lang;
  mistakeIds: string[];
  bookmarkedQuestions: string[];
  onToggleBookmarkQuestion: (qId: string) => void;
  onRecordAnswer: (qId: string, selectedIndex: number, correct: boolean) => void;
  onFinishExam: (attempt: ExamAttempt) => void;
}

export const PracticeExamsHub: React.FC<PracticeExamsHubProps> = ({
  initialTab = "bank",
  lang,
  mistakeIds,
  bookmarkedQuestions,
  onToggleBookmarkQuestion,
  onRecordAnswer,
  onFinishExam
}) => {
  const [tab, setTab] = useState<"bank" | "official-qbank" | "mistakes" | "full-exam" | "past-exams">(initialTab);
  const [lecFilter, setLecFilter] = useState("ALL");

  const bankQuestions = useMemo(
    () => (lecFilter === "ALL" ? courseData.questions : courseData.questions.filter((q) => q.lectureId === lecFilter)),
    [lecFilter]
  );

  const mistakeQuestions = useMemo(() => {
    const courseMistakes = courseData.questions.filter((q) => mistakeIds.includes(q.id));
    const qbankItems = (rawQbank as {
      items: Array<{
        id: string;
        group: string;
        kind: "tf" | "mcq";
        num: string;
        prompt: string;
        options: string[];
        correctIndex: number;
        arExplain: string;
      }>;
    }).items;
    const qbankMistakes: QuestionItem[] = qbankItems
      .filter((it) => mistakeIds.includes(it.id))
      .map((it) => ({
        id: it.id,
        lectureId: it.group,
        difficulty: "medium",
        type: "conceptual",
        prompt: { ar: it.prompt, en: it.prompt },
        options: it.options.map((o) => ({ ar: o, en: o })),
        correctIndex: it.correctIndex,
        explanation: { ar: it.arExplain, en: it.arExplain }
      }));
    return [...courseMistakes, ...qbankMistakes];
  }, [mistakeIds]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="neu-card" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="neu-inset" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: 6 }}>
          <button type="button" className={`nav-pill ${tab === "bank" ? "active" : ""}`} onClick={() => setTab("bank")}>
            <HelpCircle size={15} /> {lang === "ar" ? `بنك الأسئلة (${courseData.questions.length})` : `Question Bank (${courseData.questions.length})`}
          </button>
          <button
            type="button"
            className={`nav-pill ${tab === "official-qbank" ? "active" : ""}`}
            style={{ "--pill-color": "#059669" } as React.CSSProperties}
            onClick={() => setTab("official-qbank")}
          >
            <BookOpenCheck size={15} /> {lang === "ar" ? "بنك أسئلة الدكتورة (420)" : "Doctor's Question Bank (420)"}
          </button>
          <button type="button" className={`nav-pill ${tab === "mistakes" ? "active" : ""}`} onClick={() => setTab("mistakes")}>
            <AlertCircle size={15} /> {lang === "ar" ? `مركز الأخطاء (${mistakeQuestions.length})` : `Mistakes Center (${mistakeQuestions.length})`}
          </button>
          <button type="button" className={`nav-pill ${tab === "full-exam" ? "active" : ""}`} onClick={() => setTab("full-exam")}>
            <Award size={15} /> {lang === "ar" ? "الاختبار الشامل" : "Full Course Exam"}
          </button>
          <button type="button" className={`nav-pill ${tab === "past-exams" ? "active" : ""}`} onClick={() => setTab("past-exams")}>
            <CalendarClock size={15} /> {lang === "ar" ? "امتحانات السنوات السابقة" : "Past Years Exams"}
          </button>
        </div>

        {tab === "bank" && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button type="button" className={`btn-neu ${lecFilter === "ALL" ? "active" : ""}`} onClick={() => setLecFilter("ALL")}>
              {lang === "ar" ? "كل المحاضرات" : "All Lectures"}
            </button>
            {courseData.lectures.map((l) => (
              <button key={l.id} type="button" className={`btn-neu mono ${lecFilter === l.id ? "active" : ""}`} onClick={() => setLecFilter(l.id)}>
                {l.id}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "bank" && (
        <PracticeEngine
          questions={bankQuestions}
          lang={lang}
          bookmarkedQuestions={bookmarkedQuestions}
          onToggleBookmark={onToggleBookmarkQuestion}
          onRecordAnswer={onRecordAnswer}
          lectureScopeId={lecFilter === "ALL" ? undefined : lecFilter}
        />
      )}

      {tab === "official-qbank" && <OfficialQuestionBank lang={lang} onRecordAnswer={onRecordAnswer} />}

      {tab === "mistakes" && (
        mistakeQuestions.length === 0 ? (
          <div className="neu-card" style={{ padding: 36, textAlign: "center" }}>
            <h3 style={{ marginTop: 0, color: "var(--success)" }}>
              {lang === "ar" ? "سجل أخطائك نظيف تماماً!" : "Your Mistakes Center is Clean!"}
            </h3>
            <p style={{ color: "var(--text-muted)", maxWidth: 460, margin: "0 auto" }}>
              {lang === "ar"
                ? "أي سؤال تجيب عنه بشكل غير صحيح في التدريب أو الاختبارات سيُحفظ هنا تلقائياً لتراجعه حتى تتقنه."
                : "Any question you miss during practice or exams appears here automatically so you can master it."}
            </p>
          </div>
        ) : (
          <PracticeEngine
            questions={mistakeQuestions}
            lang={lang}
            bookmarkedQuestions={bookmarkedQuestions}
            onToggleBookmark={onToggleBookmarkQuestion}
            onRecordAnswer={onRecordAnswer}
          />
        )
      )}

      {tab === "full-exam" && (
        <ExamEngine
          questions={courseData.questions}
          scope="ALL"
          lang={lang}
          onFinishExam={onFinishExam}
          onRecordAnswer={onRecordAnswer}
        />
      )}

      {tab === "past-exams" && (
        <div className="neu-card" style={{ padding: 40, textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
          <div className="icon-squircle" style={{ width: 64, height: 64, margin: "0 auto 14px", color: "var(--blue-1)" }}>
            <CalendarClock size={30} />
          </div>
          <span className="badge badge-amber" style={{ marginBottom: 10 }}>
            {lang === "ar" ? "قريباً • Coming Soon" : "Coming Soon"}
          </span>
          <h3 style={{ margin: "6px 0 10px" }}>
            {lang === "ar" ? "امتحانات السنوات السابقة — قريباً" : "Past Years Exams — Coming Soon"}
          </h3>
          <p style={{ color: "var(--text-muted)", margin: 0, lineHeight: 1.7 }}>
            {lang === "ar"
              ? "سيتم إضافة نماذج امتحانات السنوات السابقة الرسمية فور اعتمادها وتوفرها. يمكنك حالياً التدرب على بنك الأسئلة الشامل (77 سؤالاً) والاختبار الشامل للمقرر."
              : "Official past-year exam papers will be added here once verified and available. In the meantime, practice with the 77-question bank and Full Course Exam."}
          </p>
        </div>
      )}
    </div>
  );
};
