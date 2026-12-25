import { escapeXml } from "@/lib/word/word-text";

const EMUS_PER_PIXEL = 9_525;

export const TWIPS_PER_PIXEL = 15;

export type WordImage = {
  fileName: string;
  description: string;
  content: Buffer;
  width: number;
  height: number;
};

type ImageSpacing = { before?: number; after?: number };

export function createImageXml(
  { fileName, description, width, height }: WordImage,
  { before = 0, after = 0 }: ImageSpacing = {},
): string {
  const size = `cx="${Math.round(width * EMUS_PER_PIXEL)}" cy="${Math.round(height * EMUS_PER_PIXEL)}"`;

  return `<w:p><w:pPr><w:spacing w:before="${before}" w:after="${after}" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent ${size}/><wp:docPr id="1" name="${fileName}" descr="${escapeXml(description)}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="1" name="${fileName}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext ${size}/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
}
