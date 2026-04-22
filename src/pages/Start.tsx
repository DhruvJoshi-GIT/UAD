import { Link } from "react-router-dom";

export default function Start() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Start an audit</h1>
      <p className="mt-2 text-mute">
        Choose how you want to begin. No account required for the demo.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          to="/upload"
          className="border border-rule bg-white p-6 rounded-md hover:border-ink"
        >
          <div className="font-medium">Upload my own data</div>
          <p className="mt-2 text-sm text-mute">
            Bring a CSV of decisions. Optionally attach a model file or prediction schema.
          </p>
        </Link>
        <Link
          to="/dashboard"
          className="border border-rule bg-white p-6 rounded-md hover:border-ink"
        >
          <div className="font-medium">Use demo dataset</div>
          <p className="mt-2 text-sm text-mute">
            Jump straight into a pre-loaded loan-approval example with visible bias.
          </p>
        </Link>
      </div>
    </div>
  );
}
