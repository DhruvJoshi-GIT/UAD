import { Link } from "react-router-dom";
import ActionCard from "../components/ActionCard";
import { MOCK_RECOMMENDATIONS } from "../mockData";

export default function Recommendations() {
  return (
    <div>
      <header>
        <h1 className="text-2xl font-semibold">Recommendations</h1>
        <p className="mt-1 text-mute">
          Pick an action. You can apply it and re-audit in one click.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {MOCK_RECOMMENDATIONS.map((r) => (
          <ActionCard key={r.id} {...r} />
        ))}
      </div>

      <div className="mt-10 flex justify-between">
        <Link to="/dashboard" className="text-sm text-mute underline">
          Back to dashboard
        </Link>
        <Link
          to="/summary"
          className="inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black"
        >
          Continue to summary
        </Link>
      </div>
    </div>
  );
}
