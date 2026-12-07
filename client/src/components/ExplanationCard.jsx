import StepsList from "./StepsList.jsx";
import FileList from "./FileList.jsx";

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

export default function ExplanationCard({ issue, explanation: e }) {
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

      <Section title="Prerequisites">
        <ul className="list-inside list-disc text-slate-300">
          {e.prerequisites.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </Section>

      <Section title="Files likely to change">
        <FileList files={e.likelyFiles} />
      </Section>

      <Section title="Steps">
        <StepsList steps={e.steps} />
      </Section>

      <Section title="Setup">
        <p className="text-slate-300">{e.setupNotes}</p>
      </Section>

      <Section title="PR checklist">
        <ul className="space-y-2 text-slate-300">
          {e.prChecklist.map((c, i) => (
            <li key={i} className="flex gap-2"><span>☐</span>{c}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}