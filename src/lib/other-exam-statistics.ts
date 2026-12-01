// 인사혁신처의 원서접수·필기 합격·최종 합격 발표 기준.
export const grade9Statistics: Record<number, {
  applicants: number;
  planned: number;
  written: number;
  final: number;
  sources: [applications: number, written: number, final: number];
}> = {
  2025: { applicants: 105111, planned: 4330, written: 5490, final: 4318, sources: [4018, 4058, 4077] },
  2026: { applicants: 108718, planned: 3802, written: 4712, final: 3718, sources: [4208, 4255, 4286] },
};

// 국사편찬위원회의 회차별 채점 결과표. 기본 시행 회차는 심화·기본 합계.
export const historyStatistics: Record<number, [
  session: number, level: '심화' | '심화·기본', attendees: number, certified: number, article: string,
][]> = {
  2025: [
    [76, '심화', 61119, 30110, '000000038520'],
    [75, '심화·기본', 96718, 57799, '000000032850'],
    [74, '심화', 74452, 29864, '000000028020'],
    [73, '심화·기본', 96052, 62477, '000000020130'],
  ],
  2026: [
    [80, '심화', 99107, 45096, '000000066240'],
    [79, '심화·기본', 137512, 86089, '000000059850'],
    [78, '심화', 108431, 60078, '000000054930'],
    [77, '심화·기본', 111759, 67862, '000000046560'],
  ],
};
