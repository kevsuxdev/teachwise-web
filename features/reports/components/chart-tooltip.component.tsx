import type { ReactNode } from "react";

const EDGE = 30;

type ChartTooltipProps = {
  position: number;
  title: string;
  children: ReactNode;
};

export function ChartTooltip({ position, title, children }: ChartTooltipProps) {
  return (
    <div
      className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden w-max max-w-56 rounded-lg border border-border bg-card px-3 py-2 text-foreground shadow-lg group-hover/mark:block print:hidden! ${getAlignment(position)}`}
    >
      <p className="font-medium break-words">{title}</p>
      {children}
    </div>
  );
}

function getAlignment(position: number): string {
  if (position < EDGE) {
    return "left-0";
  }

  return position > 100 - EDGE ? "right-0" : "left-1/2 -translate-x-1/2";
}
