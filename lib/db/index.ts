import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";
import path from "path";
import fs from "fs";

const DB_PATH = "data/app.db";

// Ensure data directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

let sqlite: Database.Database | null = null;
let _db: any = null;

export const getDb = () => {
  if (!_db) {
    const dbDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    sqlite = new Database(DB_PATH);
    _db = drizzle(sqlite, { schema });
  }
  return _db;
};

export const db = new Proxy({} as any, {
  get(target, prop) {
    return getDb()[prop];
  }
});
