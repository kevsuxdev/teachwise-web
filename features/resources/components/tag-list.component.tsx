export function TagList({ tags }: { tags: string[] }) {
  return (
    tags.length > 0 && (
      <ul aria-label="Tags" className="mt-1.5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="max-w-full rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium break-words text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
    )
  );
}
