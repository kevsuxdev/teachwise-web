import "server-only";
import { createZip, type ZipFile } from "@/lib/zip";
import type { WordPagePart } from "@/lib/word/word-header";
import {
  createNumberingXml,
  createStylesXml,
  PAGE_HEIGHT,
  PAGE_MARGIN,
  PAGE_WIDTH,
} from "@/lib/word/word-styles";
import {
  createParagraphXml,
  escapeXml,
  type WordParagraph,
} from "@/lib/word/word-text";

const XML_START = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const SCHEMAS = "http://schemas.openxmlformats.org";
const DOCUMENT_RELATIONSHIPS = `${SCHEMAS}/officeDocument/2006/relationships`;
const PACKAGE_RELATIONSHIPS = `${SCHEMAS}/package/2006/relationships`;
const PART_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml";
const NAMESPACES = `xmlns:w="${SCHEMAS}/wordprocessingml/2006/main" xmlns:r="${DOCUMENT_RELATIONSHIPS}" xmlns:wp="${SCHEMAS}/drawingml/2006/wordprocessingDrawing"`;
const COMPATIBILITY_URI = "http://schemas.microsoft.com/office/word";

export const WORD_CONTENT_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

type WordDocument = {
  title: string;
  header: WordPagePart | null;
  footer: WordPagePart | null;
  paragraphs: WordParagraph[];
};

export function createWordDocument({
  title,
  header,
  footer,
  paragraphs,
}: WordDocument): Buffer {
  const parts = [
    "styles",
    "numbering",
    "settings",
    ...(header ? ["header"] : []),
    ...(footer ? ["footer"] : []),
  ];
  const getPartId = (part: string) => `rId${parts.indexOf(part) + 1}`;

  return createZip([
    { path: "[Content_Types].xml", content: createContentTypesXml(parts) },
    {
      path: "_rels/.rels",
      content: createRelationshipsXml([
        {
          type: `${DOCUMENT_RELATIONSHIPS}/officeDocument`,
          target: "word/document.xml",
        },
        {
          type: `${PACKAGE_RELATIONSHIPS}/metadata/core-properties`,
          target: "docProps/core.xml",
        },
      ]),
    },
    {
      path: "docProps/core.xml",
      content: `${XML_START}<cp:coreProperties xmlns:cp="${SCHEMAS}/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${escapeXml(title)}</dc:title></cp:coreProperties>`,
    },
    {
      path: "word/_rels/document.xml.rels",
      content: createRelationshipsXml(
        parts.map((part) => ({
          type: `${DOCUMENT_RELATIONSHIPS}/${part}`,
          target: `${part}.xml`,
        })),
      ),
    },
    {
      path: "word/document.xml",
      content: createDocumentXml(
        paragraphs,
        createSectionXml({
          headerId: header && getPartId("header"),
          footerId: footer && getPartId("footer"),
        }),
      ),
    },
    { path: "word/styles.xml", content: createStylesXml() },
    { path: "word/numbering.xml", content: createNumberingXml() },
    {
      path: "word/settings.xml",
      content: `${XML_START}<w:settings ${NAMESPACES}><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="${COMPATIBILITY_URI}" w:val="15"/></w:compat></w:settings>`,
    },
    ...(header ? createPartFiles("header", "hdr", header) : []),
    ...(footer ? createPartFiles("footer", "ftr", footer) : []),
  ]);
}

function createDocumentXml(
  paragraphs: WordParagraph[],
  section: string,
): string {
  return `${XML_START}<w:document ${NAMESPACES}><w:body>${paragraphs.map(createParagraphXml).join("")}${section}</w:body></w:document>`;
}

type SectionParts = { headerId: string | null; footerId: string | null };

function createSectionXml({ headerId, footerId }: SectionParts): string {
  const header = headerId
    ? `<w:headerReference w:type="first" r:id="${headerId}"/>`
    : "";
  const footer = footerId
    ? `<w:footerReference w:type="default" r:id="${footerId}"/><w:footerReference w:type="first" r:id="${footerId}"/>`
    : "";

  return `<w:sectPr>${header}${footer}<w:pgSz w:w="${PAGE_WIDTH}" w:h="${PAGE_HEIGHT}"/><w:pgMar w:top="${PAGE_MARGIN}" w:right="${PAGE_MARGIN}" w:bottom="${PAGE_MARGIN}" w:left="${PAGE_MARGIN}" w:header="720" w:footer="720" w:gutter="0"/>${headerId ? "<w:titlePg/>" : ""}</w:sectPr>`;
}

function createPartFiles(
  part: string,
  element: string,
  { xml, image }: WordPagePart,
): ZipFile[] {
  const files: ZipFile[] = [
    {
      path: `word/${part}.xml`,
      content: `${XML_START}<w:${element} ${NAMESPACES}>${xml}</w:${element}>`,
    },
  ];

  if (image) {
    files.push(
      {
        path: `word/_rels/${part}.xml.rels`,
        content: createRelationshipsXml([
          {
            type: `${DOCUMENT_RELATIONSHIPS}/image`,
            target: `media/${image.fileName}`,
          },
        ]),
      },
      { path: `word/media/${image.fileName}`, content: image.content },
    );
  }

  return files;
}

function createContentTypesXml(parts: string[]): string {
  const overrides = parts.map(
    (part) =>
      `<Override PartName="/word/${part}.xml" ContentType="${PART_TYPE}.${part}+xml"/>`,
  );

  return `${XML_START}<Types xmlns="${SCHEMAS}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="${PART_TYPE}.document.main+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>${overrides.join("")}</Types>`;
}

function createRelationshipsXml(
  relationships: { type: string; target: string }[],
): string {
  const items = relationships.map(
    ({ type, target }, index) =>
      `<Relationship Id="rId${index + 1}" Type="${type}" Target="${target}"/>`,
  );

  return `${XML_START}<Relationships xmlns="${PACKAGE_RELATIONSHIPS}">${items.join("")}</Relationships>`;
}
