import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function PlusIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 4.5v11" />
      <path d="M4.5 10h11" />
    </BaseIcon>
  );
}
