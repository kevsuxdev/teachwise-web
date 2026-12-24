"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteQuiz,
  getQuiz,
  saveNewQuiz,
  saveQuiz,
} from "@/features/quizzes/services/quiz.service";
import { quizSchema } from "@/features/quizzes/validations/quiz.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";
import { MAX_NAME_LENGTH } from "@/lib/text-schema";

const FAILED_MESSAGES = {
  400: "This quiz couldn’t be saved. Check the subject and try again.",
  404: "This quiz no longer exists.",
};

export async function createQuiz(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = quizSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  let id: string;

  try {
    id = await saveNewQuiz(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(`/quizzes/${id}`);
}

export async function updateQuiz(
  quizId: string,
  formData: FormData,
): Promise<FormState> {
  const result = quizSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveQuiz(requireRecordId(quizId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return { status: "success" };
}

export async function duplicateQuiz(quizId: string): Promise<FormState> {
  let id: string;

  try {
    const quiz = await getQuiz(requireRecordId(quizId));
    id = await saveNewQuiz({
      title: `Copy of ${quiz.title}`.slice(0, MAX_NAME_LENGTH),
      subjectId: quiz.subject?.id ?? null,
      timeLimitMinutes: quiz.timeLimitMinutes,
      instructions: quiz.instructions ?? "",
      questionIds: quiz.questions.map((question) => question.id),
    });
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(`/quizzes/${id}`);
}

export async function removeQuiz(quizId: string): Promise<FormState> {
  try {
    await deleteQuiz(requireRecordId(quizId));
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect("/quizzes");
}
