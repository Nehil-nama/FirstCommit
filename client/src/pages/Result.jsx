import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { explainIssue } from "../services/api.js";
import IssueInput from "../components/IssueInput.jsx";
import Loader from "../components/Loader.jsx";
import ExplanationCard from "../components/ExplanationCard.jsx";
import SaveButton from "../components/SaveButton.jsx";

export default function Result() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const url = params.get("url");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return navigate("/");
    let ignore = false;
    setLoading(true);
    setError("");
    explainIssue(url)
      .then((d) => !ignore && setData(d))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => { ignore = true; };
  }, [url, navigate]);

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
    <SaveButton issue={data.issue} />
    <ExplanationCard issue={data.issue} explanation={data.explanation} />
  </>)}
    </div>
  );
}