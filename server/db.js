const Database = require('better-sqlite3');

const db = new Database('movies.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    year INTEGER,
    genre TEXT,
    watched INTEGER DEFAULT 0,
    rating INTEGER,
    review TEXT,
    poster TEXT,
    added_at TEXT DEFAULT CURRENT_TIMESTAMP,
    watched_at TEXT
  )
`);

module.exports = db;