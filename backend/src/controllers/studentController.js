import { generateId, students } from "../data/studentData.js";

export function getStudents(req, res) {
  const { course } = req.query;

  if (course) {
    const filteredStudents = students.filter(
      (student) => student.course.toLowerCase() === course.toLowerCase(),
    );
    return res.json(filteredStudents);
  }

  return res.json(students);
}

export function getStudentById(req, res) {
  const id = Number(req.params.id);
  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  return res.json(student);
}

export function createStudent(req, res) {
  const { name, course } = req.body;

  if (!name || !course) {
    return res.status(400).json({ message: "Name and course are required" });
  }

  const newStudent = { id: generateId(), name, course };
  students.push(newStudent);

  return res.status(201).json({
    message: "Added student",
    student: newStudent,
  });
}

export function updateStudent(req, res) {
  const id = Number(req.params.id);
  const { name, course } = req.body;
  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (!name || !course) {
    return res.status(400).json({ message: "Name and course are required" });
  }

  student.name = name;
  student.course = course;

  return res.json(student);
}

export function deleteStudent(req, res) {
  const id = Number(req.params.id);
  const index = students.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const removed = students.splice(index, 1)[0];
  return res.json({ message: "Student deleted", student: removed });
}
