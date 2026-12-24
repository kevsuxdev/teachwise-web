import Image from "next/image";
import type { Resource } from "@/features/resources/types/resource.type";

type ResourcePreviewProps = Pick<
  Resource,
  "id" | "name" | "kind" | "canPreview"
>;

export function ResourcePreview({
  id,
  name,
  kind,
  canPreview,
}: ResourcePreviewProps) {
  const path = `/resources/${id}/file?use=preview`;

  if (!canPreview) {
    return (
      <p className="px-5 py-6 text-sm text-muted sm:px-6">
        This type of file can’t be shown here. Download it to open it.
      </p>
    );
  }

  return (
    <>
      <div className="relative h-[70vh] min-h-80 bg-background">
        {kind === "image" ? (
          <Image
            src={path}
            alt={`Preview of ${name}`}
            fill
            unoptimized
            className="object-contain p-4"
          />
        ) : (
          <iframe
            src={path}
            title={`Preview of ${name}`}
            loading="lazy"
            className="size-full bg-white"
          />
        )}
      </div>
      <p className="border-t border-border px-5 py-3.5 text-sm sm:px-6">
        <a
          href={path}
          target="_blank"
          rel="noreferrer"
          className="rounded-sm font-medium text-link underline decoration-link/35 underline-offset-4 transition-colors hover:decoration-current"
        >
          Open in a new tab
        </a>
      </p>
    </>
  );
}
