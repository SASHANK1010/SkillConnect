
import { unlink } from "fs/promises";
import {
  updateAvatar,
  deleteAvatar as removeAvatarFromDatabase,
} from "../models/userModel.js";
import { AppError } from "../utils/appError.js";

export async function updateProfileAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Please select a profile picture", 400);
  }

  const avatarUrl = `/uploads/avatars/${req.file.filename}`;

  const user = await updateAvatar(req.userId, avatarUrl);

  res.json({
    message: "Profile picture updated successfully",
    user,
  });
}

export async function deleteProfileAvatar(req, res) {
  // Students and teachers must keep a profile picture.
  if (req.user.role !== "admin") {
    throw new AppError(
      "Students and teachers must have a profile picture",
      403
    );
  }

  const previousAvatar = req.user.avatar_url;

  const user = await removeAvatarFromDatabase(req.userId);

  // Delete the previous image from storage.
  if (previousAvatar?.startsWith("/uploads/avatars/")) {
    const filename = previousAvatar.split("/").pop();
    const { unlink } = await import("fs/promises");
    const { default: path } = await import("path");

    const filePath = path.resolve(
      process.cwd(),
      "uploads",
      "avatars",
      filename
    );

    await unlink(filePath).catch(() => {});
  }

  res.json({
    message: "Profile picture removed successfully",
    user,
  });
}
