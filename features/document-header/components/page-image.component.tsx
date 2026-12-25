import Image from "next/image";
import { MAX_IMAGE_HEIGHTS } from "@/features/document-header/services/image-size.service";
import type {
  DocumentImage,
  ImagePlacement,
} from "@/features/document-header/types/document-header.type";

type PageImageProps = { image: DocumentImage; placement: ImagePlacement };

export function PageImage({ image, placement }: PageImageProps) {
  return (
    <Image
      {...image}
      alt={`Document ${placement}`}
      unoptimized
      loading="eager"
      className="h-auto w-full bg-white object-contain"
      style={{ maxHeight: MAX_IMAGE_HEIGHTS[placement] }}
    />
  );
}
