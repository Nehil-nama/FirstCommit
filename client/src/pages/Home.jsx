import { Link, useNavigate } from "react-router-dom";
import {
  CircleDot,
  Sparkles,
  ClipboardList,
  MessageSquareText,
  Sprout,
} from "lucide-react";
import IssueInput from "../components/IssueInput.jsx";

const features = [
  { icon: ClipboardList, title: "Paste an issue", text: "Any public repo." },
  { icon: MessageSquareText, title: "Plain explanation", text: "No jargon." },
  { icon: Sprout, title: "Find easy issues", text: "Good first issues.", to: "/find" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-12">
      <section className="space-y-6 text-center">
        <span className="inline-block rounded-full border border-emerald-500/50 px-4 py-1 font-mono text-sm text-emerald-400">
          open source, made less scary
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Understand any GitHub issue.
          <br />
          Make your first commit.
        </h1>
        <p className="mx-auto max-w-xl text-slate-400">
          Paste an issue link and get a plain-English plan: what's broken, where
          to look, and what to change.
        </p>
        <div className="mx-auto max-w-2xl text-left">
          <IssueInput
            onSubmit={(url) => navigate(`/result?url=${encodeURIComponent(url)}`)}
          />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="flex items-center gap-2 text-sm text-slate-400">
            <CircleDot size={16} className="text-emerald-400" /> Issue #1423
          </p>
          <p className="mt-4 font-mono text-sm leading-7">
            Navbar overlaps hero on mobile widths below 400px. Possible z-index
            or flex-wrap problem in Header.jsx
          </p>
          <div className="mt-4 flex gap-2 text-sm">
            <span className="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-3 py-1 text-emerald-400">
              good first issue
            </span>
            <span className="rounded-full border border-slate-700 px-3 py-1 text-slate-400">
              css
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-6">
          <p className="flex items-center gap-2 text-sm text-emerald-400">
            <Sparkles size={16} /> In plain words
          </p>
          <p className="mt-4">
            On small phones the menu sits on top of the hero text. You'll fix
            the layout in one file.
          </p>
          <ol className="mt-4 space-y-1 text-sm text-slate-300">
            <li><span className="mr-2 text-emerald-400">1</span>Open <code className="font-mono">src/Header.jsx</code></li>
            <li><span className="mr-2 text-emerald-400">2</span>Add <code className="font-mono">flex-wrap</code> to the nav</li>
            <li><span className="mr-2 text-emerald-400">3</span>Test at 375px, then commit</li>
          </ol>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text, to }) => {
          const Wrapper = to ? Link : "div";
          return (
            <Wrapper
              key={title}
              {...(to ? { to } : {})}
              className="block rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/50"
            >
              <Icon size={22} className="text-emerald-400" />
              <p className="mt-4 font-semibold">{title}</p>
              <p className="text-sm text-slate-400">{text}</p>
            </Wrapper>
          );
        })}
      </section>
    </div>
  );
}