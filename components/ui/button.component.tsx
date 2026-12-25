import type { ComponentProps } from "react";

const VARIANTS = {
  primary:
    "justify-center gap-2 border border-transparent bg-primary px-4 text-primary-foreground hover:bg-primary-hover",
  secondary:
    "justify-center gap-2 border border-link/30 bg-card px-4 text-link hover:border-link/60 hover:bg-surface",
  "secondary-danger":
    "justify-center gap-2 border border-danger/30 bg-card px-4 text-danger hover:border-danger/60 hover:bg-danger-surface",
  danger:
    "justify-center gap-2 border border-transparent bg-danger px-4 text-danger-foreground hover:bg-danger-hover",
  quiet: "justify-center gap-2 px-3 text-link hover:bg-surface",
  "quiet-danger":
    "justify-center gap-2 px-3 text-muted hover:bg-danger-surface hover:text-danger",
  inverse:
    "justify-center gap-2 border border-transparent bg-panel-foreground px-4 text-panel hover:bg-panel-muted",
  menu: "w-full justify-start gap-3 overflow-hidden px-3 text-muted hover:bg-surface/60 hover:text-foreground active:bg-surface",
  option:
    "w-full justify-start gap-3 px-3 text-foreground hover:bg-surface [&>svg]:text-muted",
  "option-danger":
    "w-full justify-start gap-3 px-3 text-danger hover:bg-danger-surface",
};

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = "regular" | "large";

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function getButtonClassName(
  variant: ButtonVariant,
  size: ButtonSize = "regular",
): string {
  return `inline-flex items-center rounded-lg font-medium whitespace-nowrap transition-colors active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${getSizeClassName(variant, size)} ${VARIANTS[variant]}`;
}

function getSizeClassName(variant: ButtonVariant, size: ButtonSize): string {
  if (size === "large") {
    return "min-h-12 min-w-44 text-base";
  }

  const height =
    variant === "menu" ? "pointer-fine:min-h-9" : "pointer-fine:min-h-10";

  return `min-h-11 text-sm ${height}`;
}

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${getButtonClassName(variant)} ${className}`}
      {...props}
    />
  );
}
