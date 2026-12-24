import { Badge } from "@/components/ui/badge.component";
import { getPeriodStatus } from "@/features/academic-periods/services/period-status.service";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";

type PeriodBadgeProps = { academicPeriod: AcademicPeriod; today: string };

export function PeriodBadge({ academicPeriod, today }: PeriodBadgeProps) {
  const status = getPeriodStatus(academicPeriod, today);

  return (
    <Badge tone={status === "Current" ? "success" : "neutral"}>{status}</Badge>
  );
}
