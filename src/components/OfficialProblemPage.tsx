'use client';

import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist';
import type { ProblemData } from '../lib/schema';

type Props = {
  url: string;
  zipEntry?: string;
  page: number;
  number: string;
  crop?: ProblemData['paperCrop'];
  passages?: ProblemData['passageCrops'];
};

export default function OfficialProblemPage({ url, zipEntry, page, number, crop, passages }: Props) {
  const scroll = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    const abort = new AbortController();
    let document: PDFDocumentLoadingTask | undefined;
    let drawing: RenderTask | undefined;

    async function render() {
      const pdf = await import('pdfjs-dist');
      if (!active || !scroll.current) return;
      pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href;
      let input: { url: string } | { data: Uint8Array } = { url };
      if (zipEntry) {
        const { unzipSync } = await import('fflate');
        const response = await fetch(url, { signal: abort.signal });
        if (!response.ok) throw new Error('공식 문제지 압축 파일을 받지 못했습니다.');
        const archive = new Uint8Array(await response.arrayBuffer());
        const legacyNames = new TextDecoder('euc-kr', { fatal: true });
        const entries = unzipSync(archive, {
          filter: ({ name }) => {
            if (name === zipEntry) return true;
            // EBSi의 일부 ZIP은 CP949 파일명에 UTF-8 플래그를 붙이지 않는다.
            if (Array.from(name).some((char) => char.charCodeAt(0) > 255)) return false;
            try {
              return legacyNames.decode(Uint8Array.from(name, (char) => char.charCodeAt(0))) === zipEntry;
            } catch {
              return false;
            }
          },
        });
        const data = entries[zipEntry] ?? Object.values(entries)[0];
        if (!data) throw new Error('압축 파일에 지정한 문제지가 없습니다.');
        input = { data };
      }
      if (!active) return;
      document = pdf.getDocument({ ...input, enableXfa: false });
      const source = await document.promise;
      if (!active || !scroll.current) return;
      const canvases = scroll.current.querySelectorAll('canvas');
      const regions = [...(passages ?? []), crop ? [page, ...crop] : [page, 0, 0, 1, 1]];
      for (const [index, [pageNumber, left, top, right, bottom]] of regions.entries()) {
        const sheet = await source.getPage(pageNumber);
        if (!active) return;
        const viewport = sheet.getViewport({ scale: 2.4 });
        const target = canvases[index];
        target.width = Math.ceil(viewport.width * (right - left));
        target.height = Math.ceil(viewport.height * (bottom - top));
        drawing = sheet.render({
          canvas: target,
          viewport,
          transform: [1, 0, 0, 1, -left * viewport.width, -top * viewport.height],
        });
        await drawing.promise;
      }
      if (active) setStatus('ready');
    }

    render().catch(() => {
      if (active) setStatus('error');
    });

    return () => {
      active = false;
      abort.abort();
      drawing?.cancel();
      void document?.destroy().catch(() => {});
    };
  }, [url, zipEntry, page, crop, passages]);

  return (
    <section className="problem official-problem-page" aria-label="문제">
      <h2 className="official-problem-title">{crop ? `공식 문제지 ${number}번` : `공식 문제지 ${page}쪽`}</h2>
      {status === 'loading' && <p role="status">문제지를 불러오는 중입니다.</p>}
      {status === 'error' && <p role="status">문제지를 불러오지 못했습니다. 과목 목록에서 공식 문제지를 열 수 있습니다.</p>}
      <div ref={scroll} className="official-problem-scroll" hidden={status !== 'ready'} tabIndex={status === 'ready' ? 0 : undefined} aria-label="문제지 화면">
        {passages?.map(([passagePage, left, top]) => (
          <canvas key={`${passagePage}-${left}-${top}`} role="img" aria-label={`${number}번 공통 자료`} />
        ))}
        <canvas role="img" aria-label={crop ? `공식 문제지 ${number}번` : `${number}번이 있는 공식 문제지 ${page}쪽`} />
      </div>
    </section>
  );
}
