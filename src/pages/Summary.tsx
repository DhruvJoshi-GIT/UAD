import { Link } from "react-router-dom";

export default function Summary() {
  return (
    <div className="max-w-4xl">
      <header>
        <h1 className="text-2xl font-semibold">Audit summary</h1>
        <p className="mt-1 text-mute">
          Share this with a stakeholder. Numbers reflect the current dataset snapshot.
        </p>
      </header>

      <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-rule bg-white rounded-md p-5">
          <div className="text-xs uppercase tracking-wide text-mute">Original dataset</div>
          <div className="text-3xl font-semibold mt-2 text-bad">58 / 100</div>
          <ul className="mt-3 text-sm space-y-1 text-mute">
            <li>Demographic parity gap: 0.21</li>
            <li>Disparate impact ratio: 0.66</li>
            <li>FNR difference: 0.14</li>
          </ul>
        </div>
        <div className="border border-rule bg-white rounded-md p-5">
          <div className="text-xs uppercase tracking-wide text-mute">
            After recommendations
          </div>
          <div className="text-3xl font-semibold mt-2 text-good">82 / 100</div>
          <ul className="mt-3 text-sm space-y-1 text-mute">
            <li>Demographic parity gap: 0.05</li>
            <li>Disparate impact ratio: 0.91</li>
            <li>FNR difference: 0.04</li>
          </ul>
        </div>
      </section>

      <section className="mt-6 border border-rule bg-white rounded-md p-5">
        <div className="text-xs uppercase tracking-wide text-mute">Top risks</div>
        <ul className="mt-2 text-sm list-disc list-inside space-y-1">
          <li>Approval-rate disparity between gender groups</li>
          <li>High false-negative rate for Group B</li>
          <li>'region' feature acting as a proxy for protected attribute</li>
        </ul>
      </section>

      <section className="mt-5 border border-rule bg-white rounded-md p-5">
        <div className="text-xs uppercase tracking-wide text-mute">Top fixes applied</div>
        <ul className="mt-2 text-sm list-disc list-inside space-y-1">
          <li>Training-data reweighting</li>
          <li>Threshold adjustment for balanced FNR</li>
          <li>'region' constrained during scoring</li>
        </ul>
      </section>

      <div className="mt-8 flex gap-3">
        <button className="inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black">
          Export PDF
        </button>
        <button className="inline-flex items-center h-11 px-5 border border-ink text-sm font-medium hover:bg-ink hover:text-white">
          Copy summary link
        </button>
        <Link
          to="/"
          className="ml-auto inline-flex items-center h-11 px-5 text-sm text-mute underline"
        >
          Start new audit
        </Link>
      </div>
    </div>
  );
}
