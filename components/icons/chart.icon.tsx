import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ChartIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.5 3.5v11c0 1.1.9 2 2 2h11" />
      <path d="M7.5 13v-2.5M11 13V6.5M14.5 13V9" />
    </BaseIcon>
  );
}
