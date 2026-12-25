import "server-only";
import {
  createPageImagesXml,
  getPageImages,
  type ExcelPage,
} from "@/lib/excel/excel-page";
import {
  createSheetXml,
  getRepeatedCells,
  type ExcelSheet,
} from "@/lib/excel/excel-sheet";
import { createStylesXml } from "@/lib/excel/excel-styles";
import {
  createContentTypesXml,
  createPackageFiles,
  createRelationshipsXml,
  DOCUMENT_RELATIONSHIPS,
  SCHEMAS,
  XML_START,
} from "@/lib/open-xml";
import { createZip, type ZipFile } from "@/lib/zip";

const PART_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml";

export const EXCEL_CONTENT_TYPE = `${PART_TYPE}.sheet`;

type ExcelWorkbook = { title: string; sheets: ExcelSheet[]; page: ExcelPage };

export function createExcelWorkbook({
  title,
  sheets,
  page,
}: ExcelWorkbook): Buffer {
  const images = getPageImages(page);
  const hasImages = images.length > 0;

  return createZip([
    {
      path: "[Content_Types].xml",
      content: createContentTypesXml(
        {
          vml: "application/vnd.openxmlformats-officedocument.vmlDrawing",
        },
        [
          { path: "xl/workbook.xml", type: `${PART_TYPE}.sheet.main+xml` },
          { path: "xl/styles.xml", type: `${PART_TYPE}.styles+xml` },
          ...sheets.map((_sheet, index) => ({
            path: `xl/worksheets/sheet${index + 1}.xml`,
            type: `${PART_TYPE}.worksheet+xml`,
          })),
        ],
      ),
    },
    ...createPackageFiles("xl/workbook.xml", title),
    {
      path: "xl/_rels/workbook.xml.rels",
      content: createRelationshipsXml([
        ...sheets.map((_sheet, index) => ({
          type: "worksheet",
          target: `worksheets/sheet${index + 1}.xml`,
        })),
        { type: "styles", target: "styles.xml" },
      ]),
    },
    { path: "xl/workbook.xml", content: createWorkbookXml(sheets) },
    { path: "xl/styles.xml", content: createStylesXml() },
    ...sheets.flatMap((sheet, index): ZipFile[] => [
      {
        path: `xl/worksheets/sheet${index + 1}.xml`,
        content: createSheetXml(sheet, page, hasImages),
      },
      ...(hasImages ? createSheetImageFiles(index + 1, page) : []),
    ]),
    ...images.map(({ fileName, content }) => ({
      path: `xl/media/${fileName}`,
      content,
    })),
  ]);
}

function createWorkbookXml(sheets: ExcelSheet[]): string {
  const items = sheets.map(
    ({ name }, index) =>
      `<sheet name="${name}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`,
  );
  const repeatedCells = sheets.map(
    (sheet, index) =>
      `<definedName name="_xlnm.Print_Titles" localSheetId="${index}">${getRepeatedCells(sheet)}</definedName>`,
  );

  return `${XML_START}<workbook xmlns="${SCHEMAS}/spreadsheetml/2006/main" xmlns:r="${DOCUMENT_RELATIONSHIPS}"><sheets>${items.join("")}</sheets><definedNames>${repeatedCells.join("")}</definedNames></workbook>`;
}

function createSheetImageFiles(number: number, page: ExcelPage): ZipFile[] {
  return [
    {
      path: `xl/worksheets/_rels/sheet${number}.xml.rels`,
      content: createRelationshipsXml([
        {
          type: "vmlDrawing",
          target: `../drawings/vmlDrawing${number}.vml`,
        },
      ]),
    },
    {
      path: `xl/drawings/vmlDrawing${number}.vml`,
      content: createPageImagesXml(page, number),
    },
    {
      path: `xl/drawings/_rels/vmlDrawing${number}.vml.rels`,
      content: createRelationshipsXml(
        getPageImages(page).map(({ fileName }) => ({
          type: "image",
          target: `../media/${fileName}`,
        })),
      ),
    },
  ];
}
