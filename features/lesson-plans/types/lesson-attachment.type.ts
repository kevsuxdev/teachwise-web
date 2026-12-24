export const ATTACHMENT_EXTENSIONS = [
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

export type LessonAttachment = { id: string; name: string; sizeBytes: number };

export type LessonAttachmentList = {
  items: LessonAttachment[];
  maxItems: number;
  canUpload: boolean;
};

export type AttachmentUpload = {
  id: string;
  url: string;
  headers: Record<string, string>;
};
