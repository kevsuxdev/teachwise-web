import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink({
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`rounded-sm font-medium text-link underline decoration-link/35 underline-offset-4 transition-colors hover:decoration-current ${className}`}
      {...props}
    />
  );
}
