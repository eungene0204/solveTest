import { pageMeta } from '../../lib/meta';
import Reports from './Reports';

export const metadata = pageMeta({
  title: '오류 신고 관리',
  description: '운영자용 오류 신고 관리 화면입니다.',
  path: '/console/',
  noindex: true,
});

export default function ConsolePage() {
  return <section><h1>오류 신고 관리</h1><Reports /></section>;
}
