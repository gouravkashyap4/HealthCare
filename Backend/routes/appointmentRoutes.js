// routes/appointmentRoutes.js
import express from "express";
import Appointment from "../models/Appointment.js";
import Service from "../models/Service.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create appointment (public)
router.post("/", async (req, res) => {
  const { patientName, email, phone, serviceId, date, doctor } = req.body;
  if (!patientName || !email || !serviceId || !date) return res.status(400).json({ message: "Missing required fields" });

  const service = await Service.findById(serviceId);
  if (!service) return res.status(404).json({ message: "Service not found" });

  const appointment = await Appointment.create({
    patientName,
    email,
    phone,
    service: serviceId,
    doctor: doctor ?? service.doctor,
    date
  });

  res.status(201).json({ success: true, appointment });
});

// Admin: get all appointments
router.get("/", protect, adminOnly, async (req, res) => {
  const appts = await Appointment.find().populate("service").sort({ date: 1 });
  res.json(appts);
});

// Admin: update status
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  const { status } = req.body; // pending | confirmed | cancelled
  const appt = await Appointment.findById(req.params.id);
  if (!appt) return res.status(404).json({ message: "Appointment not found" });

  appt.status = status ?? appt.status;
  await appt.save();
  res.json(appt);
});

// Admin: delete
router.delete("/:id", protect, adminOnly, async (req, res) => {
  const appt = await Appointment.findById(req.params.id);
  if (!appt) return res.status(404).json({ message: "Appointment not found" });
  await appt.deleteOne();
  res.json({ message: "Appointment deleted" });
});


// Get appointments for logged-in user
router.get("/user", protect, async (req, res) => {
  const appointments = await Appointment.find({ email: req.user.email }).populate("service");
  res.status(200).json(appointments);
});

// Cancel appointment
router.delete("/:id", protect, async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });

  if (appointment.email !== req.user.email) return res.status(403).json({ message: "Not authorized" });

  await appointment.remove();
  res.status(200).json({ message: "Appointment cancelled" });
});
export default router;
