export function ColorMark({
  toneClassName = "text-muted",
}: {
  toneClassName?: string;
}) {
  return (
    <span
      aria-hidden
      className={`size-2.5 shrink-0 rounded-[0.1875rem] bg-current ${toneClassName}`}
    />
  );
}
