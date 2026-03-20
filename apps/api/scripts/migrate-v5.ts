import { Pool } from "pg";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const sqlPath = path.resolve(__dirname, "../../../../db/migrations/V5__users_auth_roles.sql");
    const sql = fs.readFileSync(sqlPath, "utf-8");
    console.log("Applying V5 migration directly via pg...");
    await pool.query(sql);
    console.log("Migration successful.");
  } catch (err) {
    console.error("Migration failed:", err);
  } finally {
    await pool.end();
  }
}

main();
