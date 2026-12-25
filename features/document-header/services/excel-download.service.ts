import "server-only";
import {
  getDocumentHeader,
  readDataUrl,
} from "@/features/document-header/services/document-header.service";
import { getLogoSize } from "@/features/document-header/services/logo-size.service";
import { loadPageImage } from "@/features/document-header/services/page-image.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { createDownloadHeaders } from "@/lib/download-headers";
import { getPrintableWidth, type ExcelPagePart } from "@/lib/excel/excel-page";
import type { ExcelSheet } from "@/lib/excel/excel-sheet";
import {
  createExcelWorkbook,
  EXCEL_CONTENT_TYPE,
} from "@/lib/excel/excel-workbook";

type ExcelDownload = {
  name: string;
  sheets: ExcelSheet[];
  isLandscape?: boolean;
};

export async function createExcelDownload({
  name,
  sheets,
  isLandscape = false,
}: ExcelDownload): Promise<Response> {
  const documentHeader = await getDocumentHeader();
  const pageWidth = getPrintableWidth(isLandscape);
  const [header, footer] = await Promise.all([
    createExcelHeader(documentHeader, pageWidth),
    createExcelFooter(documentHeader, pageWidth),
  ]);
  const file = createExcelWorkbook({
    title: name,
    sheets,
    page: { isLandscape, header, footer },
  });

  return new Response(new Uint8Array(file), {
    headers: createDownloadHeaders(`${name}.xlsx`, EXCEL_CONTENT_TYPE),
  });
}

async function createExcelHeader(
  { name, details, logo, headerImage }: DocumentHeader,
  pageWidth: number,
): Promise<ExcelPagePart | null> {
  if (headerImage) {
    return { image: await loadPageImage(headerImage, "header", pageWidth) };
  }

  if (!name) {
    return null;
  }

  return {
    title: name,
    details,
    image: logo
      ? {
          ...getLogoSize(logo),
          fileName: "logo.png",
          content: readDataUrl(logo),
        }
      : null,
  };
}

async function createExcelFooter(
  { footerImage }: DocumentHeader,
  pageWidth: number,
): Promise<ExcelPagePart | null> {
  return (
    footerImage && {
      image: await loadPageImage(footerImage, "footer", pageWidth),
    }
  );
}
