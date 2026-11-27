// 이미지 여러 장을 가로 폭을 맞춰 세로로 이어 붙인다 (macOS AppKit).
// 사용법: swift scripts/stack-images.swift <출력.png> <입력1.png> <입력2.png> ...
import AppKit

let a = CommandLine.arguments
guard a.count >= 3 else { FileHandle.standardError.write("사용법: stack-images.swift <출력.png> <입력...>\n".data(using: .utf8)!); exit(1) }
let imgs = a[2...].compactMap { NSBitmapImageRep(data: try! Data(contentsOf: URL(fileURLWithPath: $0))) }
let w = imgs.map { $0.pixelsWide }.max()!
let gap = 24
let h = imgs.map { $0.pixelsHigh }.reduce(0, +) + gap * (imgs.count - 1)
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
NSColor.white.setFill()
NSRect(x: 0, y: 0, width: w, height: h).fill()
var y = h
for img in imgs {
  y -= img.pixelsHigh
  img.draw(in: NSRect(x: 0, y: y, width: img.pixelsWide, height: img.pixelsHigh))
  y -= gap
}
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[1]))
