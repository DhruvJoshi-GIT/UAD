import { useState } from "react";
import { Link } from "react-router-dom";
import MetricCard from "../components/MetricCard";
import GroupComparison from "../components/GroupComparison";
import IssueBadge from "../components/IssueBadge";
import { MOCK_METRICS, MOCK_GROUPS, MOCK_ISSUES } from "../mockData";

type Tab = "measure" | "flag" | "fix";

export default function Dashboard() {
  const [tab, setTab] = useState<Tab>("measure");

  return (
    <div>
      <header className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Fairness dashboard</h1>
          <p className="mt-1 text-mute">
            Dataset: <span className="text-ink">loan_approval_demo.csv</span> · Protected
            attribute: <span className="text-ink">gender</span>
          </p>
        </div>
        <div className="text-xs uppercase tracking-wide border border-bad text-bad px-2 py-1 rounded-sm">
          Bias risk: {MOCK_METRICS.biasRiskLevel}
        </div>
      </header>

      <div className="mt-6 border-b border-rule flex gap-6 text-sm">
        {(["measure", "flag", "fix"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 -mb-px border-b-2 ${
              tab === t ? "border-ink text-ink font-medium" : "border-transparent text-mute"
            } capitalize`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "measure" && <Measure />}
      {tab === "flag" && <Flag />}
      {tab === "fix" && <Fix />}
    </div>
  );
}

function Measure() {
  return (
    <div className="mt-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          label="Overall fairness score"
          value={`${MOCK_METRICS.overallFairnessScore}/100`}
          tone="bad"
        />
        <MetricCard
          label="Demographic parity gap"
          value={MOCK_METRICS.demographicParityGap.toFixed(2)}
          hint="Difference in approval rate between groups"
          tone="bad"
        />
        <MetricCard
          label="Disparate impact ratio"
          value={MOCK_METRICS.disparateImpactRatio.toFixed(2)}
          hint="< 0.8 suggests adverse impact"
          tone="warn"
        />
        <MetricCard
          label="FNR difference"
          value={MOCK_METRICS.fnrDifference.toFixed(2)}
          hint="Qualified-applicant denial gap"
          tone="warn"
        />
      </div>
      <GroupComparison rows={MOCK_GROUPS} />
    </div>
  );
}

function Flag() {
  return (
    <div className="mt-6 border border-rule bg-white rounded-md divide-y divide-rule">
      {MOCK_ISSUES.map((i) => (
        <Link
          key={i.id}
          to={`/issues/${i.id}`}
          className="flex items-center justify-between px-5 py-4 hover:bg-paper"
        >
          <div>
            <div className="flex items-center gap-3">
              <div className="font-medium">{i.metric}</div>
              <IssueBadge severity={i.severity} />
            </div>
            <p className="text-sm text-mute mt-1">{i.plainExplanation}</p>
          </div>
          <span className="text-mute text-sm">Open →</span>
        </Link>
      ))}
    </div>
  );
}

function Fix() {
  return (
    <div className="mt-6 border border-rule bg-white rounded-md p-6 text-center">
      <p className="text-mute">
        3 suggested fixes available based on the flagged issues.
      </p>
      <Link
        to="/recommendations"
        className="mt-4 inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black"
      >
        View recommendations
      </Link>
    </div>
  );
}
