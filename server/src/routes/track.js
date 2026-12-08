import { Router } from "express";
import {
  list,
  add,
  updateStatus,
  remove,
  lookup,
  updateChecklist,
} from "../controllers/trackController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);
router.get("/", list);
router.get("/lookup", lookup);
router.post("/", add);
router.patch("/:id/checklist", updateChecklist);
router.patch("/:id", updateStatus);
router.delete("/:id", remove);

export default router;