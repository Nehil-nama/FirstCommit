import Explanation from "../models/Explanation.js";
import { parseIssueUrl } from "../utils/parseIssueUrl.js";
import { fetchIssueData } from "../services/githubService.js";
import { explainIssue } from "../services/llmService.js";
import { buildContext } from "../services/contextBuilder.js";

export async function explain(req, res, next) {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "url is required" });

    const parsed = parseIssueUrl(url);
    const key = `${parsed.owner}/${parsed.repo}#${parsed.issueNumber}`.toLowerCase();

    const cached = await Explanation.findOne({ key });
    if (cached) {
      return res.json({ cached: true, issue: cached.issue, explanation: cached.result });
    }

    const data = await buildContext(await fetchIssueData(parsed), parsed);
    const result = await explainIssue(data);

    const issue = {
      title: data.issue.title,
      url: data.issue.url,
      labels: data.issue.labels,
      repo: data.repo.fullName,
    };

    await Explanation.create({ key, issue, result });

    res.json({ cached: false, issue, explanation: result });
  } catch (err) {
    next(err);
  }
}