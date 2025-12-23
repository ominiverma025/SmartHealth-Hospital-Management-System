import { Router } from "express";
import { createAppointment, getAppointments, getAppointmentById, updateAppointment, deleteAppointment } from "../controllers/appointmentController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getAppointments);
router.get("/:id", protect, getAppointmentById);
router.post("/", protect, authorizeRoles("Admin", "Patient"), createAppointment);
router.put("/:id", protect, authorizeRoles("Admin", "Doctor"), updateAppointment);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteAppointment);

export default router;


