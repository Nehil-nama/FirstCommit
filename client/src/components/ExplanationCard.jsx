import { useEffect, useState } from "react";
import { saveChecklist } from "../services/api.js";
import StepsList from "./StepsList.jsx";
import FileList from "./FileList.jsx";
import GitWorkflow from "./GitWorkflow.jsx";
import CodeBlock from "./CodeBlock.jsx";

const badge = {
  beginner: "bg-emerald-500/20 text-emerald-300",
  intermediate: "bg-amber-500/20 text-amber-300",
  advanced: "bg-red-500/20 text-red-300",
};

const Section = ({ title, children }) => (
  <section className="space-y-3">
    <h2 className="text-lg font-semibold">{title}</h2>
    {children}
  </section>
);

const Bullets = ({ items }) => (
  <ul className="list-inside list-disc space-y-1 text-slate-300">
    {items.map((p, i) => <li key={i}>{p}</li>)}
  </ul>
);

function Checklist({ items, tracked }) {
  const [done, setDone] = useState(() => new Set(tracked?.checklist || []));
  const [error, setError] = useState("");
  const trackedId = tracked?._id;

  const persist = (id, set) => {
    setError("");
    saveChecklist(id, [...set]).catch((e) => setError(e.message));
  };

  useEffect(() => {
    if (!tracked) return;
    if (tracked.checklist?.length) {
      setDone(new Set(tracked.checklist));
    } else if (done.size) {
      persist(tracked._id, done); // keep ticks made before saving the issue
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackedId]);

  const toggle = (text) => {
    const next = new Set(done);
    if (next.has(text)) next.delete(text);
    else next.add(text);
    setDone(next);
    if (trackedId) persist(trackedId, next);
  };

  const count = items.filter((c) => done.has(c)).length;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500">
        {count} of {items.length} done
        {!tracked && " · Save this issue to keep your progress"}
      </p>
      <ul className="space-y-2">
        {items.map((c) => (
          <li key={c}>
            <label className="flex cursor-pointer items-start gap-3 text-slate-300">
              <input
                type="checkbox"
                checked={done.has(c)}
                onChange={() => toggle(c)}
                className="mt-1 h-4 w-4 shrink-0 accent-emerald-500"
              />
              <span className={done.has(c) ? "text-slate-500 line-through" : ""}>{c}</span>
            </label>
          </li>
        ))}
      </ul>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function ExplanationCard({ issue, explanation: e, tracked}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-slate-500">{issue.repo}</p>
        <a
          href={issue.url}
          target="_blank"
          rel="noreferrer"
          className="text-2xl font-bold hover:text-emerald-400"
        >
          {issue.title}
        </a>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className={`rounded-full px-3 py-1 ${badge[e.difficulty]}`}>{e.difficulty}</span>
          <span className="rounded-full bg-slate-800 px-3 py-1">{e.estimatedTime}</span>
        </div>
      </div>

      <Section title="What needs to be done">
        <p className="text-slate-300">{e.summary}</p>
      </Section>

      <Section title="Before you start">
        <Bullets items={e.prerequisites} />
        {e.setupNotes && <p className="text-slate-300">{e.setupNotes}</p>}
      </Section>

      <Section title="Files likely to change">
        <FileList files={e.likelyFiles} />
      </Section>

      <Section title="The plan">
        <StepsList steps={e.steps} />
      </Section>

      {e.howToTest?.length > 0 && (
        <Section title="How to test your change">
          <Bullets items={e.howToTest} />
        </Section>
      )}

      {e.pitfalls?.length > 0 && (
        <Section title="Common pitfalls">
          <Bullets items={e.pitfalls} />
        </Section>
      )}

      <Section title="Your git workflow, start to finish">
        <GitWorkflow issue={issue} explanation={e} />
      </Section>

      {e.prDescription && (
        <Section title="Draft pull request description">
          <CodeBlock text={e.prDescription} />
        </Section>
      )}

      <Section title="PR checklist">
        <Checklist items={e.prChecklist} tracked={tracked} />
      </Section>
    </div>
  );
}