export const XML_START =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
export const SCHEMAS = "http://schemas.openxmlformats.org";
export const DOCUMENT_RELATIONSHIPS = `${SCHEMAS}/officeDocument/2006/relationships`;

const PACKAGE_SCHEMAS = `${SCHEMAS}/package/2006`;
const NOT_ALLOWED_IN_XML = /(?![\t\n\r])\p{Cc}|[\ufffe\uffff]/gu;
const XML_SYMBOLS: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

type Relationship = { type: string; target: string };

export function escapeXml(text: string): string {
  return text
    .replace(NOT_ALLOWED_IN_XML, "")
    .replace(/[&<>"]/g, (symbol) => XML_SYMBOLS[symbol]);
}

export function createRelationshipsXml(relationships: Relationship[]): string {
  const items = relationships.map(
    ({ type, target }, index) =>
      `<Relationship Id="rId${index + 1}" Type="${DOCUMENT_RELATIONSHIPS}/${type}" Target="${target}"/>`,
  );

  return `${XML_START}<Relationships xmlns="${PACKAGE_SCHEMAS}/relationships">${items.join("")}</Relationships>`;
}

export function createPackageFiles(documentPath: string, title: string) {
  return [
    {
      path: "_rels/.rels",
      content: `${XML_START}<Relationships xmlns="${PACKAGE_SCHEMAS}/relationships"><Relationship Id="rId1" Type="${DOCUMENT_RELATIONSHIPS}/officeDocument" Target="${documentPath}"/><Relationship Id="rId2" Type="${PACKAGE_SCHEMAS}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,
    },
    {
      path: "docProps/core.xml",
      content: `${XML_START}<cp:coreProperties xmlns:cp="${PACKAGE_SCHEMAS}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${escapeXml(title)}</dc:title></cp:coreProperties>`,
    },
  ];
}

export function createContentTypesXml(
  extensions: Record<string, string>,
  parts: { path: string; type: string }[],
): string {
  const defaults = Object.entries({
    rels: "application/vnd.openxmlformats-package.relationships+xml",
    xml: "application/xml",
    png: "image/png",
    jpg: "image/jpeg",
    ...extensions,
  }).map(
    ([extension, type]) =>
      `<Default Extension="${extension}" ContentType="${type}"/>`,
  );
  const overrides = [
    {
      path: "docProps/core.xml",
      type: "application/vnd.openxmlformats-package.core-properties+xml",
    },
    ...parts,
  ].map(
    ({ path, type }) => `<Override PartName="/${path}" ContentType="${type}"/>`,
  );

  return `${XML_START}<Types xmlns="${PACKAGE_SCHEMAS}/content-types">${defaults.join("")}${overrides.join("")}</Types>`;
}
