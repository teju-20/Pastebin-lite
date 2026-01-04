import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "pastes.db");

const db = new Database(dbPath);

db.prepare(`
  CREATE TABLE IF NOT EXISTS pastes (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    expiresAt INTEGER
  )
`).run();

export default db;
