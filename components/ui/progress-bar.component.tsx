import type { CSSProperties } from "react";

type ProgressBarProps = { percent: number; className?: string };

export function ProgressBar({ percent, className = "" }: ProgressBarProps) {
  return (
    <span
      aria-hidden
      className={`block h-2 overflow-hidden rounded-full bg-surface ${className}`}
    >
      <span
        style={{ "--progress": percent } as CSSProperties}
        className="progress-fill block h-full rounded-full bg-chart motion-safe:transition-[--progress] motion-safe:duration-400 motion-safe:ease-out"
      />
    </span>
  );
}
