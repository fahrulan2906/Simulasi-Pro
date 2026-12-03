export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type QuestionCategory =
  | 'Penalaran Numerik'
  | 'Penalaran Verbal'
  | 'Penalaran Logis'
  | 'Analisis Data'
  | 'Berpikir Kritis'
  | 'Pemecahan Masalah'
  | 'Analisis Numerik'
  | 'Evaluasi Program';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: number;
  category: QuestionCategory;
  prompt: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  explanation: string;
}

export interface QuestionAttempt {
  questionId: number;
  selectedOption: OptionKey | null;
  correctAnswer: OptionKey;
  isCorrect: boolean;
  timedOut: boolean;
  timeSpentSeconds: number;
}

export interface ParticipantProfile {
  name: string;
  nip: string;
  role: string;
  institution: string;
}

export interface ExamResult {
  id: string;
  participantName: string;
  participantNip?: string;
  participantRole: string;
  participantInstitution?: string;
  completedAt: string;
  mode: 'full' | 'wrong-only';
  shuffled: boolean;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalTimeSeconds: number;
  attempts: QuestionAttempt[];
}

export type AppView = 'home' | 'exam' | 'report' | 'bank' | 'history';
