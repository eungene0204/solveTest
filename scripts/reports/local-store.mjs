import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openLocalReports(directory) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const tokenPath = join(directory, 'console-token');
  try {
    writeFileSync(tokenPath, randomBytes(32).toString('hex') + '\n', { flag: 'wx', mode: 0o600 });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
  const token = readFileSync(tokenPath, 'utf8').trim();
  const db = new DatabaseSync(join(directory, 'reports.sqlite'));
  db.exec(`
    CREATE TABLE IF NOT EXISTS problem_reports (
      id INTEGER PRIMARY KEY,
      problem_id TEXT NOT NULL,
      page TEXT NOT NULL,
      type TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS report_rate_limits (
      bucket TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      day TEXT NOT NULL
    );
  `);
  const list = db.prepare('SELECT * FROM problem_reports WHERE id < ? ORDER BY id DESC LIMIT 51');
  const clean = db.prepare('DELETE FROM report_rate_limits WHERE day < date(?, \'-1 day\')');
  const attempt = db.prepare(`
    INSERT INTO report_rate_limits VALUES (?, 1, ?)
    ON CONFLICT (bucket) DO UPDATE SET count = count + 1 WHERE count < 10
  `);
  const insert = db.prepare(`
    INSERT INTO problem_reports (problem_id, page, type, message, created_at) VALUES (?, ?, ?, ?, ?)
  `);
  return {
    token,
    tokenPath,
    store: {
      list: cutoff => list.all(cutoff),
      save({ problemId, page, type, description, bucket, day }) {
        db.exec('BEGIN IMMEDIATE');
        try {
          clean.run(day);
          const allowed = attempt.run(bucket, day).changes > 0;
          if (allowed) insert.run(problemId, page, type, description, new Date().toISOString());
          db.exec('COMMIT');
          return allowed;
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      },
    },
  };
}
