import { Router } from "express";
import { findIssues } from "../controllers/issuesController.js";

const router = Router();
router.get("/", findIssues);

export default router;