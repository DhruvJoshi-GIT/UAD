type Props = {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "neutral" | "good" | "warn" | "bad";
};

const toneClass = {
  neutral: "text-ink",
  good: "text-good",
  warn: "text-warn",
  bad: "text-bad",
};

export default function MetricCard({ label, value, hint, tone = "neutral" }: Props) {
  return (
    <div className="border border-rule rounded-md p-5 bg-white">
      <div className="text-xs uppercase tracking-wide text-mute">{label}</div>
      <div className={`text-3xl font-semibold mt-2 ${toneClass[tone]}`}>{value}</div>
      {hint && <div className="text-xs text-mute mt-2">{hint}</div>}
    </div>
  );
}
