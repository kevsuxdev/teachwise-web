import type { ComponentProps } from "react";
import { PlusIcon } from "@/components/icons/plus.icon";
import { Button } from "@/components/ui/button.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";

export type NewEventType = "assessment" | "deadline";

export const ADD_LABELS: Record<NewEventType, string> = {
  assessment: "Add an assessment",
  deadline: "Add a deadline",
};

type AddEventButtonProps = Pick<
  ComponentProps<typeof Button>,
  "disabled" | "onClick"
> & { type: NewEventType };

export function AddEventButton({ type, ...props }: AddEventButtonProps) {
  return (
    <Button
      variant={type === "deadline" ? "primary" : "secondary"}
      aria-haspopup="dialog"
      {...props}
    >
      {type === "deadline" ? (
        <PlusIcon className="size-5 shrink-0" />
      ) : (
        <EventIcon type={type} className="size-5" />
      )}
      {ADD_LABELS[type]}
    </Button>
  );
}
