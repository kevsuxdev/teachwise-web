"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { setDeadlineDone } from "@/features/deadlines/actions/deadline.action";

type DeadlineRowProps = {
  id: string;
  title: string;
  dateLabel: string;
  isOverdue: boolean;
};

type DeadlineState = { isDone: boolean; message?: string };

export function DeadlineRow({
  id,
  title,
  dateLabel,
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
    <li className="flex items-center justify-between gap-4 py-3 pr-3 pl-5 sm:pl-6">
      <div className="min-w-0">
        <p
          className={`font-medium break-words ${isDone ? "text-muted line-through" : ""}`}
        >
          {title}
        </p>
        <p
          className={`text-sm ${isOverdue && !isDone ? "text-danger" : "text-muted"}`}
        >
          {isOverdue && !isDone
            ? `Overdue since ${dateLabel}`
            : `Due ${dateLabel}`}
        </p>
        <p role="status" className="text-sm text-danger">
          {message}
          {isDone && <span className="sr-only">{title} is done.</span>}
        </p>
      </div>
      <form action={action}>
        <SubmitButton
          variant="quiet"
          pendingLabel="Saving…"
          aria-label={`${buttonLabel}: ${title}`}
        >
          {buttonLabel}
        </SubmitButton>
      </form>
    </li>
  );
}
