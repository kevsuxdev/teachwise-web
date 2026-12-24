"use server";

import { refresh } from "next/cache";
import {
  getAssessment,
  saveScoreEntries,
} from "@/features/assessments/services/assessment.service";
import { readScoreEntries } from "@/features/assessments/services/score-entry.service";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function saveScores(
  assessmentId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = requireRecordId(assessmentId);

  try {
    const { maxScore } = await getAssessment(id);
    const { entries, fieldErrors } = readScoreEntries(formData, maxScore);

    if (Object.keys(fieldErrors).length > 0) {
      return {
        status: "error",
        message: "Nothing was saved yet. Fix the marked scores and try again.",
        fieldErrors,
      };
    }

    await saveScoreEntries(id, entries);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "The class list changed. Reload this page and try again.",
    });
  }

  refresh();
  return { status: "success", message: "Scores saved." };
}
