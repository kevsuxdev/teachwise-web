export const QUESTION_LABELS = {
  "multiple-choice": "Multiple choice",
  "true-false": "True or false",
  "short-answer": "Short answer",
  essay: "Essay",
};

export const DIFFICULTY_LABELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

export type QuestionType = keyof typeof QUESTION_LABELS;

export type Difficulty = keyof typeof DIFFICULTY_LABELS;

export type Question = {
  id: string;
  type: QuestionType;
  difficulty: Difficulty | null;
  topic: string | null;
  prompt: string;
  choices: string[];
  answer: string | null;
  explanation: string | null;
  points: number;
  subject: { id: string; name: string } | null;
  updatedAt: string;
};

export type QuestionWithUsage = Question & { quizCount: number };
