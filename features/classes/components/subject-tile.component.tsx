type SubjectTileProps = {
  name: string;
  toneClassName?: string;
  className?: string;
};

export function SubjectTile({
  name,
  toneClassName = "text-link",
  className = "size-10 text-sm",
}: SubjectTileProps) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map(([initial]) => initial)
    .join("");

  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-lg bg-current/12 font-semibold uppercase ${toneClassName} ${className}`}
    >
      {initials}
    </span>
  );
}
