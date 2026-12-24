"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteQuestion,
  saveNewQuestion,
  saveQuestion,
} from "@/features/questions/services/question.service";
import { parseQuestionForm } from "@/features/questions/validations/question.validation";
import { appendQuizQuestions } from "@/features/quizzes/services/quiz.service";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const FAILED_MESSAGES = {
  400: "This question couldn’t be saved. Check the subject and try again.",
  404: "This question no longer exists.",
};

export async function createQuestion(
  quizId: string | undefined,
  formData: FormData,
): Promise<FormState> {
  const result = parseQuestionForm(formData);

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const targetQuizId = quizId && requireRecordId(quizId);

  try {
    const id = await saveNewQuestion(result.data);

    if (targetQuizId && !(await appendQuizQuestions(targetQuizId, [id]))) {
      return {
        status: "error",
        message:
          "The question is saved in your question bank, but this quiz is full.",
      };
    }
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();

  if (formData.get("next") === "another") {
    return { status: "success" };
  }

  redirect(targetQuizId ? `/quizzes/${targetQuizId}` : "/quizzes/questions");
}

export async function updateQuestion(
  questionId: string,
  formData: FormData,
): Promise<FormState> {
  const result = parseQuestionForm(formData);

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveQuestion(requireRecordId(questionId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return { status: "success", message: "Question saved." };
}

export async function removeQuestion(questionId: string): Promise<FormState> {
  try {
    await deleteQuestion(requireRecordId(questionId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: FAILED_MESSAGES[404],
      409: "A quiz uses this question now. Remove it from the quiz first.",
    });
  }

  refresh();
  redirect("/quizzes/questions");
}
