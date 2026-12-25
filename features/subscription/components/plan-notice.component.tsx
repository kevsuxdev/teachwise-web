import { PlanNoticeBar } from "@/features/subscription/components/plan-notice-bar.component";
import { getPlanStatus } from "@/features/subscription/services/plan-status.service";

export async function PlanNotice() {
  const { notice } = await getPlanStatus();

  return notice && <PlanNoticeBar notice={notice} />;
}
