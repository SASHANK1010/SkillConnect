import { Router } from "express";

import {
  createStudent,
  deleteStudent,
  getStudentById,
  getStudents,
  updateStudent,
} from "../controllers/studentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = Router();

// All student routes require login
router.use(protect);

// All logged-in roles can view students
router.get("/", getStudents);
router.get("/:id", getStudentById);

// Admin and teacher can create and update
router.post("/", allowRoles("admin", "teacher"), createStudent);
router.put("/:id", allowRoles("admin", "teacher"), updateStudent);

// Only admin can delete
router.delete("/:id", allowRoles("admin"), deleteStudent);

export default router;
