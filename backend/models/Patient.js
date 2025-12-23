import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    contact: { type: String, required: true, trim: true },
    medicalHistory: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Patient", patientSchema);


