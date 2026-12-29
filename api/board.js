import { neon } from '@neondatabase/serverless';
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);
const validPassword = password => typeof password === 'string' && password.length > 0;
async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = await scrypt(password, salt, 64);
  return `${salt}:${hash.toString('hex')}`;
}
async function verifyPassword(password, stored) {
  if (typeof stored !== 'string' || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored)) return false;
  const [salt, digest] = stored.split(':');
  const hash = await scrypt(password, salt, 64);
  return timingSafeEqual(hash, Buffer.from(digest, 'hex'));
}

async function notifyNewPost(id, title, body) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `다풀어 새 문의 #${id}\n\n${title}\n\n${body}`,
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(3000),
      redirect: 'error',
    });
    if (!response.ok) console.error('telegram board notification rejected', id, response.status);
  } catch {
    console.error('telegram board notification failed', id);
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.DATABASE_URL || !process.env.BOARD_RATE_SECRET) return res.status(503).json({ error: '게시판을 준비 중입니다.' });
  const sql = neon(process.env.DATABASE_URL);
  try {
    if (req.method === 'GET') {
      if (req.query?.id !== undefined) {
        const id = Number(req.query.id);
        if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: '잘못된 요청입니다.' });
        const posts = await sql`SELECT id, title, body, created_at, password_hash IS NOT NULL AS can_delete FROM board_posts WHERE id = ${id}`;
        if (!posts.length) return res.status(404).json({ error: '문의를 찾을 수 없습니다.' });
        const replies = await sql`SELECT id, post_id, body, created_at, password_hash IS NOT NULL AS can_delete FROM board_replies WHERE post_id = ${id} ORDER BY id`;
        return res.status(200).json({ ...posts[0], replies });
      }
      const before = Number(req.query?.before || 2147483647);
      if (!Number.isSafeInteger(before) || before < 1) return res.status(400).json({ error: '잘못된 요청입니다.' });
      const posts = await sql`SELECT id, title, body, created_at, password_hash IS NOT NULL AS can_delete FROM board_posts WHERE id < ${before} ORDER BY id DESC LIMIT 20`;
      const ids = posts.map(post => post.id);
      const replies = ids.length ? await sql`SELECT id, post_id, body, created_at, password_hash IS NOT NULL AS can_delete FROM board_replies WHERE post_id = ANY(${ids}::int[]) ORDER BY id` : [];
      return res.status(200).json(posts.map(post => ({ ...post, replies: replies.filter(reply => reply.post_id === post.id) })));
    }
    if (req.method !== 'POST' && req.method !== 'DELETE') { res.setHeader('Allow', 'GET, POST, DELETE'); return res.status(405).json({ error: '지원하지 않는 요청입니다.' }); }
    const { title, body, postId, password, id, type } = req.body || {};
    const text = typeof body === 'string' ? body.trim() : '';
    const heading = typeof title === 'string' ? title.trim() : '';
    const isReply = postId !== undefined && postId !== null;
    if (!validPassword(password)) return res.status(400).json({ error: '삭제 비밀번호를 입력해 주세요.' });
    if (req.method === 'POST' && (!text || text.length > 2000 || (!isReply && (!heading || heading.length > 100)) || (isReply && (!Number.isSafeInteger(postId) || postId < 1)))) return res.status(400).json({ error: '제목은 100자, 내용은 2,000자 이내로 입력해 주세요.' });
    if (req.method === 'DELETE' && (!Number.isSafeInteger(id) || id < 1 || !['post', 'reply'].includes(type))) return res.status(400).json({ error: '잘못된 요청입니다.' });
    const ip = req.headers['x-real-ip'] || req.socket.remoteAddress || 'unknown';
    const bucket = createHash('sha256').update(`${process.env.BOARD_RATE_SECRET}:${ip}:${req.method}:${new Date().toISOString().slice(0, 10)}`).digest('hex');
    await sql`DELETE FROM board_rate_limits WHERE day < CURRENT_DATE - 1`;
    const attempts = await sql`INSERT INTO board_rate_limits (bucket, count, day) VALUES (${bucket}, 1, CURRENT_DATE) ON CONFLICT (bucket) DO UPDATE SET count = board_rate_limits.count + 1 RETURNING count`;
    if (attempts[0].count > 20) return res.status(429).json({ error: '오늘 등록 가능한 횟수를 초과했습니다. 내일 다시 시도해 주세요.' });
    if (req.method === 'DELETE') {
      const rows = type === 'post' ? await sql`SELECT password_hash FROM board_posts WHERE id = ${id}` : await sql`SELECT password_hash FROM board_replies WHERE id = ${id}`;
      if (!rows.length || !(await verifyPassword(password, rows[0].password_hash))) return res.status(403).json({ error: '비밀번호가 일치하지 않거나 삭제할 수 없는 글입니다.' });
      const deleted = type === 'post' ? await sql`DELETE FROM board_posts WHERE id = ${id} AND password_hash = ${rows[0].password_hash} RETURNING id` : await sql`DELETE FROM board_replies WHERE id = ${id} AND password_hash = ${rows[0].password_hash} RETURNING id`;
      return deleted.length ? res.status(200).json({ ok: true }) : res.status(404).json({ error: '이미 삭제된 글입니다.' });
    }
    const passwordHash = await hashPassword(password);
    if (isReply) {
      const result = await sql`INSERT INTO board_replies (post_id, body, password_hash) SELECT id, ${text}, ${passwordHash} FROM board_posts WHERE id = ${postId} RETURNING id`;
      if (!result.length) return res.status(404).json({ error: '문의 글을 찾을 수 없습니다.' });
    } else {
      const [post] = await sql`INSERT INTO board_posts (title, body, password_hash) VALUES (${heading}, ${text}, ${passwordHash}) RETURNING id`;
      await notifyNewPost(post.id, heading, text);
    }
    return res.status(201).json({ ok: true });
  } catch (error) { console.error('board error', error); return res.status(500).json({ error: '처리하지 못했습니다. 잠시 후 다시 시도해 주세요.' }); }
}
