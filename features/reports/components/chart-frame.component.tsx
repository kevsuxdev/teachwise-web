import type { ReactNode } from "react";

type ChartFrameProps = {
  label: string;
  ticks: number[];
  unit?: string;
  axis: ReactNode;
  children: ReactNode;
};

export function ChartFrame({
  label,
  ticks,
  unit = "",
  axis,
  children,
}: ChartFrameProps) {
  const highest = ticks[ticks.length - 1];

  return (
    <div
      role="img"
      aria-label={label}
      className="pr-3 pl-10 text-xs text-muted tabular-nums print:[print-color-adjust:exact]"
    >
      <div className="relative h-52">
        {ticks.map((tick) => (
          <div
            key={tick}
            className={`absolute inset-x-0 border-t ${tick === 0 ? "border-field-border" : "border-border"}`}
            style={{ bottom: `${(tick / highest) * 100}%` }}
          >
            <span className="absolute right-full mr-2 -translate-y-1/2">
              {tick}
              {unit}
            </span>
          </div>
        ))}
        {children}
      </div>
      <div className="relative mt-2 h-4">{axis}</div>
    </div>
  );
}
