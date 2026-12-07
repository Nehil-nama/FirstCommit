import express from "express";
import cors from "cors";
import helmet from "helmet";
import explainRoutes from "./routes/explain.js";
import issuesRoutes from "./routes/issues.js";
import authRoutes from "./routes/auth.js";
import trackRoutes from "./routes/track.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { env } from "./config/env.js";

const app = express();

app.set("trust proxy", 1); // needed for correct rate limiting behind Render
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/explain", apiLimiter, explainRoutes);
app.use("/api/issues", apiLimiter, issuesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/track", trackRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use(errorHandler);

export default app;