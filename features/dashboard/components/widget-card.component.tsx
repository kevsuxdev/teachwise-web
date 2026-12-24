import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import {
  WIDGET_TITLES,
  type WidgetName,
} from "@/features/dashboard/types/widget.type";

type WidgetCardProps = {
  name: WidgetName;
  emptyMessage: string;
  shownCount: number;
  total: number;
  children: ReactNode;
};

export function WidgetCard({
  name,
  emptyMessage,
  shownCount,
  total,
  children,
}: WidgetCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader title={WIDGET_TITLES[name]}>
        {total > shownCount && (
          <p className="text-sm text-muted">
            {shownCount} of {total}
          </p>
        )}
      </CardHeader>
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-pretty text-muted sm:px-6">
          {emptyMessage}
        </p>
      ) : (
        <ul className="divide-y divide-border">{children}</ul>
      )}
    </Card>
  );
}
