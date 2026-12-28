"""문항 위치·본문·선택지와 정답표를 읽는다. 사용: python3 -I segment.py <high|middle|elem> <1|2> <과목> <정답표.pdf>"""
import json, re, subprocess, sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
LEVEL, ROUND, SUBJECT, KEY = sys.argv[1:5]
KIND = f'ged-{LEVEL}-{ROUND}'
PDF = f'{ROOT}/.cache/papers/2026-{KIND}-{SUBJECT}.pdf'
NAMES = {'korean': '국어', 'math': '수학', 'english': '영어', 'social': '사회', 'science': '과학', 'history': '한국사',
         'ethics': '도덕', 'technology': '기술가정', 'pe': '체육', 'music': '음악', 'art': '미술', 'info': '정보', 'practical': '실과'}
CIRC = '①②③④'

def run(*a):
    return subprocess.run(a, capture_output=True, text=True, check=True).stdout

def answer_key():
    for page in run('swift', f'{ROOT}/scripts/pdf-text.swift', KEY).split('=== PAGE ')[1:]:
        head = re.sub(r'[\s·․‧ㆍ・]', '', page.split('정답표')[0])
        if head.endswith(NAMES[SUBJECT]):
            return {int(n): CIRC.index(c) + 1 for n, c in re.findall(r'(?<!\d)(\d{1,2})\s*([①②③④])', page)}
    raise SystemExit(f'정답표에 {SUBJECT} 없음')

def segment():
    rows = []
    for line in run('swift', f'{HERE}/lines.swift', PDF).splitlines():
        p, col, x0, y0, x1, y1, text = line.split('\t')
        rows.append(dict(p=int(p), col=int(col), x0=float(x0), y0=float(y0), y1=float(y1), text=text.strip()))
    rows = [r for r in rows if (0.14 if r['p'] == 1 else 0.05) < r['y0'] < 0.94]
    rows.sort(key=lambda r: (r['p'], r['col'], round(r['y0'], 3), r['x0']))
    items, shared, cur = {}, [], None
    for r in rows:
        m = re.match(r'^(\d{1,2})\s*\.(\s|$|(?=\D))', r['text'])
        if m and r['x0'] < (0.1 if r['col'] == 0 else 0.535) and int(m.group(1)) == len(items) + 1:
            cur = items[int(m.group(1))] = dict(p=r['p'], col=r['col'], y0=r['y0'], lines=[r])
        elif re.match(r'^[\[※]', r['text']) and r['x0'] < (0.1 if r['col'] == 0 else 0.535) and re.search(r'\d\s*[～~∼]\s*\d', r['text']):
            cur = dict(p=r['p'], col=r['col'], y0=r['y0'], lines=[r])
            shared.append(cur)
        elif cur and (cur['p'], cur['col']) == (r['p'], r['col']):
            cur['lines'].append(r)
        elif cur:
            cur.setdefault('over', []).append(r)
    starts = sorted([*items.values(), *shared], key=lambda i: (i['p'], i['col'], i['y0']))
    for a, b in zip(starts, starts[1:] + [None]):
        same = b and (a['p'], a['col']) == (b['p'], b['col'])
        y1 = b['y0'] - 0.008 if same else 0.928
        x = [0.069, 0.497] if a['col'] == 0 else [0.503, 0.931]
        a['crop'] = [x[0], round(a['y0'] - 0.0075, 4), x[1], round(y1, 4)]
    out = {}
    for n, it in items.items():
        text = '\n'.join(l['text'] for l in it['lines'] + it.get('over', []))
        text = re.sub(r'^\d{1,2}\s*\.\s*', '', text)
        head, *rest = re.split(r'(?=①)', text, maxsplit=1)
        choices = [c.strip() for c in re.split(r'[①②③④]', rest[0]) if c.strip()] if rest else []
        q = re.match(r'^(.*?[?？](?:\s*\[\d점\])?)\s*(.*)$', head, re.S)
        stem, material = (q.group(1), q.group(2)) if q else (head, '')
        stem, material = ' '.join(stem.split()), ' '.join(material.split())
        out[n] = dict(page=it['p'], crop=it['crop'], stem=stem, material=material,
                      choices=[' '.join(c.split()) for c in choices], over=bool(it.get('over')))
    sh = [dict(page=s['p'], crop=s['crop'], head=s['lines'][0]['text']) for s in shared]
    return out, sh

if __name__ == '__main__':
    items, shared = segment()
    key = answer_key()
    os.makedirs(f'{ROOT}/.cache/ged', exist_ok=True)
    json.dump(dict(items=items, shared=shared, key=key), open(f'{ROOT}/.cache/ged/{KIND}-{SUBJECT}.json', 'w'), ensure_ascii=False, indent=1)
    bad = [n for n, i in items.items() if len(i['choices']) != 4 or i['over']]
    print(KIND, SUBJECT, '문항', len(items), '정답', len(key), '선택지≠4 또는 단 넘김', bad, '공통 지문', [s['head'][:12] for s in shared])
