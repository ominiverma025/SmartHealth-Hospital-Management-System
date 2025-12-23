import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    availableSlots: [{ type: String }] // e.g., ISO date strings or time ranges
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);


