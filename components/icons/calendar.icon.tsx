import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function CalendarIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="4.25" width="14" height="12.75" rx="2" />
      <path d="M3 8.25h14" />
      <path d="M6.75 2.75v3" />
      <path d="M13.25 2.75v3" />
    </BaseIcon>
  );
}
