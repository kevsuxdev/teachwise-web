import "server-only";
import { z } from "zod";
import type {
  AcademicPeriod,
  AcademicPeriodWithUsage,
} from "@/features/academic-periods/types/academic-period.type";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const academicPeriodFields = z.object({
  id: z.string(),
  name: z.string(),
  startsOn: z.string(),
  endsOn: z.string(),
});

export const academicPeriodSchema: z.ZodType<AcademicPeriod> =
  academicPeriodFields;

const academicPeriodWithUsageSchema: z.ZodType<AcademicPeriodWithUsage> =
  academicPeriodFields.extend({ classCount: z.number() });

export type AcademicPeriodInput = Omit<AcademicPeriod, "id">;

export async function getAcademicPeriods(): Promise<
  Page<AcademicPeriodWithUsage>
> {
  return getAuthorized(
    "/academic-periods",
    createPageSchema(academicPeriodWithUsageSchema),
    { pageSize: MAX_PAGE_SIZE },
  );
}

export async function createAcademicPeriod(
  academicPeriod: AcademicPeriodInput,
): Promise<AcademicPeriod> {
  return postAuthorized(
    "/academic-periods",
    academicPeriod,
    academicPeriodSchema,
  );
}

export async function updateAcademicPeriod(
  id: string,
  academicPeriod: AcademicPeriodInput,
): Promise<void> {
  await sendAuthorized("put", `/academic-periods/${id}`, academicPeriod);
}

export async function deleteAcademicPeriod(id: string): Promise<void> {
  await sendAuthorized("delete", `/academic-periods/${id}`);
}
