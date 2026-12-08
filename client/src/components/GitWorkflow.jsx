import CodeBlock from "./CodeBlock.jsx";

export default function GitWorkflow({ issue, explanation }) {
  const [owner, repo] = issue.repo.split("/");
  const number = issue.url.match(/\/issues\/(\d+)/)?.[1] || "";
  const branch = explanation.branchName || `fix-issue-${number}`;
  const message = explanation.commitMessage || `Fix #${number}`;

  const steps = [
    {
      title: "Fork the repository",
      text: "A fork is your own copy on GitHub, where you're allowed to make changes.",
      link: { href: `https://github.com/${owner}/${repo}/fork`, label: "Open the fork page" },
    },
    {
      title: "Clone your fork",
      text: "Replace YOUR_USERNAME with your GitHub username.",
      code: `git clone https://github.com/YOUR_USERNAME/${repo}.git\ncd ${repo}`,
    },
    {
      title: "Connect the original repo",
      text: "This lets you pull in new changes from the maintainers later.",
      code: `git remote add upstream https://github.com/${owner}/${repo}.git`,
    },
    {
      title: "Create a branch",
      text: "Never work on main. A branch keeps your change separate.",
      code: `git checkout -b ${branch}`,
    },
    {
      title: "Make the change",
      text: "Follow the steps in the plan above, then run the project and test it.",
    },
    {
      title: "Commit your work",
      text: "Check the project's CONTRIBUTING guide for any required commit format.",
      code: `git add .\ngit commit -m "${message.replace(/"/g, '\\"')}"`,
    },
    {
      title: "Push your branch",
      text: "This uploads your branch to your fork.",
      code: `git push origin ${branch}`,
    },
    {
      title: "Open a pull request",
      text: `On your fork's GitHub page, click "Compare & pull request". Include "Closes #${number}" in the description so the issue links to your PR.`,
      link: { href: `https://github.com/${owner}/${repo}/pulls`, label: "Open the pull requests page" },
    },
  ];

  return (
    <ol className="space-y-3">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-lg border border-slate-800 bg-slate-900 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-bold text-slate-950">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1 space-y-2">
            <p className="font-semibold">{s.title}</p>
            <p className="text-sm text-slate-400">{s.text}</p>
            {s.code && <CodeBlock text={s.code} />}
            {s.link && (
              <a
                href={s.link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm text-emerald-400 hover:underline"
              >
                {s.link.label} ↗
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}