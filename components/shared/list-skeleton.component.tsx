import { Card } from "@/components/ui/card.component";
import { Skeleton } from "@/components/ui/skeleton.component";

const PLACEHOLDER_ROWS = ["first", "second", "third"];

type ListSkeletonProps = { label: string; hasTabs?: boolean };

export function ListSkeleton({ label, hasTabs = false }: ListSkeletonProps) {
  return (
    <div role="status">
      <span className="sr-only">{label}</span>
      {hasTabs && (
        <div className="mb-6 flex h-11 items-center border-b border-border">
          <Skeleton className="h-5 w-48" />
        </div>
      )}
      <Card>
        <div className="border-b border-border px-5 py-4 sm:px-6">
          <Skeleton className="h-11 w-full pointer-fine:h-10" />
        </div>
        <div className="divide-y divide-border">
          {PLACEHOLDER_ROWS.map((row) => (
            <div key={row} className="flex h-17 items-center px-5 sm:px-6">
              <Skeleton className="h-5 w-full max-w-md" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
