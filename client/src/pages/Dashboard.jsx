import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getTracked, updateTracked, deleteTracked } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "../components/Loader.jsx";

const STATUSES = [
  { value: "saved", label: "Saved" },
  { value: "in_progress", label: "In progress" },
  { value: "pr_opened", label: "PR opened" },
  { value: "merged", label: "Merged" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTracked()
      .then((d) => setItems(d.items))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const changeStatus = async (id, status) => {
    try {
      const { item } = await updateTracked(id, status);
      setItems((prev) => prev.map((i) => (i._id === id ? item : i)));
    } catch (e) {
      setError(e.message);
    }
  };

  const remove = async (id) => {
    try {
      await deleteTracked(id);
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  const count = (s) => items.filter((i) => i.status === s).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{user?.name}'s issues</h1>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATUSES.map((s) => (
          <div key={s.value} className="rounded-lg border border-slate-800 bg-slate-900 p-3 text-center">
            <p className="text-2xl font-bold text-emerald-400">{count(s.value)}</p>
            <p className="text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {loading && <Loader />}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && items.length === 0 && (
        <p className="text-slate-400">
          Nothing saved yet. <Link to="/find" className="text-emerald-400">Find an issue</Link> to get started.
        </p>
      )}

      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i._id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-500">{i.repo}</p>
            <p className="font-semibold">{i.title}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <select
                value={i.status}
                onChange={(e) => changeStatus(i._id, e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <button
                onClick={() => navigate(`/result?url=${encodeURIComponent(i.url)}`)}
                className="rounded-lg bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400"
              >
                View plan
              </button>
              <a href={i.url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400">
                GitHub ↗
              </a>
              <button onClick={() => remove(i._id)} className="ml-auto text-slate-500 hover:text-red-400">
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}