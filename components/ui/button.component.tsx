import type { ComponentProps } from "react";

const VARIANTS = {
  primary:
    "border-transparent bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary:
    "border-field-border bg-background text-foreground hover:bg-surface",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-base font-medium transition-colors active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
