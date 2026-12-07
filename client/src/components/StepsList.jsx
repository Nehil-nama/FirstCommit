export default function StepsList({ steps }) {
  return (
    <ol className="space-y-3">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-4 rounded-lg border border-slate-800 bg-slate-900 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-bold text-slate-950">
            {i + 1}
          </span>
          <div>
            <p className="font-semibold">{s.title}</p>
            <p className="mt-1 text-sm text-slate-400">{s.details}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}