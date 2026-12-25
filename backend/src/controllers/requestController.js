import path from "path";
import { access, unlink } from "fs/promises";
import { fileURLToPath } from "url";

import {
  getAllRequests,
  getRequestsByUser,
  getRequestById as findRequestById,
  createRequest as insertRequest,
  updateRequest as editRequest,
  deleteRequest as removeRequest,
} from "../models/requestModel.js";

function isPastDate(dateValue) {
  const requestedDate = new Date(`${dateValue}T00:00:00.000Z`);

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  return requestedDate < today;
}

// Remove an uploaded file safely
async function removeUploadedFile(filePath) {
  if (!filePath) return;

  try {
    await unlink(filePath);
  } catch (error) {
    console.error("Uploaded file cleanup error:", error);
  }
}

// Get all requests
export async function getRequests(req, res) {
  try {
    // Students can only view their own requests
    const requests =
      req.user.role === "admin" || req.user.role === "teacher"
        ? await getAllRequests()
        : await getRequestsByUser(req.userId);

    return res.status(200).json(requests);
  } catch (error) {
    console.error("Get requests error:", error);
    return res.status(500).json({
      message: "Failed to retrieve requests",
    });
  }
}

// Get one request
export async function getRequestById(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    const request = await findRequestById(id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (req.user.role === "student" && request.user_id !== req.userId) {
      return res.status(403).json({
        message: "You can only view your own requests",
      });
    }

    return res.status(200).json(request);
  } catch (error) {
    console.error("Get request error:", error);
    return res.status(500).json({
      message: "Failed to retrieve request",
    });
  }
}

// Create a request
export async function createRequest(req, res) {
  try {
    const { skill, description, preferred_date } = req.body;

    if (
      typeof skill !== "string" ||
      typeof description !== "string" ||
      !skill.trim() ||
      !description.trim() ||
      !preferred_date ||
      Number.isNaN(Date.parse(preferred_date))
    ) {
      return res.status(400).json({
        message: "Skill, description and a valid preferred date are required",
      });
    }

    if (isPastDate(preferred_date)) {
      return res.status(400).json({
        message: "Preferred date cannot be in the past",
      });
    }

    const attachmentPath = req.file
      ? `/uploads/attachments/${req.file.filename}`
      : null;

    const attachmentName = req.file ? req.file.originalname : null;

    const request = await insertRequest(
      req.userId,
      skill.trim(),
      description.trim(),
      preferred_date,
      attachmentPath,
      attachmentName,
    );

    return res.status(201).json({
      message: "Learning request created successfully",
      request,
    });
  } catch (error) {
    console.error("Create request error:", error);
    return res.status(500).json({
      message: "Failed to create learning request",
    });
  }
}

