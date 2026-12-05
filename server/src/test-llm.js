import { parseIssueUrl } from "./utils/parseIssueUrl.js";
import { fetchIssueData } from "./services/githubService.js";
import { explainIssue } from "./services/llmService.js";

const url = process.argv[2];
const data = await fetchIssueData(parseIssueUrl(url));
const result = await explainIssue(data);

console.log(JSON.stringify(result, null, 2));