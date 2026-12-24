import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { WidgetIcon } from "@/features/dashboard/components/widget-icon.component";
import {
  WIDGET_TITLES,
  type WidgetName,
} from "@/features/dashboard/types/widget.type";

type WidgetCardProps = {
  name: WidgetName;
  emptyMessage: string;
  shownCount: number;
  total: number;
  link?: ReactNode;
  children: ReactNode;
};

export function WidgetCard({
  name,
  emptyMessage,
  shownCount,
  total,
  link,
  children,
}: WidgetCardProps) {
  return (
    <Card className="@container flex h-full flex-col overflow-hidden">
      <CardHeader title={WIDGET_TITLES[name]} icon={<WidgetIcon name={name} />}>
        <div className="flex items-center gap-4">
          {total > shownCount && (
            <p className="text-sm text-muted tabular-nums @max-sm:hidden">
              {shownCount} of {total}
            </p>
          )}
          {total > 0 && link}
        </div>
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
