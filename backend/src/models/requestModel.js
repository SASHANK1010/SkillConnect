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
      attachment_path TEXT,
      attachment_name VARCHAR(255),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  // Add these columns to existing tables without affecting existing records
  await pool.query(`
    ALTER TABLE learning_requests
    ADD COLUMN IF NOT EXISTS attachment_path TEXT,
    ADD COLUMN IF NOT EXISTS attachment_name VARCHAR(255)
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
export async function createRequest(
  userId,
  skill,
  description,
  preferredDate,
  attachmentPath = null,
  attachmentName = null,
) {
  const result = await pool.query(
    `INSERT INTO learning_requests
     (user_id, skill, description, preferred_date, attachment_path, attachment_name)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, skill, description, preferredDate, attachmentPath, attachmentName],
  );

  return result.rows[0];
}

// Update a learning request
export async function updateRequest(
  id,
  skill,
  description,
  preferredDate,
  attachmentPath = null,
  attachmentName = null,
) {
  const result = await pool.query(
    `UPDATE learning_requests
     SET skill = $1,
         description = $2,
         preferred_date = $3,
         attachment_path = COALESCE($5, attachment_path),
         attachment_name = COALESCE($6, attachment_name)
     WHERE id = $4
     RETURNING *`,
    [skill, description, preferredDate, id, attachmentPath, attachmentName],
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
