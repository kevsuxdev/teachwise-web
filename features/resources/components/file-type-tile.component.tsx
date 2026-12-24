const TYPES = [
  {
    extensions: ["pdf"],
    label: "PDF",
    className: "bg-subject-2/10 text-subject-2",
  },
  {
    extensions: ["doc", "docx"],
    label: "DOC",
    className: "bg-subject-1/10 text-subject-1",
  },
  {
    extensions: ["ppt", "pptx"],
    label: "PPT",
    className: "bg-subject-5/10 text-subject-5",
  },
  {
    extensions: ["xls", "xlsx"],
    label: "XLS",
    className: "bg-subject-3/10 text-subject-3",
  },
  {
    extensions: ["csv"],
    label: "CSV",
    className: "bg-subject-3/10 text-subject-3",
  },
  {
    extensions: ["jpg", "jpeg", "png", "webp"],
    label: "IMG",
    className: "bg-subject-4/10 text-subject-4",
  },
  {
    extensions: ["txt"],
    label: "TXT",
    className: "bg-subject-6/10 text-subject-6",
  },
];

const OTHER_TYPE = { label: "FILE", className: "bg-surface text-muted" };

export function FileTypeTile({ fileName }: { fileName: string }) {
  const extension = fileName.split(".").at(-1)?.toLowerCase() ?? "";
  const { label, className } =
    TYPES.find(({ extensions }) => extensions.includes(extension)) ??
    OTHER_TYPE;

  return (
    <span
      aria-hidden
      className={`grid size-10 shrink-0 place-items-center rounded-lg text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
}
