import { useState } from "react";

const ISSUE_URL = /^https:\/\/github\.com\/[^/]+\/[^/]+\/issues\/\d+/;

export default function IssueInput({ onSubmit, initial = "" }) {
  const [url, setUrl] = useState(initial);
  const [error, setError] = useState("");

  const handle = (e) => {
    e.preventDefault();
    const value = url.trim();
    if (!ISSUE_URL.test(value)) {
      setError("Paste a link like https://github.com/owner/repo/issues/123");
      return;
    }
    setError("");
    onSubmit(value);
  };

  return (
    <form onSubmit={handle} className="space-y-2">
      <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 p-1.5 pl-5 focus-within:border-emerald-400">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a GitHub issue link"
          className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="rounded-full bg-emerald-500 px-6 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Explain
        </button>
      </div>
      {error && <p className="pl-5 text-sm text-red-400">{error}</p>}
    </form>
  );
}