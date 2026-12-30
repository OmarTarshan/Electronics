import { useEffect, useState, useCallback } from "react";
import type { ExamAttempt, Lang, StudentProgress, ThemeMode } from "../types";

const PROGRESS_KEY = "phys201_student_progress_v1";
const PREFS_KEY = "phys201_student_prefs_v1";

const DEFAULT_PROGRESS: StudentProgress = {
  completedLectures: [],
  bookmarkedQuestions: [],
  bookmarkedFormulas: [],
  bookmarkedSections: [],
  bookmarkedFlashcards: [],
  answeredQuestions: {},
  mistakeQuestionIds: [],
  flashcardSm2: {},
  examHistory: []
};

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Silent fallback in private mode / quota limits
  }
}

export function usePreferences() {
  const [lang, setLang] = useState<Lang>(() => {
    const raw = safeGet(PREFS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && (parsed.lang === "en" || parsed.lang === "ar")) {
          return parsed.lang;
        }
      } catch {
        // fallback
      }
    }
    return "ar";
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const raw = safeGet(PREFS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && (parsed.theme === "dark" || parsed.theme === "light")) {
          return parsed.theme;
        }
      } catch {
        // fallback
      }
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", theme);
    safeSet(PREFS_KEY, JSON.stringify({ lang, theme }));
  }, [lang, theme]);

  const toggleLang = useCallback(() => setLang((p) => (p === "ar" ? "en" : "ar")), []);
  const toggleTheme = useCallback(() => setTheme((p) => (p === "light" ? "dark" : "light")), []);

  return { lang, toggleLang, theme, toggleTheme };
}

export function useStudentProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    const raw = safeGet(PROGRESS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<StudentProgress> | null;
        if (!parsed || typeof parsed !== "object") return DEFAULT_PROGRESS;
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          completedLectures: Array.isArray(parsed.completedLectures) ? parsed.completedLectures : [],
          bookmarkedQuestions: Array.isArray(parsed.bookmarkedQuestions) ? parsed.bookmarkedQuestions : [],
          bookmarkedFormulas: Array.isArray(parsed.bookmarkedFormulas) ? parsed.bookmarkedFormulas : [],
          bookmarkedSections: Array.isArray(parsed.bookmarkedSections) ? parsed.bookmarkedSections : [],
          bookmarkedFlashcards: Array.isArray(parsed.bookmarkedFlashcards) ? parsed.bookmarkedFlashcards : [],
          mistakeQuestionIds: Array.isArray(parsed.mistakeQuestionIds) ? parsed.mistakeQuestionIds : [],
          answeredQuestions: parsed.answeredQuestions && typeof parsed.answeredQuestions === "object" ? parsed.answeredQuestions : {},
          flashcardSm2: parsed.flashcardSm2 && typeof parsed.flashcardSm2 === "object" ? parsed.flashcardSm2 : {},
          examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
        };
      } catch {
        return DEFAULT_PROGRESS;
      }
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    safeSet(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const toggleLectureComplete = useCallback((lectureId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLectures.includes(lectureId);
      return {
        ...prev,
        completedLectures: exists
          ? prev.completedLectures.filter((id) => id !== lectureId)
          : [...prev.completedLectures, lectureId]
      };
    });
  }, []);

  const toggleBookmarkQuestion = useCallback((qId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestions.includes(qId);
      return {
        ...prev,
        bookmarkedQuestions: exists
          ? prev.bookmarkedQuestions.filter((id) => id !== qId)
          : [...prev.bookmarkedQuestions, qId]
      };
    });
  }, []);

  const toggleBookmarkFormula = useCallback((fId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedFormulas.includes(fId);
      return {
        ...prev,
        bookmarkedFormulas: exists
          ? prev.bookmarkedFormulas.filter((id) => id !== fId)
          : [...prev.bookmarkedFormulas, fId]
      };
    });
  }, []);

  const toggleBookmarkSection = useCallback((sId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSections.includes(sId);
      return {
        ...prev,
        bookmarkedSections: exists
          ? prev.bookmarkedSections.filter((id) => id !== sId)
          : [...prev.bookmarkedSections, sId]
      };
    });
  }, []);

  const toggleBookmarkFlashcard = useCallback((cId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedFlashcards.includes(cId);
      return {
        ...prev,
        bookmarkedFlashcards: exists
          ? prev.bookmarkedFlashcards.filter((id) => id !== cId)
          : [...prev.bookmarkedFlashcards, cId]
      };
    });
  }, []);

  const recordAnswer = useCallback((qId: string, selectedIndex: number, correct: boolean) => {
    setProgress((prev) => {
      const mistakes = new Set(prev.mistakeQuestionIds);
      if (!correct) {
        mistakes.add(qId);
      } else {
        mistakes.delete(qId);
      }
      return {
        ...prev,
        answeredQuestions: {
          ...prev.answeredQuestions,
          [qId]: { correct, selectedIndex, updatedAt: Date.now() }
        },
        mistakeQuestionIds: Array.from(mistakes)
      };
    });
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: "know" | "review") => {
    setProgress((prev) => {
      const curr = prev.flashcardSm2[cardId] ?? {
        interval: 0,
        repetitions: 0,
        ease: 2.5,
        dueDate: Date.now()
      };
      let interval: number;
      let repetitions: number;
      let ease = curr.ease;

      if (rating === "know") {
        repetitions = curr.repetitions + 1;
        if (repetitions === 1) interval = 1;
        else if (repetitions === 2) interval = 4;
        else interval = Math.round(curr.interval * ease);
        ease = Math.min(2.8, +(ease + 0.1).toFixed(2));
      } else {
        repetitions = 0;
        interval = 0;
        ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
      }

      const dueDate = Date.now() + interval * 24 * 60 * 60 * 1000;
      return {
        ...prev,
        flashcardSm2: {
          ...prev.flashcardSm2,
          [cardId]: { interval, repetitions, ease, dueDate, lastRating: rating }
        }
      };
    });
  }, []);

  const recordExamAttempt = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 50)
    }));
  }, []);

  return {
    progress,
    toggleLectureComplete,
    toggleBookmarkQuestion,
    toggleBookmarkFormula,
    toggleBookmarkSection,
    toggleBookmarkFlashcard,
    recordAnswer,
    rateFlashcard,
    recordExamAttempt
  };
}
