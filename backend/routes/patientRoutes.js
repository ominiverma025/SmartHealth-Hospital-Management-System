import { Router } from "express";
import { createPatient, getPatients, getPatientById, updatePatient, deletePatient } from "../controllers/patientController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, authorizeRoles("Admin", "Doctor"), getPatients);
router.get("/:id", protect, authorizeRoles("Admin", "Doctor"), getPatientById);
router.post("/", protect, authorizeRoles("Admin"), createPatient);
router.put("/:id", protect, authorizeRoles("Admin"), updatePatient);
router.delete("/:id", protect, authorizeRoles("Admin"), deletePatient);

export default router;


