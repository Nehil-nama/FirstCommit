import express from "express";
import cors from "cors";
import helmet from "helmet";
import explainRoutes from "./routes/explain.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import issuesRoutes from "./routes/issues.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/explain", apiLimiter, explainRoutes);
app.use("/api/issues", apiLimiter, issuesRoutes);

app.use(errorHandler);

export default app;