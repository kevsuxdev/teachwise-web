import { createQrCode } from "@/lib/qr-code";

const QUIET_ZONE = 4;

type QrCodeProps = { text: string; label: string; className?: string };

export function QrCode({ text, label, className = "" }: QrCodeProps) {
  const rows = createQrCode(text);
  const size = rows.length + QUIET_ZONE * 2;
  const path = rows
    .flatMap((row, y) =>
      row.map((isDark, x) =>
        isDark ? `M${x + QUIET_ZONE} ${y + QUIET_ZONE}h1v1h-1z` : "",
      ),
    )
    .join("");

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className={`rounded-lg bg-white text-black ${className}`}
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
