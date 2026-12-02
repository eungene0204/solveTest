'use client';
import { useEffect, useState, type FormEvent } from 'react';

type Reply = { id: number; body: string; created_at: string; can_delete: boolean };
type Post = { id: number; title: string; body: string; created_at: string; can_delete: boolean; replies: Reply[] };
const date = (value: string) => new Date(value).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' });

function PasswordField() {
  return <label>삭제 비밀번호 <span className="muted small">잊어버리면 직접 삭제할 수 없습니다</span><input name="password" type="password" autoComplete="new-password" required /></label>;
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
  return <details className="board-delete"><summary>{type === 'post' ? '문의 삭제' : '답변 삭제'}</summary><form className="board-form" onSubmit={remove}>
    {type === 'post' && <p>문의를 삭제하면 달린 답변도 모두 삭제됩니다.</p>}
    <label>삭제 비밀번호<input name="password" type="password" autoComplete="current-password" required /></label>
    <button disabled={busy}>삭제하기</button><span role="alert">{error}</span>
  </form></details>;
}

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [post, setPost] = useState<Post | null>(null);
  const [view, setView] = useState<string | null>(null);
  const [message, setMessage] = useState('글을 불러오는 중입니다.');
  const [formMessage, setFormMessage] = useState('');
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
  async function loadPost(id: number) {
    setPost(null); setMessage('글을 불러오는 중입니다.');
    try {
      const response = await fetch(`/api/board?id=${id}`, { cache: 'no-store' });
      if (!response.ok) throw new Error();
      setPost(await response.json()); setMessage('');
    } catch { setMessage('문의 글을 불러오지 못했습니다. 삭제되었거나 일시적인 오류일 수 있습니다.'); }
  }
  useEffect(() => {
    function syncView() { setView(window.location.hash.slice(1)); setFormMessage(''); }
    syncView(); window.addEventListener('hashchange', syncView);
    return () => window.removeEventListener('hashchange', syncView);
  }, []);
  useEffect(() => {
    if (view === null) return;
    if (!view) void load();
    else if (/^post-\d+$/.test(view)) void loadPost(Number(view.slice(5)));
  }, [view]);
  async function submit(event: FormEvent<HTMLFormElement>, postId?: number) {
    event.preventDefault();
    const form = event.currentTarget, data = new FormData(form);
    setBusy(true); setFormMessage('');
    try {
      const response = await fetch('/api/board', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: data.get('title'), body: data.get('body'), password: data.get('password'), postId }) });
      if (!response.ok) { const result = await response.json(); throw new Error(result.error || '등록하지 못했습니다.'); }
      form.reset();
      if (postId) await loadPost(postId);
      else window.location.hash = '';
    } catch (error) { setFormMessage(error instanceof Error ? error.message : '등록하지 못했습니다.'); }
    finally { setBusy(false); }
  }
  if (view === 'write') return <section className="board-view">
    <div className="board-heading"><h2>문의 글쓰기</h2><a href="#">목록으로</a></div>
    <p className="muted small">문의 내용은 누구나 볼 수 있습니다. 개인정보는 입력하지 마세요.</p>
    <form className="board-form" onSubmit={event => void submit(event)}>
      <label>제목<input name="title" required maxLength={100} placeholder="문의 제목을 입력해 주세요" /></label>
      <label>내용<textarea name="body" required maxLength={2000} placeholder="문의 내용을 입력해 주세요" /></label>
      <PasswordField /><p role="alert">{formMessage}</p>
      <div className="board-actions"><a className="btn" href="#">취소</a><button className="primary" disabled={busy}>등록하기</button></div>
    </form>
  </section>;
  if (view && /^post-\d+$/.test(view)) return <section className="board-view">
    <div className="board-heading"><h2>문의 상세</h2><a href="#">목록으로</a></div>
    <p role="status">{message}</p>
    {post && <article className="board-post">
      <div className="board-post-header"><h3>{post.title}</h3><span className="muted small">{date(post.created_at)} · 답변 {post.replies.length}</span></div>
      <p className="board-text board-post-body">{post.body}</p>
      {post.can_delete ? <DeleteForm id={post.id} type="post" onDeleted={() => { window.location.hash = ''; }} /> : <p className="muted small">이 문의는 비밀번호 기능 도입 전에 작성되어 운영자만 삭제할 수 있습니다.</p>}
      <section className="board-replies"><h3>답변 {post.replies.length}</h3>
        {post.replies.length === 0 && <p className="muted small">아직 등록된 답변이 없습니다.</p>}
        {post.replies.map(reply => <div className="board-reply" key={reply.id}><span className="muted small">{date(reply.created_at)}</span><p className="board-text">{reply.body}</p>{reply.can_delete ? <DeleteForm id={reply.id} type="reply" onDeleted={() => setPost(current => current ? { ...current, replies: current.replies.filter(item => item.id !== reply.id) } : null)} /> : <p className="muted small">이 답변은 운영자만 삭제할 수 있습니다.</p>}</div>)}
        <form className="board-form" onSubmit={event => void submit(event, post.id)}><label>답변 작성<textarea name="body" required maxLength={2000} placeholder="답변을 입력해 주세요" /></label><PasswordField /><p role="alert">{formMessage}</p><button disabled={busy}>답변 등록</button></form>
      </section>
    </article>}
  </section>;
  return <section className="board-view">
    <div className="board-heading"><h2>문의 목록</h2><a className="btn primary" href="#write">글쓰기</a></div>
    <p role="status">{message}</p>
    {!message && posts.length === 0 && <p className="board-empty">아직 등록된 문의가 없습니다.<br />궁금한 점이나 의견을 남겨 주세요.</p>}
    <ul className="board-list">{posts.map(item => <li key={item.id}><a href={`#post-${item.id}`}><span className="board-list-title">{item.title}</span><span className="board-list-meta">답변 {item.replies.length} · {date(item.created_at)}</span></a></li>)}</ul>
    {hasMore && <button onClick={() => void load(posts[posts.length - 1].id)}>이전 문의 더 보기</button>}
  </section>;
}
