import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SignOutIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 3H5.5A2.5 2.5 0 0 0 3 5.5v9A2.5 2.5 0 0 0 5.5 17H8" />
      <path d="M13 6.5 16.5 10 13 13.5" />
      <path d="M16.5 10H8" />
    </BaseIcon>
  );
}
