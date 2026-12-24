import type { Question } from "@/features/questions/types/question.type";

export type QuizSummary = {
  id: string;
  title: string;
  instructions: string | null;
  timeLimitMinutes: number | null;
  subject: { id: string; name: string } | null;
  questionCount: number;
  totalPoints: number;
  updatedAt: string;
};

export type Quiz = QuizSummary & { questions: Question[] };
