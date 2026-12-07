import { useNavigate } from "react-router-dom";
import IssueInput from "../components/IssueInput.jsx";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 py-10 text-center">
      <h1 className="text-4xl font-bold">Make your first open source contribution</h1>
      <p className="text-slate-400">
        Paste a GitHub issue link and get a beginner-friendly plan.
      </p>
      <div className="mx-auto max-w-2xl text-left">
        <IssueInput onSubmit={(url) => navigate(`/result?url=${encodeURIComponent(url)}`)} />
      </div>
    </div>
  );
}