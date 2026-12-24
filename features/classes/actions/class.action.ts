"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { createAcademicPeriod } from "@/features/academic-periods/services/academic-period.service";
import { newAcademicPeriodSchema } from "@/features/academic-periods/validations/academic-period.validation";
import { saveClass } from "@/features/classes/services/class.service";
import { NEW_RECORD } from "@/features/classes/types/class.type";
import {
  chosenAcademicPeriodSchema,
  chosenSubjectSchema,
  classDetailsSchema,
} from "@/features/classes/validations/class.validation";
import { createSubject } from "@/features/subjects/services/subject.service";
import { newSubjectSchema } from "@/features/subjects/validations/subject.validation";
import { isApiError } from "@/lib/api";
import {
  createFailedState,
  getFieldErrors,
  getFormValues,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

const CLASS_FIELDS = [
  "name",
  "section",
  "scheduleNotes",
  "subjectId",
  "subjectName",
  "subjectCode",
  "academicPeriodId",
  "periodName",
  "periodStartsOn",
  "periodEndsOn",
];

export async function createClass(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, CLASS_FIELDS);
  const details = classDetailsSchema.safeParse(values);
  const subject = (
    values.subjectId === NEW_RECORD ? newSubjectSchema : chosenSubjectSchema
  ).safeParse(values);
  const period = (
    values.academicPeriodId === NEW_RECORD
      ? newAcademicPeriodSchema
      : chosenAcademicPeriodSchema
  ).safeParse(values);

  if (!details.success || !subject.success || !period.success) {
    return {
      status: "error",
      fieldErrors: {
        ...getFieldErrors(details.error),
        ...getFieldErrors(subject.error),
        ...getFieldErrors(period.error),
      },
      values,
    };
  }

  try {
    if ("subjectName" in subject.data) {
      const { subjectName, subjectCode } = subject.data;
      const created = await createSubject({
        name: subjectName,
        code: subjectCode,
      });
      values.subjectId = created.id;
    }

    if ("periodName" in period.data) {
      const { periodName, periodStartsOn, periodEndsOn } = period.data;
      const created = await createAcademicPeriod({
        name: periodName,
        startsOn: periodStartsOn,
        endsOn: periodEndsOn,
      });
      values.academicPeriodId = created.id;
    }

    await saveClass({
      ...details.data,
      subjectId: values.subjectId,
      academicPeriodId: values.academicPeriodId,
    });
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    refresh();
    return isApiError(error, 409)
      ? createConflictState(values)
      : createFailedState(error, {}, values);
  }

  redirect("/dashboard");
}

function createConflictState(values: Record<string, string>): FormState {
  const fieldErrors =
    values.subjectId === NEW_RECORD
      ? { subjectName: ["You already have this subject. Choose it above."] }
      : { periodName: ["You already have this period. Choose it above."] };

  return { status: "error", fieldErrors, values };
}
