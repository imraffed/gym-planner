// Gym Planner token tracker: a menu-bar item that totals token usage across every
// Claude Code session (and its subagents) recorded for this project.
// Reads only the local transcript files; sends nothing anywhere.
import AppKit
import Foundation

struct Usage { var input = 0, cacheWrite = 0, cacheRead = 0, output = 0
  var total: Int { input + cacheWrite + cacheRead + output } }

final class Tracker {
  let root: URL
  var names: [String: String] = [:]
  private var offsets: [String: UInt64] = [:]          // file path -> bytes already parsed
  private var carry: [String: Data] = [:]              // partial trailing line per file
  private var byMessage: [String: (session: String, usage: Usage)] = [:] // message id -> latest usage

  init(root: URL, namesFile: URL) {
    self.root = root
    if let d = try? Data(contentsOf: namesFile),
       let o = try? JSONSerialization.jsonObject(with: d) as? [String: String] { names = o }
  }

  func refresh() {
    guard let e = FileManager.default.enumerator(at: root, includingPropertiesForKeys: [.fileSizeKey]) else { return }
    for case let url as URL in e where url.pathExtension == "jsonl" {
      let path = url.path
      let rel = path.dropFirst(root.path.count + 1)
      let session = String(rel.split(separator: "/").first ?? "").replacingOccurrences(of: ".jsonl", with: "")
      guard let h = try? FileHandle(forReadingFrom: url) else { continue }
      defer { try? h.close() }
      let size = (try? h.seekToEnd()) ?? 0
      var from = offsets[path] ?? 0
      if size < from { from = 0; carry[path] = nil }   // file was rewritten
      if size == from { continue }
      try? h.seek(toOffset: from)
      var data = carry[path] ?? Data()
      data.append((try? h.readToEnd()) ?? Data())
      offsets[path] = size
      var start = data.startIndex
      while let nl = data[start...].firstIndex(of: 0x0A) {
        parse(data[start..<nl], session: session)
        start = data.index(after: nl)
      }
      carry[path] = data[start...].isEmpty ? nil : Data(data[start...])
    }
  }

  private func parse(_ line: Data, session: String) {
    guard line.count > 2, line.range(of: Data("\"usage\"".utf8)) != nil,
          let o = try? JSONSerialization.jsonObject(with: line) as? [String: Any],
          let m = o["message"] as? [String: Any], let u = m["usage"] as? [String: Any] else { return }
    // One API response is written as several lines sharing a message id; count it once.
    let id = (m["id"] as? String) ?? (o["requestId"] as? String) ?? (o["uuid"] as? String) ?? UUID().uuidString
    func n(_ k: String) -> Int { (u[k] as? NSNumber)?.intValue ?? 0 }
    byMessage[id] = (session, Usage(input: n("input_tokens"), cacheWrite: n("cache_creation_input_tokens"),
                                    cacheRead: n("cache_read_input_tokens"), output: n("output_tokens")))
  }

  func totals() -> (all: Usage, perSession: [(String, Usage)], requests: Int) {
    var all = Usage(); var per: [String: Usage] = [:]
    for (_, v) in byMessage {
      var s = per[v.session] ?? Usage()
      for kp in [\Usage.input, \Usage.cacheWrite, \Usage.cacheRead, \Usage.output] {
        all[keyPath: kp] += v.usage[keyPath: kp]; s[keyPath: kp] += v.usage[keyPath: kp]
      }
      per[v.session] = s
    }
    let list = per.map { (names[$0.key] ?? String($0.key.prefix(8)), $0.value) }.sorted { $0.1.total > $1.1.total }
    return (all, list, byMessage.count)
  }
}

func short(_ n: Int) -> String {
  let d = Double(n)
  if d >= 1e9 { return String(format: "%.2fB", d / 1e9) }
  if d >= 1e6 { return String(format: "%.1fM", d / 1e6) }
  if d >= 1e3 { return String(format: "%.0fK", d / 1e3) }
  return "\(n)"
}
let full: NumberFormatter = { let f = NumberFormatter(); f.numberStyle = .decimal; return f }()
func exact(_ n: Int) -> String { full.string(from: NSNumber(value: n)) ?? "\(n)" }

final class AppDelegate: NSObject, NSApplicationDelegate {
  var item: NSStatusItem!
  var tracker: Tracker!
  let queue = DispatchQueue(label: "scan")

  func applicationDidFinishLaunching(_ note: Notification) {
    let args = CommandLine.arguments
    let cfgDir = Bundle.main.resourceURL ?? URL(fileURLWithPath: ".")
    let rootPath = args.count > 1 ? args[1]
      : ((try? String(contentsOf: cfgDir.appendingPathComponent("project-path.txt"), encoding: .utf8)) ?? "")
          .trimmingCharacters(in: .whitespacesAndNewlines)
    tracker = Tracker(root: URL(fileURLWithPath: (rootPath as NSString).expandingTildeInPath),
                      namesFile: cfgDir.appendingPathComponent("names.json"))
    item = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
    item.button?.title = "◆ …"
    item.button?.font = NSFont.monospacedDigitSystemFont(ofSize: NSFont.systemFontSize, weight: .regular)
    tick()
    Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { [weak self] _ in self?.tick() }
  }

  func tick() {
    queue.async {
      self.tracker.refresh()
      let t = self.tracker.totals()
      DispatchQueue.main.async { self.render(t.all, t.perSession, t.requests) }
    }
  }

  func render(_ all: Usage, _ per: [(String, Usage)], _ requests: Int) {
    item.button?.title = "◆ \(short(all.total))"
    let menu = NSMenu()
    func row(_ s: String) { let i = NSMenuItem(title: s, action: nil, keyEquivalent: ""); i.isEnabled = false; menu.addItem(i) }
    row("Gym Planner — tokens used")
    row("Total: \(exact(all.total))")
    menu.addItem(.separator())
    row("Output: \(exact(all.output))")
    row("Input (uncached): \(exact(all.input))")
    row("Cache writes: \(exact(all.cacheWrite))")
    row("Cache reads: \(exact(all.cacheRead))")
    row("API requests: \(exact(requests))")
    menu.addItem(.separator())
    row("By session (incl. its subagents)")
    for (name, u) in per { row("  \(name): \(short(u.total))  ·  out \(short(u.output))") }
    menu.addItem(.separator())
    row("Updates every 5 s from local transcripts")
    menu.addItem(NSMenuItem(title: "Quit", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q"))
    item.menu = menu
  }
}

if CommandLine.arguments.count > 2, CommandLine.arguments[2] == "--print" {
  let t = Tracker(root: URL(fileURLWithPath: CommandLine.arguments[1]), namesFile: URL(fileURLWithPath: "/dev/null"))
  t.refresh(); let r = t.totals()
  print("input \(r.all.input) cacheWrite \(r.all.cacheWrite) cacheRead \(r.all.cacheRead) output \(r.all.output) total \(r.all.total) requests \(r.requests)")
  exit(0)
}
let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.accessory)
app.run()
