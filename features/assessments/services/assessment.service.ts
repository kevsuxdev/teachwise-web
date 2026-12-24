import "server-only";
import { z } from "zod";
import type {
  Assessment,
  ScoreEntry,
  StudentScore,
} from "@/features/assessments/types/assessment.type";
import type {
  AssessmentInput,
  NewAssessment,
} from "@/features/assessments/validations/assessment.validation";
import { classSummarySchema } from "@/features/classes/services/class.service";
import { studentRecordSchema } from "@/features/students/services/student.service";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const assessmentSchema: z.ZodType<Assessment> = z.object({
  id: z.string(),
  title: z.string(),
  heldOn: z.string(),
  maxScore: z.number(),
  categoryId: z.string().nullable(),
  class: classSummarySchema,
  studentCount: z.number(),
  recordedCount: z.number(),
});

export const scoreStatusSchema = z.enum([
  "ungraded",
  "scored",
  "missing",
  "exempt",
]);

const studentScoreSchema: z.ZodType<StudentScore> = z.object({
  student: studentRecordSchema,
  status: scoreStatusSchema,
  score: z.number().nullable(),
});

type AssessmentFilters = {
  classId?: string;
  heldFrom?: string;
  heldBefore?: string;
  needsScores?: boolean;
  sort?: "heldOn" | "-heldOn";
  pageSize?: number;
};

export async function getAssessments(
  filters: AssessmentFilters,
): Promise<Page<Assessment>> {
  return getAuthorized("/assessments", createPageSchema(assessmentSchema), {
    pageSize: MAX_PAGE_SIZE,
    ...filters,
  });
}

export async function getAssessment(id: string): Promise<Assessment> {
  return getAuthorized(`/assessments/${id}`, assessmentSchema);
}

export async function saveAssessment(assessment: NewAssessment): Promise<void> {
  await postAuthorized("/assessments", assessment, z.unknown());
}

export async function saveAssessmentChanges(
  id: string,
  changes: AssessmentInput,
): Promise<void> {
  await sendAuthorized("put", `/assessments/${id}`, changes);
}

export async function deleteAssessment(id: string): Promise<void> {
  await sendAuthorized("delete", `/assessments/${id}`);
}

export async function getScores(
  assessmentId: string,
  page: number,
): Promise<Page<StudentScore>> {
  return getAuthorized(
    `/assessments/${assessmentId}/scores`,
    createPageSchema(studentScoreSchema),
    { page, pageSize: MAX_PAGE_SIZE },
  );
}

export async function saveScoreEntries(
  assessmentId: string,
  scores: ScoreEntry[],
): Promise<void> {
  await sendAuthorized("put", `/assessments/${assessmentId}/scores`, {
    scores,
  });
}
