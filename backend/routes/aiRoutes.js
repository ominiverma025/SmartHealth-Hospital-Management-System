import { Router } from "express";
import { getAIResponse } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/ask", protect, getAIResponse);

export default router;


