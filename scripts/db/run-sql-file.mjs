import { readFile } from "node:fs/promises";
import process from "node:process";
import { Pool } from "pg";

async function main() {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Usage: node scripts/db/run-sql-file.mjs <sql-file>");
    process.exit(1);
  }

  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set");
    process.exit(1);
  }

  const sql = await readFile(filePath, "utf8");
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await pool.query(sql);
    console.log(`Executed ${filePath}`);
  } finally {
    await pool.end();
  }
}

void main();
