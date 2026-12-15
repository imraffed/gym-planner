/**
 * Browser only. Runs MediaPipe Pose Landmarker on a user-picked video file and returns 2D
 * landmarks per sampled frame. The video is decoded and analysed on this device: nothing in
 * this file sends the file, a frame or a landmark anywhere.
 *
 * The only network requests are for the analysis engine itself, both from this site:
 *  - WASM runtime: /form-check/wasm (copied from @mediapipe/tasks-vision@1.4.0).
 *  - Model file:   /form-check/models/pose_landmarker_full.task.
 * Nothing is fetched from a third-party host.
 */
import type { PoseLandmarker } from "@mediapipe/tasks-vision";
import { withBase } from "@/shared/paths";
import type { PoseFrame, PoseSequence } from "./types";

// withBase: the site may be served under a sub-path (static hosting).
export const WASM_BASE = withBase("/form-check/wasm");
export const MODEL_URL = withBase("/form-check/models/pose_landmarker_full.task");

export const SAMPLE_FPS = 15;
export const MAX_CLIP_SECONDS = 60;
export const MAX_FILE_BYTES = 300 * 1024 * 1024;
const MAX_LONG_EDGE = 720;
const SEEK_TOLERANCE_S = 0.05;

export type PoseErrorCode = "too_large" | "too_long" | "decode" | "seek" | "engine" | "cancelled";
export class PoseError extends Error {
  constructor(
    public code: PoseErrorCode,
    message: string,
  ) {
    super(message);
  }
}

export const POSE_MESSAGES: Record<PoseErrorCode, string> = {
  too_large: "That file is over 300 MB. Trim the clip to one set and try again.",
  too_long: "That clip is longer than 60 seconds. Trim it to one set and try again.",
  decode: "This browser can't decode that video. On iPhone, export it as 'Most Compatible' (H.264) and try again.",
  seek: "This browser couldn't step through that video, so it can't be analysed. Try re-exporting it as H.264.",
  engine: "Couldn't load the analysis engine. Check your connection and reload.",
  cancelled: "Cancelled.",
};

export interface PoseProgress {
  phase: "preparing" | "analysing";
  /** 0..1 within the analysing phase. */
  fraction: number;
}
export interface ExtractResult {
  sequence: PoseSequence;
  delegate: "GPU" | "CPU";
  durationS: number;
  elapsedMs: number;
}

interface Engine {
  landmarker: PoseLandmarker;
  delegate: "GPU" | "CPU";
}
let engine: Engine | null = null;
let engineLoading: Promise<Engine> | null = null;

async function createEngine(delegate: "GPU" | "CPU"): Promise<Engine> {
  // Dynamic import: nothing from MediaPipe loads during server rendering or before the user acts.
  const vision = await import("@mediapipe/tasks-vision");
  const fileset = await vision.FilesetResolver.forVisionTasks(WASM_BASE);
  const landmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
    baseOptions: { modelAssetPath: MODEL_URL, delegate },
    runningMode: "VIDEO",
    numPoses: 1,
  });
  return { landmarker, delegate };
}

async function getEngine(forceCpu = false): Promise<Engine> {
  if (engine && !(forceCpu && engine.delegate === "GPU")) return engine;
  if (forceCpu) {
    closeEngine();
    engine = await createEngine("CPU");
    return engine;
  }
  engineLoading ??= createEngine("GPU")
    .catch(() => createEngine("CPU"))
    .then((e) => (engine = e))
    .finally(() => (engineLoading = null));
  return engineLoading;
}

/** Free the model. Call when the page unmounts. */
export function closeEngine(): void {
  try {
    engine?.landmarker.close();
  } catch {
    // already closed
  }
  engine = null;
}

const once = (target: EventTarget, ok: string, fail: string, timeoutMs: number) =>
  new Promise<boolean>((resolve) => {
    const done = (value: boolean) => {
      clearTimeout(timer);
      target.removeEventListener(ok, onOk);
      target.removeEventListener(fail, onFail);
      resolve(value);
    };
    const onOk = () => done(true);
    const onFail = () => done(false);
    const timer = setTimeout(() => done(false), timeoutMs);
    target.addEventListener(ok, onOk, { once: true });
    target.addEventListener(fail, onFail, { once: true });
  });

