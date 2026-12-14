import { pageMeta } from '../../lib/meta';
import Board from './Board';

export const metadata = pageMeta({ title: '문의하기', description: '시험 문제와 사이트에 관한 문의와 의견을 나눕니다.', path: '/contact/', noindex: true });

export default function ContactPage() {
  return <section><h1>문의하기</h1><p>시험 문제나 해설의 오류, 사이트에 대한 의견을 남겨 주세요.</p><p className="muted small">글과 답변은 누구나 볼 수 있습니다. 이름, 연락처 등 개인정보는 적지 마세요.</p><Board /></section>;
}
