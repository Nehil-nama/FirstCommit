import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const input =
  "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-emerald-400";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">{isRegister ? "Create account" : "Log in"}</h1>
      {isRegister && (
        <input className={input} placeholder="Name" value={form.name} onChange={set("name")} />
      )}
      <input className={input} type="email" placeholder="Email" value={form.email} onChange={set("email")} />
      <input
        className={input}
        type="password"
        placeholder="Password (8+ characters)"
        value={form.password}
        onChange={set("password")}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button
        disabled={busy}
        className="w-full rounded-lg bg-emerald-500 py-3 font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
      >
        {busy ? "Please wait..." : isRegister ? "Sign up" : "Log in"}
      </button>
      <p className="text-center text-sm text-slate-400">
        {isRegister ? "Already have an account? " : "New here? "}
        <Link to={isRegister ? "/login" : "/register"} className="text-emerald-400">
          {isRegister ? "Log in" : "Create one"}
        </Link>
      </p>
    </form>
  );
}