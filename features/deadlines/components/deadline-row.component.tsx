"use client";

import { useActionState } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { NearbyDate } from "@/components/shared/nearby-date.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import { setDeadlineDone } from "@/features/deadlines/actions/deadline.action";

type DeadlineRowProps = {
  id: string;
  title: string;
  dueOn: string;
  today: string;
  classLabel?: string;
};

type DeadlineState = { isDone: boolean; message?: string };

export function DeadlineRow({
  id,
  title,
  dueOn,
  today,
  classLabel,
}: DeadlineRowProps) {
  const [{ isDone, message }, action] = useActionState(
    async (previous: DeadlineState): Promise<DeadlineState> => {
      const { status, message } = await setDeadlineDone(id, !previous.isDone);
      return status === "success"
        ? { isDone: !previous.isDone }
        : { ...previous, message };
    },
    { isDone: false },
  );
  const buttonLabel = isDone ? "Undo" : "Mark done";
  const isOverdue = !isDone && dueOn < today;

  return (
    <ListRow className="grid-cols-[1.25rem_minmax(0,1fr)_auto]">
      <span className="flex h-6 items-center self-start">
        <EventIcon type="deadline" className="size-5" />
      </span>
      <div className="min-w-0">
        <h3
          className={`text-base font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          <RowLink href={`/deadlines/${id}`}>{title}</RowLink>
        </h3>
        <p className={isOverdue ? "text-danger" : "text-muted"}>
          {isOverdue ? "Overdue since" : "Due"}{" "}
          <NearbyDate date={dueOn} today={today} />
          {classLabel && `, ${classLabel}`}
        </p>
        <p role="status" className="text-danger">
          {message}
          {isDone && <span className="sr-only">{title} is done.</span>}
        </p>
      </div>
      <form action={action} className="relative -my-1 -mr-3">
        <SubmitButton
          variant="quiet"
          pendingLabel="Saving…"
          aria-label={`${buttonLabel}: ${title}`}
        >
          {buttonLabel}
        </SubmitButton>
      </form>
    </ListRow>
  );
}
