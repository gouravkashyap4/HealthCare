// models/Service.js
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  doctor: String, // optional: doctor name
  price: Number
}, { timestamps: true });

export default mongoose.model("Service", serviceSchema);
