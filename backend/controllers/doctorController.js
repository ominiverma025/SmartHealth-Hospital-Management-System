import Doctor from "../models/Doctor.js";

export async function createDoctor(req, res) {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json(doctor);
  } catch (err) {
    res.status(400).json({ error: "Failed to create doctor" });
  }
}

export async function getDoctors(req, res) {
  const doctors = await Doctor.find();
  res.json(doctors);
}

export async function getDoctorById(req, res) {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });
  res.json(doctor);
}

export async function updateDoctor(req, res) {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });
  res.json(doctor);
}

export async function deleteDoctor(req, res) {
  const doctor = await Doctor.findByIdAndDelete(req.params.id);
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });
  res.json({ message: "Doctor deleted" });
}


