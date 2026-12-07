import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";
import FindIssues from "./pages/FindIssues.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Loader from "./components/Loader.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import NotFound from "./pages/NotFound.jsx";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-4xl items-center gap-5 px-4 py-4">
          <Link to="/" className="text-xl font-bold">
            First<span className="text-emerald-400">Commit</span>
          </Link>
          <Link to="/find" className="ml-auto text-sm text-slate-400 hover:text-emerald-400">
            Find issues
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm text-slate-400 hover:text-emerald-400">
                My issues
              </Link>
              <button onClick={logout} className="text-sm text-slate-500 hover:text-red-400">
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="text-sm text-slate-400 hover:text-emerald-400">
              Log in
            </Link>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
          <Route path="/find" element={<FindIssues />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}