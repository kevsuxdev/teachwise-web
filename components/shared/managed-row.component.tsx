import type { ReactNode } from "react";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { formatCount } from "@/lib/format-count";
import type { FormState } from "@/lib/form-state";

type ManagedRowProps = {
  name: string;
  details?: string | null;
  classCount: number;
  editor: ReactNode;
  onDelete: () => Promise<FormState>;
};

export function ManagedRow({
  name,
  details,
  classCount,
  editor,
  onDelete,
}: ManagedRowProps) {
  const usage =
    classCount === 0
      ? "Not used yet"
      : `Used by ${formatCount(classCount, "class", "classes")}`;

  return (
    <li className="flex items-center justify-between gap-4 py-2.5 pr-2 pl-5 sm:pr-3 sm:pl-6">
      <div className="min-w-0">
        <p className="font-medium break-words">{name}</p>
        <p className="text-sm break-words text-muted">
          {[details, usage].filter(Boolean).join(", ")}
        </p>
      </div>
      <div className="flex shrink-0">
        {editor}
        {classCount === 0 && (
          <ConfirmButton
            variant="quiet"
            label={`Delete ${name}`}
            title={`Delete ${name}?`}
            description="No class uses it, so no records are lost. This can’t be undone."
            confirmLabel="Delete"
            pendingLabel="Deleting…"
            action={onDelete}
          >
            Delete
          </ConfirmButton>
        )}
      </div>
    </li>
  );
}
