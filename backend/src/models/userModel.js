import pool from "../config/db.js";

const PUBLIC_COLUMNS =
  "id, name, email, role, created_at, avatar_url, bio, location";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'student'
        CHECK (role IN ('admin', 'teacher', 'student')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      avatar_url TEXT,
      bio TEXT,
      location VARCHAR(150)
    )
  `);

  // Add profile columns to existing databases safely.
  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS avatar_url TEXT,
    ADD COLUMN IF NOT EXISTS bio TEXT,
    ADD COLUMN IF NOT EXISTS location VARCHAR(150)
  `);
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );

  return result.rows[0];
}

export async function createUser(
  name,
  email,
  passwordHash,
  role = "student",
  avatarUrl,
) {
  const safeRole = role === "teacher" ? "teacher" : "student";

  const result = await pool.query(
    `INSERT INTO users (
      name,
      email,
      password_hash,
      role,
      avatar_url
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, safeRole, avatarUrl],
  );

  return result.rows[0];
}

// Creates the configured administrator or promotes the matching account.
// Existing passwords are deliberately not overwritten.
export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, passwordHash],
  );
}

export async function updateAvatar(userId, avatarUrl) {
  const result = await pool.query(
    `UPDATE users
     SET avatar_url = $1
     WHERE id = $2
     RETURNING ${PUBLIC_COLUMNS}`,
    [avatarUrl, userId],
  );

  return result.rows[0];
}

export async function deleteAvatar(userId) {
  const result = await pool.query(
    `UPDATE users
     SET avatar_url = NULL
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [userId],
  );

  return result.rows[0];
}
