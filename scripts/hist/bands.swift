// 사용: swift bands.swift <pdf> <쪽>  → 쪽을 2배로 렌더링해 좌/우 단별로 비어 있지 않은 가로 띠(y0~y1, 비율)와 그 띠의 x 범위를 출력한다.
import AppKit
import PDFKit
let a = CommandLine.arguments
let doc = PDFDocument(url: URL(fileURLWithPath: a[1]))!
let page = doc.page(at: Int(a[2])! - 1)!
let r = page.bounds(for: .mediaBox)
let s: CGFloat = 2
let w = Int(r.width * s), h = Int(r.height * s)
let cs = CGColorSpaceCreateDeviceGray()
let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w, space: cs, bitmapInfo: 0)!
ctx.setFillColor(gray: 1, alpha: 1); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
ctx.scaleBy(x: s, y: s); page.draw(with: .mediaBox, to: ctx)
let px = ctx.data!.bindMemory(to: UInt8.self, capacity: w * h)
for (name, x0, x1) in [("왼단", 0, w / 2 - 4), ("오른단", w / 2 + 4, w)] {
  var y = 0
  var start = -1, gap = 0
  var minx = Int.max, maxx = 0
  var out = [String]()
  while y < h {
    var any = false
    var rmin = Int.max, rmax = 0
    for x in x0..<x1 where px[y * w + x] < 200 { any = true; rmin = min(rmin, x); rmax = max(rmax, x) }
    if any { if start < 0 { start = y; minx = Int.max; maxx = 0 }; gap = 0; minx = min(minx, rmin); maxx = max(maxx, rmax) }
    else if start >= 0 { gap += 1; if gap > 14 { out.append(String(format: "y %.3f-%.3f x %.3f-%.3f", Double(start) / Double(h), Double(y - gap) / Double(h), Double(minx) / Double(w), Double(maxx) / Double(w))); start = -1 } }
    y += 1
  }
  if start >= 0 { out.append(String(format: "y %.3f-%.3f x %.3f-%.3f", Double(start) / Double(h), 1.0, Double(minx) / Double(w), Double(maxx) / Double(w))) }
  print("[\(name)]"); out.forEach { print($0) }
}
