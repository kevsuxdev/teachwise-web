import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function QuizIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.25" y="3.25" width="13.5" height="13.5" rx="2.5" />
      <path d="M8 8.1a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.35" />
      <path d="M10 13.6h.01" />
    </BaseIcon>
  );
}
