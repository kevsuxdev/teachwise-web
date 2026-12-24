import "server-only";
import { z } from "zod";
import type { AiUsage } from "@/features/assistant/types/assistant.type";
import type { DraftRequest } from "@/features/assistant/validations/draft-request.validation";
import { saveNewLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { saveNewMaterial } from "@/features/materials/services/material.service";
import { getAuthorized, postAuthorized } from "@/lib/authorized-request";

const DRAFT_TIMEOUT_MS = 50_000;

const usageSchema: z.ZodType<AiUsage> = z.object({
  isAvailable: z.boolean(),
  usedCount: z.number(),
  monthlyLimit: z.number(),
  resetsOn: z.string(),
});

const lessonDraftSchema = z.object({
  title: z.string(),
  objectives: z.string(),
  content: z.string(),
  activities: z.string(),
});

const materialDraftSchema = z.object({
  title: z.string(),
  content: z.string(),
});

export async function getAiUsage(): Promise<AiUsage> {
  return getAuthorized("/ai/usage", usageSchema);
}

export async function saveNewDraft(request: DraftRequest): Promise<string> {
  if (request.task === "lesson") {
    return saveLessonDraft(request);
  }

  const { task: type, ...details } = request;
  const draft = await postAuthorized(
    "/ai/material-drafts",
    { type, ...details },
    materialDraftSchema,
    DRAFT_TIMEOUT_MS,
  );
  const id = await saveNewMaterial({ ...draft, type, isAiAssisted: true });

  return `/assistant/materials/${id}`;
}

async function saveLessonDraft({
  classId,
  topic,
  level,
  details,
  language,
}: Extract<DraftRequest, { task: "lesson" }>): Promise<string> {
  const draft = await postAuthorized(
    "/ai/lesson-drafts",
    { topic, level, details, language },
    lessonDraftSchema,
    DRAFT_TIMEOUT_MS,
  );
  const id = await saveNewLessonPlan({
    ...draft,
    classId,
    topic,
    status: "draft",
    taughtOn: null,
    isAiAssisted: true,
  });

  return `/lesson-plans/${id}`;
}
