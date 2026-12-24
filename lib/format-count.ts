export function formatCount(
  count: number,
  singular: string,
  plural = `${singular}s`,
): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function describeResults(
  total: number,
  isFiltered: boolean,
  singular: string,
  plural?: string,
): string {
  const count = formatCount(total, singular, plural);
  return isFiltered ? `${count} found` : count;
}
