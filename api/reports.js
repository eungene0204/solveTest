import { neon } from '@neondatabase/serverless';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const types = ['answer', 'logic', 'typo', 'source', 'other'];
const pagePattern = /^\/([a-z0-9-]+)\/(\d{4})\/([a-z0-9-]+)\/([1-9]\d*)\/?$/;
const digest = value => createHash('sha256').update(value).digest();

function neonStore(databaseUrl) {
  const sql = neon(databaseUrl);
  return {
    list(cutoff) {
      return sql`
        SELECT id, problem_id, page, type, message, created_at
        FROM problem_reports WHERE id < ${cutoff}::bigint ORDER BY id DESC LIMIT 51
      `;
    },
    async save({ problemId, page, type, description, bucket, day }) {
      const [, stored] = await sql.transaction([
        sql`DELETE FROM report_rate_limits WHERE day < ${day}::date - 1`,
        sql`
          WITH attempt AS (
            INSERT INTO report_rate_limits (bucket, count, day) VALUES (${bucket}, 1, ${day})
            ON CONFLICT (bucket) DO UPDATE SET count = report_rate_limits.count + 1
            WHERE report_rate_limits.count < 10
            RETURNING count
          )
          INSERT INTO problem_reports (problem_id, page, type, message)
          SELECT ${problemId}, ${page}, ${type}, ${description} FROM attempt
          RETURNING id
        `,
      ]);
      return stored.length > 0;
    },
  };
}

export default function handler(req, res) {
  const { DATABASE_URL, REPORT_CONSOLE_TOKEN, BOARD_RATE_SECRET } = process.env;
  return handleReports(req, res, {
    getStore: () => DATABASE_URL ? neonStore(DATABASE_URL) : null,
    token: REPORT_CONSOLE_TOKEN,
    rateSecret: BOARD_RATE_SECRET,
    ip: req.headers['x-real-ip'] || req.socket.remoteAddress,
  });
}

export async function handleReports(req, res, { getStore, token, rateSecret, ip }) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  }

  if (req.method === 'GET') {
    const authorization = req.headers.authorization;
    if (!token || typeof authorization !== 'string'
      || !timingSafeEqual(digest(authorization), digest(`Bearer ${token}`))) {
      return res.status(401).end();
    }
  }

  try {
    const store = getStore();
    if (!store || (req.method === 'POST' && !rateSecret)) return res.status(503).end();
    if (req.method === 'GET') {
      const before = req.query?.before;
      if (before !== undefined && (typeof before !== 'string' || !/^[1-9]\d{0,9}$/.test(before))) {
        return res.status(400).end();
      }

      const cutoff = before === undefined ? 2147483648 : Number(before);
      const rows = await store.list(cutoff);
      return res.status(200).json({
        reports: rows.slice(0, 50),
        next: rows.length > 50 ? rows[49].id : null,
      });
    }

    const { problemId, page, type, message } = req.body || {};
    const description = typeof message === 'string' ? message.trim() : '';
    const route = typeof page === 'string' && page.length <= 200 ? pagePattern.exec(page) : null;
    if (typeof problemId !== 'string' || !/^[a-z0-9-]{1,120}$/.test(problemId)
      || !route || problemId !== `${route[2]}-${route[1]}-${route[3]}-${route[4]}`
      || !types.includes(type) || !description || description.length > 500 || description.includes('\0')) {
      return res.status(400).end();
    }

    const day = new Date().toISOString().slice(0, 10);
    const bucket = createHmac('sha256', rateSecret).update(`report:${day}:${ip || 'unknown'}`).digest('hex');
    const stored = await store.save({ problemId, page, type, description, bucket, day });
    return res.status(stored ? 201 : 429).end();
  } catch {
    console.error('오류 신고 DB 요청 실패');
    return res.status(500).end();
  }
}
