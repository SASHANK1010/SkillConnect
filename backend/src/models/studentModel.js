import pool from "../config/db.js";

export async function createStudentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      course VARCHAR(100) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

// Get all students
export async function getAllStudents(course) {
  if (course) {
    const result = await pool.query(
      "SELECT * FROM students WHERE LOWER(course) = LOWER($1) ORDER BY id",
      [course],
    );
    return result.rows;
  }

  const result = await pool.query("SELECT * FROM students ORDER BY id");
  return result.rows;
}

// Get one student by ID
export async function getStudentById(id) {
  const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);
  return result.rows[0];
}

// Create a student
export async function createStudent(name, course) {
  const result = await pool.query(
    `INSERT INTO students (name, course)
     VALUES ($1, $2)
     RETURNING *`,
    [name, course],
  );
  return result.rows[0];
}

// Update a student
export async function updateStudent(id, name, course) {
  const result = await pool.query(
    `UPDATE students
     SET name = $1, course = $2
     WHERE id = $3
     RETURNING *`,
    [name, course, id],
  );
  return result.rows[0];
}

// Delete a student
export async function deleteStudent(id) {
  const result = await pool.query(
    "DELETE FROM students WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}
