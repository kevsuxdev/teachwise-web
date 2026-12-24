"use client";

import { useActionState, useState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { formatCount } from "@/lib/format-count";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type RecordChooserProps = {
  name: string;
  noun: string;
  submitLabel: string;
  records: { id: string; title: string; details: string }[];
  action: (previous: FormState, formData: FormData) => Promise<FormState>;
};

export function RecordChooser({
  name,
  noun,
  submitLabel,
  records,
  action: submitChosen,
}: RecordChooserProps) {
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [state, action] = useActionState(submitChosen, INITIAL_FORM_STATE);
  const [seenState, setSeenState] = useState<FormState>(INITIAL_FORM_STATE);
  const chosenCount = records.filter(({ id }) => chosenIds.includes(id)).length;
  const message = state === seenState ? undefined : state.message;

  function toggle(id: string, isChosen: boolean) {
    setSeenState(state);
    setChosenIds(
      isChosen
        ? [...chosenIds, id]
        : chosenIds.filter((chosenId) => chosenId !== id),
    );
  }

  return (
    <form action={action} onSubmit={submitWithoutReset(action)}>
      <ul className="divide-y divide-border">
        {records.map(({ id, title, details }) => (
          <li key={id}>
            <label className="flex cursor-pointer gap-4 px-5 py-4 text-sm transition-colors hover:bg-surface/60 has-checked:bg-surface sm:px-6">
              <input
                type="checkbox"
                name={name}
                value={id}
                checked={chosenIds.includes(id)}
                onChange={(event) => toggle(id, event.target.checked)}
                className="mt-0.5 size-5 shrink-0"
              />
              <span className="min-w-0">
                <span className="line-clamp-2 text-base font-medium break-words">
                  {title}
                </span>
                <span className="block break-words text-muted">{details}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      {(records.length > 0 || message) && (
        <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-border bg-card px-5 py-4 sm:px-6">
          {records.length > 0 && (
            <SubmitButton pendingLabel="Adding…">{submitLabel}</SubmitButton>
          )}
          {chosenCount > 0 && (
            <p className="text-sm text-muted tabular-nums">
              {formatCount(chosenCount, noun)} chosen
            </p>
          )}
          {message && (
            <FormMessage
              tone={state.status === "success" ? "success" : "error"}
            >
              {message}
            </FormMessage>
          )}
        </div>
      )}
    </form>
  );
}
