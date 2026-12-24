"use server";

import { refresh } from "next/cache";
import { readQuestionFilters } from "@/features/questions/services/question-filters.service";
import { getQuestions } from "@/features/questions/services/question.service";
import {
  appendQuizQuestions,
  setQuizQuestions,
} from "@/features/quizzes/services/quiz.service";
import {
  MAX_QUIZ_QUESTIONS,
  pickCountSchema,
  questionIdsSchema,
} from "@/features/quizzes/validations/quiz.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { formatCount } from "@/lib/format-count";
import type { SearchParams } from "@/lib/list-filters";
import { requireRecordId } from "@/lib/record-id";

const FAILED_MESSAGES = {
  400: "One of these questions no longer exists. Reload this page and try again.",
  404: "This quiz no longer exists.",
};

export async function arrangeQuestions(
  quizId: string,
  questionIds: string[],
): Promise<FormState> {
  const result = questionIdsSchema.safeParse(questionIds);

  if (!result.success) {
    return { status: "error", message: FAILED_MESSAGES[400] };
  }

  try {
    await setQuizQuestions(requireRecordId(quizId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return { status: "success" };
}

export async function addChosenQuestions(
  quizId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = questionIdsSchema.safeParse(formData.getAll("questionId"));

  if (!result.success || result.data.length === 0) {
    return { status: "error", message: "Choose at least one question." };
  }

  return addQuestions(requireRecordId(quizId), result.data);
}

export async function addRandomQuestions(
  quizId: string,
  filters: SearchParams,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = pickCountSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const id = requireRecordId(quizId);

  try {
    const { items } = await getQuestions({
      ...readQuestionFilters(filters),
      exceptQuizId: id,
      sort: "random",
      pageSize: result.data.count,
    });

    return await addQuestions(
      id,
      items.map((question) => question.id),
    );
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }
}

async function addQuestions(
  quizId: string,
  questionIds: string[],
): Promise<FormState> {
  try {
    if (!(await appendQuizQuestions(quizId, questionIds))) {
      return {
        status: "error",
        message: `A quiz can have up to ${MAX_QUIZ_QUESTIONS} questions. Choose fewer.`,
      };
    }
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return {
    status: "success",
    message: `${formatCount(questionIds.length, "question")} added to the quiz.`,
  };
}
