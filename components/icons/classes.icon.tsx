import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ClassesIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.75" y="3" width="14.5" height="9.5" rx="1.5" />
      <path d="M6 6.5h5M6 9h3M10 12.5V15M6.5 17 10 15l3.5 2" />
    </BaseIcon>
  );
}
