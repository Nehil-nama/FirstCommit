import { ZodError } from "zod";

export function errorHandler(err, req, res, next) {
  console.error(err.message);

  if (err.message === "Invalid GitHub issue URL") {
    return res.status(400).json({ error: "Please provide a valid GitHub issue URL." });
  }
  if (err instanceof ZodError || err instanceof SyntaxError) {
    return res.status(502).json({ error: "AI returned an invalid response. Try again." });
  }
  if (err.status === 503) {
  return res.status(503).json({
    error: "The AI is busy right now. Please try again in a moment.",
  });
}
  if (err.status === 404) {
    return res.status(404).json({ error: "Issue or repository not found." });
  }
  if (err.status === 403 || err.status === 429) {
    return res.status(429).json({ error: "Rate limit reached. Try again shortly." });
  }
  res.status(500).json({ error: "Something went wrong." });
}