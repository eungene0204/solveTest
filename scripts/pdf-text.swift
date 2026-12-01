// PDF 텍스트 레이어를 쪽별로 출력한다 (macOS PDFKit). 쪽 이미지를 보기 전에 먼저 쓴다.
// 사용법: swift scripts/pdf-text.swift <pdf> [쪽 ...]   # 쪽을 생략하면 전체
// 스캔본처럼 텍스트 레이어가 없으면 빈 쪽 수를 표준 오류로 알린다. 그때만 이미지로 본다.
import Foundation
import PDFKit

let a = CommandLine.arguments
guard a.count >= 2, let d = PDFDocument(url: URL(fileURLWithPath: a[1])) else {
  FileHandle.standardError.write("사용법: swift scripts/pdf-text.swift <pdf> [쪽 ...]\n".data(using: .utf8)!)
  exit(1)
}
let pages = a.count > 2 ? a[2...].compactMap { Int($0) } : Array(1...d.pageCount)
var empty: [Int] = []
for p in pages {
  guard p >= 1, p <= d.pageCount else { FileHandle.standardError.write("범위 밖 쪽: \(p)\n".data(using: .utf8)!); continue }
  let text = d.page(at: p - 1)?.string ?? ""
  if text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { empty.append(p) }
  print("=== PAGE \(p) ===")
  print(text)
}
if !empty.isEmpty {
  FileHandle.standardError.write("텍스트 레이어 없음(스캔본 가능): \(empty.map(String.init).joined(separator: ","))쪽\n".data(using: .utf8)!)
}
