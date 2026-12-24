import {
  DIFFICULTY_LABELS,
  QUESTION_LABELS,
  type Difficulty,
  type QuestionType,
} from "@/features/questions/types/question.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import {
  createOptions,
  readTextFilter,
  type SearchParams,
} from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

export type QuestionListFilters = {
  search?: string;
  type?: QuestionType;
  subjectId?: string;
  difficulty?: Difficulty;
};

const QUESTION_TYPES = Object.keys(QUESTION_LABELS) as QuestionType[];
const DIFFICULTIES = Object.keys(DIFFICULTY_LABELS) as Difficulty[];

export function readQuestionFilters(params: SearchParams): QuestionListFilters {
  return {
    search: readTextFilter(params.search),
    type: QUESTION_TYPES.find((type) => type === params.type),
    subjectId: findRecordId(params.subjectId),
    difficulty: DIFFICULTIES.find(
      (difficulty) => difficulty === params.difficulty,
    ),
  };
}

export function createQuestionSelects(subjects: Subject[]) {
  return [
    {
      name: "type",
      label: "Type",
      allLabel: "All types",
      options: QUESTION_TYPES.map((type) => ({
        value: type,
        label: QUESTION_LABELS[type],
      })),
    },
    {
      name: "subjectId",
      label: "Subject",
      allLabel: "All subjects",
      options: createOptions(subjects),
    },
    {
      name: "difficulty",
      label: "Difficulty",
      allLabel: "Any difficulty",
      options: DIFFICULTIES.map((difficulty) => ({
        value: difficulty,
        label: DIFFICULTY_LABELS[difficulty],
      })),
    },
  ];
}
