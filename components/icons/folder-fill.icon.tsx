import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function FolderFillIcon(props: IconProps) {
  return (
    <BaseIcon fill="currentColor" stroke="none" {...props}>
      <path
        opacity={0.6}
        d="M1.5 5.25c0-.97.78-1.75 1.75-1.75h3.9c.46 0 .9.18 1.24.51l1.1 1.1c.33.33.77.51 1.23.51h6.03c.97 0 1.75.78 1.75 1.75V10h-17z"
      />
      <path d="M1.5 9.25c0-.97.78-1.75 1.75-1.75h13.5c.97 0 1.75.78 1.75 1.75v5.5c0 .97-.78 1.75-1.75 1.75H3.25c-.97 0-1.75-.78-1.75-1.75z" />
    </BaseIcon>
  );
}
