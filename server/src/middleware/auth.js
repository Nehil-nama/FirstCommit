import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Login required." });

  try {
    req.userId = jwt.verify(token, env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: "Session expired. Please log in again." });
  }
}