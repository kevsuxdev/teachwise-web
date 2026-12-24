import { Card } from "@/components/ui/card.component";
import { Skeleton } from "@/components/ui/skeleton.component";

const PLACEHOLDER_ROWS = ["first", "second", "third"];

export function CardSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="h-full">
      <span className="sr-only">{label}</span>
      <Card className="h-full">
        <div className="border-b border-border px-5 py-4 sm:px-6">
          <Skeleton className="h-6 w-40" />
        </div>
        <div className="divide-y divide-border">
          {PLACEHOLDER_ROWS.map((row) => (
            <div key={row} className="px-5 py-4 sm:px-6">
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
