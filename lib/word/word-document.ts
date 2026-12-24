import "server-only";
import { createZip } from "@/lib/zip";
import { createHeaderXml, type WordHeader } from "@/lib/word/word-header";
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
  header: WordHeader | null;
  paragraphs: WordParagraph[];
};

export function createWordDocument({
  title,
  header,
  paragraphs,
}: WordDocument): Buffer {
  const parts = [
    "styles",
    "numbering",
    "settings",
    ...(header ? ["header"] : []),
  ];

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
        header && `rId${parts.indexOf("header") + 1}`,
      ),
    },
    { path: "word/styles.xml", content: createStylesXml() },
    { path: "word/numbering.xml", content: createNumberingXml() },
    {
      path: "word/settings.xml",
      content: `${XML_START}<w:settings ${NAMESPACES}><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="${COMPATIBILITY_URI}" w:val="15"/></w:compat></w:settings>`,
    },
    ...(header ? createHeaderFiles(header) : []),
  ]);
}

function createDocumentXml(
  paragraphs: WordParagraph[],
  headerId: string | null,
): string {
  const header = headerId
    ? `<w:headerReference w:type="first" r:id="${headerId}"/>`
    : "";

  return `${XML_START}<w:document ${NAMESPACES}><w:body>${paragraphs.map(createParagraphXml).join("")}<w:sectPr>${header}<w:pgSz w:w="${PAGE_WIDTH}" w:h="${PAGE_HEIGHT}"/><w:pgMar w:top="${PAGE_MARGIN}" w:right="${PAGE_MARGIN}" w:bottom="${PAGE_MARGIN}" w:left="${PAGE_MARGIN}" w:header="720" w:footer="720" w:gutter="0"/>${headerId ? "<w:titlePg/>" : ""}</w:sectPr></w:body></w:document>`;
}

function createHeaderFiles(header: WordHeader) {
  const files: { path: string; content: string | Buffer }[] = [
    {
      path: "word/header.xml",
      content: `${XML_START}<w:hdr ${NAMESPACES}>${createHeaderXml(header)}</w:hdr>`,
    },
  ];

  if (header.logo) {
    files.push(
      {
        path: "word/_rels/header.xml.rels",
        content: createRelationshipsXml([
          {
            type: `${DOCUMENT_RELATIONSHIPS}/image`,
            target: "media/logo.png",
          },
        ]),
      },
      { path: "word/media/logo.png", content: header.logo.content },
    );
  }

  return files;
}

function createContentTypesXml(parts: string[]): string {
  const overrides = parts.map(
    (part) =>
      `<Override PartName="/word/${part}.xml" ContentType="${PART_TYPE}.${part}+xml"/>`,
  );

  return `${XML_START}<Types xmlns="${SCHEMAS}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="${PART_TYPE}.document.main+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>${overrides.join("")}</Types>`;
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
