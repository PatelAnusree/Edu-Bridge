import express from "express";
import { authenticate } from "../middleware/auth.js";

import { chat } from "../controllers/chatController.js";

const router = express.Router();

router.post("/", authenticate, chat);

export default router;