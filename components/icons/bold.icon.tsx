import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function BoldIcon(props: IconProps) {
  return (
    <BaseIcon strokeWidth={2} {...props}>
      <path d="M6 4.5h4.25a2.75 2.75 0 0 1 0 5.5H6zM6 10h5a2.75 2.75 0 0 1 0 5.5H6z" />
    </BaseIcon>
  );
}
