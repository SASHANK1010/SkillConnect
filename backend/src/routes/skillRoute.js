import { Router } from "express";

import {
  createSkill,
  deleteSkill,
  downloadSkillMaterial,
  getSkillById,
  getSkills,
  updateSkill,
} from "../controllers/skillController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { uploadMaterial } from "../middleware/upload.js";
import { checkMaterialFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

// All skill routes require login
router.use(protect);

// Logged-in users can download learning materials
router.get("/", getSkills);
router.get("/:id/material", downloadSkillMaterial);
router.get("/:id", getSkillById);

// Admin and teachers can create skills with an optional PDF
router.post(
  "/",
  allowRoles("admin", "teacher"),
  uploadMaterial,
  checkMaterialFileSignature,
  createSkill,
);

// Admin and teachers can update skills and optionally replace the PDF
router.put(
  "/:id",
  allowRoles("admin", "teacher"),
  uploadMaterial,
  checkMaterialFileSignature,
  updateSkill,
);

// Admin and teachers can delete skills
// Ownership is checked inside the controller
router.delete("/:id", allowRoles("admin", "teacher"), deleteSkill);

export default router;
