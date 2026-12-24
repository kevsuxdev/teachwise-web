type SubjectTileProps = {
  name: string;
  toneClassName?: string;
  className?: string;
};

export function SubjectTile({
  name,
  toneClassName = "text-muted",
  className = "size-10 rounded-lg text-sm",
}: SubjectTileProps) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map(([initial]) => initial)
    .join("");

  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center bg-current font-semibold uppercase ${toneClassName} ${className}`}
    >
      <span className="text-card">{initials}</span>
    </span>
  );
}
