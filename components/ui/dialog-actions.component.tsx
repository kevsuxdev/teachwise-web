import type { ReactNode } from "react";
import { Button } from "@/components/ui/button.component";

type DialogActionsProps = {
  cancelLabel?: string;
  onCancel: () => void;
  children: ReactNode;
};

export function DialogActions({
  cancelLabel = "Cancel",
  onCancel,
  children,
}: DialogActionsProps) {
  return (
    <div className="mt-1 flex flex-wrap justify-end gap-3">
      <Button variant="secondary" onClick={onCancel}>
        {cancelLabel}
      </Button>
      {children}
    </div>
  );
}
