export default function FileList({ files }) {
  if (!files.length) {
    return <p className="text-sm text-slate-500">No specific files identified.</p>;
  }
  return (
    <ul className="space-y-2">
      {files.map((f) => (
        <li key={f.path} className="rounded-lg border border-slate-800 bg-slate-900 p-3">
          <code className="text-sm text-emerald-300">{f.path}</code>
          <p className="mt-1 text-sm text-slate-400">{f.reason}</p>
        </li>
      ))}
    </ul>
  );
}