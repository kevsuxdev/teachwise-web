import "server-only";
import { z } from "zod";
import { questionFields } from "@/features/questions/services/question.service";
import type { Quiz, QuizSummary } from "@/features/quizzes/types/quiz.type";
import {
  MAX_QUIZ_QUESTIONS,
  type QuizInput,
} from "@/features/quizzes/validations/quiz.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const quizSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  instructions: z.string().nullable(),
  timeLimitMinutes: z.number().nullable(),
  subject: z.object({ id: z.string(), name: z.string() }).nullable(),
  questionCount: z.number(),
  totalPoints: z.number(),
  updatedAt: z.string(),
});

const quizSchema: z.ZodType<Quiz> = quizSummarySchema.extend({
  questions: z.array(questionFields),
});

type QuizQuery = { search?: string; subjectId?: string; page: number };

export async function getQuizzes(query: QuizQuery): Promise<Page<QuizSummary>> {
  return getAuthorized("/quizzes", createPageSchema(quizSummarySchema), {
    pageSize: MAX_PAGE_SIZE,
    ...query,
  });
}

export async function getQuiz(id: string): Promise<Quiz> {
  return getAuthorized(`/quizzes/${id}`, quizSchema);
}

export async function saveNewQuiz(
  quiz: QuizInput & { questionIds?: string[] },
): Promise<string> {
  const { id } = await postAuthorized(
    "/quizzes",
    quiz,
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveQuiz(id: string, quiz: QuizInput): Promise<void> {
  await sendAuthorized("put", `/quizzes/${id}`, quiz);
}

export async function setQuizQuestions(
  id: string,
  questionIds: string[],
): Promise<void> {
  await sendAuthorized("put", `/quizzes/${id}/questions`, { questionIds });
}

export async function appendQuizQuestions(
  id: string,
  addedIds: string[],
): Promise<boolean> {
  const { questions } = await getQuiz(id);
  const questionIds = [
    ...new Set([...questions.map((question) => question.id), ...addedIds]),
  ];

  if (questionIds.length > MAX_QUIZ_QUESTIONS) {
    return false;
  }

  await setQuizQuestions(id, questionIds);
  return true;
}

export async function deleteQuiz(id: string): Promise<void> {
  await sendAuthorized("delete", `/quizzes/${id}`);
}
