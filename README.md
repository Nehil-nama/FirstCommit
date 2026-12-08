# FirstCommit

> Understand any GitHub issue. Make your first open source commit.

FirstCommit turns a confusing GitHub issue into a beginner-friendly plan. Paste an issue link and get a plain-English summary, the files likely to change, step-by-step instructions, and a PR checklist.

**Live demo:** [first-commit-two-sigma.vercel.app](https://first-commit-two-sigma.vercel.app)

![Home](docs/home-dark.png#gh-dark-mode-only)
![Home](docs/home-light.png#gh-light-mode-only)

## Features

- **Issue explainer:** summary, difficulty, estimated time, prerequisites and a step-by-step plan
- **Repo-aware:** finds the most relevant files in the repo and reads their contents, so steps are specific instead of generic
- **Hallucination guard:** file paths suggested by the AI are validated against the repo's real file tree
- **Issue finder:** browse open `good first issue` issues by language, ranked by a beginner-fit score
- **Progress tracker:** save issues and track them from saved to in progress, PR opened and merged
- **Complete git workflow:** fork, clone, branch, commit, push and PR commands generated with the real repo name and copy buttons
- **Testing guide, pitfalls and a draft PR description** for every issue
- **Saved PR checklist:** progress is stored per issue, so it follows you across devices
- **Mobile-friendly** layout with a responsive menu
- **Auth:** email and password with JWT
- **Dark and light themes**
- **Caching, rate limiting and retry with a fallback model** for AI overload

## Screenshots

Available in both dark and light themes.

| Dark | Light |
|---|---|
| ![Home dark](docs/home-dark.png) | ![Home light](docs/home-light.png) |
| ![Issue plan dark](docs/result-dark.png) | ![Issue plan light](docs/result-light.png) |
| ![Dashboard dark](docs/dashboard-dark.png) | ![Dashboard light](docs/dashboard-light.png) |
| ![Sign up dark](docs/auth-dark.png) | ![Sign up light](docs/auth-light.png) |

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios, Lucide |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API |
| GitHub data | Octokit (GitHub REST API) |
| Validation and security | Zod, Helmet, CORS, express-rate-limit, bcryptjs, JWT |
| Deployment | Vercel (client), Render (server) |

## How it works

1. The server parses the issue URL and fetches the issue, comments, README, CONTRIBUTING.md and file tree from GitHub.
2. A context builder extracts keywords from the issue, ranks the repo's files, and fetches the contents of the top matches.
3. The prompt is sent to Gemini, which returns structured JSON.
4. The response is validated with Zod, and any invented file paths are removed.
5. The result is cached in MongoDB so repeat requests are instant.

## Getting started

### Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster
- A GitHub personal access token (no scopes needed for public repos)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Setup

```bash
git clone https://github.com/Nehil-nama/FirstCommit.git
cd FirstCommit
```

**Server**

```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm run dev
```

**Client**

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The client runs on `http://localhost:5173` and the server on `http://localhost:5000`.

### Environment variables

**server/.env**

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `GITHUB_TOKEN` | GitHub personal access token |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | Primary model name |
| `GEMINI_FALLBACK_MODEL` | Fallback model used when the primary is overloaded |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing tokens |
| `CLIENT_URL` | Allowed frontend origin for CORS |

**client/.env**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL |

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/explain` | Explain an issue from its URL |
| GET | `/api/issues?language=` | Search good first issues |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current user |
| GET, POST | `/api/track` | List or save tracked issues |
| PATCH, DELETE | `/api/track/:id` | Update status or remove |
| GET | `/api/health` | Health check |

## Project structure

```
FirstCommit/
├── client/   # React app
├── server/   # Express API
└── docs/     # Screenshots
```

## Roadmap

- [ ] GitHub OAuth login
- [ ] Chat follow-up questions on an explanation
- [ ] Support for pull requests and discussions
- [ ] Browser extension that adds an "Explain" button on GitHub issue pages

## Contributing

Issues and pull requests are welcome. Check the open issues for something to start with.

## License

MIT