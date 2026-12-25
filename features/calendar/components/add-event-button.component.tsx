import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";

export type NewEventType = "assessment" | "deadline";

export const ADD_LABELS: Record<NewEventType, string> = {
  assessment: "Add an assessment",
  deadline: "Add a deadline",
};

export type AddEventButtonProps = Pick<
  ComponentProps<typeof Button>,
  "variant" | "className" | "disabled" | "onClick"
> & { type: NewEventType; icon?: ReactNode };

export function AddEventButton({
  type,
  variant = "secondary",
  icon = <EventIcon type={type} className="size-5" />,
  ...props
}: AddEventButtonProps) {
  return (
    <Button variant={variant} aria-haspopup="dialog" {...props}>
      {icon}
      {ADD_LABELS[type]}
    </Button>
  );
}
