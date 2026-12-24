type AvatarProps = {
  firstName: string;
  lastName: string;
  className?: string;
};

export function Avatar({
  firstName,
  lastName,
  className = "size-10 text-sm",
}: AvatarProps) {
  const [firstInitial] = firstName;
  const [lastInitial] = lastName;

  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-link uppercase ${className}`}
    >
      {firstInitial}
      {lastInitial}
    </span>
  );
}
