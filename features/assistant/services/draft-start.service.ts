import {
  TASK_LABELS,
  type DraftStart,
} from "@/features/assistant/types/assistant.type";
import type { SearchParams } from "@/lib/list-filters";

type Example = DraftStart & { id: string; name: string };

export const EXAMPLES: Example[] = [
  {
    id: "exit-ticket",
    name: "Exit ticket",
    task: "questions",
    questionType: "short-answer",
    questionCount: 3,
    details:
      "A quick check for the last 5 minutes of class. The last question asks students what is still unclear.",
  },
  {
    id: "reading-quiz",
    name: "Quiz about a text",
    task: "questions",
    questionType: "multiple-choice",
    questionCount: 5,
    details: "Use only this text:\n\n",
  },
  {
    id: "warm-up",
    name: "5-minute warm-up",
    task: "activity",
    details: "Takes 5 minutes, needs no materials and recalls the last lesson.",
  },
  {
    id: "group-work",
    name: "Group work with roles",
    task: "activity",
    details:
      "Groups of 4. Give each student a clear role and one shared result.",
  },
  {
    id: "essay-rubric",
    name: "Essay rubric",
    task: "rubric",
    topic: "Essay",
    details: "Criteria: ideas, organization, evidence and grammar.",
  },
  {
    id: "presentation-rubric",
    name: "Presentation rubric",
    task: "rubric",
    topic: "Oral presentation",
    details: "Criteria: content, delivery, visuals and teamwork.",
  },
  {
    id: "project-steps",
    name: "Project instructions",
    task: "instructions",
    details:
      "Split the project into steps students can finish one at a time. End with a checklist.",
  },
  { id: "easier-text", name: "Easier reading text", task: "rewrite" },
];

export function findDraftStart(params: SearchParams): DraftStart {
  const example = EXAMPLES.find(({ id }) => id === params.example);
  const task = Object.keys(TASK_LABELS).find((name) => name === params.task);

  return example ?? { task: (task as DraftStart["task"]) ?? "lesson" };
}
