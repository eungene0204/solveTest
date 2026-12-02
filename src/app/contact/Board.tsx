'use client';
import { useEffect, useState, type FormEvent } from 'react';

type Reply = { id: number; body: string; created_at: string };
type Post = { id: number; title: string; body: string; created_at: string; replies: Reply[] };

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [message, setMessage] = useState('글을 불러오는 중입니다.');
  const [busy, setBusy] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  async function load(before?: number) {
    try {
      const response = await fetch(before ? `/api/board?before=${before}` : '/api/board', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const received: Post[] = await response.json();
      setPosts(current => before ? [...current, ...received] : received); setHasMore(received.length === 20); setMessage('');
    } catch { setMessage('문의 글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
  }
  useEffect(() => { void load(); }, []);
  async function submit(event: FormEvent<HTMLFormElement>, postId?: number) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/board', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: data.get('title'), body: data.get('body'), postId }) });
      if (!response.ok) { const result = await response.json(); throw new Error(result.error || '등록하지 못했습니다.'); }
      form.reset(); await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : '등록하지 못했습니다.'); }
    finally { setBusy(false); }
  }
  const date = (value: string) => new Date(value).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' });
  return <>
    <details><summary>문의 글 쓰기</summary><form className="board-form" onSubmit={event => void submit(event)}>
      <label>제목<input name="title" required maxLength={100} /></label>
      <label>내용<textarea name="body" required maxLength={2000} /></label>
      <button className="primary" disabled={busy}>공개 글 등록</button>
    </form></details>
    <p role="status">{message}</p>
    {!message && posts.length === 0 && <p>아직 등록된 문의가 없습니다.</p>}
    <ul className="board-list">{posts.map(post => <li key={post.id}><details><summary>{post.title} <span className="muted small">· 답변 {post.replies.length}개 · {date(post.created_at)}</span></summary>
      <p className="board-text">{post.body}</p>
      {post.replies.map(reply => <div className="board-reply" key={reply.id}><span className="muted small">{date(reply.created_at)}</span><p className="board-text">{reply.body}</p></div>)}
      <form className="board-form" onSubmit={event => void submit(event, post.id)}><label>답변<textarea name="body" required maxLength={2000} /></label><button disabled={busy}>답변 등록</button></form>
    </details></li>)}</ul>
    {hasMore && <button onClick={() => void load(posts[posts.length - 1].id)}>이전 문의 더 보기</button>}
  </>;
}
