// models/Appointment.js
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  doctor: String,
  date: { type: Date, required: true },
  status: { type: String, enum: ["pending","confirmed","cancelled"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
