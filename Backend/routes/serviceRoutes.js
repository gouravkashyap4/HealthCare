// routes/serviceRoutes.js
import express from "express";
import Service from "../models/Service.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: get services
router.get("/", async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

// Admin: add service
router.post("/", protect, adminOnly, async (req, res) => {
  const { name, description, doctor, price } = req.body;
  if (!name) return res.status(400).json({ message: "Service name required" });
  const service = await Service.create({ name, description, doctor, price });
  res.status(201).json(service);
});

// Admin: update
router.put("/:id", protect, adminOnly, async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ message: "Service not found" });

  service.name = req.body.name ?? service.name;
  service.description = req.body.description ?? service.description;
  service.doctor = req.body.doctor ?? service.doctor;
  service.price = req.body.price ?? service.price;

  await service.save();
  res.json(service);
});

// Admin: delete
router.delete("/:id", protect, adminOnly, async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ message: "Service not found" });
  await service.deleteOne();
  res.json({ message: "Service deleted" });
});

export default router;
