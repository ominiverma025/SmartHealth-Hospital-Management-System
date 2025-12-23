import { Router } from "express";
import { createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor } from "../controllers/doctorController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getDoctors);
router.get("/:id", protect, getDoctorById);
router.post("/", protect, authorizeRoles("Admin"), createDoctor);
router.put("/:id", protect, authorizeRoles("Admin"), updateDoctor);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteDoctor);

export default router;


