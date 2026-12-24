"use client";

import { useActionState, type ReactNode } from "react";
import { DateBlock } from "@/components/shared/date-block.component";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { EventSummary } from "@/features/calendar/components/event-summary.component";
import { setDeadlineDone } from "@/features/deadlines/actions/deadline.action";

type DeadlineRowProps = {
  id: string;
  title: string;
  dueOn: string;
  today: string;
  classTag?: ReactNode;
};

type DeadlineState = { isDone: boolean; message?: string };

export function DeadlineRow({
  id,
  title,
  dueOn,
  today,
  classTag,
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

  return (
    <ListRow className="grid-cols-[minmax(0,1fr)_auto] @md:grid-cols-[4.75rem_minmax(0,1fr)_auto]">
      <DateBlock date={dueOn} today={today} isDone={isDone} />
      <div className="min-w-0">
        <h3
          className={`text-base font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          <RowLink href={`/deadlines/${id}`}>{title}</RowLink>
        </h3>
        <div className="mt-0.5 text-muted">
          <EventSummary type="deadline" classTag={classTag} />
        </div>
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
