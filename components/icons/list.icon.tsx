import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ListIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 5.5h8.5M8 10h8.5M8 14.5h8.5" />
      <path d="M3.75 5.5h.01M3.75 10h.01M3.75 14.5h.01" strokeWidth={2.25} />
    </BaseIcon>
  );
}
