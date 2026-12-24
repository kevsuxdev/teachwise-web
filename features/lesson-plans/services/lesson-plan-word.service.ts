import {
  describeLessonPlan,
  getLessonPlanSections,
} from "@/features/lesson-plans/services/lesson-plan-sheet.service";
import type { LessonPlan } from "@/features/lesson-plans/types/lesson-plan.type";
import { createMarkdownParagraphs } from "@/lib/word/word-markdown";
import type { WordParagraph } from "@/lib/word/word-text";

export function createLessonPlanWord(lessonPlan: LessonPlan) {
  const paragraphs = getLessonPlanSections(lessonPlan).flatMap(
    ({ heading, text }): WordParagraph[] => [
      { style: "Heading1", runs: [{ text: heading }] },
      ...createMarkdownParagraphs(text, { headingLevel: 2 }),
    ],
  );

  return {
    title: lessonPlan.title,
    details: describeLessonPlan(lessonPlan),
    paragraphs,
  };
}
