'use client';

import { useRef } from 'react';

/** 공식 문제지에서 잘라 둔 지문 이미지를 팝업으로 보여준다 (ADR 0007). 눌렀을 때만 이미지를 불러온다. */
export default function PassageDialog({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn primary" onClick={() => ref.current?.showModal()}>
        지문 보기
      </button>
      <dialog
        ref={ref}
        className="passage-dialog"
        aria-label={label}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <form method="dialog" className="passage-bar">
          <span className="small muted">{label}</span>
          <button className="btn">닫기</button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${label} 지문과 선택지(공식 문제지 일부)`} loading="lazy" />
      </dialog>
    </>
  );
}
