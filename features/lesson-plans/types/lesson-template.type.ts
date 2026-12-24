import type { LessonBody } from "@/features/lesson-plans/types/lesson-plan.type";

export type LessonTemplateSummary = { id: string; name: string };

export type LessonTemplate = LessonTemplateSummary & LessonBody;
