import { describeSignal } from "@/features/reports/services/report-text.service";
import type {
  ReportRules,
  StudentReport,
} from "@/features/reports/types/report.type";

type SignalListProps = { report: StudentReport; rules: ReportRules };

export function SignalList({ report, rules }: SignalListProps) {
  return (
    <ul className="flex flex-col gap-0.5">
      {report.signals.map((signal) => (
        <li key={signal.type}>{describeSignal(signal, report, rules)}</li>
      ))}
    </ul>
  );
}
