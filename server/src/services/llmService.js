import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { env } from "../config/env.js";
import { SYSTEM_PROMPT, buildUserPrompt } from "../utils/prompts.js";

const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

const explanationSchema = z.object({
  summary: z.string(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  estimatedTime: z.string(),
  prerequisites: z.array(z.string()),
  likelyFiles: z.array(z.object({ path: z.string(), reason: z.string() })),
  steps: z.array(z.object({ title: z.string(), details: z.string() })),
  setupNotes: z.string(),
  howToTest: z.array(z.string()).default([]),
  pitfalls: z.array(z.string()).default([]),
  branchName: z.string().default(""),
  commitMessage: z.string().default(""),
  prDescription: z.string().default(""),
  prChecklist: z.array(z.string()),
});

function extractJson(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generate(model, data) {
  return ai.models.generateContent({
    model,
    contents: buildUserPrompt(data),
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      maxOutputTokens: 8192,
      temperature: 0.3,
    },
  });
}

async function generateWithRetry(data) {
  const models = [env.GEMINI_MODEL, env.GEMINI_FALLBACK_MODEL].filter(Boolean);
  let lastErr;

  for (const model of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        return await generate(model, data);
      } catch (err) {
        lastErr = err;
        const retryable = err.status === 503 || err.status === 429;
        if (!retryable) throw err;
        await sleep(1000 * 2 ** attempt); // 1s, 2s, 4s
      }
    }
  }
  throw lastErr;
}

export async function explainIssue(data) {
  const response = await generateWithRetry(data);
  const parsed = explanationSchema.parse(extractJson(response.text));

  // drop any file paths the model made up
  const real = new Set(data.files);
  parsed.likelyFiles = parsed.likelyFiles.filter((f) => real.has(f.path));

  return parsed;
}