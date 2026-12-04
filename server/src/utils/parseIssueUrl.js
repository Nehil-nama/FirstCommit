export function parseIssueUrl(url) {
  const match = url.match(
    /github\.com\/([^/]+)\/([^/]+)\/issues\/(\d+)/
  );
  if (!match) throw new Error("Invalid GitHub issue URL");
  return { owner: match[1], repo: match[2], issueNumber: Number(match[3]) };
}