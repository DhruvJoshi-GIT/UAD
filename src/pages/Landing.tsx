import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-semibold tracking-tight">
        Measure, flag, and fix harmful bias before it impacts real people.
      </h1>
      <p className="mt-5 text-mute text-lg">
        Automated systems increasingly make high-stakes decisions — hiring, lending,
        healthcare. If those systems learn from biased history, they scale unfairness.
        Unbiased AI Decision inspects your data sets and software models so you can find
        hidden discrimination before it reaches real applicants.
      </p>

      <div className="mt-8 flex gap-3">
        <Link
          to="/start"
          className="inline-flex items-center h-11 px-5 bg-ink text-white text-sm font-medium hover:bg-black"
        >
          Start audit
        </Link>
        <Link
          to="/dashboard"
          className="inline-flex items-center h-11 px-5 border border-ink text-sm font-medium hover:bg-ink hover:text-white"
        >
          Try demo
        </Link>
      </div>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            step: "01",
            title: "Upload",
            body: "Bring a CSV of decisions and predictions, or connect a model output file.",
          },
          {
            step: "02",
            title: "Audit",
            body: "We compute fairness metrics across protected groups and surface the hidden disparities.",
          },
          {
            step: "03",
            title: "Fix",
            body: "Get plain-language recommendations and a stakeholder-ready audit summary.",
          },
        ].map((x) => (
          <div key={x.step} className="border border-rule bg-white p-5 rounded-md">
            <div className="text-xs text-mute tracking-wide">{x.step}</div>
            <div className="mt-2 font-medium">{x.title}</div>
            <p className="mt-2 text-sm text-mute">{x.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
