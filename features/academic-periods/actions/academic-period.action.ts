"use server";

import { refresh } from "next/cache";
import {
  createAcademicPeriod,
  deleteAcademicPeriod,
  updateAcademicPeriod,
} from "@/features/academic-periods/services/academic-period.service";
import { newAcademicPeriodSchema } from "@/features/academic-periods/validations/academic-period.validation";
import { isApiError } from "@/lib/api";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function saveAcademicPeriod(
  academicPeriodId: string | undefined,
  formData: FormData,
): Promise<FormState> {
  const result = newAcademicPeriodSchema.safeParse(
    Object.fromEntries(formData),
  );

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const { periodName, periodStartsOn, periodEndsOn } = result.data;
  const academicPeriod = {
    name: periodName,
    startsOn: periodStartsOn,
    endsOn: periodEndsOn,
  };

  try {
    if (academicPeriodId) {
      await updateAcademicPeriod(
        requireRecordId(academicPeriodId),
        academicPeriod,
      );
    } else {
      await createAcademicPeriod(academicPeriod);
    }
  } catch (error) {
    return isApiError(error, 409)
      ? {
          status: "error",
          fieldErrors: { periodName: ["You already have this period."] },
        }
      : createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}

export async function removeAcademicPeriod(
  academicPeriodId: string,
): Promise<FormState> {
  try {
    await deleteAcademicPeriod(requireRecordId(academicPeriodId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      409: "A class uses this period, so it can’t be deleted.",
    });
  }

  refresh();
  return { status: "success" };
}
