import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { explainIssue, lookupTracked } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import IssueInput from "../components/IssueInput.jsx";
import Loader from "../components/Loader.jsx";
import ExplanationCard from "../components/ExplanationCard.jsx";
import SaveButton from "../components/SaveButton.jsx";

export default function Result() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const url = params.get("url");
  const [data, setData] = useState(null);
  const [tracked, setTracked] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return navigate("/");
    let ignore = false;
    setLoading(true);
    setError("");
    setData(null);
    explainIssue(url)
      .then((d) => !ignore && setData(d))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => { ignore = true; };
  }, [url, navigate]);

  useEffect(() => {
    setTracked(null);
    if (!user || !data?.issue?.url) return;
    let ignore = false;
    lookupTracked(data.issue.url)
      .then((d) => !ignore && setTracked(d.item))
      .catch(() => {});
    return () => { ignore = true; };
  }, [user, data]);

  return (
    <div className="space-y-8">
      <IssueInput
        initial={url || ""}
        onSubmit={(u) => navigate(`/result?url=${encodeURIComponent(u)}`)}
      />
      {loading && <Loader />}
      {error && (
        <p className="rounded-lg border border-red-900 bg-red-950 p-4 text-red-300">{error}</p>
      )}
      {data && !loading && (
        <>
          <SaveButton issue={data.issue} tracked={tracked} onSaved={setTracked} />
          <ExplanationCard
            issue={data.issue}
            explanation={data.explanation}
            tracked={tracked}
          />
        </>
      )}
    </div>
  );
}