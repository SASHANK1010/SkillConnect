import {
  getAllStudents,
  getStudentById as findStudentById,
  createStudent as insertStudent,
  updateStudent as editStudent,
  deleteStudent as removeStudent,
} from "../models/studentModel.js";

// Get all students
export async function getStudents(req, res) {
  try {
    const { course } = req.query;
    const students = await getAllStudents(course);

    return res.status(200).json(students);
  } catch (error) {
    console.error("Get students error:", error);
    return res.status(500).json({
      message: "Failed to retrieve students",
    });
  }
}

// Get one student
export async function getStudentById(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await findStudentById(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    console.error("Get student error:", error);
    return res.status(500).json({
      message: "Failed to retrieve student",
    });
  }
}

// Create a student
export async function createStudent(req, res) {
  try {
    const { name, course } = req.body;

    if (
      typeof name !== "string" ||
      typeof course !== "string" ||
      !name.trim() ||
      !course.trim()
    ) {
      return res.status(400).json({
        message: "Name and course are required",
      });
    }

    const student = await insertStudent(name.trim(), course.trim());

    return res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    console.error("Create student error:", error);
    return res.status(500).json({
      message: "Failed to create student",
    });
  }
}

// Update a student
export async function updateStudent(req, res) {
  try {
    const id = Number(req.params.id);
    const { name, course } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    if (
      typeof name !== "string" ||
      typeof course !== "string" ||
      !name.trim() ||
      !course.trim()
    ) {
      return res.status(400).json({
        message: "Name and course are required",
      });
    }

    const student = await editStudent(id, name.trim(), course.trim());

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    console.error("Update student error:", error);
    return res.status(500).json({
      message: "Failed to update student",
    });
  }
}

// Delete a student
export async function deleteStudent(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await removeStudent(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    console.error("Delete student error:", error);
    return res.status(500).json({
      message: "Failed to delete student",
    });
  }
}
