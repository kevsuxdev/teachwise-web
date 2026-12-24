import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SubheadingIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 5v10M10 5v10M3 10h7M13.5 8.75a2 2 0 0 1 4 .1c0 2.1-4 3.4-4 6.15h4" />
    </BaseIcon>
  );
}
