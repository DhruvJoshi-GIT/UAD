import type { Severity } from "../mockData";

const styles: Record<Severity, string> = {
  low: "bg-paper border-rule text-mute",
  medium: "bg-amber-50 border-amber-200 text-warn",
  high: "bg-red-50 border-red-200 text-bad",
};

export default function IssueBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={`text-xs uppercase tracking-wide px-2 py-0.5 border rounded-sm ${styles[severity]}`}
    >
      {severity}
    </span>
  );
}
