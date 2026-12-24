import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function HeadingIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 5v10M10 5v10M3 10h7M13.5 8.5l2.5-2v8.5" />
    </BaseIcon>
  );
}
