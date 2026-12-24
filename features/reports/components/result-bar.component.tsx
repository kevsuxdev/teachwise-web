type ResultBarProps = { result: number | null; passingGrade: number };

export function ResultBar({ result, passingGrade }: ResultBarProps) {
  return (
    <span
      aria-hidden
      className="relative block h-2.5 w-full rounded-r-sm bg-surface print:[print-color-adjust:exact]"
    >
      <span
        className="block h-full rounded-r-sm bg-chart"
        style={{ width: `${result ?? 0}%` }}
      />
      <span
        className="absolute -inset-y-1 border-l-[1.5px] border-dashed border-foreground"
        style={{ left: `${passingGrade}%` }}
      />
    </span>
  );
}
