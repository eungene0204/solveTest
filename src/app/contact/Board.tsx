'use client';
import { useEffect, useState, type FormEvent } from 'react';

type Reply = { id: number; body: string; created_at: string; can_delete: boolean };
type Post = { id: number; title: string; body: string; created_at: string; can_delete: boolean; replies: Reply[] };

function PasswordField() {
  return <label>삭제 비밀번호 <span className="muted small">8~128자 · 잊어버리면 직접 삭제할 수 없습니다</span><input name="password" type="password" minLength={8} maxLength={128} autoComplete="new-password" required /></label>;
}

function DeleteForm({ id, type, onDeleted }: { id: number; type: 'post' | 'reply'; onDeleted: () => void }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function remove(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/board', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, type, password }) });
      if (!response.ok) { const result = await response.json(); throw new Error(result.error || '삭제하지 못했습니다.'); }
      onDeleted();
    } catch (err) { setError(err instanceof Error ? err.message : '삭제하지 못했습니다.'); }
    finally { setBusy(false); }
  }
  return <details><summary>{type === 'post' ? '문의 삭제' : '답변 삭제'}</summary><form className="board-form" onSubmit={remove}>
    {type === 'post' && <p>문의를 삭제하면 달린 답변도 모두 삭제됩니다.</p>}
    <label>삭제 비밀번호<input name="password" type="password" minLength={8} maxLength={128} autoComplete="current-password" required /></label>
    <button disabled={busy}>삭제하기</button><span role="alert">{error}</span>
  </form></details>;
}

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
      const response = await fetch('/api/board', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: data.get('title'), body: data.get('body'), password: data.get('password'), postId }) });
      if (!response.ok) { const result = await response.json(); throw new Error(result.error || '등록하지 못했습니다.'); }
      form.reset(); await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : '등록하지 못했습니다.'); }
    finally { setBusy(false); }
  }
  const date = (value: string) => new Date(value).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' });
  return <>
    <details open><summary>문의 글 쓰기</summary><form className="board-form" onSubmit={event => void submit(event)}>
      <label>제목<input name="title" required maxLength={100} /></label>
      <label>내용<textarea name="body" required maxLength={2000} /></label>
      <PasswordField />
      <button className="primary" disabled={busy}>공개 글 등록</button>
    </form></details>
    <p role="status">{message}</p>
    {!message && posts.length === 0 && <p>아직 등록된 문의가 없습니다.</p>}
    <ul className="board-list">{posts.map(post => <li key={post.id}><details><summary>{post.title} <span className="muted small">· 답변 {post.replies.length}개 · {date(post.created_at)}</span></summary>
      <p className="board-text">{post.body}</p>
      {post.can_delete ? <DeleteForm id={post.id} type="post" onDeleted={() => setPosts(current => current.filter(item => item.id !== post.id))} /> : <p className="muted small">이 문의는 비밀번호 기능 도입 전에 작성되어 운영자만 삭제할 수 있습니다.</p>}
      {post.replies.map(reply => <div className="board-reply" key={reply.id}><span className="muted small">{date(reply.created_at)}</span><p className="board-text">{reply.body}</p>{reply.can_delete ? <DeleteForm id={reply.id} type="reply" onDeleted={() => setPosts(current => current.map(item => item.id === post.id ? { ...item, replies: item.replies.filter(entry => entry.id !== reply.id) } : item))} /> : <p className="muted small">이 답변은 운영자만 삭제할 수 있습니다.</p>}</div>)}
      <form className="board-form" onSubmit={event => void submit(event, post.id)}><label>답변<textarea name="body" required maxLength={2000} /></label><PasswordField /><button disabled={busy}>답변 등록</button></form>
    </details></li>)}</ul>
    {hasMore && <button onClick={() => void load(posts[posts.length - 1].id)}>이전 문의 더 보기</button>}
  </>;
}
