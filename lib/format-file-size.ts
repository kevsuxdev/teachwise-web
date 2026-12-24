const BYTES_PER_UNIT = 1024;
const UNITS = ["byte", "kilobyte", "megabyte"];

export function formatFileSize(bytes: number): string {
  const unit = Math.min(
    Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(BYTES_PER_UNIT)),
    UNITS.length - 1,
  );

  return new Intl.NumberFormat("en", {
    style: "unit",
    unit: UNITS[unit],
    unitDisplay: unit === 0 ? "long" : "short",
    maximumFractionDigits: 1,
  }).format(bytes / BYTES_PER_UNIT ** unit);
}
