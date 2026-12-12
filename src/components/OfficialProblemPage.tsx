'use client';

import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist';

export default function OfficialProblemPage({ url, page, number }: { url: string; page: number; number: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    let active = true;
    let document: PDFDocumentLoadingTask | undefined;
    let drawing: RenderTask | undefined;

    async function render() {
      const pdf = await import('pdfjs-dist');
      if (!active || !canvas.current) return;
      pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href;
      document = pdf.getDocument({ url, enableXfa: false });
      const source = await document.promise;
      const sheet = await source.getPage(page);
      if (!active || !canvas.current) return;
      const viewport = sheet.getViewport({ scale: 2.4 });
      const target = canvas.current;
      target.width = viewport.width;
      target.height = viewport.height;
      drawing = sheet.render({ canvas: target, viewport });
      await drawing.promise;
      if (active) setStatus('ready');
    }

    render().catch(() => {
      if (active) setStatus('error');
    });

    return () => {
      active = false;
      drawing?.cancel();
      void document?.destroy().catch(() => {});
    };
  }, [url, page]);

  return (
    <section className="problem official-problem-page" aria-label="문제">
      <div className="official-problem-toolbar">
        <h2>공식 문제지 {page}쪽</h2>
        {status === 'ready' && (
          <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
            {zoomed ? '화면에 맞추기' : '확대하기'}
          </button>
        )}
      </div>
      {status === 'loading' && <p role="status">문제지를 불러오는 중입니다.</p>}
      {status === 'error' && <p role="status">문제지를 불러오지 못했습니다. 과목 목록에서 공식 문제지를 열 수 있습니다.</p>}
      <div className="official-problem-scroll" hidden={status !== 'ready'} tabIndex={status === 'ready' ? 0 : undefined} aria-label="문제지 화면">
        <canvas ref={canvas} className={zoomed ? 'is-zoomed' : undefined} role="img" aria-label={`${number}번이 있는 공식 문제지 ${page}쪽`} />
      </div>
    </section>
  );
}
