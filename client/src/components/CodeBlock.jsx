import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="relative rounded-lg border border-slate-800 bg-slate-900">
      <pre className="overflow-x-auto p-3 pr-12 font-mono text-sm text-emerald-300">
        {text}
      </pre>
      <button
        onClick={copy}
        aria-label="Copy"
        className="absolute right-2 top-2 rounded-md p-1.5 text-slate-500 hover:text-emerald-400"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
}