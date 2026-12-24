type SubjectTileProps = {
  name: string;
  toneClassName?: string;
};

export function SubjectTile({
  name,
  toneClassName = "text-link",
}: SubjectTileProps) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map(([initial]) => initial)
    .join("");

  return (
    <span
      aria-hidden
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-current/12 text-sm font-semibold uppercase ${toneClassName}`}
    >
      {initials}
    </span>
  );
}
