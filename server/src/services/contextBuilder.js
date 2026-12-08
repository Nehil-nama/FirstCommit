import { getFileContent } from "./githubService.js";

const STOPWORDS = new Set([
  "the","and","for","with","that","this","from","have","not","are","but","can","you",
  "should","would","could","when","what","which","there","their","will","has","was",
  "does","into","than","then","also","just","like","use","using","used","need","want",
  "issue","error","bug","fix","update","add","new","please","thanks","github","com","https",
]);

const IGNORE =
  /(^|\/)(node_modules|dist|build|\.git|vendor|coverage)\/|\.(png|jpe?g|gif|svg|ico|lock|map|woff2?|ttf|pdf|zip|min\.js)$|package-lock\.json$|yarn\.lock$/i;

function extractKeywords(text) {
  const counts = new Map();
  for (const w of text.toLowerCase().split(/[^a-z0-9_]+/)) {
    if (w.length < 3 || STOPWORDS.has(w) || /^\d+$/.test(w)) continue;
    counts.set(w, (counts.get(w) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25)
    .map(([w]) => w);
}


function extractMentionedPaths(text, files) {
  const exact = new Set(files);
  const found = new Set();
  for (const m of text.match(/[\w./-]+\.\w{1,5}/g) || []) {
    const clean = m.replace(/^\.?\//, "");
    if (exact.has(clean)) found.add(clean);
    else {
      const hit = files.find((f) => f.endsWith("/" + clean));
      if (hit) found.add(hit);
    }
  }
  return [...found];
}

function score(path, keywords) {
  const lower = path.toLowerCase();
  let s = 0;
  for (const k of keywords) if (lower.includes(k)) s += 2;
  if (/^(src|lib|app|packages)\//.test(lower)) s += 1;
  if (/\.(test|spec)\./.test(lower)) s -= 1;
  if (/\.(md|txt)$/.test(lower)) s -= 1;
  return s;
}

export async function buildContext(data, { owner, repo }, maxFiles = 5) {
  const text = [data.issue.title, data.issue.body, ...data.comments.map((c) => c.body)].join("\n");
  const candidates = data.files.filter((f) => !IGNORE.test(f));

  const mentioned = extractMentionedPaths(text, candidates);
  const keywords = extractKeywords(text);
  const ranked = candidates
    .map((p) => ({ p, s: score(p, keywords) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.p);

  const picked = [...new Set([...mentioned, ...ranked])].slice(0, maxFiles);

  const relevantFiles = (
    await Promise.all(
      picked.map(async (path) => {
        try {
          const content = await getFileContent(owner, repo, path, data.repo.defaultBranch);
          return content ? { path, content: content.slice(0, 3000) } : null;
        } catch {
          return null;
        }
      })
    )
  ).filter(Boolean);

    const candidateFiles = [...new Set([...mentioned, ...ranked])].slice(0, 60);

  return { ...data, relevantFiles, candidateFiles };
}