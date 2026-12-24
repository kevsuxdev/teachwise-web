import type { CSSProperties } from "react";

type ProgressCountProps = { percent: number; className?: string };

export function ProgressCount({ percent, className = "" }: ProgressCountProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      <span
        aria-hidden
        style={{ "--progress": percent } as CSSProperties}
        className="progress-count motion-safe:transition-[--progress] motion-safe:duration-400 motion-safe:ease-out"
      />
      <span className="sr-only">{percent}%</span>
    </span>
  );
}
