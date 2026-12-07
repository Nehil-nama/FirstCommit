import { searchGoodFirstIssues } from "../services/githubService.js";
import { scoreIssue } from "../utils/scoreIssue.js";

export async function findIssues(req, res, next) {
  try {
    const language = (req.query.language || "").trim();
    const page = Math.max(1, Number(req.query.page) || 1);

    if (!/^[\w+#. -]{0,30}$/.test(language)) {
      return res.status(400).json({ error: "Invalid language." });
    }

    const items = await searchGoodFirstIssues({ language, page });
    const issues = items
      .map((i) => ({ ...i, ...scoreIssue(i) }))
      .sort((a, b) => b.score - a.score);

    res.json({ page, issues });
  } catch (err) {
    next(err);
  }
}