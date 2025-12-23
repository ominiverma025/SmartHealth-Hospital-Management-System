import Appointment from "../models/Appointment.js";

export async function createAppointment(req, res) {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ error: "Failed to create appointment" });
  }
}

export async function getAppointments(req, res) {
  const filter = {};
  if (req.query.patientId) filter.patientId = req.query.patientId;
  if (req.query.doctorId) filter.doctorId = req.query.doctorId;
  const appointments = await Appointment.find(filter).populate("patientId").populate("doctorId");
  res.json(appointments);
}

export async function getAppointmentById(req, res) {
  const appointment = await Appointment.findById(req.params.id).populate("patientId").populate("doctorId");
  if (!appointment) return res.status(404).json({ error: "Appointment not found" });
  res.json(appointment);
}

export async function updateAppointment(req, res) {
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!appointment) return res.status(404).json({ error: "Appointment not found" });
  res.json(appointment);
}

export async function deleteAppointment(req, res) {
  const appointment = await Appointment.findByIdAndDelete(req.params.id);
  if (!appointment) return res.status(404).json({ error: "Appointment not found" });
  res.json({ message: "Appointment deleted" });
}


