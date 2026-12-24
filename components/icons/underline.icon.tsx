import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function UnderlineIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 3.5v5.75a4 4 0 0 0 8 0V3.5M5 16.5h10" />
    </BaseIcon>
  );
}
