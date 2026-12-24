export const MATERIAL_LABELS = {
  questions: "Questions",
  activity: "Activity",
  rubric: "Rubric",
  instructions: "Instructions",
  rewrite: "Rewritten text",
};

export type MaterialType = keyof typeof MATERIAL_LABELS;

export type MaterialSummary = {
  id: string;
  type: MaterialType;
  title: string;
  isAiAssisted: boolean;
  updatedAt: string;
};

export type Material = MaterialSummary & { content: string };
