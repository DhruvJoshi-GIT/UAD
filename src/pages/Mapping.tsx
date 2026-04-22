import { Link } from "react-router-dom";
import { MOCK_COLUMNS } from "../mockData";

export default function Mapping() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold">Map your columns</h1>
      <p className="mt-2 text-mute">
        Tell us which column in your file plays which role. This lets the audit engine
        compute the right fairness metrics.
      </p>

      <div className="mt-8 space-y-5">
        <Field
          label="Prediction column"
          hint="The column that contains the model's predicted decision."
          options={MOCK_COLUMNS}
          defaultValue="predicted_outcome"
        />
        <Field
          label="Ground truth column (optional)"
          hint="Enables false-negative-rate analysis."
          options={["(none)", ...MOCK_COLUMNS]}
          defaultValue="actual_outcome"
        />
        <Field
          label="Protected attributes"
          hint="Hold Cmd/Ctrl to select multiple."
          options={MOCK_COLUMNS}
          defaultValue="gender"
          multiple
        />
        <Field
          label="Risk score / probability (optional)"
          hint="Enables calibration checks."
          options={["(none)", ...MOCK_COLUMNS]}
          defaultValue="risk_score"
        />

        <div className="flex items-center justify-between pt-4">
          <Link to="/upload" className="text-sm text-mute underline">
            Back
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black"
          >
            Run audit
          </Link>
        </div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  hint: string;
  options: string[];
  defaultValue: string;
  multiple?: boolean;
};

function Field({ label, hint, options, defaultValue, multiple }: FieldProps) {
  return (
    <div className="border border-rule bg-white rounded-md p-5">
      <div className="flex items-baseline justify-between">
        <div className="font-medium">{label}</div>
        <div className="text-xs text-mute">{hint}</div>
      </div>
      <select
        multiple={multiple}
        defaultValue={defaultValue}
        className="mt-3 w-full border border-rule bg-paper rounded-sm px-3 py-2 text-sm"
        size={multiple ? 5 : undefined}
      >
        {options.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
