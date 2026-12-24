import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassesWidget } from "@/features/dashboard/components/classes-widget.component";
import { LessonPlansWidget } from "@/features/dashboard/components/lesson-plans-widget.component";
import { PendingGradingWidget } from "@/features/dashboard/components/pending-grading-widget.component";
import { UpcomingWidget } from "@/features/dashboard/components/upcoming-widget.component";
import {
  WIDGET_TITLES,
  type Widget,
} from "@/features/dashboard/types/widget.type";

const WIDGET_COMPONENTS = {
  upcoming: UpcomingWidget,
  "pending-grading": PendingGradingWidget,
  classes: ClassesWidget,
  "lesson-plans": LessonPlansWidget,
};

export function WidgetList({ widgets }: { widgets: Widget[] }) {
  return (
    <div className="flex flex-wrap gap-6">
      {widgets.map(({ name }) => {
        const Component = WIDGET_COMPONENTS[name];

        return (
          <div
            key={name}
            className={`min-w-0 ${name === "classes" ? "grow-2 basis-full 2xl:basis-7/12" : "grow basis-88 2xl:basis-1/4"}`}
          >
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
  );
}
