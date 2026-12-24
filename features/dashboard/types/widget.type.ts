export type WidgetName =
  "upcoming" | "pending-grading" | "classes" | "lesson-plans";

export type Widget = { name: WidgetName; isVisible: boolean };

export const WIDGET_TITLES: Record<WidgetName, string> = {
  upcoming: "Coming up",
  "pending-grading": "Needs scores",
  classes: "Classes",
  "lesson-plans": "Recent lesson plans",
};
