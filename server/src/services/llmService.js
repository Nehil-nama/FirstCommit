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
  prChecklist: z.array(z.string()),
});

function extractJson(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function explainIssue(data) {
  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: buildUserPrompt(data),
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      maxOutputTokens: 4096,
      temperature: 0.3,
    },
  });

  const parsed = explanationSchema.parse(extractJson(response.text));

  // drop any file paths the model made up
  const real = new Set(data.files);
  parsed.likelyFiles = parsed.likelyFiles.filter((f) => real.has(f.path));

  return parsed;
}