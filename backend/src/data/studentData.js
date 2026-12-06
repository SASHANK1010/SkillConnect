export const students = [
  { id: 1, name: "John", course: "Computing" },
  { id: 2, name: "Sashank", course: "Computing" },
  { id: 3, name: "Aadhar", course: "Computing" },
  { id: 4, name: "Aman", course: "Computing" },
];

let nextId = 5;

export function generateId() {
  return nextId++;
}
