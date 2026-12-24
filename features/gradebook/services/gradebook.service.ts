import "server-only";
import { cache } from "react";
import { z } from "zod";
import { scoreStatusSchema } from "@/features/assessments/services/assessment.service";
import type {
  Gradebook,
  GradeChange,
  GradingSetup,
  StudentGradebook,
} from "@/features/gradebook/types/gradebook.type";
import type { GradingSetupInput } from "@/features/gradebook/validations/grading-setup.validation";
import { studentRecordSchema } from "@/features/students/services/student.service";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const rulesFields = {
  missingScoreRule: z.enum(["zero", "excluded"]),
  averagingMethod: z.enum(["points", "percentages"]),
};

const setupSchema = z.object({
  ...rulesFields,
  categories: z.array(
    z.object({ id: z.string(), name: z.string(), weight: z.number() }),
  ),
});

const recordedSetupSchema = z.object({
  ...rulesFields,
  categories: z.array(z.object({ name: z.string(), weight: z.number() })),
});

const detailsFields = {
  setup: setupSchema,
  assessments: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      heldOn: z.string(),
      maxScore: z.number(),
      categoryId: z.string().nullable(),
    }),
  ),
};

const recordedScoreFields = {
  status: scoreStatusSchema,
  score: z.number().nullable(),
};

const gradesFields = {
  student: studentRecordSchema,
  grade: z.number().nullable(),
  isComplete: z.boolean(),
  categories: z.array(
    z.object({
      categoryId: z.string(),
      grade: z.number().nullable(),
      usedWeight: z.number(),
    }),
  ),
  scores: z.array(
    z.object({ assessmentId: z.string(), ...recordedScoreFields }),
  ),
};

const gradebookSchema: z.ZodType<Gradebook> = z.object({
  ...detailsFields,
  averages: z.object({
    grade: z.number().nullable(),
    categories: z.array(
      z.object({ categoryId: z.string(), grade: z.number().nullable() }),
    ),
  }),
  items: z.array(z.object(gradesFields)),
  total: z.number(),
});

const studentGradebookSchema: z.ZodType<StudentGradebook> = z.object({
  ...detailsFields,
  ...gradesFields,
});

const recordedScoreSchema = z.object(recordedScoreFields);

const assessmentRulesSchema = z.object({
  title: z.string(),
  maxScore: z.number(),
  category: z.string().nullable(),
});

const gradeChangeSchema: z.ZodType<GradeChange> = z.object({
  id: z.string(),
  createdAt: z.string(),
  details: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("score"),
      assessment: z.string(),
      student: z.string(),
      before: recordedScoreSchema,
      after: recordedScoreSchema,
    }),
    z.object({
      type: z.literal("assessment"),
      before: assessmentRulesSchema,
      after: assessmentRulesSchema,
    }),
    z.object({
      type: z.literal("grading"),
      before: recordedSetupSchema,
      after: recordedSetupSchema,
    }),
  ]),
});

export async function getGradebook(
  classId: string,
  page: number,
): Promise<Gradebook> {
  return getAuthorized(`/classes/${classId}/gradebook`, gradebookSchema, {
    page,
    pageSize: MAX_PAGE_SIZE,
  });
}

export const getStudentGradebook = cache(
  (classId: string, studentId: string): Promise<StudentGradebook> =>
    getAuthorized(
      `/classes/${classId}/gradebook/${studentId}`,
      studentGradebookSchema,
    ),
);

export async function getGradingSetup(classId: string): Promise<GradingSetup> {
  return getAuthorized(`/classes/${classId}/grading-setup`, setupSchema);
}

export async function saveSetup(
  classId: string,
  setup: GradingSetupInput,
): Promise<void> {
  await sendAuthorized("put", `/classes/${classId}/grading-setup`, setup);
}

export async function getGradeChanges(
  classId: string,
  filters: { studentId?: string; page: number },
): Promise<Page<GradeChange>> {
  return getAuthorized(
    `/classes/${classId}/grade-changes`,
    createPageSchema(gradeChangeSchema),
    { pageSize: MAX_PAGE_SIZE, ...filters },
  );
}
