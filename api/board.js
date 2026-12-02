import { neon } from '@neondatabase/serverless';
import { createHash } from 'node:crypto';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.DATABASE_URL || !process.env.BOARD_RATE_SECRET) return res.status(503).json({ error: '게시판을 준비 중입니다.' });
  const sql = neon(process.env.DATABASE_URL);
  try {
    if (req.method === 'GET') {
      const before = Number(req.query?.before || 2147483647);
      if (!Number.isSafeInteger(before) || before < 1) return res.status(400).json({ error: '잘못된 요청입니다.' });
      const posts = await sql`SELECT id, title, body, created_at FROM board_posts WHERE id < ${before} ORDER BY id DESC LIMIT 20`;
      const ids = posts.map(post => post.id);
      const replies = ids.length ? await sql`SELECT id, post_id, body, created_at FROM board_replies WHERE post_id = ANY(${ids}::int[]) ORDER BY id` : [];
      return res.status(200).json(posts.map(post => ({ ...post, replies: replies.filter(reply => reply.post_id === post.id) })));
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: '지원하지 않는 요청입니다.' }); }
    const { title, body, postId } = req.body || {};
    const text = typeof body === 'string' ? body.trim() : '';
    const heading = typeof title === 'string' ? title.trim() : '';
    const isReply = postId !== undefined && postId !== null;
    if (!text || text.length > 2000 || (!isReply && (!heading || heading.length > 100)) || (isReply && (!Number.isSafeInteger(postId) || postId < 1))) return res.status(400).json({ error: '제목은 100자, 내용은 2,000자 이내로 입력해 주세요.' });
    const ip = req.headers['x-real-ip'] || req.socket.remoteAddress || 'unknown';
    const bucket = createHash('sha256').update(`${process.env.BOARD_RATE_SECRET}:${ip}:${new Date().toISOString().slice(0, 10)}`).digest('hex');
    await sql`DELETE FROM board_rate_limits WHERE day < CURRENT_DATE - 1`;
    const attempts = await sql`INSERT INTO board_rate_limits (bucket, count, day) VALUES (${bucket}, 1, CURRENT_DATE) ON CONFLICT (bucket) DO UPDATE SET count = board_rate_limits.count + 1 RETURNING count`;
    if (attempts[0].count > 20) return res.status(429).json({ error: '오늘 등록 가능한 횟수를 초과했습니다. 내일 다시 시도해 주세요.' });
    if (isReply) {
      const result = await sql`INSERT INTO board_replies (post_id, body) SELECT id, ${text} FROM board_posts WHERE id = ${postId} RETURNING id`;
      if (!result.length) return res.status(404).json({ error: '문의 글을 찾을 수 없습니다.' });
    } else await sql`INSERT INTO board_posts (title, body) VALUES (${heading}, ${text})`;
    return res.status(201).json({ ok: true });
  } catch (error) { console.error('board error', error); return res.status(500).json({ error: '처리하지 못했습니다. 잠시 후 다시 시도해 주세요.' }); }
}
