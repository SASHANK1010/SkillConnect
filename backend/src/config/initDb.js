import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createStudentsTable } from "../models/studentModel.js";
import { seedAdmin } from "./seedAdmin.js";
import { createRequestsTable } from "../models/requestModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await createUsersTable();
  await createStudentsTable();
  await createRequestsTable();

  await seedAdmin();
}
