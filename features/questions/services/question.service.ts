import "server-only";
import { z } from "zod";
import type { QuestionListFilters } from "@/features/questions/services/question-filters.service";
import type { QuestionWithUsage } from "@/features/questions/types/question.type";
import type { QuestionInput } from "@/features/questions/validations/question.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

export const questionFields = z.object({
  id: z.string(),
  type: z.enum(["multiple-choice", "true-false", "short-answer", "essay"]),
  difficulty: z.enum(["easy", "medium", "hard"]).nullable(),
  topic: z.string().nullable(),
  prompt: z.string(),
  choices: z.array(z.string()),
  answer: z.string().nullable(),
  explanation: z.string().nullable(),
  points: z.number(),
  subject: z.object({ id: z.string(), name: z.string() }).nullable(),
  updatedAt: z.string(),
});

const questionWithUsageSchema: z.ZodType<QuestionWithUsage> =
  questionFields.extend({ quizCount: z.number() });

type QuestionQuery = QuestionListFilters & {
  page?: number;
  pageSize?: number;
  exceptQuizId?: string;
  sort?: "random";
};

export async function getQuestions(
  query: QuestionQuery,
): Promise<Page<QuestionWithUsage>> {
  return getAuthorized(
    "/questions",
    createPageSchema(questionWithUsageSchema),
    {
      pageSize: MAX_PAGE_SIZE,
      ...query,
    },
  );
}

export async function getQuestion(id: string): Promise<QuestionWithUsage> {
  return getAuthorized(`/questions/${id}`, questionWithUsageSchema);
}

export async function saveNewQuestion(
  question: QuestionInput,
): Promise<string> {
  const { id } = await postAuthorized(
    "/questions",
    question,
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveQuestion(
  id: string,
  question: QuestionInput,
): Promise<void> {
  await sendAuthorized("put", `/questions/${id}`, question);
}

export async function deleteQuestion(id: string): Promise<void> {
  await sendAuthorized("delete", `/questions/${id}`);
}
