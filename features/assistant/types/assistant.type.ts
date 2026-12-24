export const TASK_LABELS = {
  lesson: "Lesson plan",
  questions: "Quiz questions",
  activity: "Classroom activity",
  rubric: "Rubric",
  instructions: "Assignment instructions",
  rewrite: "Rewrite a text",
};

export type AssistantTask = keyof typeof TASK_LABELS;

export type AiUsage = {
  isAvailable: boolean;
  usedCount: number;
  monthlyLimit: number;
  resetsOn: string;
};

export type DraftStart = {
  task: AssistantTask;
  topic?: string;
  details?: string;
  questionType?: string;
  questionCount?: number;
  goal?: string;
};
