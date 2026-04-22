import { useState } from "react";
import { Link } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold">Upload data sets and software models</h1>
      <p className="mt-2 text-mute">
        Drop your decision CSV below. Optionally attach a model file so we can inspect it
        directly, not just its outputs.
      </p>

      <div className="mt-8 space-y-5">
        <DropZone
          label="Decision data (CSV)"
          hint="Must include applicant_id, a protected attribute, and the model's decision."
          accepted=".csv"
          value={file}
          onPick={(name) => setFile(name)}
        />
        <DropZone
          label="Software model (optional)"
          hint=".pkl, .onnx, or .joblib. Or paste a prediction-API endpoint."
          accepted=".pkl,.onnx,.joblib"
          value={model}
          onPick={(name) => setModel(name)}
        />

        <div className="flex items-center justify-between pt-4">
          <a className="text-sm text-mute underline" href="#">
            Download sample CSV
          </a>
          <Link
            to="/mapping"
            className="inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
}

type DropProps = {
  label: string;
  hint: string;
  accepted: string;
  value: string | null;
  onPick: (name: string) => void;
};

function DropZone({ label, hint, accepted, value, onPick }: DropProps) {
  return (
    <label className="block border border-dashed border-rule rounded-md bg-white p-6 cursor-pointer hover:border-ink">
      <div className="flex items-baseline justify-between">
        <div className="font-medium">{label}</div>
        <div className="text-xs text-mute">{accepted}</div>
      </div>
      <p className="mt-1 text-sm text-mute">{hint}</p>
      <div className="mt-4 border border-rule bg-paper rounded-sm h-24 flex items-center justify-center text-sm text-mute">
        {value ? (
          <span className="text-ink">{value}</span>
        ) : (
          <span>Drag and drop, or click to select</span>
        )}
      </div>
      <input
        type="file"
        accept={accepted}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f.name);
        }}
      />
    </label>
  );
}
