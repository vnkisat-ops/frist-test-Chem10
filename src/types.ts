export type Category = "BAO_TOAN_KHOI_LUONG" | "TINH_SO_MOL" | "LY_THUYET_THUCTE";

export interface Question {
  id: number;
  text: string;
  chemicalEquation?: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: Category;
  difficulty: "easy" | "medium";
}

export interface UserAnswerResult {
  question: Question;
  selectedOptionIndex: number;
  isCorrect: boolean;
  timeSpent: number; // in seconds
}

export interface TopicStat {
  total: number;
  correct: number;
}

export interface AIAnalysisReport {
  overallEvaluation: string;
  strength: string;
  weakness: string;
  actionableSteps: string[];
  studyTip: string;
}

export interface QuizAnalysisResponse {
  aiPowered: boolean;
  massConservationStats: TopicStat;
  moleCalculationStats: TopicStat;
  theoryStats?: TopicStat;
  analysis: AIAnalysisReport;
}
