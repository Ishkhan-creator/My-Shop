import express from "express";

import {
  SendMessage,
  GetMessages,
  GetSingleMessage,
  MarkAsRead,
  DeleteMessage,
} from "../controllers/contact.js";

import { protect } from "../middlewares/auth.js";

const router = express.Router();

/* ================= SEND MESSAGE (PUBLIC) ================= */
router.post("/send", SendMessage);

/* ================= GET ALL MESSAGES (ADMIN) ================= */
router.get("/all", GetMessages);

/* ================= GET SINGLE MESSAGE ================= */
router.get("/:id", GetSingleMessage);

/* ================= MARK AS READ ================= */
router.patch("/read/:id", MarkAsRead);

/* ================= DELETE MESSAGE ================= */
router.delete("/:id", DeleteMessage);

export default router;