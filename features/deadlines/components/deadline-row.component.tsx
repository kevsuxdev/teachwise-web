"use client";

import { useActionState } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { setDeadlineDone } from "@/features/deadlines/actions/deadline.action";

type DeadlineRowProps = {
  id: string;
  title: string;
  dateLabel: string;
  classLabel?: string;
  isOverdue: boolean;
};

type DeadlineState = { isDone: boolean; message?: string };

export function DeadlineRow({
  id,
  title,
  dateLabel,
  classLabel,
  isOverdue,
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
    <ListRow className="grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3
          className={`text-base font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          <RowLink href={`/deadlines/${id}`}>{title}</RowLink>
        </h3>
        <p className={isOverdue && !isDone ? "text-danger" : "text-muted"}>
          {isOverdue && !isDone
            ? `Overdue since ${dateLabel}`
            : `Due ${dateLabel}`}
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
