import type { CSSProperties } from "react";

const TONES = {
  active: "bg-chart",
  success: "bg-success",
  danger: "bg-danger",
};

type ProgressBarProps = {
  percent: number;
  tone?: keyof typeof TONES;
  isMoving?: boolean;
  className?: string;
};

export function ProgressBar({
  percent,
  tone = "active",
  isMoving = false,
  className = "",
}: ProgressBarProps) {
  return (
    <span
      aria-hidden
      className={`block h-2 overflow-hidden rounded-full bg-surface ${className}`}
    >
      <span
        style={{ "--progress": percent } as CSSProperties}
        className={`progress-fill relative block h-full overflow-hidden rounded-full motion-safe:transition-[--progress,background-color] motion-safe:duration-400 motion-safe:ease-out ${TONES[tone]}`}
      >
        {isMoving && (
          <span className="absolute inset-0 hidden bg-linear-to-r from-transparent via-white/45 to-transparent motion-safe:block motion-safe:animate-sheen" />
        )}
      </span>
    </span>
  );
}
