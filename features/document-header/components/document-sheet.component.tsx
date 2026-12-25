import type { ReactNode } from "react";
import { PrintSheet } from "@/components/shared/print-sheet.component";
import { TextLink } from "@/components/ui/text-link.component";
import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { PageImage } from "@/features/document-header/components/page-image.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function DocumentSheet({ children }: { children: ReactNode }) {
  const header = await getDocumentHeader();
  const hasHeader = Boolean(header.name || header.headerImage);

  return (
    <>
      <p className="mb-3 text-sm print:hidden">
        <TextLink href="/account#document-header">
          {hasHeader || header.footerImage
            ? "Edit the header and footer"
            : "Add your school’s header and footer"}
        </TextLink>
      </p>
      <PrintSheet>
        {hasHeader && (
          <div className="mb-8 print:hidden">
            <HeaderBlock header={header} />
          </div>
        )}
        {children}
        {header.footerImage && (
          <div className="mt-10 print:hidden">
            <PageImage image={header.footerImage} placement="footer" />
          </div>
        )}
      </PrintSheet>
    </>
  );
}
