import { z } from "zod";
import TrackedIssue from "../models/TrackedIssue.js";

const addSchema = z.object({
  url: z.string().regex(/^https:\/\/github\.com\/[^/]+\/[^/]+\/issues\/\d+/),
  title: z.string().max(300).optional(),
  repo: z.string().max(200).optional(),
});

const statusSchema = z.object({
  status: z.enum(["saved", "in_progress", "pr_opened", "merged"]),
});

const checklistSchema = z.object({
  checklist: z.array(z.string().max(500)).max(30),
});

export async function list(req, res, next) {
  try {
    const items = await TrackedIssue.find({ user: req.userId }).sort({ updatedAt: -1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

export async function add(req, res, next) {
  try {
    const parsed = addSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid issue." });
    const { url, title, repo } = parsed.data;

    const item = await TrackedIssue.findOneAndUpdate(
      { user: req.userId, url },
      { $setOnInsert: { title, repo } },
      { upsert: true, new: true }
    );
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const parsed = statusSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid status." });

    const item = await TrackedIssue.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { status: parsed.data.status },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: "Not found." });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const item = await TrackedIssue.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!item) return res.status(404).json({ error: "Not found." });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function lookup(req, res, next) {
  try {
    const url = String(req.query.url || "");
    const item = await TrackedIssue.findOne({ user: req.userId, url });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

export async function updateChecklist(req, res, next) {
  try {
    const parsed = checklistSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid checklist." });

    const item = await TrackedIssue.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { checklist: parsed.data.checklist },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: "Not found." });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}