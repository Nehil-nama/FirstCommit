import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="space-y-4 py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-slate-400">That page doesn't exist.</p>
      <Link to="/" className="text-emerald-400">Go home</Link>
    </div>
  );
}