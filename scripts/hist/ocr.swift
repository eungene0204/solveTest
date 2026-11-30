// 텍스트 레이어가 없는 스캔 PDF를 macOS Vision으로 OCR해 pdftext.swift와 같은 형식으로 출력한다.
// 사용법: swift scripts/hist/ocr.swift <pdf> > q.txt
// 2단 편집이므로 쪽을 좌우 절반으로 나눠 왼쪽 단 → 오른쪽 단 순서로 읽는다.
import AppKit
import PDFKit
import Vision

let a = CommandLine.arguments
guard a.count == 2, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else {
  FileHandle.standardError.write("사용법: ocr.swift <pdf>\n".data(using: .utf8)!)
  exit(1)
}

func render(_ page: PDFPage, scale: CGFloat) -> CGImage? {
  let b = page.bounds(for: .mediaBox)
  let w = Int(b.width * scale), h = Int(b.height * scale)
  guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                            space: CGColorSpaceCreateDeviceRGB(),
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return nil }
  ctx.setFillColor(NSColor.white.cgColor)
  ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
  ctx.scaleBy(x: scale, y: scale)
  page.draw(with: .mediaBox, to: ctx)
  return ctx.makeImage()
}

func ocr(_ img: CGImage) -> [String] {
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  req.recognitionLanguages = ["ko-KR", "en-US"]
  req.usesLanguageCorrection = false
  try? VNImageRequestHandler(cgImage: img, options: [:]).perform([req])
  let obs = (req.results ?? []).sorted { $0.boundingBox.maxY > $1.boundingBox.maxY }
  return obs.compactMap { $0.topCandidates(1).first?.string }
}

print("PAGES \(doc.pageCount)")
for i in 0..<doc.pageCount {
  print("=== PAGE \(i + 1) ===")
  guard let page = doc.page(at: i), let img = render(page, scale: 2.5) else { continue }
  let w = img.width, h = img.height
  for (x0, x1) in [(0, w / 2), (w / 2, w)] {
    if let col = img.cropping(to: CGRect(x: x0, y: 0, width: x1 - x0, height: h)) {
      for line in ocr(col) { print(line) }
    }
  }
}
