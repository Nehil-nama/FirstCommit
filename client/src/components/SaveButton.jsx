import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { trackIssue } from "../services/api.js";

export default function SaveButton({ issue, tracked, onSaved }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [state, setState] = useState("idle");

  if (tracked) {
    return (
      <span className="inline-block rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
        Saved ✓ Your progress is saved automatically
      </span>
    );
  }

  const save = async () => {
    if (!user) return navigate("/login");
    setState("saving");
    try {
      const { item } = await trackIssue({
        url: issue.url,
        title: issue.title,
        repo: issue.repo,
      });
      onSaved?.(item);
      setState("idle");
    } catch {
      setState("error");
    }
  };

  const label = {
    idle: user ? "Save to my issues" : "Log in to save",
    saving: "Saving...",
    error: "Failed, try again",
  }[state];

  return (
    <button
      onClick={save}
      disabled={state === "saving"}
      className="rounded-lg border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-60"
    >
      {label}
    </button>
  );
}