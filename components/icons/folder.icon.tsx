import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function FolderIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 6.25c0-1.1.9-2 2-2h2.6c.5 0 1 .2 1.4.6l1 1c.4.4.9.6 1.4.6H15c1.1 0 2 .9 2 2v5.3c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2z" />
    </BaseIcon>
  );
}