const nextTick = () => new Promise<void>((r) => setTimeout(r, 0));

/**
 * Decode `file` locally, sample it at 15 fps and run pose estimation on each frame.
 * Throws PoseError. `signal` cancels between frames.
 */
export async function extractPoses(
  file: File,
  opts: { onProgress?: (p: PoseProgress) => void; signal?: AbortSignal } = {},
): Promise<ExtractResult> {
  const started = performance.now();
  const fail = (code: PoseErrorCode) => new PoseError(code, POSE_MESSAGES[code]);
  const checkCancel = () => {
    if (opts.signal?.aborted) throw fail("cancelled");
  };
  if (file.size > MAX_FILE_BYTES) throw fail("too_large");

  opts.onProgress?.({ phase: "preparing", fraction: 0 });
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  try {
    video.src = url;
    const loaded = video.readyState >= 1 || (await once(video, "loadedmetadata", "error", 15_000));
    if (!loaded || video.videoWidth === 0 || video.videoHeight === 0) throw fail("decode");
    // Some recordings report Infinity until the end has been sought to once.
    if (!Number.isFinite(video.duration)) {
      video.currentTime = 1e7;
      await once(video, "seeked", "error", 5_000);
    }
    const durationS = video.duration;
    if (!Number.isFinite(durationS) || durationS <= 0) throw fail("decode");
    if (durationS > MAX_CLIP_SECONDS) throw fail("too_long");
    checkCancel();

    let current: Engine;
    try {
      current = await getEngine();
    } catch {
      throw fail("engine");
    }
    checkCancel();

    const scale = Math.min(1, MAX_LONG_EDGE / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) throw fail("decode");

    const total = Math.max(1, Math.floor((durationS - 0.02) * SAMPLE_FPS) + 1);
    const frames: PoseFrame[] = [];
    let badSeeks = 0;
    // MediaPipe needs strictly increasing timestamps across the life of one landmarker.
    const tsBase = Math.round(performance.now());

    for (let i = 0; i < total; i++) {
      checkCancel();
      const t = i / SAMPLE_FPS;
      if (Math.abs(video.currentTime - t) > 1e-4 || i === 0) {
        const seeked = once(video, "seeked", "error", 8_000);
        video.currentTime = t;
        const ok = await seeked;
        // A source that cannot seek returns frame 0 every time and would look like a still lifter.
        if (!ok || Math.abs(video.currentTime - t) >= SEEK_TOLERANCE_S) {
          if (++badSeeks >= 3) throw fail("seek");
          frames.push({ t, found: false, pts: [] });
          continue;
        }
      }
      badSeeks = 0;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      let result;
      try {
        result = current.landmarker.detectForVideo(canvas, tsBase + Math.round(t * 1000) + 1);
      } catch {
        if (current.delegate === "CPU") throw fail("engine");
        // GPU delegate failed mid-run: rebuild on CPU and redo this frame.
        try {
          current = await getEngine(true);
          result = current.landmarker.detectForVideo(canvas, tsBase + Math.round(t * 1000) + 1);
        } catch {
          throw fail("engine");
        }
      }
      // 2D image landmarks only. worldLandmarks and z are not used: they are unvalidated.
      const lm = result.landmarks[0];
      frames.push(
        lm && lm.length >= 33
          ? { t, found: true, pts: lm.slice(0, 33).map((p) => ({ x: p.x, y: p.y, v: p.visibility ?? 0 })) }
          : { t, found: false, pts: [] },
      );

      if (i % 3 === 0) {
        opts.onProgress?.({ phase: "analysing", fraction: (i + 1) / total });
        await nextTick(); // inference is synchronous; yield so the page can paint and cancel
      }
    }
    opts.onProgress?.({ phase: "analysing", fraction: 1 });

    return {
      sequence: { frames, aspect: video.videoWidth / video.videoHeight, fps: SAMPLE_FPS },
      delegate: current.delegate,
      durationS,
      elapsedMs: performance.now() - started,
    };
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
}
