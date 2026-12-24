import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";

type ListCardProps = { toolbar?: ReactNode; children: ReactNode };

export function ListCard({ toolbar, children }: ListCardProps) {
  return (
    <div className="group @container">
      {toolbar && <div className="mb-4">{toolbar}</div>}
      <Card className="overflow-hidden">
        <div className="transition-opacity group-has-data-pending:opacity-60">
          {children}
        </div>
      </Card>
    </div>
  );
}
