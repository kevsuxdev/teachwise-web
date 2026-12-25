import { Badge } from "@/components/ui/badge.component";
import { Button } from "@/components/ui/button.component";

export function AutoRenew() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-border pt-5">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-medium">Auto-renew</h3>
          <Badge tone="neutral">Coming soon</Badge>
        </div>
        <p className="mt-1 text-sm text-pretty text-muted">
          Soon your plan can renew by itself. For now, you pay each time it
          ends.
        </p>
      </div>
      <Button variant="secondary" disabled>
        Turn on auto-renew
      </Button>
    </div>
  );
}
