import Patient from "../models/Patient.js";

export async function createPatient(req, res) {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ error: "Failed to create patient" });
  }
}

export async function getPatients(req, res) {
  const patients = await Patient.find();
  res.json(patients);
}

export async function getPatientById(req, res) {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json(patient);
}

export async function updatePatient(req, res) {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json(patient);
}

export async function deletePatient(req, res) {
  const patient = await Patient.findByIdAndDelete(req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json({ message: "Patient deleted" });
}


