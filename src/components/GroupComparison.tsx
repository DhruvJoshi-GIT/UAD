import type { GroupRow } from "../mockData";

export default function GroupComparison({ rows }: { rows: GroupRow[] }) {
  const max = Math.max(...rows.map((r) => r.approvalRate));
  return (
    <div className="border border-rule rounded-md bg-white">
      <div className="px-5 py-3 border-b border-rule text-sm font-medium">
        Approval rate by group
      </div>
      <div className="divide-y divide-rule">
        {rows.map((r) => (
          <div key={r.group} className="px-5 py-4">
            <div className="flex items-baseline justify-between mb-2">
              <div className="text-sm">{r.group}</div>
              <div className="text-sm tabular-nums text-mute">
                {(r.approvalRate * 100).toFixed(0)}% · n={r.sampleSize}
              </div>
            </div>
            <div className="h-2 bg-paper border border-rule rounded-sm overflow-hidden">
              <div
                className="h-full bg-ink"
                style={{ width: `${(r.approvalRate / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
