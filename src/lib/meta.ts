import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '../site';
import { PREVIEW } from './problems';

/** 대표 도메인을 바꿀 때 SITE_URL로 지정한다. */
export const SITE_URL = process.env.SITE_URL || 'https://www.examatlas.study';

interface PageMeta {
  title: string;
  description?: string;
  /** 사이트 안 경로 (끝에 / 포함). canonical·og:url에 쓰인다. */
  path?: string;
  /** 검색 노출 제외 (준비 중·오류·수정 중 페이지). 미리보기 빌드는 전부 noindex. */
  noindex?: boolean;
  type?: 'website' | 'article';
}

/** 모든 페이지의 <head> 메타데이터. 페이지마다 generateMetadata/metadata에서 이것만 쓴다. */
export function pageMeta({ title, description = SITE_DESCRIPTION, path, noindex = false, type = 'website' }: PageMeta): Metadata {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const canonical = path ? new URL(path, SITE_URL).href : undefined;
  return {
    title: { absolute: fullTitle },
    description,
    // RSS 구독기가 어느 페이지에서든 피드를 찾도록 모든 페이지에 피드 링크를 단다.
    alternates: { canonical, types: { 'application/rss+xml': [{ url: '/feed.xml', title: SITE_NAME }] } },
    robots: noindex || PREVIEW ? { index: false, follow: false } : undefined,
    openGraph: { title: fullTitle, description, url: canonical, type, siteName: SITE_NAME, locale: 'ko_KR' },
  };
}
