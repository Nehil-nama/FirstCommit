import { useState } from "react";

export default function IssueInput({ onSubmit, initial = "" }) {
  const [url, setUrl] = useState(initial);

  const handle = (e) => {
    e.preventDefault();
    if (url.trim()) onSubmit(url.trim());
  };

  return (
    <form onSubmit={handle} className="flex flex-col gap-3 sm:flex-row">
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://github.com/owner/repo/issues/123"
        className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-emerald-400"
      />
      <button
        type="submit"
        className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Explain
      </button>
    </form>
  );
}