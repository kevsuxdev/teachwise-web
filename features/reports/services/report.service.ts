import "server-only";
import { z } from "zod";
import type {
  ClassReport,
  ReportRules,
} from "@/features/reports/types/report.type";
import { studentRecordSchema } from "@/features/students/services/student.service";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const resultSchema = z.number().nullable();

const reportSchema: z.ZodType<ClassReport> = z.object({
  rules: z.object({
    passingGrade: z.number(),
    missingLimit: z.number().nullable(),
    dropLimit: z.number().nullable(),
  }),
  summary: z.object({
    average: resultSchema,
    lowest: resultSchema,
    highest: resultSchema,
    gradedCount: z.number(),
    passingCount: z.number(),
  }),
  distribution: z.array(
    z.object({ from: z.number(), to: z.number(), studentCount: z.number() }),
  ),
  categories: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      weight: z.number(),
      average: resultSchema,
    }),
  ),
  assessments: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      heldOn: z.string(),
      categoryId: z.string().nullable(),
      average: resultSchema,
      lowest: resultSchema,
      highest: resultSchema,
      scoredCount: z.number(),
      missingCount: z.number(),
    }),
  ),
  students: z.array(
    z.object({
      student: studentRecordSchema,
      grade: resultSchema,
      isComplete: z.boolean(),
      categories: z.array(
        z.object({ categoryId: z.string(), grade: resultSchema }),
      ),
      missingCount: z.number(),
      signals: z.array(
        z.discriminatedUnion("type", [
          z.object({ type: z.literal("low-grade") }),
          z.object({ type: z.literal("missing-scores") }),
          z.object({
            type: z.literal("falling-results"),
            before: z.number(),
            after: z.number(),
          }),
        ]),
      ),
    }),
  ),
});

export async function getClassReport(classId: string): Promise<ClassReport> {
  return getAuthorized(`/classes/${classId}/report`, reportSchema);
}

export async function saveRules(
  classId: string,
  rules: ReportRules,
): Promise<void> {
  await sendAuthorized("put", `/classes/${classId}/report-rules`, rules);
}
