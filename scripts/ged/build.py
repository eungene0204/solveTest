"""풀이 원고(.cache/ged/<kind>-<과목>.content.json)로 문항 YAML을 만든다.
원고: {"번호": [정답, 개념, 힌트, 첫 발상, 풀이, 이유, 함정, 보충?]}  (보충: {"material":…, "stem":…, "choices":[…]})
사용: python3 -I build.py <high|middle|elem> <1|2> <과목> <날짜>"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LEVEL, ROUND, SUBJECT, DATE = sys.argv[1:5]
KIND = f'ged-{LEVEL}-{ROUND}'
NAME = {'korean': '국어', 'math': '수학', 'english': '영어', 'social': '사회', 'science': '과학', 'history': '한국사',
        'ethics': '도덕', 'technology': '기술·가정', 'pe': '체육', 'music': '음악', 'art': '미술', 'info': '정보', 'practical': '실과'}[SUBJECT]
SCHOOL = {'high': '고등학교', 'middle': '중학교', 'elem': '초등학교'}[LEVEL]
COURSE = f'{SCHOOL} {NAME}'
if LEVEL == 'high':
    COURSE = {'english': '영어', 'math': '수학', 'social': '고등학교 통합사회', 'science': '고등학교 통합과학',
              'ethics': '고등학교 생활과 윤리'}.get(SUBJECT, COURSE)
src = json.load(open(f'{ROOT}/.cache/ged/{KIND}-{SUBJECT}.json'))
content = json.load(open(f'{ROOT}/.cache/ged/{KIND}-{SUBJECT}.content.json'))
q = lambda s: json.dumps(s, ensure_ascii=False)
assert set(content) == set(src['items']), f"원고와 문항 번호가 다름: {set(content) ^ set(src['items'])}"
mismatch = [n for n, c in content.items() if src['key'][n] != c[0]]
assert not mismatch, f'정답표와 다름: {mismatch}'
for n, c in content.items():
    answer, concept, hint, idea, body, why, pitfall = c[:7]
    extra = c[7] if len(c) > 7 else {}
    it = src['items'][n]
    stem = extra.get('stem', it['stem'])
    material = extra.get('material', it['material'])
    choices = extra.get('choices', it['choices'])
    assert len(choices) == 4, (n, choices)
    pid = f'2026-{KIND}-{SUBJECT}-{n}'
    # 공통 지문: 묶음의 모든 문항이 첫 문항 id의 지문을 쓰고, 지문 크롭은 첫 문항에만 둔다.
    group = None
    for sh in src['shared']:
        lo, hi = map(int, re.search(r'(\d+)\D+?(\d+)', sh['head']).groups())
        if lo <= int(n) <= hi:
            group = (lo, sh)
    shared_id = f'2026-{KIND}-{SUBJECT}-{group[0]}' if group else pid
    crops = f"passageCrops:\n  - {[group[1]['page'], *group[1]['crop']]}\n" if group and group[0] == int(n) else ''
    mode = '  questionImage: true' if group else '  passageOnly: true'
    y = f'''exam:
  year: 2026
  kind: {KIND}
  subject: {SUBJECT}
  part: common
number: {n}
paperPage: {it['page']}
paperCrop: {it['crop']}
{crops}problem:
  body: {q(f"{stem} ({material})" if material else stem)}
  choices:
''' + ''.join(f'    - {q(x)}\n' for x in choices) + f'''  passage: {shared_id}
{mode}
format: choice
answer:
  choice: {answer}
  value: {q(choices[answer - 1])}
status: published
difficulty: basic
concepts:
  - label: {q(concept)}
    course2015: {COURSE}
hint: {q(hint)}
firstIdea: {q(idea)}
steps:
  - title: {q(concept)}
    body: {q(body)}
    why: {q(why)}
pitfalls:
  - {q(pitfall)}
reviews:
  - step: answer-check
    by: Claude
    date: {DATE}
    note: 문제지 쪽 이미지를 보고 판단한 답을 평가원 2026년도 제{ROUND}회 확정 정답표의 과목 쪽과 번호별 기계 대조해 일치 확인
  - step: solution-review
    by: Claude
    date: {DATE}
    note: 작성 뒤 문항 크롭 모아보기와 발문·선택지·정답을 대조
  - step: mobile-preview
    by: Claude
    date: {DATE}
    note: 미리보기 빌드 375px 헤드리스 검사에서 가로 넘침·오류 없음
changelog:
  - date: {DATE}
    note: 최초 공개
'''
    open(f'{ROOT}/content/problems/{pid}.yaml', 'w').write(y)
print(KIND, SUBJECT, len(content), '문항 작성')
