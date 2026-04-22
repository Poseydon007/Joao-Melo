import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

try {
  const DB_PATH = "data/test.db";
  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  const db = new Database(DB_PATH);
  console.log("Database connection successful");
  db.close();
} catch (e) {
  console.error("Database connection failed:", e);
}
