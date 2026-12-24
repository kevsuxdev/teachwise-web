import type { ReactNode } from "react";
import { Button } from "@/components/ui/button.component";

type DialogActionsProps = { onCancel: () => void; children: ReactNode };

export function DialogActions({ onCancel, children }: DialogActionsProps) {
  return (
    <div className="mt-1 flex flex-wrap justify-end gap-3">
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      {children}
    </div>
  );
}
