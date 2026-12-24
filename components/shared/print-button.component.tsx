"use client";

import { Button } from "@/components/ui/button.component";

export function PrintButton() {
  return (
    <Button
      variant="secondary"
      className="print:hidden"
      onClick={() => window.print()}
    >
      Print
    </Button>
  );
}
