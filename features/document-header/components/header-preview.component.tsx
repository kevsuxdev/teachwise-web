import { HeaderBlock } from "@/features/document-header/components/header-block.component";
import { PageImage } from "@/features/document-header/components/page-image.component";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";

export function HeaderPreview({ header }: { header: DocumentHeader }) {
  const { name, logo, headerImage, footerImage } = header;
  const hasHeader = Boolean(name.trim() || logo || headerImage);

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">Preview</p>
      <div className="rounded-lg border border-border p-4 sm:p-5">
        {hasHeader && <HeaderBlock header={header} />}
        <p className="py-8 text-center text-sm text-muted">
          {hasHeader || footerImage
            ? "Your document goes here."
            : "Add a header or footer to see it here."}
        </p>
        {footerImage && <PageImage image={footerImage} placement="footer" />}
      </div>
    </div>
  );
}
