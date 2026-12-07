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
      <div className="flex flex-col gap-3 sm:flex-row">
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
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </form>
  );
}