import { z } from "zod";
import type { ScoreEntry } from "@/features/assessments/types/assessment.type";
import { createScoreSchema } from "@/features/assessments/validations/assessment.validation";

const statusSchema = z.enum(["scored", "missing", "exempt"]).catch("scored");

type ScoreEntries = {
  entries: ScoreEntry[];
  fieldErrors: Record<string, string[]>;
};

export function readScoreEntries(
  formData: FormData,
  maxScore: number,
): ScoreEntries {
  const scoreSchema = createScoreSchema(
    maxScore,
    `Enter a number from 0 to ${maxScore}, with up to 2 decimals.`,
  );
  const entries: ScoreEntry[] = [];
  const fieldErrors: Record<string, string[]> = {};

  for (const studentId of formData.getAll("studentId").map(String)) {
    const status = statusSchema.parse(formData.get(`status-${studentId}`));
    const written = String(formData.get(`score-${studentId}`) ?? "").trim();

    if (status !== "scored") {
      entries.push({ studentId, status, score: null });
      continue;
    }

    if (!written) {
      entries.push({ studentId, status: "ungraded", score: null });
      continue;
    }

    const result = scoreSchema.safeParse(written);

    if (result.success) {
      entries.push({ studentId, status, score: result.data });
    } else {
      fieldErrors[studentId] = [result.error.issues[0].message];
    }
  }

  return { entries, fieldErrors };
}
