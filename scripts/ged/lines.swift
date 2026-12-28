// 2단 문제지의 줄 좌표를 단별로 출력한다: 쪽 \t 단 \t x0 \t y0 \t x1 \t y1 \t 글 (좌상단 원점, 쪽 대비 비율)
import Foundation
import PDFKit
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
for p in 0..<d.pageCount {
  let page = d.page(at: p)!
  let b = page.bounds(for: .mediaBox)
  for col in 0..<2 {
    let r = CGRect(x: b.minX + CGFloat(col) * b.width / 2, y: b.minY, width: b.width / 2, height: b.height)
    for l in page.selection(for: r)?.selectionsByLine() ?? [] {
      let s = l.bounds(for: page)
      let t = (l.string ?? "").replacingOccurrences(of: "\n", with: " ").replacingOccurrences(of: "\t", with: " ")
      if t.trimmingCharacters(in: .whitespaces).isEmpty { continue }
      print("\(p + 1)\t\(col)\t\((s.minX - b.minX) / b.width)\t\((b.maxY - s.maxY) / b.height)\t\((s.maxX - b.minX) / b.width)\t\((b.maxY - s.minY) / b.height)\t\(t)")
    }
  }
}
