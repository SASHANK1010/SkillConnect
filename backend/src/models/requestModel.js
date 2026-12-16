import pool from "../config/db.js";

// Create learning requests table
export async function createRequestsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS learning_requests (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      skill VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      preferred_date DATE NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

// Get all learning requests
export async function getAllRequests() {
  const result = await pool.query(`
    SELECT learning_requests.*, users.name AS user_name
    FROM learning_requests
    JOIN users ON learning_requests.user_id = users.id
    ORDER BY learning_requests.created_at DESC
  `);

  return result.rows;
}

// Get requests belonging to one user
export async function getRequestsByUser(userId) {
  const result = await pool.query(
    `SELECT * FROM learning_requests
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId],
  );

  return result.rows;
}

// Get one request by ID
export async function getRequestById(id) {
  const result = await pool.query(
    "SELECT * FROM learning_requests WHERE id = $1",
    [id],
  );

  return result.rows[0];
}

// Create a learning request
export async function createRequest(userId, skill, description, preferredDate) {
  const result = await pool.query(
    `INSERT INTO learning_requests
     (user_id, skill, description, preferred_date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, skill, description, preferredDate],
  );

  return result.rows[0];
}

// Update a learning request
export async function updateRequest(id, skill, description, preferredDate) {
  const result = await pool.query(
    `UPDATE learning_requests
     SET skill = $1, description = $2, preferred_date = $3
     WHERE id = $4
     RETURNING *`,
    [skill, description, preferredDate, id],
  );

  return result.rows[0];
}

// Delete a learning request
export async function deleteRequest(id) {
  const result = await pool.query(
    "DELETE FROM learning_requests WHERE id = $1 RETURNING *",
    [id],
  );

  return result.rows[0];
}
