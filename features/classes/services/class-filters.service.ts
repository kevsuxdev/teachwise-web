import type { ClassFilters } from "@/features/classes/services/class.service";
import { readTextFilter, type SearchParams } from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

export type ClassListFilters = {
  search?: string;
  subjectId?: string;
  academicPeriodId?: string;
  status?: "archived" | "all";
};

export function readClassFilters(params: SearchParams): ClassListFilters {
  const { status } = params;

  return {
    search: readTextFilter(params.search),
    subjectId: findRecordId(params.subjectId),
    academicPeriodId: findRecordId(params.academicPeriodId),
    status: status === "archived" || status === "all" ? status : undefined,
  };
}

export function toClassQuery({
  status,
  ...filters
}: ClassListFilters): ClassFilters {
  return {
    ...filters,
    isArchived: status === "all" ? undefined : status === "archived",
  };
}
