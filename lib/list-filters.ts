export type SearchParams = Record<string, string | string[] | undefined>;

export function readTextFilter(
  value: string | string[] | undefined,
): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function createFilteredPath(
  path: string,
  filters: Record<string, string | number | undefined>,
): string {
  const entries = Object.entries(filters).flatMap(([name, value]) =>
    value === undefined ? [] : [[name, String(value)]],
  );

  return entries.length > 0 ? `${path}?${new URLSearchParams(entries)}` : path;
}

export function createOptions(
  records: { id: string; name: string }[],
): { value: string; label: string }[] {
  return records.map(({ id, name }) => ({ value: id, label: name }));
}
