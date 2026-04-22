import { Link, useParams } from "react-router-dom";
import IssueBadge from "../components/IssueBadge";
import { MOCK_ISSUES } from "../mockData";

export default function IssueDetails() {
  const { id } = useParams();
  const issue = MOCK_ISSUES.find((i) => i.id === id);

  if (!issue) {
    return (
      <div>
        <p className="text-mute">Issue not found.</p>
        <Link to="/dashboard" className="underline text-sm">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <Link to="/dashboard" className="text-sm text-mute underline">
        ← Back to dashboard
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <h1 className="text-2xl font-semibold">{issue.metric}</h1>
        <IssueBadge severity={issue.severity} />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <Row label="Metric" value={issue.metric} />
        <Row label="Groups affected" value={issue.groupsAffected.join(", ")} />
        <Row label="Severity" value={issue.severity} />
      </div>

      <section className="mt-6 border border-rule bg-white rounded-md p-5">
        <div className="text-xs uppercase tracking-wide text-mute">
          Plain-language explanation
        </div>
        <p className="mt-2">{issue.plainExplanation}</p>
      </section>

      <section className="mt-5 border border-rule bg-white rounded-md p-5">
        <div className="text-xs uppercase tracking-wide text-mute">Suggested next step</div>
        <p className="mt-2">{issue.suggestedAction}</p>
        <Link
          to="/recommendations"
          className="mt-4 inline-flex items-center h-10 px-4 border border-ink text-sm font-medium hover:bg-ink hover:text-white"
        >
          See full recommendations
        </Link>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-rule bg-white rounded-md p-4">
      <div className="text-xs uppercase tracking-wide text-mute">{label}</div>
      <div className="mt-1">{value}</div>
    </div>
  );
}
