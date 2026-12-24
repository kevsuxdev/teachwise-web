import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassesWidget } from "@/features/dashboard/components/classes-widget.component";
import { LessonPlansWidget } from "@/features/dashboard/components/lesson-plans-widget.component";
import { PendingGradingWidget } from "@/features/dashboard/components/pending-grading-widget.component";
import { UpcomingWidget } from "@/features/dashboard/components/upcoming-widget.component";
import {
  WIDGET_TITLES,
  type Widget,
  type WidgetName,
} from "@/features/dashboard/types/widget.type";

const WIDGET_COMPONENTS = {
  upcoming: UpcomingWidget,
  "pending-grading": PendingGradingWidget,
  classes: ClassesWidget,
  "lesson-plans": LessonPlansWidget,
};

const COLUMNS: WidgetName[][] = [
  ["upcoming", "classes"],
  ["pending-grading", "lesson-plans"],
];

export function WidgetList({ widgets }: { widgets: Widget[] }) {
  const placedWidgets = widgets.map(({ name }, order) => ({ name, order }));
  const columns = COLUMNS.map((names) =>
    placedWidgets.filter(({ name }) => names.includes(name)),
  ).filter((column) => column.length > 0);

  return (
    <div
      className={`flex flex-col gap-6 [reading-flow:flex-visual] ${columns.length > 1 ? "xl:grid xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:items-start" : ""}`}
    >
      {columns.map((column) => (
        <div
          key={column[0].name}
          className="contents xl:flex xl:min-w-0 xl:flex-col xl:gap-6"
        >
          {column.map(({ name, order }) => {
            const Component = WIDGET_COMPONENTS[name];

            return (
              <div key={name} style={{ order }} className="min-w-0">
                <Suspense
                  fallback={
                    <CardSkeleton label={`Loading: ${WIDGET_TITLES[name]}`} />
                  }
                >
                  <Component />
                </Suspense>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
