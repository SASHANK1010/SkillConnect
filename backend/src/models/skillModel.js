import pool from "../config/db.js";

// Get all skills
export async function getAllSkills() {
  const result = await pool.query(`
    SELECT
      skills.*,
      users.name AS creator_name
    FROM skills
    LEFT JOIN users ON skills.created_by = users.id
    ORDER BY skills.created_at DESC
  `);

  return result.rows;
}

// Get skills created by one user
export async function getSkillsByCreator(userId) {
  const result = await pool.query(
    `SELECT * FROM skills
     WHERE created_by = $1
     ORDER BY created_at DESC`,
    [userId],
  );

  return result.rows;
}

// Get one skill by ID
export async function getSkillById(id) {
  const result = await pool.query("SELECT * FROM skills WHERE id = $1", [id]);

  return result.rows[0];
}

// create skill

export async function createSkill(
  code,
  title,
  category,
  level,
  hours,
  description,
  materialPath,
  materialName,
  createdBy,
) {
  const result = await pool.query(
    `INSERT INTO skills (
      code,
      title,
      category,
      level,
      hours,
      description,
      material_path,
      material_name,
      created_by
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`,
    [
      code,
      title,
      category,
      level,
      hours,
      description,
      materialPath,
      materialName,
      createdBy,
    ],
  );

  return result.rows[0];
}

// Update a skill
export async function updateSkill(
  id,
  code,
  title,
  category,
  level,
  hours,
  description,
  materialPath,
  materialName,
) {
  const result = await pool.query(
    `UPDATE skills
     SET
       code = $1,
       title = $2,
       category = $3,
       level = $4,
       hours = $5,
       description = $6,
       material_path = $7,
       material_name = $8
     WHERE id = $9
     RETURNING *`,
    [
      code,
      title,
      category,
      level,
      hours,
      description,
      materialPath,
      materialName,
      id,
    ],
  );

  return result.rows[0];
}

// Delete a skill
export async function deleteSkill(id) {
  const result = await pool.query(
    `DELETE FROM skills
     WHERE id = $1
     RETURNING *`,
    [id],
  );

  return result.rows[0];
}
