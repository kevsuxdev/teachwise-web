import { z } from "zod";
import type { Widget } from "@/features/dashboard/types/widget.type";

export const widgetNameSchema = z.enum([
  "upcoming",
  "pending-grading",
  "classes",
  "lesson-plans",
]);

export const dashboardLayoutSchema: z.ZodType<{ widgets: Widget[] }> = z.object(
  {
    widgets: z.array(
      z.object({ name: widgetNameSchema, isVisible: z.boolean() }),
    ),
  },
);
