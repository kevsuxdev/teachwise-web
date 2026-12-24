import Image from "next/image";
import { getLogoSize } from "@/features/document-header/services/logo-size.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";

type HeaderBlockProps = { header: DocumentHeader; className?: string };

export function HeaderBlock({
  header: { name, details, logo },
  className = "",
}: HeaderBlockProps) {
  return (
    <div
      className={`grid-cols-[1fr_auto_1fr] items-center gap-x-4 border-b border-border pb-4 ${className}`}
    >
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
