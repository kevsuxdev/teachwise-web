export type ImagePlacement = "header" | "footer";

export type DocumentImage = { src: string; width: number; height: number };

export type TypedHeader = {
  name: string;
  details: string;
  logo: string | null;
};

export type DocumentHeader = TypedHeader & {
  headerImage: DocumentImage | null;
  footerImage: DocumentImage | null;
};

export type DocumentHeaderChanges = TypedHeader & {
  headerImage?: string | null;
  footerImage?: string | null;
};
