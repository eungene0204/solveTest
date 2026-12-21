import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: '이용약관',
  description: '다풀어 이용 방법, 개인정보 저장 범위, 콘텐츠 출처와 오류 신고 안내입니다.',
  path: '/terms/',
});

export default function TermsPage() {
  const hasAds = Boolean(process.env.PUBLIC_ADSENSE_CLIENT && process.env.PUBLIC_ADSENSE_SLOT);

  return (
    <article>
      <h1>이용약관</h1>

      <h2>서비스 이용</h2>
      <p>다풀어는 시험별 기출문제와 힌트, 풀이를 제공하는 무료 학습 사이트입니다. 회원가입이나 로그인 없이 이용할 수 있습니다.</p>

      <h2>개인정보와 브라우저 저장</h2>
      <p>다풀어는 이용자 계정을 만들지 않으며 이름, 이메일, 전화번호 등 이용자를 식별하는 정보를 요청하거나 별도로 저장하지 않습니다.</p>
      <p>문의 게시판의 글과 답변은 공개되므로 개인정보를 입력하지 마세요. 게시판 남용 방지를 위해 접속 주소를 날짜별로 변환한 값을 등록 횟수 제한에 사용합니다.</p>
      <p>문항 열람을 확인하기 위해 열어 본 문항 번호를 현재 브라우저 탭에 임시로 기록합니다. 이 기록은 다풀어 서버로 전송되지 않으며 탭을 닫으면 사라집니다.</p>
      <p>서비스 이용 현황을 분석하기 위해 Google 태그 관리자를 사용합니다. 연결된 분석 태그에 따라 방문 페이지 주소와 문항 열람·힌트·풀이 등의 이용 이벤트가 Google에 전송될 수 있으며, 브라우저 쿠키가 사용될 수 있습니다.{' '}
        <a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google의 정보 사용 안내</a>
      </p>
      {hasAds && (
        <p>
          Google 광고가 표시되는 페이지에서는 브라우저가 IP 주소와 방문 페이지 주소를 Google에 전송할 수 있으며, Google이 광고용 쿠키를 사용할 수 있습니다.{' '}
          <a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google의 정보 사용 안내</a>
        </p>
      )}

      <h2>콘텐츠 출처와 이용</h2>
      <p>문제는 각 시행기관(한국교육과정평가원 등)의 시험 문항을 옮겨 적은 것으로 저작권은 시행기관에 있습니다. 힌트와 풀이는 자체 작성했습니다.</p>
      <p>원문과 공식 정답은 시행기관의 공개 자료에서 확인할 수 있습니다.</p>

      <h2>오류 신고와 수정</h2>
      <p>해설 오류는 각 문항 페이지 하단에서 신고할 수 있습니다. 신고 설명에는 이름, 연락처 등 개인정보를 적지 말아 주세요. 확인된 오류는 풀이와 수정 기록에 반영합니다.</p>
    </article>
  );
}
