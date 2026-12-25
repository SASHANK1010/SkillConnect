import { Router } from "express";

import {
  createRequest,
  deleteRequest,
  getRequestById,
  getRequests,
  updateRequest,
  downloadRequestAttachment,
} from "../controllers/requestController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { uploadRequestAttachment } from "../middleware/upload.js";
import { checkMaterialFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

// All request routes require login
router.use(protect);

// Logged-in users can view requests
router.get("/", getRequests);
router.get("/:id", getRequestById);
router.get("/:id/attachment", downloadRequestAttachment);

// Students and admins can create and update requests
router.post(
  "/",
  allowRoles("student", "admin"),
  uploadRequestAttachment,
  checkMaterialFileSignature,
  createRequest,
);
router.put(
  "/:id",
  allowRoles("student", "admin"),
  uploadRequestAttachment,
  checkMaterialFileSignature,
  updateRequest,
);

// Students and admins can delete requests
router.delete("/:id", allowRoles("student", "admin"), deleteRequest);

export default router;
