const dateRangeFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatDateRange(startsOn: string, endsOn: string): string {
  return dateRangeFormat.formatRange(new Date(startsOn), new Date(endsOn));
}
