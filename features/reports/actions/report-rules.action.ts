"use server";

import { refresh } from "next/cache";
import { saveRules } from "@/features/reports/services/report.service";
import { reportRulesSchema } from "@/features/reports/validations/report-rules.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function saveReportRules(
  classId: string,
  formData: FormData,
): Promise<FormState> {
  const id = requireRecordId(classId);
  const result = reportRulesSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveRules(id, result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}
