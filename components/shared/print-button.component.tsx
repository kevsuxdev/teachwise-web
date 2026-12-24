"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button.component";

export function PrintButton({ children = "Print" }: { children?: ReactNode }) {
  return (
    <Button
      variant="secondary"
      className="print:hidden"
      onClick={() => window.print()}
    >
      {children}
    </Button>
  );
}
