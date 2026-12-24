import type { ReactNode } from "react";
import { PrintSheet } from "@/components/shared/print-sheet.component";
import { TextLink } from "@/components/ui/text-link.component";
import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function DocumentSheet({ children }: { children: ReactNode }) {
  const header = await getDocumentHeader();

  return (
    <>
      <p className="mb-3 text-sm print:hidden">
        <TextLink href="/account#document-header">
          {header.name
            ? "Edit the header"
            : "Add a header with your school’s name and logo"}
        </TextLink>
      </p>
      <PrintSheet>
        {header.name && (
          <HeaderBlock header={header} className="mb-8 grid print:hidden" />
        )}
        {children}
      </PrintSheet>
    </>
  );
}
