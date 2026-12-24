import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ArchiveIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.75" y="3.75" width="14.5" height="3.5" rx="1" />
      <path d="M4 7.25v7c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-7M8 10.5h4" />
    </BaseIcon>
  );
}
