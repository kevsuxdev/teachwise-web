export const FILE_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".xls",
  ".xlsx",
  ".txt",
  ".csv",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
];

export const KIND_LABELS = {
  pdf: "PDF",
  document: "Document",
  presentation: "Presentation",
  spreadsheet: "Spreadsheet",
  text: "Text",
  image: "Image",
};

export type ResourceKind = keyof typeof KIND_LABELS;

export type ResourceTarget = { type: "lesson-plan" | "assessment"; id: string };

export type ResourceUse = ResourceTarget & { title: string };

export type Resource = {
  id: string;
  name: string;
  kind: ResourceKind;
  canPreview: boolean;
  sizeBytes: number;
  tags: string[];
  folder: { id: string; name: string } | null;
  useCount: number;
  createdAt: string;
};

export type ResourceWithUses = Resource & { uses: ResourceUse[] };

export type AttachedResourceList = {
  items: Resource[];
  maxItems: number;
  canUpload: boolean;
};

export type ResourceFolder = { id: string; name: string };

export const FOLDER_COLORS = [
  "blue",
  "orange",
  "teal",
  "purple",
  "pink",
  "yellow",
] as const;

export type FolderColor = (typeof FOLDER_COLORS)[number];

export const FOLDER_COLOR_LABELS: Record<FolderColor, string> = {
  blue: "Blue",
  orange: "Orange",
  teal: "Teal",
  purple: "Purple",
  pink: "Pink",
  yellow: "Gold",
};

export type ColoredFolder = ResourceFolder & { color: FolderColor | null };

export type FolderWithUse = ColoredFolder & {
  fileCount: number;
  sizeBytes: number;
};

export type StorageUse = {
  usedBytes: number;
  limitBytes: number;
  canUpload: boolean;
};

export type ResourceUpload = {
  id: string;
  url: string;
  headers: Record<string, string>;
};
