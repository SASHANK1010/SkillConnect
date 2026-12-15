import { api } from "./client";

export function getStudents() {
  return api("/students");
}

export function createStudent(studentData) {
  return api("/students", {
    method: "POST",
    body: studentData,
  });
}

export function updateStudent(id, studentData) {
  return api(`/students/${id}`, {
    method: "PUT",
    body: studentData,
  });
}

export function deleteStudent(id) {
  return api(`/students/${id}`, {
    method: "DELETE",
  });
}
