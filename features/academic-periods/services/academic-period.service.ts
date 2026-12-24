import "server-only";
import { z } from "zod";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import { getAuthorized, postAuthorized } from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

export const academicPeriodSchema: z.ZodType<AcademicPeriod> = z.object({
  id: z.string(),
  name: z.string(),
  startsOn: z.string(),
  endsOn: z.string(),
});

export async function getAcademicPeriods(): Promise<Page<AcademicPeriod>> {
  return getAuthorized(
    "/academic-periods",
    createPageSchema(academicPeriodSchema),
    { pageSize: MAX_PAGE_SIZE },
  );
}

export async function createAcademicPeriod(
  academicPeriod: Omit<AcademicPeriod, "id">,
): Promise<AcademicPeriod> {
  return postAuthorized(
    "/academic-periods",
    academicPeriod,
    academicPeriodSchema,
  );
}
