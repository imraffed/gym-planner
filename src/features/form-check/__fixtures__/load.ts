/** Test helper: reads a recorded landmark fixture (see ATTRIBUTION.md) into a PoseSequence. */
import { readFileSync } from "node:fs";
import path from "node:path";
import type { PoseFrame, PoseSequence } from "../types";

interface RecordedFixture {
  aspect: number;
  fps: number;
  /** Per frame: 33 x [x, y, visibility] flattened, or null when no pose was found. */
  frames: (number[] | null)[];
}

export function loadFixture(name: string): PoseSequence {
  const raw = JSON.parse(readFileSync(path.join(import.meta.dirname, `${name}.json`), "utf8")) as RecordedFixture;
  const frames: PoseFrame[] = raw.frames.map((flat, i) => {
    const t = i / raw.fps;
    if (!flat) return { t, found: false, pts: [] };
    const pts = [];
    for (let k = 0; k < 33; k++) pts.push({ x: flat[k * 3], y: flat[k * 3 + 1], v: flat[k * 3 + 2] });
    return { t, found: true, pts };
  });
  return { frames, aspect: raw.aspect, fps: raw.fps };
}
