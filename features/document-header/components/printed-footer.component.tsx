import { PageImage } from "@/features/document-header/components/page-image.component";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";

export async function PrintedFooter() {
  const { footerImage } = await getDocumentHeader();

  if (!footerImage) {
    return null;
  }

  return (
    <>
      <div
        data-print-footer
        aria-hidden
        className="hidden break-inside-avoid print:table-footer-group"
      >
        <div className="invisible pt-6">
          <PageImage image={footerImage} placement="footer" />
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 hidden print:block">
        <PageImage image={footerImage} placement="footer" />
      </div>
    </>
  );
}
