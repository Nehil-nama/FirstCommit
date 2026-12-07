import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { findIssues } from "../services/api.js";
import Loader from "../components/Loader.jsx";

const LANGUAGES = [
  "JavaScript", "TypeScript", "Python", "Java", "Go",
  "Rust", "C++", "C#", "PHP", "Ruby",
];

const fitStyle = {
  great: "bg-emerald-500/20 text-emerald-300",
  good: "bg-sky-500/20 text-sky-300",
  okay: "bg-slate-700 text-slate-300",
};

export default function FindIssues() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("JavaScript");
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    findIssues(language)
      .then((d) => !ignore && setIssues(d.issues))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => { ignore = true; };
  }, [language]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Find a good first issue</h1>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
        >
          {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      {loading && <Loader />}
      {error && (
        <p className="rounded-lg border border-red-900 bg-red-950 p-4 text-red-300">{error}</p>
      )}

      {!loading && !error && issues.length === 0 && (
        <p className="text-slate-400">No issues found for this language.</p>
      )}

      <ul className="space-y-3">
        {issues.map((i) => (
          <li key={i.url} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-500">{i.repo}</p>
            <p className="font-semibold">{i.title}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className={`rounded-full px-3 py-1 ${fitStyle[i.fit]}`}>
                {i.fit} fit · {i.score}
              </span>
              <span className="text-slate-500">{i.comments} comments</span>
              <button
                onClick={() => navigate(`/result?url=${encodeURIComponent(i.url)}`)}
                className="ml-auto rounded-lg bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Explain
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}