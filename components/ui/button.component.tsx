import type { ComponentProps } from "react";

const VARIANTS = {
  primary:
    "justify-center gap-2 border border-transparent bg-primary px-4 text-primary-foreground hover:bg-primary-hover",
  secondary:
    "justify-center gap-2 border border-field-border bg-card px-4 text-foreground hover:bg-surface",
  danger:
    "justify-center gap-2 border border-transparent bg-danger px-4 text-danger-foreground hover:bg-danger-hover",
  quiet:
    "justify-center gap-2 px-3 text-muted hover:bg-surface hover:text-foreground",
  menu: "w-full justify-start gap-3 px-3 text-muted hover:bg-surface hover:text-foreground",
};

export type ButtonVariant = keyof typeof VARIANTS;

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function getButtonClassName(variant: ButtonVariant): string {
  return `inline-flex min-h-11 items-center rounded-lg text-sm font-medium whitespace-nowrap transition-colors active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 pointer-fine:min-h-10 ${VARIANTS[variant]}`;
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
