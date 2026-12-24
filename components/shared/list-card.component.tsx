import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";

type ListCardProps = { toolbar?: ReactNode; children: ReactNode };

export function ListCard({ toolbar, children }: ListCardProps) {
  return (
    <Card className="group @container overflow-hidden">
      {toolbar}
      <div className="transition-opacity group-has-data-pending:opacity-60">
        {children}
      </div>
    </Card>
  );
}
