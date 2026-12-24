
import { Router } from "express";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  updateProfileAvatar,
  deleteProfileAvatar,
} from "../controllers/profileController.js";

const router = Router();

router.put(
  "/avatar",
  uploadAvatar,
  checkFileSignature,
  updateProfileAvatar
);

router.delete("/avatar", deleteProfileAvatar);

export default router;
