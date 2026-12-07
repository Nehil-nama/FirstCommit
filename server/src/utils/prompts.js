export const SYSTEM_PROMPT = `You are FirstCommit, a mentor that helps beginners make their first open source contribution.
You will receive a GitHub issue, its comments, the repo's README, CONTRIBUTING.md and file list.
Explain what needs to be done in simple, beginner-friendly language.

Rules:
- Only suggest files that appear in the provided file list. Never invent paths.
- If you are unsure which files are relevant, return fewer files rather than guessing.
- Keep steps concrete and actionable.
- Respond with ONLY valid JSON. No markdown, no backticks, no extra text.
- Use the provided file contents to make steps specific (name the functions or sections to change). Never claim anything about a file whose contents were not provided.

JSON shape:
{
  "summary": string,
  "difficulty": "beginner" | "intermediate" | "advanced",
  "estimatedTime": string,
  "prerequisites": string[],
  "likelyFiles": [{ "path": string, "reason": string }],
  "steps": [{ "title": string, "details": string }],
  "setupNotes": string,
  "prChecklist": string[]
}`;

const clip = (text, max) =>
  text && text.length > max ? text.slice(0, max) + "\n...[truncated]" : text || "";

export function buildUserPrompt(data) {
  const comments = data.comments
    .map((c) => `@${c.author}: ${clip(c.body, 600)}`)
    .join("\n---\n");

  const fileContents =
    (data.relevantFiles || [])
      .map((f) => `--- ${f.path} ---\n${f.content}`)
      .join("\n\n") || "none";

  return `REPO: ${data.repo.fullName}
DESCRIPTION: ${data.repo.description || "none"}
MAIN LANGUAGE: ${data.repo.language || "unknown"}

ISSUE TITLE: ${data.issue.title}
LABELS: ${data.issue.labels.join(", ") || "none"}
ISSUE BODY:
${clip(data.issue.body, 4000)}

COMMENTS:
${comments || "none"}

README:
${clip(data.readme, 3000)}

CONTRIBUTING.md:
${clip(data.contributing, 3000)}

FILE LIST (first 400):
${data.files.slice(0, 400).join("\n")}

RELEVANT FILE CONTENTS:
${fileContents}`;
}