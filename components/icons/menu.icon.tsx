import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function MenuIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 5.5h14M3 10h14M3 14.5h14" />
    </BaseIcon>
  );
}
