# 2026학년도 수능 사회탐구 공개 진행

사용자 요청(2026-12-12): 동아시아사·세계사·경제·정치와 법·사회·문화를 공개한다.

| 과목 | 상태 |
| - | - |
| 동아시아사·세계사·경제·정치와 법 | 각 20/20 공개 (2026-12-12) |
| 사회·문화 | 원문 추출과 크롭 좌표까지 완료. 본문·해설 작성부터 남음 |

## 사회·문화 이어서 하기

작업 파일은 `.cache/soc26/`에 있다(git 제외).

1. `culture.json`: 문항별 쪽·크롭 좌표·PDF 텍스트. 단별 이미지는 `.cache/view/sheet-culture-{1..4}{L,R}-g-1250.jpg` 8장(아직 읽지 않음).
2. `[숫자～숫자]` 공유 자료가 있는지 `culture.txt`에서 먼저 찾는다.
3. `c-culture.mjs`에 해설을 쓴다. 형식은 `c-law.mjs`·`c-econ.mjs`를 앞부분만 참고한다. 그림·표가 있는 문항은 문항 전체 이미지, 글만 있는 문항은 `text:1`.
4. `node .cache/soc26/gen.mjs culture -v` → `node .cache/soc26/v.mjs culture`(원문 글자 대조) → `npm run crop -- <문항 id 20개>`.
5. 공식 정답(줄인 정답표 이미지에서 읽어 `gen.mjs`의 KEY에 입력함. 풀이와 다르면 `.cache/ethics26/sat_main_ans_6ILNP157_1.png`의 사회·문화 행을 확대해 다시 확인): 5 2 1 4 1 / 1 2 5 4 3 / 4 1 2 4 5 / 5 4 2 3 3.
6. `hard:1` 문항은 해설을 보지 않은 새 맥락에서 재풀이한다(표 계산 문항 위주).
7. `npm run build:preview` → `node .cache/soc26/mobile.mjs 1 culture` → `node .cache/soc26/publish.mjs culture` → `npm test`, `npm run check`, 두 빌드.
8. 끝나면 이 파일을 지우고 `docs/roadmap.md` 4e를 고친다.
