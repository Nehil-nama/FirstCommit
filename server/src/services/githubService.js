import { Octokit } from "octokit";
import { env } from "../config/env.js";

const octokit = new Octokit({ auth: env.GITHUB_TOKEN });

const decode = (b64) => Buffer.from(b64, "base64").toString("utf-8");

async function getFileOrNull(owner, repo, path) {
  try {
    const { data } = await octokit.rest.repos.getContent({ owner, repo, path });
    return decode(data.content);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

export async function fetchIssueData({ owner, repo, issueNumber }) {
  const [issueRes, commentsRes, repoRes] = await Promise.all([
    octokit.rest.issues.get({ owner, repo, issue_number: issueNumber }),
    octokit.rest.issues.listComments({
      owner,
      repo,
      issue_number: issueNumber,
      per_page: 20,
    }),
    octokit.rest.repos.get({ owner, repo }),
  ]);

  const issue = issueRes.data;
  const defaultBranch = repoRes.data.default_branch;

  const [readme, contributing, treeRes] = await Promise.all([
    getFileOrNull(owner, repo, "README.md"),
    getFileOrNull(owner, repo, "CONTRIBUTING.md"),
    octokit.rest.git.getTree({
      owner,
      repo,
      tree_sha: defaultBranch,
      recursive: "true",
    }),
  ]);

  const files = treeRes.data.tree
    .filter((item) => item.type === "blob")
    .map((item) => item.path);

  return {
    issue: {
      title: issue.title,
      body: issue.body || "",
      labels: issue.labels.map((l) => (typeof l === "string" ? l : l.name)),
      state: issue.state,
      url: issue.html_url,
    },
    comments: commentsRes.data.map((c) => ({
      author: c.user.login,
      body: c.body,
    })),
    repo: {
      fullName: repoRes.data.full_name,
      description: repoRes.data.description,
      language: repoRes.data.language,
      defaultBranch,
    },
    readme,
    contributing,
    files,
  };
}

export async function getFileContent(owner, repo, path, ref) {
  try {
    const { data } = await octokit.rest.repos.getContent({ owner, repo, path, ref });
    if (Array.isArray(data) || !data.content || data.size > 100000) return null;
    return decode(data.content);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

export async function searchGoodFirstIssues({ language, page = 1, perPage = 20 }) {
  const parts = ['label:"good first issue"', "state:open", "is:issue", "no:assignee"];
  if (language) parts.push(`language:"${language}"`);

  const { data } = await octokit.rest.search.issuesAndPullRequests({
    q: parts.join(" "),
    sort: "updated",
    order: "desc",
    per_page: perPage,
    page,
  });

  return data.items.map((i) => ({
    title: i.title,
    url: i.html_url,
    repo: i.repository_url.replace("https://api.github.com/repos/", ""),
    labels: i.labels.map((l) => (typeof l === "string" ? l : l.name)),
    comments: i.comments,
    bodyLength: (i.body || "").length,
    updatedAt: i.updated_at,
  }));
}