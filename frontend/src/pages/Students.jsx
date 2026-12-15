import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../api/students";
import "../styles/students.css";

export default function Students() {
  const { user } = useAuth();

  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", course: "" });

  const canManage = ["admin", "teacher"].includes(user?.role);
  const canDelete = user?.role === "admin";
  const filteredStudents = students.filter((student) => {
  const search = searchTerm.toLowerCase().trim();

  return (
    student.name.toLowerCase().includes(search) ||
    student.course.toLowerCase().includes(search)
  );
});

  async function loadStudents() {
    setLoading(true);
    setError("");

    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm({ name: "", course: "" });
    setEditingId(null);
  }

  
async function handleSubmit(event) {
  event.preventDefault();
  setError("");
  setSuccess("");

  const name = form.name.trim();
  const course = form.course.trim();

  if (!name || !course) {
    setError("Please enter both student name and course.");
    return;
  }

  if (name.length < 2) {
    setError("Student name must contain at least 2 characters.");
    return;
  }

  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    setError("Student name can only contain letters, spaces, hyphens and apostrophes.");
    return;
  }

  if (course.length < 2) {
    setError("Course name must contain at least 2 characters.");
    return;
  }

  if (name.length > 100 || course.length > 100) {
    setError("Name and course must not exceed 100 characters.");
    return;
  }

  setSaving(true);

  try {
    if (editingId) {
      await updateStudent(editingId, { name, course });
      setSuccess("Student updated successfully.");
    } else {
      await createStudent({ name, course });
      setSuccess("Student created successfully.");
    }

    resetForm();
    await loadStudents();
  } catch (err) {
    setError(err.message);
  } finally {
    setSaving(false);
  }
}


  function startEdit(student) {
    setEditingId(student.id);
    setForm({
      name: student.name,
      course: student.course,
    });
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteStudent(id);
      setSuccess("Student deleted successfully.");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="sc-students-page">
      <div className="sc-students-container">
        <div className="sc-students-heading">
          <div>
            <p className="sc-students-eyebrow">SKILLCONNECT MANAGEMENT</p>
            <h1>Student Management</h1>
            <p className="sc-students-subtitle">
              View and manage student records.
            </p>
          </div>

          <Link to="/dashboard" className="sc-students-back">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="sc-students-summary">
          <span>Total student records</span>
          <strong>{students.length}</strong>
        </div>

        {error && <Alert type="error">{error}</Alert>}
        {success && <Alert type="success">{success}</Alert>}

        {canManage && (
          <section className="sc-student-form-card">
            <h2>{editingId ? "Edit Student" : "Add New Student"}</h2>

            <form onSubmit={handleSubmit} className="sc-student-form">
              <label>
                Student Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Course
                <input
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  placeholder="Enter course name"
                  maxLength={100}
                  required
                />
              </label>

              <div className="sc-student-form-actions">
                <Button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Student"
                      : "Add Student"}
                </Button>

                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </section>
        )}

        <section className="sc-student-table-card">
          <div className="sc-student-table-heading">
            <h2>Student Records</h2>
            <p className="sc-student-result-count">
                Showing {filteredStudents.length} of {students.length} students
            </p>

            <input
                type="text"
                className="sc-student-search"
                placeholder="Search by student name or course..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />

                <button   
              type="button"
              onClick={loadStudents}
              disabled={loading}
              className="sc-student-refresh"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="sc-student-message">Loading student records...</p>
          ) : filteredStudents.length === 0 ? (
            <p className="sc-student-message">
              {searchTerm
                ? "No students match your search."
                : "No student records found."}
            </p>
          ) : (
            <div className="sc-student-table-scroll">
              <table className="sc-student-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Created At</th>
                    {(canManage || canDelete) && <th>Actions</th>}
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>
                        {student.created_at
                          ? new Date(student.created_at).toLocaleDateString()
                          : "—"}
                      </td>

                      {(canManage || canDelete) && (
                        <td className="sc-student-actions">
                          {canManage && (
                            <button
                              type="button"
                              className="sc-student-edit"
                              onClick={() => startEdit(student)}
                            >
                              Edit
                            </button>
                          )}

                          {canDelete && (
                            <button
                              type="button"
                              className="sc-student-delete"
                              onClick={() => handleDelete(student.id)}
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="sc-students-role">
          Signed in as: <strong>{user?.role}</strong>
        </p>
      </div>
    </section>
  );
}
