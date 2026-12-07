import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";
import FindIssues from "./pages/FindIssues.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-4xl items-center px-4 py-4">
          <Link to="/" className="text-xl font-bold">
            First<span className="text-emerald-400">Commit</span>
          </Link>
          <Link to="/find" className="ml-auto text-sm text-slate-400 hover:text-emerald-400">
            Find issues
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
          <Route path="/find" element={<FindIssues />} />
        </Routes>
      </main>
    </div>
  );
}