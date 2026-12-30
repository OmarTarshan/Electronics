export type Lang = "ar" | "en";
export type ThemeMode = "light" | "dark";

export interface BiText {
  ar: string;
  en: string;
}

export interface LectureSection {
  id: string;
  title: BiText;
  body: BiText;
  formulaLatex?: string;
  keyPoints?: BiText[];
  table?: {
    headers: { ar: string[]; en: string[] };
    rows: string[][];
  };
  diagramId?: string;
}

export interface Callout {
  type: "typo" | "exam_trap" | "key_idea";
  title: BiText;
  body: BiText;
}

export interface SolvedStep {
  title: BiText;
  detail: BiText;
  math?: string;
}

export interface SolvedNumerical {
  id: string;
  title: BiText;
  problem: BiText;
  steps: SolvedStep[];
  answer: BiText;
}

export interface LectureComparison {
  title: BiText;
  headers: { ar: string[]; en: string[] };
  rows: Array<{ ar: string[]; en: string[] }>;
}

export type MiniLabType =
  | "base-converter"
  | "pullup-voltage"
  | "gate-sandbox"
  | "truth-table-checker"
  | "bjt-loadline"
  | "dip-4011"
  | "adder-mux";

export interface Lecture {
  id: string;
  number: number;
  title: BiText;
  subtitle: BiText;
  textbookRef: BiText;
  pdfFile: string;
  estimatedMinutes: number;
  miniLabType: MiniLabType;
  objectives: BiText[];
  sections: LectureSection[];
  callouts: Callout[];
  solvedNumericals: SolvedNumerical[];
  revision: {
    summary: BiText[];
    definitions: Array<{ term: string; ar: string; en: string }>;
    commonMistakes: BiText[];
    comparisons: LectureComparison[];
  };
}

export interface FormulaItem {
  id: string;
  lectureId: string;
  category: BiText;
  name: BiText;
  latex: string;
  variables: BiText;
  example: BiText;
}

export interface FlashcardItem {
  id: string;
  lectureId: string;
  front: BiText;
  back: {
    definition: BiText;
    explanation: BiText;
    example: BiText;
  };
}

export interface QuestionItem {
  id: string;
  lectureId: string;
  source?: "lecture" | "reference";
  referenceTag?: BiText;
  difficulty: "easy" | "medium" | "hard";
  type: "conceptual" | "numerical" | "circuit";
  prompt: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
  relatedFormulaId?: string;
}

export interface CourseData {
  course: {
    code: string;
    title: BiText;
    shortTitle: BiText;
    copyright: string;
    version: string;
  };
  lectures: Lecture[];
  formulas: FormulaItem[];
  flashcards: FlashcardItem[];
  questions: QuestionItem[];
  pastExams: unknown[];
}

export interface Sm2State {
  interval: number; // days
  repetitions: number;
  ease: number;
  dueDate: number; // epoch ms
  lastRating?: "know" | "review";
}

export interface ExamAttempt {
  id: string;
  scope: string; // "ALL" or "L01".."L07"
  date: number;
  score: number;
  total: number;
  percent: number;
  durationSec: number;
}

export interface StudentProgress {
  completedLectures: string[];
  bookmarkedQuestions: string[];
  bookmarkedFormulas: string[];
  bookmarkedSections: string[];
  bookmarkedFlashcards: string[];
  answeredQuestions: Record<string, { correct: boolean; selectedIndex: number; updatedAt: number }>;
  mistakeQuestionIds: string[];
  flashcardSm2: Record<string, Sm2State>;
  examHistory: ExamAttempt[];
}