// Update a request
export async function updateRequest(req, res) {
  let uploadedFilePath = req.file?.path;

  try {
    const id = Number(req.params.id);
    const { skill, description, preferred_date } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      await removeUploadedFile(uploadedFilePath);
      return res.status(400).json({ message: "Invalid request ID" });
    }

    if (
      typeof skill !== "string" ||
      typeof description !== "string" ||
      !skill.trim() ||
      !description.trim() ||
      !preferred_date ||
      Number.isNaN(Date.parse(preferred_date))
    ) {
      await removeUploadedFile(uploadedFilePath);

      return res.status(400).json({
        message: "Skill, description and a valid preferred date are required",
      });
    }

    if (isPastDate(preferred_date)) {
      await removeUploadedFile(uploadedFilePath);

      return res.status(400).json({
        message: "Preferred date cannot be in the past",
      });
    }

    const existingRequest = await findRequestById(id);

    if (!existingRequest) {
      await removeUploadedFile(uploadedFilePath);

      return res.status(404).json({ message: "Request not found" });
    }

    if (req.user.role === "student" && existingRequest.user_id !== req.userId) {
      await removeUploadedFile(uploadedFilePath);

      return res.status(403).json({
        message: "You can only update your own requests",
      });
    }

    const attachmentPath = req.file
      ? `/uploads/attachments/${req.file.filename}`
      : null;

    const attachmentName = req.file ? req.file.originalname : null;

    const request = await editRequest(
      id,
      skill.trim(),
      description.trim(),
      preferred_date,
      attachmentPath,
      attachmentName,
    );

    // Delete the previous attachment only after the database update succeeds.
    if (req.file && existingRequest.attachment_path) {
      const oldFilename = path.basename(existingRequest.attachment_path);

      if (
        oldFilename === existingRequest.attachment_path.split("/").pop() &&
        oldFilename.toLowerCase().endsWith(".pdf")
      ) {
        const controllerDirectory = path.dirname(
          fileURLToPath(import.meta.url),
        );

        const attachmentDirectory = path.resolve(
          controllerDirectory,
          "../../uploads/attachments",
        );

        const oldFilePath = path.join(attachmentDirectory, oldFilename);

        try {
          await unlink(oldFilePath);
        } catch (cleanupError) {
          console.error("Old attachment cleanup error:", cleanupError);
        }
      }
    }

    uploadedFilePath = null;

    return res.status(200).json({
      message: "Learning request updated successfully",
      request,
    });
  } catch (error) {
    // Remove a newly uploaded file if the database update fails.
    if (uploadedFilePath) {
      try {
        await unlink(uploadedFilePath);
      } catch (cleanupError) {
        console.error("New attachment cleanup error:", cleanupError);
      }
    }

    console.error("Update request error:", error);

    return res.status(500).json({
      message: "Failed to update learning request",
    });
  }
}

// Delete a request
export async function deleteRequest(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    const existingRequest = await findRequestById(id);

    if (!existingRequest) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (req.user.role === "student" && existingRequest.user_id !== req.userId) {
      return res.status(403).json({
        message: "You can only delete your own requests",
      });
    }

    // Delete the request from the database first.
    const request = await removeRequest(id);

    // Remove the associated PDF if one exists.
    if (existingRequest.attachment_path) {
      const filename = path.basename(existingRequest.attachment_path);

      if (
        filename === existingRequest.attachment_path.split("/").pop() &&
        filename.toLowerCase().endsWith(".pdf")
      ) {
        const controllerDirectory = path.dirname(
          fileURLToPath(import.meta.url),
        );

        const attachmentDirectory = path.resolve(
          controllerDirectory,
          "../../uploads/attachments",
        );

        const filePath = path.join(attachmentDirectory, filename);

        await removeUploadedFile(filePath);
      }
    }

    return res.status(200).json({
      message: "Learning request deleted successfully",
      request,
    });
  } catch (error) {
    console.error("Delete request error:", error);
    return res.status(500).json({
      message: "Failed to delete learning request",
    });
  }
}

// Download a learning request attachment
export async function downloadRequestAttachment(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid request ID",
      });
    }

    const request = await findRequestById(id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    if (req.user.role === "student" && request.user_id !== req.userId) {
      return res.status(403).json({
        message: "You can only download attachments from your own requests",
      });
    }

    if (!request.attachment_path) {
      return res.status(404).json({
        message: "No attachment found for this request",
      });
    }

    const filename = path.basename(request.attachment_path);

    if (
      filename !== request.attachment_path.split("/").pop() ||
      !filename.toLowerCase().endsWith(".pdf")
    ) {
      return res.status(400).json({
        message: "Invalid attachment path",
      });
    }

    const controllerDirectory = path.dirname(fileURLToPath(import.meta.url));

    const attachmentDirectory = path.resolve(
      controllerDirectory,
      "../../uploads/attachments",
    );

    const filePath = path.join(attachmentDirectory, filename);

    await access(filePath);

    return res.download(filePath, request.attachment_name || filename);
  } catch (error) {
    if (error.code === "ENOENT") {
      return res.status(404).json({
        message: "Attachment file not found",
      });
    }

    console.error("Download attachment error:", error);

    return res.status(500).json({
      message: "Failed to download attachment",
    });
  }
}
