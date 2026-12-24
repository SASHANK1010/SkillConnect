import {
  getAllSkills,
  getSkillById as findSkillById,
  createSkill as insertSkill,
  updateSkill as editSkill,
  deleteSkill as removeSkill,
} from "../models/skillModel.js";
import { unlink } from "fs/promises";
import path from "path";

async function removeMaterialFile(materialPath) {
  if (!materialPath) return;

  const filename = path.basename(materialPath);

  // Only delete files stored in the materials folder
  if (filename !== materialPath.split("/").pop()) return;

  const filePath = path.resolve(
    process.cwd(),
    "uploads",
    "materials",
    filename,
  );

  await unlink(filePath).catch((error) => {
    if (error.code !== "ENOENT") {
      console.error("Failed to remove material file:", error);
    }
  });
}

// Get all skills
export async function getSkills(req, res) {
  try {
    const skills = await getAllSkills();

    return res.status(200).json(skills);
  } catch (error) {
    console.error("Get skills error:", error);
    return res.status(500).json({
      message: "Failed to retrieve skills",
    });
  }
}

// Get one skill
export async function getSkillById(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid skill ID" });
    }

    const skill = await findSkillById(id);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    return res.status(200).json(skill);
  } catch (error) {
    console.error("Get skill error:", error);
    return res.status(500).json({
      message: "Failed to retrieve skill",
    });
  }
}

// Create a skill with an optional PDF material
export async function createSkill(req, res) {
  try {
    const { code, title, category, level, hours, description } = req.body;

    if (
      typeof code !== "string" ||
      typeof title !== "string" ||
      typeof category !== "string" ||
      typeof level !== "string" ||
      !code.trim() ||
      !title.trim() ||
      !category.trim() ||
      !level.trim()
    ) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Code, title, category and level are required",
      });
    }

    const parsedHours = Number(hours);

    if (!Number.isInteger(parsedHours) || parsedHours <= 0) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Hours must be a positive whole number",
      });
    }

    if (description !== undefined && typeof description !== "string") {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Description must be text",
      });
    }

    const materialPath = req.file
      ? `/uploads/materials/${req.file.filename}`
      : null;

    const materialName = req.file ? path.basename(req.file.originalname) : null;

    const skill = await insertSkill(
      code.trim(),
      title.trim(),
      category.trim(),
      level.trim(),
      parsedHours,
      description?.trim() || "",
      materialPath,
      materialName,
      req.user.id,
    );

    return res.status(201).json({
      message: "Skill created successfully",
      skill,
    });
  } catch (error) {
    if (req.file) {
      await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
    }

    console.error("Create skill error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "A skill with this code already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to create skill",
    });
  }
}

// Update a skill and optionally replace its PDF material
export async function updateSkill(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({ message: "Invalid skill ID" });
    }

    const existingSkill = await findSkillById(id);

    if (!existingSkill) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(404).json({ message: "Skill not found" });
    }

    // Teachers can update only their own skills.
    if (req.user.role !== "admin" && existingSkill.created_by !== req.user.id) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(403).json({
        message: "You can only update skills created by you",
      });
    }

    const { code, title, category, level, hours, description } = req.body;

    if (
      typeof code !== "string" ||
      typeof title !== "string" ||
      typeof category !== "string" ||
      typeof level !== "string" ||
      !code.trim() ||
      !title.trim() ||
      !category.trim() ||
      !level.trim()
    ) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Code, title, category and level are required",
      });
    }

    const parsedHours = Number(hours);

    if (!Number.isInteger(parsedHours) || parsedHours <= 0) {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Hours must be a positive whole number",
      });
    }

    if (description !== undefined && typeof description !== "string") {
      if (req.file) {
        await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
      }

      return res.status(400).json({
        message: "Description must be text",
      });
    }

    const materialPath = req.file
      ? `/uploads/materials/${req.file.filename}`
      : existingSkill.material_path;

    const materialName = req.file
      ? path.basename(req.file.originalname)
      : existingSkill.material_name;

    const skill = await editSkill(
      id,
      code.trim(),
      title.trim(),
      category.trim(),
      level.trim(),
      parsedHours,
      description?.trim() || "",
      materialPath,
      materialName,
    );

    // Delete the previous PDF only after a successful database update.
    if (req.file && existingSkill.material_path) {
      await removeMaterialFile(existingSkill.material_path);
    }

    return res.status(200).json({
      message: "Skill updated successfully",
      skill,
    });
  } catch (error) {
    if (req.file) {
      await removeMaterialFile(`/uploads/materials/${req.file.filename}`);
    }

    console.error("Update skill error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "A skill with this code already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to update skill",
    });
  }
}

// Delete a skill and its attached PDF material
export async function deleteSkill(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid skill ID",
      });
    }

    const existingSkill = await findSkillById(id);

    if (!existingSkill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    // Teachers can delete only their own skills.
    if (req.user.role !== "admin" && existingSkill.created_by !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete skills created by you",
      });
    }

    // Delete the skill from the database first.
    const skill = await removeSkill(id);

    // Remove its PDF after successful database deletion.
    if (existingSkill.material_path) {
      await removeMaterialFile(existingSkill.material_path);
    }

    return res.status(200).json({
      message: "Skill deleted successfully",
      skill,
    });
  } catch (error) {
    console.error("Delete skill error:", error);

    return res.status(500).json({
      message: "Failed to delete skill",
    });
  }
}

// Download learning material attached to a skill
export async function downloadSkillMaterial(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid skill ID",
      });
    }

    const skill = await findSkillById(id);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    if (!skill.material_path) {
      return res.status(404).json({
        message: "No learning material is available for this skill",
      });
    }

    const filename = path.basename(skill.material_path);

    if (
      !skill.material_path.startsWith("/uploads/materials/") ||
      filename !== skill.material_path.split("/").pop()
    ) {
      return res.status(400).json({
        message: "Invalid material file path",
      });
    }

    const filePath = path.resolve(
      process.cwd(),
      "uploads",
      "materials",
      filename,
    );

    const downloadName = skill.material_name
      ? path.basename(skill.material_name)
      : filename;

    return res.download(filePath, downloadName, (error) => {
      if (error && !res.headersSent) {
        return res.status(404).json({
          message: "Learning material could not be found",
        });
      }
    });
  } catch (error) {
    console.error("Download material error:", error);

    return res.status(500).json({
      message: "Failed to download learning material",
    });
  }
}
