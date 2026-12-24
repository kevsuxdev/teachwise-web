"use client";

import type { ReactNode } from "react";
import { PrintIcon } from "@/components/icons/print.icon";
import { Button } from "@/components/ui/button.component";

export function PrintButton({ children = "Print" }: { children?: ReactNode }) {
  return (
    <Button
      variant="secondary"
      className="print:hidden"
      onClick={() => window.print()}
    >
      <PrintIcon className="size-5 shrink-0" />
      {children}
    </Button>
  );
}
