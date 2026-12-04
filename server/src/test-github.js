import { parseIssueUrl } from "./utils/parseIssueUrl.js";
import { fetchIssueData } from "./services/githubService.js";

const url = process.argv[2];
const data = await fetchIssueData(parseIssueUrl(url));

console.log("Title:", data.issue.title);
console.log("Labels:", data.issue.labels);
console.log("Comments:", data.comments.length);
console.log("Files in repo:", data.files.length);
console.log("Has README:", !!data.readme);
console.log("Has CONTRIBUTING:", !!data.contributing);