export function AttendanceRate({ rate }: { rate: number | null }) {
  if (rate === null) {
    return (
      <span className="text-muted">
        <span aria-hidden>–</span>
        <span className="sr-only">Nothing recorded yet</span>
      </span>
    );
  }

  return <span className="whitespace-nowrap">{rate}%</span>;
}
