import { useEffect, useState } from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";
import FindIssues from "./pages/FindIssues.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import Loader from "./components/Loader.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user ? children : <Navigate to="/login" replace />;
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 whitespace-nowrap text-lg font-semibold">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-emerald-400"
      >
        <path d="M12 2v6M12 16v6" />
        <circle cx="12" cy="12" r="4" />
      </svg>
      <span>
        First<span className="text-emerald-400">Commit</span>
      </span>
    </Link>
  );
}

const navLink = "whitespace-nowrap text-sm text-slate-400 hover:text-emerald-400";
const mobileLink = "block rounded-lg px-3 py-2.5 text-slate-300 hover:bg-slate-900";

export default function App() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-4 sm:px-6">
          <Logo />

          {/* desktop nav */}
          <div className="ml-auto hidden items-center gap-5 md:flex">
            <Link to="/find" className={navLink}>Find issues</Link>
            {user ? (
              <>
                <Link to="/dashboard" className={navLink}>My issues</Link>
                <button onClick={logout} className="whitespace-nowrap text-sm text-slate-500 hover:text-red-400">
                  Log out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="whitespace-nowrap rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Log in
              </Link>
            )}
            <ThemeToggle />
          </div>

          {/* mobile controls */}
          <div className="ml-auto flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="rounded-full border border-slate-800 p-2 text-slate-400 hover:text-emerald-400"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* mobile dropdown */}
        {open && (
          <nav className="border-t border-slate-800 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              <Link to="/find" className={mobileLink}>Find issues</Link>
              {user ? (
                <>
                  <Link to="/dashboard" className={mobileLink}>My issues</Link>
                  <button onClick={logout} className={`${mobileLink} text-left text-red-400`}>
                    Log out
                  </button>
                </>
              ) : (
                <Link to="/login" className={mobileLink}>Log in</Link>
              )}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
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