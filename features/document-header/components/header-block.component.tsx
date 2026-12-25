import Image from "next/image";
import { PageImage } from "@/features/document-header/components/page-image.component";
import { getLogoSize } from "@/features/document-header/services/logo-size.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";

type HeaderBlockProps = { header: Omit<DocumentHeader, "footerImage"> };

export function HeaderBlock({
  header: { name, details, logo, headerImage },
}: HeaderBlockProps) {
  if (headerImage) {
    return <PageImage image={headerImage} placement="header" />;
  }

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 border-b border-border pb-4">
      {logo && (
        <Image
          {...getLogoSize(logo)}
          src={logo}
          alt=""
          unoptimized
          className="col-start-1 max-w-none bg-white"
        />
      )}
      <div className="col-start-2 min-w-0 text-center">
        <p className="text-lg font-semibold break-words">{name}</p>
        {details && (
          <p className="text-sm break-words whitespace-pre-line text-muted">
            {details}
          </p>
        )}
      </div>
    </div>
  );
}
