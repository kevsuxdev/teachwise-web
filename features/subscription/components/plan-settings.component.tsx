import { SettingRow } from "@/components/shared/setting-row.component";
import { Badge } from "@/components/ui/badge.component";
import { Button } from "@/components/ui/button.component";
import { Card } from "@/components/ui/card.component";
import { PlanCancellation } from "@/features/subscription/components/plan-cancellation.component";
import type { PlanStatus } from "@/features/subscription/services/plan-status.service";

export function PlanSettings({ planStatus }: { planStatus: PlanStatus }) {
  return (
    <Card className="@container divide-y divide-border">
      <SettingRow
        heading="h2"
        title="Auto-renew"
        badge={<Badge tone="neutral">Coming soon</Badge>}
        text="Soon your plan can renew by itself. For now, you pay each time it ends."
      >
        <Button variant="secondary" disabled>
          Turn on auto-renew
        </Button>
      </SettingRow>
      {planStatus.status === "active" && (
        <PlanCancellation planStatus={planStatus} />
      )}
    </Card>
  );
}
