// routes/contactRoutes.js
import express from "express";
import Contact from "../models/Contact.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit contact (public)
router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: "Name, email and message required" });

  const contact = await Contact.create({ name, email, phone, message });
  res.status(201).json({ success: true, contact });
});

// Admin: get all messages
router.get("/", protect, adminOnly, async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.json(messages);
});

export default router;
