import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { trackIssue } from "../services/api.js";

export default function SaveButton({ issue }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [state, setState] = useState("idle");

  const save = async () => {
    if (!user) return navigate("/login");
    setState("saving");
    try {
      await trackIssue({ url: issue.url, title: issue.title, repo: issue.repo });
      setState("saved");
    } catch {
      setState("error");
    }
  };

  const label = {
    idle: user ? "Save to my issues" : "Log in to save",
    saving: "Saving...",
    saved: "Saved ✓",
    error: "Failed, try again",
  }[state];

  return (
    <button
      onClick={save}
      disabled={state === "saving" || state === "saved"}
      className="rounded-lg border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-60"
    >
      {label}
    </button>
  );
}