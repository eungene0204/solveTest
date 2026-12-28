// 문제지 쪽을 긴 변 1200px PNG로 그린다: pages.swift <pdf> <출력 접두어>
import AppKit
import PDFKit
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
for i in 0..<d.pageCount {
  let p = d.page(at: i)!
  let b = p.bounds(for: .mediaBox)
  let s = 1200 / max(b.width, b.height)
  let img = p.thumbnail(of: NSSize(width: b.width * s / 2, height: b.height * s / 2), for: .mediaBox)
  let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(CommandLine.arguments[2])-\(i + 1).png"))
}
